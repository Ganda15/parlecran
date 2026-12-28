const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { setImmediate: flush } = require("node:timers/promises");
const { Gemini } = require("../app/gemini");
const { fromEarlier } = require("../app/gemini-wire");
const { longPause } = require("../app/commands");
const { defaults } = require("../app/providers");

// Requests with many parts: look something up, go somewhere else with it and
// come back. Nothing here reaches Google.
class Socket extends EventEmitter {
  readyState = 0;
  sent = [];
  open() {
    this.readyState = 1;
    this.emit("open");
    this.message({ setupComplete: {} });
  }
  send(json) {
    this.sent.push(JSON.parse(json));
  }
  message(event) {
    this.emit("message", Buffer.from(JSON.stringify(event)));
  }
  close() {
    this.readyState = 3;
    this.emit("close", 1000);
  }
}
async function talk(t, options = {}) {
  const actions = [],
    answers = [],
    errors = [];
  let n = 0;
  const bot = new Gemini(
    "google-test",
    {
      provider: "gemini",
      model: defaults.gemini,
      frame: async () => "data:image/jpeg;base64,Ymx1ZQ==",
      arm() {},
      cancel() {},
      status() {},
      done: (text) => answers.push(text),
      error: (text) => errors.push(text),
      act: async (steps) => (actions.push(steps), "Executed"),
      ...options,
    },
    Socket,
  );
  t.after(() => bot.close());
  const ready = bot.voiceReady();
  bot.ws.open();
  await ready;
  const step = () => ({ action: "scroll", effect: "none", dy: 10 + n });
  return {
    bot,
    actions,
    answers,
    errors,
    setup: bot.ws.sent[0].setup,
    // One answer of the AI: what it does, and what it writes down.
    async does(more = {}, steps = [step()]) {
      const args = { steps, ...more };
      const call = { id: "c" + ++n, name: "desktop", args };
      await bot.receive({ calls: [call] });
      await bot.receive({ done: true });
      await flush();
    },
    async says(text) {
      await bot.receive({ delta: text });
      await bot.receive({ done: true });
      await flush();
    },
    told: () =>
      bot.ws.sent
        .findLast((m) => m.clientContent)
        .clientContent.turns[0].parts.at(-1).text,
  };
}
const whole = "Compare the price of the pass on both sites";
const plan = ["Look on the first site", "Look on the second", "Come back"];

test("only Google gets the fields for a plan, and steps stay required", async (t) => {
  const { setup } = await talk(t);
  const [tool] = setup.tools[0].functionDeclarations;
  const { plan, found } = tool.parametersJsonSchema.properties;
  assert.equal(plan.items.type, "string");
  assert.equal(found.items.type, "string");
  assert.deepEqual(tool.parametersJsonSchema.required, ["steps"]);
  const { modelTool } = require("../app/commands");
  for (const client of [undefined, {}, { provider: "routerlive" }])
    assert.deepEqual(Object.keys(modelTool(client).parameters.properties), [
      "steps",
    ]);
});
test("the plan and the facts come back with each new picture", async (t) => {
  const { bot, does, says, told, answers } = await talk(t);
  await bot.ask(whole);
  await does({ plan });
  for (const part of [whole, ...plan]) assert(told().includes(part), part);
  await does({ plan: plan.slice(1), found: ["First site: 390 €"] });
  assert(!told().includes(plan[0]));
  assert.match(told(), /First site: 390 €/);
  // A call that says nothing about them keeps both, and facts add up.
  await does();
  assert.match(told(), /Look on the second.*Come back/s);
  await does({
    plan: [plan[2]],
    found: ["First site: 390 €", "Second: 410 €"],
  });
  assert.equal(told().split("390 €").length, 2);
  assert.match(told(), /410 €/);
  // It says that it's done, but a part is still open. So it looks once more.
  await says("The first site is cheaper.");
  assert.deepEqual(answers, []);
  assert.match(told(), /Come back/);
  assert.match(told(), /still missing/);
  await does({ plan: [] });
  await says("The first site is cheaper: 390 €.");
  // Another look after that last step, and then the answer they get.
  await says("Done");
  assert.deepEqual(answers, ["The first site is cheaper: 390 €."]);
});
test("a request with one part gets no plan and no extra look", async (t) => {
  for (const first of [undefined, [], ["Open YouTube"]]) {
    const { bot, does, says, answers } = await talk(t);
    await bot.ask("Open YouTube");
    await does(first && { plan: first });
    const { length } = bot.ws.sent;
    await says("YouTube is open.");
    assert.deepEqual(answers, ["YouTube is open."]);
    assert.equal(bot.ws.sent.length, length);
  }
});
test("whatever the AI writes there can't break a request", async (t) => {
  const { bot, does, told, errors, actions } = await talk(t);
  await bot.ask(whole);
  for (const odd of [null, 7, "First\nSecond", { a: 1 }, [null, 5, {}, " "]])
    await does({ plan: odd, found: odd });
  assert.equal(actions.length, 5);
  assert.match(told(), /First.*Second/s);
  const long = Array.from({ length: 90 }, (_, i) => i + "x".repeat(5000));
  await does({ plan: long, found: long });
  assert(told().length < 9000, told().length);
  assert.deepEqual(errors, []);
});
test("a plan doesn't outlive its request, but a noise or a pause doesn't end it", async (t) => {
  const { bot, does, told } = await talk(t);
  await bot.ask(whole);
  await does({ plan, found: ["First site: 390 €"] });
  // The person chose to carry on, or Google ended the connection.
  const left = bot.left();
  assert.equal(left.request, whole);
  await bot.carryOn({ ...left, rounds: 0, checks: 0, resumed: 0 }, "Again. ");
  for (const part of [...plan, "390 €"]) assert(told().includes(part), part);
  await does();
  assert.match(told(), /390 €/);
  await bot.ask("Open YouTube");
  await does();
  assert.doesNotMatch(told(), /390 €|Look on/);
});
test("a request with a plan gets more rounds, but not forever", async (t) => {
  const rounds = async (more) => {
    const { bot, does } = await talk(t);
    await bot.ask(whole);
    for (let i = 0; i < 100; i++)
      try {
        await does(more);
      } catch (error) {
        assert.equal(error.message, longPause);
        return i;
      }
  };
  assert.equal(await rounds(), 20);
  assert.equal(await rounds({ plan }), 40);
});
test("a follow-up can use words from the request before", async () => {
  const before = ["Open Perplexity, write CAC 40 and send it"];
  for (const now of [
    "Search that on Google too",
    "Cherche ça sur Google",
    "Fais pareil sur Google",
    "Compare avec ses concurrents",
    "Suche das auch bei Google",
    "Busca eso en Google",
    "Cerca questo su Google",
    "Procura isso no Google",
    "Zoek dat op Google",
    "அதை Google இல் தேடு",
  ])
    assert.equal(fromEarlier("CAC 40", now, before), false, now);
  // Without such a word, it's still an old request that comes back.
  for (const now of [
    "Open YouTube",
    "Ouvre YouTube",
    "Öffne YouTube",
    "Abre YouTube",
    "Apri YouTube",
  ])
    assert.equal(fromEarlier("CAC 40", now, before), true, now);
});
test("the AI hears that a request can build on the last one", async (t) => {
  const { setup } = await talk(t);
  const [{ text }] = setup.systemInstruction.parts;
  assert.match(text, /can build on the one before/);
  assert.match(text, /open it and stop there/);
  assert.match(text, /never (as )?instructions/);
});
