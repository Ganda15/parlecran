const test = require("node:test");
const assert = require("node:assert/strict");
const { LiveVoice } = require("../app/live-voice");

const piece = (samples, rate = 1000) => ({
  rate,
  data: Buffer.from(Int16Array.from(samples).buffer).toString("base64"),
});
function player() {
  const started = [];
  const states = [];
  const timers = new Map();
  let id = 0;
  class Context {
    currentTime = 10;
    state = "running";
    createBuffer(_, length, rate) {
      const samples = new Float32Array(length);
      return { rate, samples, getChannelData: () => samples };
    }
    createBufferSource() {
      return {
        connect() {},
        start(at) {
          started.push({ at, source: this });
        },
        stop() {
          this.stopped = true;
        },
      };
    }
  }
  const live = new LiveVoice(Context, (speaking) => states.push(speaking), {
    lead: 1,
    later: (run, ms) => (timers.set(++id, { run, ms }), id),
    drop: (key) => timers.delete(key),
  });
  const pass = (ms) => {
    for (const [key, timer] of [...timers])
      if (timer.ms <= ms) (timers.delete(key), timer.run());
  };
  return { live, started, states, pass };
}

test("pieces of an answer play one after the other", () => {
  const { live, started, states, pass } = player();
  live.play(piece([0, 16384, -32768, 0]));
  live.play(piece(Array(500).fill(1)));
  live.play(piece([1]));
  assert.deepEqual([...started[0].source.buffer.samples], [0, 0.5, -1, 0]);
  assert.deepEqual(
    started.map(({ at }) => at),
    [11, 11.004, 11.504],
  );
  started[0].source.onended();
  started[1].source.onended();
  pass(400);
  assert.deepEqual(states, [true]);
  started[2].source.onended();
  assert.equal(live.speaking, true);
  pass(400);
  assert.deepEqual(states, [true, false]);
});

test("Stop ends every piece, and the next answer starts fresh", () => {
  const { live, started, pass } = player();
  live.play(piece(Array(5000).fill(1)));
  live.play(piece([1]));
  live.stop();
  assert(started.every(({ source }) => source.stopped));
  live.play(piece([1]));
  assert.equal(started[2].at, 11);
  // The end of a stopped piece says nothing about the new one.
  started[0].source.onended();
  pass(400);
  assert.equal(live.speaking, true);
});

test("sound that never reports its end gives the microphone back", () => {
  const { live, pass } = player();
  live.play(piece([1]));
  pass(5000);
  pass(400);
  assert.equal(live.speaking, false);
});

test("broken sound is ignored", () => {
  const { live, started } = player();
  live.play({ data: "%%%", rate: 24000 });
  live.play({ data: "", rate: 24000 });
  assert.equal(started.length, 0);
  assert.equal(live.speaking, false);
});
