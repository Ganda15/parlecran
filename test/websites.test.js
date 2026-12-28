const test = require("node:test");
const assert = require("node:assert/strict");
const websites = require("../app/websites");
const { website, address, isBrowser, direct, follow, astray } = websites;
const { StartApps, startApps } = require("../app/start-apps");
const { local, validate } = require("../app/commands");

const chrome = { id: "chrome.exe" };
const claude = { id: "claude.exe" };
const editor = { id: "notepad.exe" };
const press = (text, effect = "none") => ({ action: "press", text, effect });
const type = (text, effect = "none") => ({ action: "type", text, effect });
const open = (text) => ({ action: "open", text, effect: "none" });
const click = { action: "click", x: 5, y: 5, effect: "none" };
const wait = { action: "wait", effect: "none" };
const bar = press("primary+l");
const enter = press("enter");
const youtube = open("YouTube");

test("a website is only its name, never a path, a file or a script", () => {
  for (const text of [
    "youtube.com",
    "www.youtube.com",
    "https://www.YouTube.com/",
    " http://youtube.com ",
  ])
    assert.deepEqual(website(text), {
      name: "YouTube",
      url: "https://www.youtube.com/",
    });
  assert.equal(website("example.co.uk").url, "https://example.co.uk/");
  for (const text of [
    "https://example.com/?q=secret",
    "example.com/secret",
    "https://user:pass@example.com",
    "sam@example.com",
    "example.com:8080",
    "a.b.c.d.example.com",
    "x".repeat(70) + ".com",
    "localhost",
    "router.local",
    "192.168.1.1",
    "file:///etc/passwd",
    "javascript:alert(1)",
    "chrome.exe",
    "notes.md",
    "C:\\a.com",
    "/tmp",
    "relaxing music",
    "",
    null,
  ])
    assert.equal(website(text), null, text);
  assert.equal(address("https://www.youtube.com/results?q=a"), true);
  assert.equal(address("www.youtube.com/a"), true);
  assert.equal(address("see youtube.com"), false);
});

test("open takes a website by name or address, on this computer only", async (t) => {
  const before = { ...startApps };
  t.after(() => Object.assign(startApps, before));
  const names = ["Google Chrome", "YouTube Music", "Paint.NET", "Claude"];
  Object.assign(startApps, {
    platform: "win32",
    asked: Date.now(),
    apps: names.map((name) => ({ name, id: name })),
  });
  for (const [text, name] of [
    ["YouTube", "YouTube"],
    ["youtube.com", "YouTube"],
    ["https://www.google.com", "Google"],
    ["google", "Google"],
    ["Google Agenda", "Google Calendar"],
    ["Wikipédia", "Wikipedia"],
    ["example.com", "example.com"],
    // An app of this PC comes first.
    ["paint.net", "Paint.NET"],
    ["claude", "Claude"],
    ["YouTube Music", "YouTube Music"],
  ]) {
    const [step] = validate([open(text)]) ?? [];
    assert.equal(step.text, name, text);
    // The name it was given finds the same thing again.
    assert(startApps.find(step.text), text);
  }
  assert.equal(startApps.find("google").url, "https://www.google.com/");
  for (const text of ["https://example.com/a?b=c", "file:///etc", "notes.txt"])
    assert.throws(() => validate([open(text)]), /Unsupported app/, text);
  // Said by the person, it needs no AI at all.
  assert.deepEqual(local("open google", "en", "win32"), {
    action: "open",
    text: "Google",
  });
  assert.deepEqual(local("ouvre youtube", "fr", "win32"), {
    action: "open",
    text: "YouTube",
  });
  assert.equal(new StartApps({ platform: "linux" }).find("youtube"), null);
});

test("an address that would be typed into another app opens directly", () => {
  const all = (steps, state) => direct(steps, state);
  for (const app of [claude, editor, null]) {
    assert.deepEqual(all([bar, type("youtube.com"), enter], { app }), [
      youtube,
    ]);
    assert.deepEqual(
      all([press("ctrl+t"), wait, type("youtube.com\n")], { app }),
      [youtube],
    );
    // The key and the text can come in two calls.
    const web = follow(null, bar, () => false);
    assert.deepEqual(all([type("youtube.com")], { app, web }), [youtube]);
  }
  // What comes after it stays.
  assert.deepEqual(
    all([open("browser"), bar, type("youtube.com"), enter, wait], {
      app: chrome,
    }),
    [youtube, wait],
  );
  // The box of an assistant looks like the one of a search page.
  for (const app of [claude, chrome])
    for (const steps of [
      [click, type("youtube.com"), enter],
      [type("youtube.com"), enter],
    ])
      assert.deepEqual(all(steps, { app }), [youtube]);
});

