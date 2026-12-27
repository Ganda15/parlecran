// Plays the voice an AI sends along with its answer. It arrives in pieces and
// faster than it is spoken, so each piece starts where the last one ends.
class LiveVoice {
  // `changed` hears when it starts and when the room is quiet again.
  constructor(Context, changed = () => {}, options = {}) {
    Object.assign(this, { Context, changed });
    // A window's own timers only work when they are called on the window.
    const {
      tail = 350,
      lead = 0.12,
      later = (run, ms) => setTimeout(run, ms),
      drop = (timer) => clearTimeout(timer),
    } = options;
    Object.assign(this, { tail, lead, later, drop });
    this.playing = new Set();
    this.speaking = false;
    this.next = 0;
  }
  // `data` is 16-bit mono sound in base64, the way Gemini sends it.
  play({ data, rate }) {
    try {
      const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
      const count = bytes.length >> 1;
      if (!count) return;
      const view = new DataView(bytes.buffer);
      this.context ??= new this.Context();
      if (this.context.state === "suspended")
        this.context.resume().catch(() => {});
      const { context } = this;
      const buffer = context.createBuffer(1, count, rate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < count; i++)
        samples[i] = view.getInt16(i * 2, true) / 32768;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      const now = context.currentTime;
      // A short lead covers a piece that comes a little late.
      const at = this.next > now ? this.next : now + this.lead;
      this.next = at + count / rate;
      this.playing.add(source);
      source.onended = () => {
        if (this.playing.delete(source) && !this.playing.size) this.quiet();
      };
      source.start(at);
      this.drop(this.timer);
      this.set(true);
      // Sound that never reports its end must not keep the microphone off.
      this.drop(this.limit);
      this.limit = this.later(
        () => this.stop(),
        (this.next - now) * 1000 + 2000,
      );
    } catch {
      this.stop();
    }
  }
  stop() {
    const was = [...this.playing];
    this.playing.clear();
    this.next = 0;
    for (const source of was)
      try {
        source.stop();
      } catch {
        // It never started.
      }
    if (this.speaking) this.quiet();
  }
  quiet() {
    this.drop(this.limit);
    this.drop(this.timer);
    this.timer = this.later(() => this.set(false), this.tail);
  }
  set(speaking) {
    if (this.speaking === speaking) return;
    this.speaking = speaking;
    this.changed(speaking);
  }
}

if (typeof module !== "undefined") module.exports = { LiveVoice };
