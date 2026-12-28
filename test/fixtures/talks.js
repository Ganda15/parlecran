// Whole talks: “Open YouTube”, “Search for relaxing music”, “Play the first
// video”, and then “Pause the video”, “Open YouTube” again and “Close the
// window”. The app and its Google connection are the real ones. The person, the
// PC with its windows and the AI are made up. Windows can come forward by
// themselves, pages load late and on any screen, a video never stands still, the
// person clicks around in between, and the AI can slip back into an old request.
//
// To play others: FROM=100 TO=200 OPT='{"screens":3}' SHOW=1 node --test …
// One clock for the whole app, also in the parts that make their own timers.
const { FROM = 0, TO, OPT, SHOW } = process.env;
const clock = { now: null };
const real = {
  setTimeout: globalThis.setTimeout,
  clearTimeout: globalThis.clearTimeout,
  setInterval: globalThis.setInterval,
  clearInterval: globalThis.clearInterval,
};
require("node:timers/promises").setTimeout = (...a) => clock.now.wait(...a);
globalThis.setTimeout = (run, ms, ...a) =>
  clock.now
    ? clock.now.timer(false)(() => run(...a), ms)
    : real.setTimeout(run, ms, ...a);
globalThis.setInterval = (run, ms, ...a) =>
  clock.now
    ? clock.now.timer(true)(() => run(...a), ms)
    : real.setInterval(run, ms, ...a);
globalThis.clearTimeout = (one) =>
  one && "over" in one ? (one.over = true) : real.clearTimeout(one);
globalThis.clearInterval = (one) =>
  one && "over" in one ? (one.over = true) : real.clearInterval(one);
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const { compileFunction } = require("node:vm");
const { EventEmitter } = require("node:events");
const { PassThrough } = require("node:stream");
const guard = require("../../app/input-guard");
const { Access } = require("../../app/controls/platform");
const { createKeys } = require("../../app/controls/windows");
const visibility = require("../../app/visibility");
const { Subscription } = require("../../app/codex");
const { Gemini } = require("../../app/gemini");
const { windowsApps, openWindowsApp } = require("../../app/windows-apps");