test("text that isn't meant to go to a website stays as it is", () => {
  for (const [steps, state] of [
    // The browser is there, and its address bar has the keyboard.
    [[bar, type("youtube.com"), enter], { app: chrome }],
    // They asked for this browser.
    [[open("chrome"), bar, type("youtube.com"), enter], { app: claude }],
    [
      [bar, type("youtube.com"), enter],
      { app: claude, web: follow(null, open("chrome"), () => false) },
    ],
    // A message, which the person is asked about.
    [[click, type("youtube.com"), press("enter", "send")], { app: claude }],
    [[type("youtube.com"), press("enter", "send")], { app: chrome }],
    // Notes, a list, a search, or only words.
    [[type("youtube.com"), enter], { app: editor }],
    [[type("youtube.com")], { app: claude }],
    [[bar, type("relaxing music"), enter], { app: claude }],
    [[open("notes"), type("youtube.com"), enter], { app: claude }],
    [[click], { app: claude }],
    [[wait], {}],
  ])
    assert.equal(direct(steps, state), steps, JSON.stringify([steps, state]));
});

test("what was meant for the browser never goes to another app", () => {
  const forWindows = (keys) => /^(?:alt\+tab|escape|super.*)$/.test(keys);
  const after = (...steps) =>
    steps.reduce((web, step) => follow(web, step, forWindows), null);
  const opened = after(open("browser"));
  for (const step of [
    type("music"),
    enter,
    press("alt+f4"),
    press("primary+w"),
  ]) {
    assert.equal(astray(opened, step, claude), true, step.text);
    assert.equal(astray(opened, step, chrome), false);
    // Nobody can say which app it is, as on Linux.
    assert.equal(astray(opened, step, null), false);
  }
  assert.equal(astray(after(open("YouTube")), enter, claude), true);
  assert.equal(astray(after(open("example.com")), enter, claude), true);
  // It chose another window since then.
  for (const step of [click, press("alt+tab"), open("notes")])
    assert.equal(
      astray(after(open("browser"), step), type("a"), claude),
      false,
    );
  // In Word, the same key moves text to the left. Only an address is strange.
  assert.equal(astray(after(bar), type("Dear Sam"), editor), false);
  assert.equal(astray(after(bar), type("https://a.com/b"), editor), true);
  assert.equal(astray(null, type("https://a.com/b"), editor), false);
});

test("text for an installed app doesn't wait for a browser", () => {
  const never = () => false;
  const here = { id: "Perplexity.exe", name: "Perplexity" };
  // As a website, it belongs in a browser.
  const site = follow(null, open("Perplexity"), never);
  assert.equal(astray(site, type("CAC 40"), here, "new"), true);
  // As an app, it belongs in any window but the one from before.
  const app = { name: "Perplexity – Ask Anything", from: "old" };
  const opened = follow(null, open("Perplexity"), never, app);
  for (const step of [type("CAC 40"), enter]) {
    assert.equal(astray(opened, step, here, "new"), false);
    assert.equal(astray(opened, step, claude, "old"), "app");
    // It was open already, and it came back.
    assert.equal(astray(opened, step, here, "old"), false);
    // Once it clicked, it chose the window itself.
    const clicked = follow(opened, click, never);
    assert.equal(astray(clicked, step, claude, "old"), false);
  }
  const waited = follow(opened, wait, never);
  assert.equal(astray(waited, type("CAC 40"), claude, "old"), "app");
});

test("the person's own browser counts, even if nobody listed it", (t) => {
  t.after(() => websites.defaultBrowser(null));
  const own = { id: "Someone.exe" };
  assert.equal(isBrowser(own), false);
  websites.defaultBrowser("someone.exe");
  assert.equal(isBrowser(own), true);
  for (const id of [
    "msedge.exe",
    "firefox.exe",
    "com.apple.Safari",
    "com.google.Chrome",
  ])
    assert.equal(isBrowser({ id }), true, id);
  for (const id of ["claude.exe", "explorer.exe", "searchhost.exe", "code.exe"])
    assert.equal(isBrowser({ id }), false, id);
  assert.equal(isBrowser(null), false);
});

test("the AI is told to open websites, never to type their address", (t) => {
  const here = process.platform;
  const read = (platform) => {
    Object.defineProperty(process, "platform", { value: platform });
    const file = require.resolve("../app/commands");
    const kept = require.cache[file];
    delete require.cache[file];
    try {
      return require(file).openHint;
    } finally {
      require.cache[file] = kept;
      Object.defineProperty(process, "platform", { value: here });
    }
  };
  for (const platform of ["win32", "darwin"]) {
    assert.match(read(platform), /use open with its name or address/);
    assert.doesNotMatch(read(platform), /press primary\+l/);
  }
  assert.match(read("linux"), /press primary\+l/);
});