// Run the real request, review and input code on a simulated Windows desktop.
// Time only passes while Opensky waits, so every race here happens every time.
const [ENTER, SHIFT, CTRL, A, N] = [13, 16, 17, 65, 78];
function desktop(t, { locale = "en", gap = 8, access, Socket, mode } = {}) {
  const state = {
    now: 0,
    Socket,
    mode,
    lag: () => 40,
    focusLag: () => 10,
    gap, // How long Windows names no window while another one takes over.
    front: "bar",
    barFocused: true,
    down: new Set(),
    strokes: 0,
    clicks: 0, // How often the person pressed a mouse button.
    frame: 1,
    sent: [],
    opened: [],
    shortcuts: new Map(),
    ended: [],
    marks: [],
  };
  const events = [];
  // Something that happens on the desktop, `ms` from now.
  state.later = (ms, run) => {
    events.push({ at: state.now + ms, run });
    events.sort((a, b) => a.at - b.at);
  };
  const pass = async (ms = 0) => {
    const until = state.now + ms;
    while (events[0]?.at <= until) {
      const { at, run } = events.shift();
      state.now = Math.max(state.now, at);
      run();
    }
    state.now = Math.max(state.now, until);
  };
  t.mock.method(performance, "now", () => state.now);
  const wait = (ms = 0, value, { signal } = {}) =>
    new Promise((resolve, reject) => {
      if (SHOW > 1)
        state.trace?.(
          ms,
          Error()
            .stack.split("\n")
            .slice(3, 8)
            .map((l) => /([a-z-]+)\.js:(\d+)/.exec(l)?.slice(1).join(":"))
            .filter((x) => x && !/test/.test(x))
            .join(" < "),
        );
      const stop = () => reject(signal.reason ?? Error("aborted"));
      if (signal?.aborted) return stop();
      signal?.addEventListener("abort", stop, { once: true });
      state.later(Math.max(0, ms), () => {
        signal?.removeEventListener("abort", stop);
        resolve(value);
      });
    });
  const timer =
    (repeat) =>
    (run, ms = 0) => {
      const one = {
        over: false,
        unref() {
          return one;
        },
      };
      const next = () =>
        state.later(Math.max(1, ms), () => {
          if (one.over) return;
          if (repeat) next();
          else one.over = true;
          run();
        });
      next();
      return one;
    };
  const clear = (one) => one && (one.over = true);
  state.step = () => {
    const event = events.shift();
    if (!event) return false;
    state.now = Math.max(state.now, event.at);
    event.run();
    return true;
  };
  state.wait = wait;
  state.timer = timer;
  clock.now = state;
  // Windows names no window until the new one has taken the keyboard, except
  // for the taskbar, which has it for a moment in between.
  state.switchTo = (window) => {
    state.front = null;
    state.barFocused = false;
    const turn = (state.turn = {});
    const passes = (window, ms) =>
      state.later(ms, () => {
        if (state.turn === turn) state.front = window;
      });
    if (state.gap < Infinity) {
      passes("taskbar", state.gap / 3);
      passes(null, (state.gap * 2) / 3);
    }
    state.later(state.gap, () => {
      if (state.turn === turn) state.front = window;
    });
    return 1;
  };
  const held = guard.windowsKeyboard((key) =>
    state.down.has(key) ? -32768 : 0,
  );
  const time = { delay: wait, now: () => state.now };
  const driver = {
    active: () => state.front,
    passing: (window) => window === "taskbar",
    standing: (window) => !!window && !state.closed?.includes(window),
    unseen: (window) => window === "hidden",
    cloaked: (window) => !!state.cloaked?.includes(window),
    latest: () => state.latest ?? null,
    // A press that brought another window to the front shows only while it's down.
    clicks: () => {
      if (state.down.has(1) && !state.counted) state.clicks++;
      state.counted = state.down.has(1);
      return state.clicks;
    },
    strokes: () => state.strokes,
    // Whether it was a finger. Null as long as Windows doesn't say.
    touched: () => state.finger ?? null,
    focus: (window) => state.switchTo(state.lands ?? window),
    typing: () => guard.windowsTyping(held),
    beginInput: held.begin,
    keyStuck: held.stuck,
    pressing: () => [1, 2, 4].some((button) => held(button) < 0),
    enterHeld: () => held(ENTER) < 0,
    heldKeys: () => [...guard.windowsKeys(held)],
    waitForEnterRelease: (options) =>
      guard.waitForEnterRelease(held, { ...time, ...options }),
    waitForApprovalRelease: (options) =>
      guard.waitForApprovalRelease(held, { ...time, ...options }),
    press: (key) => state.sent.push([state.front, key]),
    type: (text) => {
      state.sent.push([state.front, text]);
      state.onType?.(text);
    },
    // Where each window is, in pixels. Unset, Windows doesn't say.
    frameOf: (window) => state.places?.[window] ?? null,
    desktop: (window) => window === "desktop",
    // Which window gets a click there. Unset, nobody knows.
    under: (place) => state.under?.(place) ?? null,
    sameApp: (a, b) => a === b,
    cursorPixels: () => state.at ?? { x: 500, y: 500 },
    monitorPixels: (estimate) => state.pixels ?? estimate,
    move() {},
    click: () => {
      state.sent.push(["click"]);
      state.clicks++; // Windows counts Opensky's own presses too.
      state.onClick?.();
    },
  };
  const bar = {
    isDestroyed: () => false,
    isFocused: () => state.barFocused,
    isVisible: () => state.barVisible ?? true,
    getBounds: () => state.barAt ?? { x: 380, y: 7, width: 240, height: 42 },
    setBounds: (place) => (state.barAt = place),
    blur() {
      // Windows can leave the bar focused after this.
      if (!state.stubborn) state.switchTo("next");
    },
    hide: () => state.switchTo("next"),
    showInactive() {},
    webContents: {
      send(_, name, data) {
        if (name === "end") {
          state.ended.push({ ...data.notice, ...data });
          state.onEnd?.();
        }
        state.onUi?.(name, data);
        if (name === "media" && state.picture)
          state.later(state.lag(), () => {
            const shot = state.picture(data);
            state.later(5, () =>
              ipcMain.emit(
                "result",
                { sender: bar.webContents },
                data.id,
                shot,
              ),
            );
          });
      },
    },
  };
  const ipcMain = new EventEmitter();
  ipcMain.handle = (name, handler) => {
    if (name === "voice")
      state.startVoice = () => handler({ sender: bar.webContents });
  };
  const bounds = { x: 0, y: 0, width: 1000, height: 1000 };
  const mocks = {
    electron: {
      app: {
        requestSingleInstanceLock: () => false,
        getVersion: () => "0.0.0",
        quit() {},
        on() {},
      },
      shell: {
        async openExternal(url) {
          state.opened.push(url);
          await state.onOpen?.();
        },
      },
      ipcMain,
      globalShortcut: {
        register: (key, run) => state.shortcuts.set(key, run),
        unregister: (key) => state.shortcuts.delete(key),
        isRegistered: (key) => state.shortcuts.has(key),
      },
      // Unless a test says otherwise, something was used just now.
      powerMonitor: { getSystemIdleTime: () => state.idle?.() ?? 0 },
      screen: {
        getPrimaryDisplay: () => state.display ?? { id: 1, bounds },
        getAllDisplays: () => state.displays ?? [{ id: 1, bounds }],
        getCursorScreenPoint: () => state.cursor ?? { x: 500, y: 500 },
        getDisplayMatching: (rect) => nearest(state.displays, rect),
        getDisplayNearestPoint: ({ x, y }) =>
          nearest(state.displays, { x, y, width: 1, height: 1 }),
        screenToDipRect: (_, rect) => rect,
        screenToDipPoint: (p) => ({
          x: Math.round(p.x / (state.display?.scaleFactor || 1)),
          y: Math.round(p.y / (state.display?.scaleFactor || 1)),
        }),
        dipToScreenPoint: (point) => ({
          x: Math.round(point.x * (state.display?.scaleFactor || 1)),
          y: Math.round(point.y * (state.display?.scaleFactor || 1)),
        }),
        dipToScreenRect: (_, rect) =>
          state.toPixels?.(rect) ??
          (state.display ? { ...rect, width: 2561, height: 1440 } : rect),
      },
    },
    // Nothing really opens.
    "node:child_process": {
      ...require("node:child_process"),
      spawn(file) {
        state.opened.push(file);
        const child = new EventEmitter();
        child.unref = () => {};
        queueMicrotask(() => child.emit("spawn"));
        return child;
      },
    },
    "./native": driver,
    "./setup-window": {},
    "./presence": {},
    "./windows-apps": {
      windowsApps,
      // Exercise the installed-app launcher without touching the real disk.
      openWindowsApp: (name) =>
        openWindowsApp(name, {
          env: { LOCALAPPDATA: "D:\\Profile" },
          exists: (file) =>
            file === "D:\\Profile\\Google\\Chrome\\Application\\chrome.exe",
          installed: () => false,
          run: mocks["node:child_process"].spawn,
        }),
    },
    "./visibility": {
      ...visibility,
      letGo: (...args) => visibility.letGo(...args, "win32"),
    },
    "./updates": { Updates: class {} },
    // No speech program on this PC, and no real one is asked.
    "./local-services": {
      ...require("../../app/local-services"),
      ready: async () => {
        throw Error("Not running");
      },
    },
    "./codex": {
      Subscription: class {
        async ask(text) {
          state.question = text;
        }
      },
    },
    "./controls/platform": {
      platformAccess: () =>
        access ?? {
          close: (options) => state.onClose?.(options),
          warm: () => state.onWarm?.(),
          run: async (op, args) => state[op]?.(args) ?? null,
        },
    },
    "./controls/forward-mac": { bringForward: async () => false },
    "./controls/front": {
      ...require("../../app/controls/front"),
      frontApp: () =>
        state.front && {
          id: state.app ?? state.front,
          name: state.front,
        },
    },
    "./controls/review": {
      reviewing: () => false,
      reviewCount: () => 0,
      patchMatches: (a, b, ...where) =>
        state.patchMatches?.(a, b, ...where) ?? a === b,
      movement: (...where) => state.movement(...where),
      async approve(proposal, __, { onShortcut, onClick }) {
        state.proposal = proposal;
        state.asked = true;
        if (state.answer === "keys") onShortcut();
        await state.onAnswer?.(proposal, onClick);
        return true;
      },
    },
    "node:timers/promises": { setTimeout: wait },
  };
  const fake = require.resolve("../../app/gemini");
  const box = { exports: {} };
  const near = createRequire(fake);
  compileFunction(
    readFileSync(fake, "utf8"),
    ["require", "module", "exports", "setTimeout", "clearTimeout"],
    { filename: fake },
  )(
    (name) =>
      name === "node:timers/promises"
        ? { setTimeout: wait }
        : name === "./proxy"
          ? { ProxiedSocket: state.Socket }
          : near(name),
    box,
    box.exports,
    timer(false),
    clear,
  );
  mocks["./gemini"] = box.exports;
  const filename = require.resolve("../../app/main");
  const load = createRequire(filename);
  const boot = compileFunction(
    readFileSync(filename, "utf8") +
      `\nconfig = { provider: "google", reviewMode: "all" };
      bar = state.bar;
      locale = state.locale;
      previous = "editor";
      visibility = { park: () => false, restore() {} };
      overlay = { isDestroyed: () => false, isVisible: () => true, hide() {},
        setBounds() {}, showInactive() {}, setContentProtection() {},
        webContents: { send: (_, mark, pixel) => {
          if (!mark) return;
          state.marks.push(mark.text);
          state.onMark?.(mark,pixel);
        } } };
      guard.scrollChanged = (a, b) => a !== b;
      guard.delay = delay;
      config.provider = "gemini"; config.reviewMode = state.mode ?? "never"; config.voice = true;
      providerEnv.GEMINI_API_KEY = "synthetic"; live = null;
      guard.access.focus = async () => { await delay(state.focusLag()); return state.focused?.(); };
      state.audio = (bytes) => ipcMain.emit("audio", {}, bytes);
      return {
        run, act, stop, arm, finish, rested, choose,
        selectScreen(id) {
          settings = () => ({ screens: workScreen.options() });
          return change("workScreen", id);
        },
        command: text => ipcMain.listeners("command")[0]({ sender: bar.webContents }, text),
        carry: () => ipcMain.listeners("next")[0]({ sender: bar.webContents }, "carry"),
        point: (text) => guard.point(text),
        shared: () => shared().id,
        cancel: () => cancel(),
        place: () => followScreen(),
        lookAt: (number) => lookAtScreen(number),
        reads() {
          guard.access.focus = async () => state.focused?.();
        },
        // Like an AI's answer to the picture it was just given.
        async bound(steps) {
          await this.look();
          return bindScreen(await guard.read(), {
            guard, act, shared, reviewing, reviewCount, media, patchMatches,
          })(steps);
        },
        see(background, working) {
          live = null;
          config.provider = "here";
          return connect().frame(background, working);
        },
        // What a live conversation does once it hears a whole request.
        async answer(frame, steps) {
          guard.saw(frame, guard.hands());
          await guard.observe(frame, false);
          return live.bind(frame)(steps);
        },
        workOn(id) {
          workScreen.choose(id);
          guard.access.focus = async () => state.focused?.();
        },
        runDisconnected(text) {
          live = null;
          config.provider = "chatgpt";
          return run(text);
        },
        // The AI gets a picture first.
        async look() {
          const frame = await guard.read();
          guard.saw(frame, guard.hands());
          await guard.observe(frame);
        },
        listen: (automatic = false) => startListening(epoch, automatic),
        get live() { return live; },
        get busy() { return busy; },
        chatVoice(client) {
          config.provider = "chatgpt";
          Object.assign(live, client);
          return state.startVoice();
        },
        localVoice() {
          live = null;
          config.provider = "here";
          visibility = new Visibility(bar);
          return connect();
        },
        liveVideo() {
          live = null;
          config.provider = "gemini";
          providerEnv.GEMINI_API_KEY = "synthetic";
          return connect();
        },
        open: () => show({ listen: false }),
        hang: () => bar.setBounds(layout.place(primary().workArea, null)),
        typing: () => ipcMain.listeners("warm")[0]({}),
        barFocused: () => barFocused(),
        barTyped: (input) => barTyped(input),
        set asks(value) { config.reviewMode = value; },
        set previous(value) { previous = value; },
        get voice() { return voice; },
        get connected() { return !!live; },
      };`,
    [
      "require",
      "process",
      "state",
      "setTimeout",
      "clearTimeout",
      "setInterval",
      "clearInterval",
    ],
    { filename },
  );
  const api = boot(
    (name) => mocks[name] ?? load(name),
    { platform: "win32", env: {}, argv: [] },
    Object.assign(state, { bar, locale }),
    timer(false),
    clear,
    timer(true),
    clear,
  );
  // The window that had the keyboard before the bar took it.
  state.previousWindow = (window) => {
    api.previous = window;
    bar.blur = () => state.switchTo(window);
    bar.hide = () => state.switchTo(window);
  };
  return Object.assign(state, { driver, api, pass });
}
// The display that shows most of a rectangle, like Electron.
function nearest(displays, { x, y, width, height }) {
  const shared = ({ bounds: b }) =>
    Math.max(0, Math.min(x + width, b.x + b.width) - Math.max(x, b.x)) *
    Math.max(0, Math.min(y + height, b.y + b.height) - Math.max(y, b.y));
  return displays.toSorted((a, b) => shared(b) - shared(a))[0];
}
const { startApps: installed } = require("../../app/start-apps");
const keysHere = require("../../app/commands").closing;
if (keysHere) keysHere.platform = "win32";
installed.platform = "win32";
installed.asked = Date.now();
installed.load = () => Promise.resolve();
// ---------------------------------------------------------------- a person, a PC with two screens and Google
function random(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}
const W = 1000;
const enc = (o) =>
  "data:image/jpeg;base64," + Buffer.from(JSON.stringify(o)).toString("base64");
const dec = (u) => {
  try {
    return JSON.parse(
      Buffer.from(String(u).split(",").pop(), "base64").toString(),
    );
  } catch {
    return null;
  }
};
const inside = (f, x, y) =>
  x >= f.x && y >= f.y && x < f.x + f.width && y < f.y + f.height;
async function session(t, n, opt = {}) {
  const r = random(n * 7919 + 13);
  for (let i = 0; i < 6; i++) r();
  const chance = (p) => r() < p,
    between = (a, b) => a + r() * (b - a),
    pick = (...a) => a[Math.floor(r() * a.length)];
  const log = [];
  const say = (...a) =>
    log.push(Math.round(desk?.now ?? 0) + " " + a.join(" "));
  let desk, server;
  // ---- Google
  class Socket extends EventEmitter {
    constructor() {
      super();
      this.readyState = 0;
      server.connect(this);
    }
    send(text) {
      server.receive(this, JSON.parse(text));
    }
    close() {
      this.readyState = 3;
    }
  }
  desk = desktop(t, {
    Socket,
    gap: pick(8, 60, 200),
    mode: opt.mode ?? pick("never", "matters"),
  });
  let used = 0; // When anything was last used, Opensky's own input included.
  const uses = () => (used = desk.now);
  let acts = [],
    mark = null; // What Opensky sent, and when the person took over.
  const act = (what) => {
    acts.push([Math.round(desk.now), what]);
  };
  // The window that the requests are about: the browser, or an installed app.
  const site = opt.app ? "perplexity.exe" : "chrome.exe";
  installed.apps = opt.app
    ? [{ name: "Perplexity", id: "Perplexity!App" }]
    : [];
  installed.spawn = () => {
    desk.opened.push("perplexity");
    const child = new EventEmitter();
    child.unref = () => {};
    queueMicrotask(() => child.emit("spawn"));
    return child;
  };
  const wrong = {}; // Input that landed anywhere else.
  const lands = (what, w) => {
    if (w?.id !== site) {
      say("WRONG", what, w?.id);
      wrong[what] = (wrong[what] ?? 0) + 1;
    }
  };
  // With a hand on the mouse, it never stands quite still.
  if (opt.restless || opt.mouse) desk.finger = false;
  desk.idle = () => (opt.restless ? 0 : Math.floor((desk.now - used) / 1000));
  desk.trace = (ms, at) => say("    waits", Math.round(ms), at);
  const bounds = { x: 0, y: 0, width: W, height: W };
  const S = opt.screens ?? 2,
    anyScreen = Array.from({ length: S }, (_, i) => i + 1);
  desk.displays = anyScreen.map((id) => {
    const b = { ...bounds, x: (id - 1) * W };
    return { id, bounds: b, workArea: b };
  });
  desk.display = desk.displays[0];
  desk.toPixels = (rect) => rect;
  // ---- windows, the top one first
  const full = (d, border) => ({
    x: (d - 1) * W - border,
    y: -border,
    width: W + 2 * border,
    height: W + 2 * border,
  });
  const part = (d) => ({
    x: (d - 1) * W + 100,
    y: 80,
    width: 700,
    height: 700,
  });
  const border = pick(0, 0, 8);
  const some = (d) => (chance(0.6) ? full(d, border) : part(d));
  const windows = [];
  const add = (id, frame, more = {}) => {
    const w = { id, frame, v: 0, ...more };
    windows.unshift(w);
    return w;
  };
  const byId = (id) => windows.find((w) => w.id === id);
  const raise = (id) => {
    const w = byId(id);
    if (w) {
      windows.splice(windows.indexOf(w), 1);
      windows.unshift(w);
    }
  };
  const work = opt.work ?? pick(...anyScreen);
  add("mail", some(S === 2 ? 3 - work : pick(...anyScreen)));
  if (chance(0.5)) add("old.exe", some(pick(...anyScreen)));
  // The window they were in. A chat has a box for text, and Enter sends it.
  const home = opt.chat ? "claude.exe" : "powershell";
  const ps = add(home, some(work));
  const screenAt = (x) => Math.min(S, Math.max(1, Math.floor(x / W) + 1));
  desk.places = new Proxy({}, { get: (_, id) => byId(id)?.frame });
  desk.closed = { includes: (id) => !byId(id) && id !== "desktop" };
  desk.latest = null;
  Object.defineProperty(desk, "latest", { get: () => windows[0]?.id });
  let front = home;
  Object.defineProperty(desk, "front", {
    get: () => front,
    set: (id) => {
      front =
        id === "next" ? (byId(desk.back) ? desk.back : windows[0].id) : id;
      if (byId(front)) raise(front);
    },
  });
  Object.defineProperty(desk, "app", { get: () => front });
  const goes = (id) => {
    desk.turn = null;
    front = id;
    raise(id);
    desk.barFocused = false;
  };
  // ---- the browser
  const rel = (w, x, y, a, b) => ({
    x: Math.round(w.frame.x + x * w.frame.width),
    y: Math.round(w.frame.y + y * w.frame.height),
    width: Math.round(a * w.frame.width),
    height: Math.round(b * w.frame.height),
  });
  const parts = (w) => {
    if (!w.page) return [];
    // Over the edge of a screen, the box is on one side of it.
    if (opt.app)
      return opt.keeps === "half"
        ? [{ name: "ask", ...rel(w, 0.55, 0.5, 0.4, 0.08) }]
        : [{ name: "ask", ...rel(w, 0.2, 0.5, 0.6, 0.08) }];
    const list = [
      { name: "address", ...rel(w, 0.1, 0.045, 0.5, 0.03) },
      { name: "x", ...rel(w, 0.95, 0.01, 0.04, 0.025) },
    ];
    if (w.page === "video")
      list.push(
        { name: "player", ...rel(w, 0.02, 0.16, 0.6, 0.6) },
        { name: "caption", ...rel(w, 0.02, 0.78, 0.6, 0.04) },
      );
    if (w.page !== "blank") {
      list.push({
        name: "search",
        ...rel(w, w.wide ? 0.27 : 0.3, 0.1, w.wide ? 0.36 : 0.33, 0.035),
      });
      if (w.page === "results")
        list.push({ name: "video", ...rel(w, 0.2, 0.3, 0.3, 0.2) });
    }
    return list;
  };
  const pace = pick(150, 900, 2500); // Some videos hardly move.
  const showing = (w) => ({
    moves: w.page === "video" && !w.paused ? Math.floor(desk.now / pace) : 0,
    paused: !!w.paused,
    id: w.id,
    page: w.page,
    v: w.v,
    focus: w.focus,
    typed: w.typed,
    asked: w.asked,
    // An answer grows line by line, all over the window.
    lines: Math.floor((Math.min(desk.now, w.until ?? 0) - w.since) / 90) || 0,
    frame: w.frame,
    parts: parts(w),
  });
  desk.picture = ({ kind, arg }) => {
    const d = desk.api.shared();
    if (SHOW > 1) say("  picture", kind, d);
    const seen = [];
    for (const w of windows) {
      const x = Math.max(w.frame.x, (d - 1) * W),
        end = Math.min(w.frame.x + w.frame.width, d * W);
      if (end - x > 20) seen.push(showing(w));
    }
    if (kind === "zoom")
      return { image: enc({ d, seen }), frame: enc({ d, seen }) };
    return enc({ d, seen });
  };
  desk.patchMatches = (a, b, step, area) => {
    const ok = same(a, b, step, area);
    if (SHOW > 1)
      say(
        "  compare",
        step?.action,
        step?.x ?? "",
        ok,
        dec(a)?.seen.map((w) => w.id),
        dec(b)?.seen.map((w) => w.id),
        /([a-z-]+)\.js:(\d+)/
          .exec(
            Error()
              .stack.split("\n")
              .slice(2)
              .filter((l) => !/test/.test(l))
              .join(),
          )
          ?.slice(1)
          .join(":"),
      );
    return ok;
  };
  const same = (a, b, step, area) => {
    if (a === b) return true;
    const [p, q] = [dec(a), dec(b)];
    if (!p || !q || p.d !== q.d) return false;
    const at = (s, x, y) => s.seen.find((w) => inside(w.frame, x, y));
    const look = (w, name) =>
      JSON.stringify(
        w && [
          w.id,
          w.frame,
          w.page,
          name === "none" ? w.lines : 0,
          name === "any"
            ? [w.v, w.focus, w.typed]
            : [
                w.parts.find((o) => o.name === name),
                name === "video" ? null : [w.focus, w.typed],
                name === "player" ? w.moves : 0,
              ],
        ],
      );
    if (step?.x != null && step.w == null) {
      const x = (p.d - 1) * W + step.x,
        y = step.y;
      const [u, v] = [at(p, x, y), at(q, x, y)];
      const name = u?.parts.find((o) => inside(o, x, y))?.name;
      return look(u, name ?? "none") === look(v, name ?? "none");
    }
    // Before a key: one box, the title bar, or everything down to the window.
    if ((step?.action === "type" || step?.action === "press") && area) {
      const x = (p.d - 1) * W + area.x + area.w / 2,
        y = area.y + Math.min(area.h, 34) / 2;
      const upTo = (s) => {
        const i = s.seen.findIndex((w) => inside(w.frame, x, y));
        return i < 0
          ? null
          : s.seen
              .slice(0, i + 1)
              .filter((w, j) => j === i || w.frame.y < area.y + area.h);
      };
      const [u, v] = [upTo(p), upTo(q)];
      if (!u || !v) return false;
      const small = (l) => {
        const w = l.at(-1);
        return area.field
          ? [
              w.id,
              w.frame,
              w.page,
              w.parts.find((o) => inside(o, x, area.y + area.h / 2)),
              w.typed,
            ]
          : area.h <= 34
            ? [w.id, w.frame, w.page]
            : l;
      };
      return JSON.stringify(small(u)) === JSON.stringify(small(v));
    }
    return JSON.stringify(p.seen) === JSON.stringify(q.seen);
  };
  desk.movement = (step, area, box) => {
    let last,
      n = 0,
      lively = 0,
      rounds = 0,
      any = false;
    return (frame) => {
      if (last !== undefined && !same(last, frame, step, area)) any = true;
      last = frame;
      if (++n % 2 || n < 3) return undefined;
      rounds++;
      if (any) lively++;
      else return null;
      any = false;
      if (rounds - lively > 1) return null;
      if (lively < 3) return undefined;
      if (!area || !box)
        return { itself: true, spot: () => false, rest: () => true };
      const at = {
        action: "click",
        x: box.x + box.w / 2,
        y: box.y + box.h / 2,
      };
      return {
        itself: false,
        spot: (a, b) => same(a, b, at),
        rest: (a, b) => same(a, b, step, area),
      };
    };
  };
  // The program that reads the controls can still have to start.
  if (opt.cold) {
    let ready = false;
    desk.onWarm = () =>
      ready ? undefined : desk.wait(300, true).then(() => (ready = true));
    desk.onClose = () => (ready = false);
  }
  // They read the question first, and then click Allow.
  desk.onAnswer = async ({ step }, onClick) => {
    say("QUESTION", step.action, step.text);
    desk.questions = (desk.questions ?? 0) + 1;
    await desk.wait(between(600, 2500), true);
    opt.onAllow?.({ desk, step, byId, uses, goes, say });
    if (!chance(0.7)) return; // They can also say it.
    onClick(true);
    desk.clicks++;
    uses();
  };
  // The program that reads the controls can at least name the window.
  if (opt.sends) desk.snapshot = () => ({ window: front, controls: [] });
  desk.lag = () => between(20, slow);
  desk.focusLag = () => between(2, slow / 2);
  const slow = pick(60, 200, 500);
  let reads = 0;
  desk.focused = () => {
    reads++;
    if (chance(0.03)) return null;
    // The helper can say where the taskbar is, or nothing at all.
    if (front === "taskbar" && opt.taskbar === "seen")
      return {
        window: "taskbar",
        frame: { x: 0, y: W - 40, width: W, height: 40 },
        field: null,
      };
    const w = byId(front);
    if (!w) return null;
    const box = w.focus && parts(w).find((o) => o.name === w.focus);
    const field = box
      ? { id: w.id + box.name, ...box }
      : w.page
        ? { id: w.id + "page", ...rel(w, 0, 0.09, 1, 0.91) }
        : { id: w.id + "text", ...rel(w, 0, 0.05, 1, 0.95) };
    const named = !(opt.unnamed && w.page) && !chance(0.05);
    return { window: w.id, frame: w.frame, field: named ? field : null };
  };
  const soon = (max, fn, min = 0) => desk.later(between(min, max), fn);
  const pages = [];
  const loads = (w, page) => {
    pages.push(page);
    soon(
      900,
      () => {
        w.page = page;
        w.paused = false;
        w.focus = null;
        w.wide = false;
        w.typed = "";
        w.v++;
        soon(700, () => w.v++);
        soon(2500, () => w.v++);
      },
      100,
    );
  };
  const keeps = opt.taskbar ? "taskbar" : opt.keeps !== "half" && opt.keeps;
  const keeper = keeps === "nobody" ? null : keeps;
  const opens = (page) => {
    const late = pick(300, 1500, 6000);
    const d = opt.lands ?? pick(...anyScreen);
    soon(
      late,
      () => {
        let w = byId(site);
        const frame = some(d);
        // It can hang half over the edge between two screens.
        if (opt.keeps === "half") frame.x = (d < S ? d : d - 1) * W - 400;
        if (opt.keeps === "half") frame.width = 800;
        if (!w) w = add(site, frame);
        w.page = opt.app ? "ask" : "blank";
        if (opt.app) w.focus = "ask";
        w.v++;
        if (page !== "blank" && !opt.app) loads(w, page);
        // It can also stay behind the window in use, and only flash.
        if (opt.behind && byId(front)) {
          raise(front);
          return say("BROWSER behind", front);
        }
        // Windows can show the new window and leave the keyboard to the taskbar,
        // to the empty desktop, to a window that nobody sees, or to nobody.
        if (keeps) raise(site);
        desk.switchTo(keeps ? keeper : site);
        say("OPEN on screen", screenAt(w.frame.x + w.frame.width / 2), keeps);
      },
      200,
    );
  };
  const push = desk.opened.push.bind(desk.opened);
  desk.opened.push = (what) => {
    say("opens", what);
    opens(/youtube/.test(what) ? "youtube" : "blank");
    return push(what);
  };
  let keys = "";
  desk.driver.click = () => {
    const at = where;
    act("click");
    desk.clicks++;
    uses();
    const w = windows.find((o) => inside(o.frame, at.x, at.y));
    say("CLICK", at.x, at.y, w?.id);
    lands("click", w);
    if (!w) return;
    if (front !== w.id) goes(w.id);
    const hit = parts(w).find((o) => inside(o, at.x, at.y));
    if (!w.page) return;
    if (hit?.name === "video") return loads(w, "video");
    if (hit?.name === "x") return shut(w);
    if (hit?.name === "caption")
      return void soon(80, () => {
        w.focus = null;
        w.v++;
      });
    if (hit?.name === "player")
      return void soon(150, () => {
        w.paused = !w.paused;
        w.focus = null;
        w.v++;
      });
    const focus = hit ? hit.name : null;
    soon(120, () => {
      w.focus = focus;
      w.v++;
      if (focus === "search")
        soon(500, () => {
          w.wide = true;
          w.v++;
        });
    });
  };
  const shut = (w) =>
    soon(
      300,
      () => {
        if (!byId(w.id)) return;
        say("CLOSED", w.id);
        windows.splice(windows.indexOf(w), 1);
        closed.push(w.id);
        if (front !== w.id) return;
        if (keeps) desk.switchTo(keeper);
        else if (windows[0]) goes(windows[0].id);
      },
      20,
    );
  const closed = [];
  let where = { x: 0, y: 0 };
  desk.under = (at) =>
    windows.find((o) => inside(o.frame, at.x, at.y))?.id ?? null;
  desk.driver.type = (text) => {
    uses();
    act("type " + text);
    if (SHOW) say("TYPE", text, "reads", reads);
    const w = byId(front);
    lands("text", w);
    desk.sent.push([front, text]);
    if (w?.focus) {
      w.typed = (w.typed ?? "") + text;
      w.v++;
    } else (desk.stray ??= []).push([front, text]);
  };
  desk.driver.press = async (key) => {
    uses();
    act("press " + key);
    const w = byId(front);
    say("PRESS", key, front);
    lands("press", w);
    desk.sent.push([front, key]);
    if (key === "alt+f4") return shut(w);
    if (!w?.page) return;
    if (opt.app) {
      if (key !== "enter" || w.focus !== "ask" || !w.typed) return;
      return void soon(400, () => {
        Object.assign(w, { page: "answer", asked: w.typed, typed: "" });
        if (opt.grows)
          Object.assign(w, { since: desk.now, until: desk.now + opt.grows });
        w.v++;
      });
    }
    if (/^(primary|ctrl)\+w$/.test(key)) return shut(w);
    if (/^(k|space)$/.test(key) && !w.focus && w.page === "video")
      return void soon(150, () => {
        w.paused = !w.paused;
        w.v++;
      });
    if (/l$/.test(key) && key.length > 1 && key !== "enter") {
      w.focus = "address";
      w.typed = "";
      w.v++;
    } else if (key === "enter") {
      if (w.focus === "address" && /youtube/.test(w.typed)) loads(w, "youtube");
      else if (w.focus === "search" && w.typed) {
        w.query = w.typed;
        loads(w, "results");
      }
    }
  };
  desk.driver.scroll = () => uses();
  desk.driver.move = () => uses();
  // Where the click goes comes from the app itself.
  const inner = desk.driver.click;
  desk.driver.click = (place) => {
    where = place;
    return inner();
  };
  // ---- the AI. It only knows the last picture.
  const requests = opt.requests ?? [
    "Open YouTube",
    "Search for relaxing music",
    "Play the first video",
  ];
  const grouped = chance(0.6),
    direct = chance(0.6);
  const kindOf = (text) =>
    ["open", "search", "play", "pause", "close"].find((w) =>
      text.toLowerCase().startsWith(w),
    );
  const kinds = requests.map(kindOf),
    number = { open: 0, search: 1, play: 2, pause: 3, close: 4 };
  const shuts = pick("alt+f4", "primary+w", "x"),
    stops = pick("k", "space", "player");
  // What a request wants to be written in the app.
  const wanted = (request) =>
    ["CAC 40", "its competitors"].find((words) => request.includes(words));
  const met = (n) => {
    if (opt.app) {
      const w = byId(site),
        words = wanted(requests[n]);
      return words ? w?.page === "answer" && w.asked === words : !!w;
    }
    const k = number[kinds[n]];
    const w = byId("chrome.exe");
    return k === 4
      ? !w
      : k === 3
        ? !!w?.paused
        : k === 0
          ? w && ["youtube", "results", "video"].includes(w.page)
          : k === 1
            ? w &&
              ["results", "video"].includes(w.page) &&
              w.query === "relaxing music"
            : w?.page === "video";
  };
  let id = 0;
  const E = "none";
  // “Open Perplexity, write CAC 40 and send it”, in one request or in two.
  const planApp = (st) => {
    const pic = st.seen;
    const c = pic.seen.find((w) => w.page);
    const opens = /^open/i.test(requests[st.k]);
    const writes = wanted(requests[st.k]);
    const open = { action: "open", text: "perplexity", effect: E };
    const write = [
      { action: "type", text: writes, effect: E },
      { action: "press", text: "enter", effect: opt.sends ? "send" : E },
    ];
    if (c?.page === "answer" && (!writes || c.asked === writes))
      return { say: "Here is " + writes + "." };
    if (opens && !st.opened) {
      st.opened = true;
      // It can take the box for chosen already, and send everything at once.
      return { steps: writes && opt.eager ? [open, ...write] : [open] };
    }
    const o = c?.parts[0];
    const x = o && Math.round(o.x + o.width / 2 - (pic.d - 1) * W),
      y = o && Math.round(o.y + o.height / 2);
    const seen =
      o &&
      x > 0 &&
      x < W &&
      pic.seen.find((w) => inside(w.frame, x + (pic.d - 1) * W, y)) === c;
    if (!seen) {
      if (st.waits++ < 3) return { steps: [{ action: "wait", effect: E }] };
      if ((st.other ?? 0) < 2 * S) {
        st.other = (st.other ?? 0) + 1;
        const next = (pic.d % S) + 1;
        return S > 1
          ? { steps: [{ action: "screen", screen: next, effect: E }] }
          : { steps: [open] };
      }
      return { say: "I can’t find Perplexity." };
    }
    if (!writes) return { say: "Perplexity is open." };
    if (c.typed) return { steps: write.slice(1) };
    if (/Send only the rest/.test(st.told)) return { steps: write };
    if (opt.eager && !/click/i.test(st.told)) return { steps: write };
    return { steps: [{ action: "click", x, y, effect: E }, ...write] };
  };
  const plan = (st) => {
    const pic = st.seen;
    if (!pic) return { wait: true };
    if (opt.app) return planApp(st);
    const c = pic.seen.find((w) => w.page);
    if (/earlier request/.test(st.told)) st.habit = false;
    let k = number[kinds[st.k]];
    // It can slip back into what usually came next.
    if (st.habit && k === 0 && c && c.page !== "blank") {
      if (
        /earlier request/.test(st.told) ||
        (/earlier request/.test(st.asked ?? "") && !st.stubborn)
      )
        st.habit = false;
      else if (!st.opened) {
        st.opened = true;
        return { steps: [{ action: "open", text: "youtube", effect: E }] };
      } else if (c.page === "youtube") {
        st.old = true;
        k = 1;
      } else if (st.old) {
        if (c.page === "video") return { say: "Here is relaxing music." };
        k = 2;
      } else if (st.waits++ < 6)
        return { steps: [{ action: "wait", effect: E }] };
    }
    // Which box has the keyboard shows only in the window in front.
    const focus =
      c === pic.seen[0] && !/click the box/i.test(st.told) ? c?.focus : null;
    // Only what isn't covered can be clicked.
    const spot = (name) => {
      const o = c?.parts.find((q) => q.name === name);
      if (!o) return;
      const x = o.x + o.width / 2,
        y = o.y + o.height / 2;
      if (pic.seen.find((w) => inside(w.frame, x, y)) !== c) return;
      const sx = Math.round(x - (pic.d - 1) * W);
      return sx >= 0 && sx < W ? { x: sx, y: Math.round(y) } : undefined;
    };
    const look = () => {
      if (st.looks < 3 && st.opened) {
        st.looks++;
        return { steps: [{ action: "wait", effect: E }] };
      }
      if ((st.other ?? 0) < S - 1) {
        st.other = (st.other ?? 0) + 1;
        return {
          steps: [{ action: "screen", screen: (pic.d % S) + 1, effect: E }],
        };
      }
      st.other = 0;
      st.lost = (st.lost ?? 0) + 1;
      if (st.lost > 4) return { say: "I can’t find the browser." };
      if (k > 2) return { steps: [{ action: "wait", effect: E }] };
      if (!st.reopened) {
        st.reopened = st.opened = true;
        st.looks = 0;
        return {
          steps: [
            { action: "open", text: direct ? "youtube" : "chrome", effect: E },
          ],
        };
      }
      return { steps: [{ action: "wait", effect: E }] };
    };
    if (/window in use is on another display/.test(st.told)) st.far = true;
    const into = () => {
      const q = spot("caption") ?? spot("address");
      st.far = false;
      st.told = "";
      return { steps: [{ action: "click", ...q, effect: E }] };
    };
    if (
      k > 2 &&
      st.far &&
      c &&
      c !== undefined &&
      (spot("address") ?? spot("player")) &&
      !(k === 4 && shuts === "x")
    )
      return into();
    if (k === 4) {
      if (!c && st.far && !closed.length) return look();
      if (!c) {
        if (closed.length || (st.other ?? 0) >= S - 1)
          return { say: "It’s closed." };
        return look();
      }
      const at = spot("x");
      if ((shuts === "x" || c !== pic.seen[0]) && at)
        return { steps: [{ action: "click", ...at, effect: E }] };
      if (c !== pic.seen[0]) {
        const p = spot("address") ?? spot("player");
        return p ? { steps: [{ action: "click", ...p, effect: E }] } : look();
      }
      return {
        steps: [
          {
            action: "press",
            text: shuts === "x" ? "alt+f4" : shuts,
            effect: E,
          },
        ],
      };
    }
    if (k === 3) {
      if (!c) return look();
      if (c.paused) return { say: "It’s paused." };
      const at = spot("player");
      const by =
        stops === "player" && !/not sent|not done/i.test(st.told)
          ? "player"
          : stops === "player"
            ? "k"
            : stops;
      if (by === "player" && at)
        return { steps: [{ action: "click", ...at, effect: E }] };
      if (c !== pic.seen[0]) {
        const p = spot("x") && c.parts.find((o) => o.name === "address");
        const q = p && spot("address");
        return at
          ? { steps: [{ action: "click", ...at, effect: E }] }
          : q
            ? { steps: [{ action: "click", ...q, effect: E }] }
            : look();
      }
      return {
        steps: [
          { action: "press", text: by === "player" ? "k" : by, effect: E },
        ],
      };
    }
    if (k === 0) {
      if (c && c.page !== "blank") return { say: "YouTube is open." };
      // What an AI does by habit, before it has seen the browser.
      const habit = opt.address && [
        { action: "open", text: "browser", effect: E },
        { action: "press", text: "primary+l", effect: E },
        { action: "type", text: "https://www.youtube.com", effect: E },
        { action: "press", text: "enter", effect: E },
      ];
      const cuts = {
        together: [0, 4],
        then: [0, 1, 4],
        each: [0, 1, 2, 3, 4],
        keys: [1, 4],
      };
      const [from, to] = (cuts[opt.address] ?? []).slice(st.sent ?? 0);
      if (to) {
        st.sent = (st.sent ?? 0) + 1;
        st.opened = true;
        return { steps: habit.slice(from, to) };
      }
      if (!st.opened) {
        st.opened = true;
        return {
          steps: [
            { action: "open", text: direct ? "youtube" : "chrome", effect: E },
          ],
        };
      }
      if (!c) return look();
      if (direct) {
        if (st.waits++ < 6) return { steps: [{ action: "wait", effect: E }] };
      }
      if (c.typed && focus === "address")
        return { steps: [{ action: "press", text: "enter", effect: E }] };
      if (focus === "address")
        return {
          steps: [
            { action: "type", text: "youtube.com", effect: E },
            { action: "press", text: "enter", effect: E },
          ],
        };
      const at = spot("address");
      if (!at) return look();
      return {
        steps: [
          { action: "click", ...at, effect: E },
          { action: "type", text: "youtube.com", effect: E },
          { action: "press", text: "enter", effect: E },
        ],
      };
    }
    if (c?.page === "blank" && st.reopened) {
      if (direct) return { steps: [{ action: "wait", effect: E }] };
      const at = spot("address");
      if (at)
        return {
          steps: [
            { action: "click", ...at, effect: E },
            { action: "type", text: "youtube.com", effect: E },
            { action: "press", text: "enter", effect: E },
          ],
        };
    }
    // A covered browser comes back when it's opened again.
    if (
      c &&
      k > 0 &&
      !spot("address") &&
      !spot("search") &&
      !spot("video") &&
      !st.reopened
    ) {
      st.reopened = st.opened = true;
      return {
        steps: [
          { action: "open", text: direct ? "youtube" : "chrome", effect: E },
        ],
      };
    }
    if (k === 1 || (k === 2 && c?.page === "youtube")) {
      if (c?.page === "results") return { say: "Here is relaxing music." };
      if (!c || c.page === "blank") return look();
      if (focus === "search" && c.typed)
        return { steps: [{ action: "press", text: "enter", effect: E }] };
      if (focus === "search" && !grouped)
        return {
          steps: [{ action: "type", text: "relaxing music", effect: E }],
        };
      const at = spot("search");
      if (!at) return look();
      // It can take the box for chosen already, and just type.
      if (opt.eager && front === "taskbar" && !/click the box/i.test(st.told))
        return {
          steps: [
            { action: "type", text: "relaxing music", effect: E },
            { action: "press", text: "enter", effect: E },
          ],
        };
      const all = [
        { action: "click", ...at, effect: E },
        { action: "type", text: "relaxing music", effect: E },
        { action: "press", text: "enter", effect: E },
      ];
      return { steps: grouped ? all : all.slice(0, 1) };
    }
    if (c?.page === "video") return { say: "It’s playing." };
    const at = spot("video");
    if (!at) return look();
    return { steps: [{ action: "click", ...at, effect: E }] };
  };
  const state = { pic: null };
  let misled = false; // It heard about a browser, for an app that isn't one.
  server = {
    connect(ws) {
      this.ws = ws;
      desk.later(between(50, 400), () => {
        ws.readyState = 1;
        ws.emit("open");
      });
    },
    out(ws, m, ms = 30) {
      desk.later(
        ms,
        () => ws.readyState === 1 && ws.emit("message", JSON.stringify(m)),
      );
    },
    receive(ws, m) {
      if (m.setup) return this.out(ws, { setupComplete: {} }, 80);
      const video = m.realtimeInput?.video;
      if (video) {
        state.pic = dec("x," + video.data);
        return;
      }
      if (m.toolResponse) {
        state.told = m.toolResponse.functionResponses
          .map((f) => String(f.response.output))
          .join(" ");
        say("  result:", state.told.slice(0, 330));
        if (opt.app && /browser|YouTube/.test(state.told)) misled = true;
        return;
      }
      const turn = m.clientContent?.turns?.[0];
      if (turn) {
        for (const p of turn.parts) {
          if (p.inlineData) state.pic = dec("x," + p.inlineData.data);
          if (p.text) state.asked = p.text;
        }
        this.think(ws);
      }
    },
    think(ws) {
      const token = (state.token = {});
      state.seen = state.pic; // It answers to what it had when it began to think.
      desk.later(between(300, opt.think ?? 2500), () => {
        if (state.token !== token || ws.readyState !== 1 || state.k == null)
          return;
        const p = plan(state);
        if (p.wait) return this.think(ws);
        if (++state.turns > 30) {
          state.gaveUp = true;
          return this.out(ws, {
            serverContent: {
              outputTranscription: { text: "I stop." },
              turnComplete: true,
            },
          });
        }
        say(
          "AI sees screen",
          state.seen.d,
          "[" +
            state.seen.seen
              .map((w) => w.id + (w.page ? ":" + w.page : ""))
              .join(" ") +
            "]",
          p.say
            ? "says " + p.say
            : JSON.stringify(
                p.steps.map(({ action, x, y, text, screen }) =>
                  [action, x, y, text, screen]
                    .filter((v) => v != null)
                    .join(" "),
                ),
              ),
        );
        if (p.say)
          return this.out(ws, {
            serverContent: {
              outputTranscription: { text: p.say },
              turnComplete: true,
            },
          });
        this.out(ws, {
          toolCall: {
            functionCalls: [
              { id: "c" + ++id, name: "desktop", args: { steps: p.steps } },
            ],
          },
        });
        this.out(
          ws,
          { serverContent: { turnComplete: true } },
          between(35, 300),
        );
      });
    },
    hear(k) {
      const { ws } = this;
      Object.assign(state, {
        habit: k > 2 && chance(opt.habit ?? 0.5),
        stubborn: chance(0.5),
        asked: "",
        told: "",
        token: {},
        k: null,
        looks: 0,
        waits: 0,
        turns: 0,
        opened: false,
        other: 0,
        lost: 0,
        reopened: false,
        sent: 0,
      });
      const long = between(700, 2500);
      this.out(ws, { voiceActivity: { type: "ACTIVITY_START" } }, 200);
      desk.later(long, () => {
        say("SAID", requests[k]);
        state.k = k;
      });
      this.out(
        ws,
        {
          serverContent: {
            inputTranscription: { text: requests[k].slice(0, 5) },
          },
        },
        long - 100,
      );
      this.out(
        ws,
        {
          serverContent: { inputTranscription: { text: requests[k].slice(5) } },
        },
        long + 20,
      );
      this.out(ws, { voiceActivity: { type: "ACTIVITY_END" } }, long + 30);
      desk.later(long + 40, () => this.think(ws));
    },
  };
  // ---- run
  const flush = async () => {
    for (let i = 0; i < 5; i++) await new Promise(setImmediate);
  };
  const until = async (done, max) => {
    const end = desk.now + max;
    for (;;) {
      await flush();
      if (done()) return true;
      if (desk.now > end || !desk.step()) return false;
    }
  };
  const out = (what, k) => ({
    what: Object.keys(wrong).length
      ? "WRONG WINDOW " + Object.keys(wrong).sort()
      : what,
    k,
    log,
    desk,
  });
  // The person starts it: from the icon (the bar has the keyboard) or with a click on the microphone.
  desk.api.previous = chance(0.8) ? home : undefined;
  desk.back = home;
  desk.driver.focus = (id) => desk.switchTo(byId(id) ? id : windows[0].id);
  desk.barFocused = true;
  front = "bar";
  say(
    "START work on screen",
    work,
    "border",
    border,
    "front",
    home,
    JSON.stringify(ps.frame),
    "slow",
    Math.round(slow),
    "mode",
    desk.mode,
  );
  let failed;
  const first = desk.api.listen(true).catch((e) => (failed = e));
  if (!(await until(() => desk.api.voice || failed, 20000)))
    return out("never listened", 0);
  if (failed) return out("listen: " + failed.message, 0);
  await first;
  let quiet = false;
  const mic = () => {
    if (quiet) return;
    if (desk.api.voice) desk.audio(Buffer.alloc(640));
    desk.later(40, mic);
  };
  mic();
  // A window that closes by itself, such as the one that started the app, or one that comes forward.
  if (opt.pops ?? chance(0.35))
    desk.later(between(0, 15000), () => {
      const other = windows.find((w) => w.id !== front && !w.page);
      if (other && byId(front)) {
        say("BY ITSELF", other.id, "on screen", screenAt(other.frame.x + 400));
        desk.switchTo(other.id);
      }
    });
  for (let k = 0; k < requests.length; k++) {
    // They choose a window just before they speak, sometimes.
    await until(() => false, between(100, opt.soon ?? 4000));
    if (chance(opt.clicks ?? 0.3)) {
      const site = windows.find((w) => w.page);
      const w = pick(
        ...windows.filter(
          (w) =>
            !site ||
            w === site ||
            screenAt(w.frame.x + 400) !== screenAt(site.frame.x + 400),
        ),
      );
      say("PERSON clicks", w.id, "on screen", screenAt(w.frame.x + 400));
      desk.clicks++;
      uses();
      goes(w.id);
      desk.api.previous = w.id;
      await until(() => false, between(20, 900));
    }
    const before = desk.ended.length;
    const from = pages.length;
    server.hear(k);
    if (opt.hand === k)
      desk.later(between(2600, 5000), () => {
        say("PERSON clicks mail");
        // Windows counts no finger, but it hides the pointer for one.
        if (opt.finger) desk.finger = true;
        else desk.clicks++;
        uses();
        goes("mail");
        mark = { at: desk.now, n: acts.length, k };
      });
    const over = () =>
      desk.ended
        .slice(before)
        .find(
          (e) => !(e.kind === "missed" && !e.text) && e.text !== "Listening…",
        );
    if (!(await until(over, 150000))) return out("HANGS", k);
    const end = over();
    say("END", end.kind, end.title ?? "", String(end.text).slice(0, 130));
    if (mark?.k === k) {
      const late = acts.slice(mark.n);
      if (late.length) {
        say("LATE", JSON.stringify(late));
        return out(
          "KEPT GOING " +
            late.length +
            " after the click, first after " +
            (late[0][0] - mark.at > 400 ? "more than 0.4 s" : "0.4 s or less"),
          k,
        );
      }
      return out("obeyed: nothing sent after the click", k);
    }
    if (!["done", "reply"].includes(end.kind))
      return out(
        end.kind + ": " + String(end.text ?? end.title).slice(0, 110),
        k,
      );
    await until(() => false, 100);
    if (state.gaveUp) return out("AI gave up", k);
    if (kinds[k] === "open") {
      await until(() => false, 3500);
      if (pages.slice(from).includes("results"))
        return out("OLD REQUEST done again", k);
    }
    if (!met(k)) {
      await until(() => met(k), 6000);
      if (!met(k))
        return out(
          "not done although it says: " + String(end.text).slice(0, 60),
          k,
        );
    }
  }
  quiet = true;
  if (misled) return out("told about a browser", requests.length);
  if (desk.stray)
    return out(
      "typed in no box: " + JSON.stringify(desk.stray.slice(0, 2)),
      requests.length,
    );
  return out("ok", requests.length);
}
// One talk. Then the real clock is back.
async function play(t, n, opt) {
  try {
    return await session(t, n, opt);
  } finally {
    clock.now = null;
    t.mock.restoreAll();
  }
}
async function talks(t, opt, count) {
  const ends = {};
  const from = +FROM || (opt.from ?? 0);
  for (let n = from; n < (+TO || from + count); n++) {
    const { what, log } = await play(t, n, {
      ...opt,
      ...JSON.parse(OPT ?? "{}"),
    });
    (ends[what] ??= []).push(n);
    if (SHOW) t.diagnostic(log.join("\n"));
  }
  return ends;
}
const three = [
  "Open YouTube",
  "Search for relaxing music",
  "Play the first video",
];
// How many of these talks went well, and never a wrong window.
async function mostly(t, opt, count, share) {
  const ends = await talks(t, opt, count);
  const { ok = [], ...others } = ends;
  const all = ok.length + Object.values(others).flat().length;
  // A window that covers half a word still has to pause it.
  assert(ok.length >= share * all, JSON.stringify(others, null, 1));
  assert(!Object.keys(others).some((what) => /WRONG|OLD/.test(what)));
}
module.exports = { play, talks, mostly, three };
