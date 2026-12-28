// A website opens in the person's browser by its name or its address, without
// typing. Typed text goes to whatever window has the keyboard, which can be a
// chat, and Enter would send it there.
const sites = {
  // People can also have these as an app with a longer name.
  chatgpt: ["ChatGPT", "https://chatgpt.com/", { app: true }],
  claude: ["Claude", "https://claude.ai/", { app: true }],
  perplexity: ["Perplexity", "https://www.perplexity.ai/", { app: true }],
  gemini: ["Gemini", "https://gemini.google.com/", { app: true }],
  // “Google” isn't Google Chrome, and “YouTube” isn't YouTube Music.
  google: ["Google", "https://www.google.com/"],
  youtube: ["YouTube", "https://www.youtube.com/"],
  gmail: ["Gmail", "https://mail.google.com/"],
  googledrive: ["Google Drive", "https://drive.google.com/"],
  googlemaps: ["Google Maps", "https://www.google.com/maps"],
  googlecalendar: ["Google Calendar", "https://calendar.google.com/"],
  wikipedia: ["Wikipedia", "https://www.wikipedia.org/"],
  linkedin: ["LinkedIn", "https://www.linkedin.com/"],
  github: ["GitHub", "https://github.com/"],
  facebook: ["Facebook", "https://www.facebook.com/"],
  instagram: ["Instagram", "https://www.instagram.com/"],
  netflix: ["Netflix", "https://www.netflix.com/"],
};
const bare = (host) => host.replace(/^www\./, "");
const known = new Map(
  Object.values(sites)
    .filter(([, url]) => new URL(url).pathname === "/")
    .map(([name, url]) => [bare(new URL(url).hostname), { name, url }]),
);
// “notes.md” is a file, even if “.md” also ends addresses.
const file =
  /\.(?:exe|msi|bat|cmd|ps1|lnk|txt|md|pdf|docx?|xlsx?|pptx?|csv|json|xml|html?|js|ts|py|sh|zip|rar|7z|png|jpe?g|gif|svg|webp|mp[34]|mov|wav|log|ini|local|localhost|internal|lan|home)$/;

// Only the name of the website. Without a path, a page that the AI reads can't
// make it pass anything on in a long address.
function website(text) {
  if (typeof text !== "string") return null;
  const match =
    /^(?:https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?\.){1,3}[a-z]{2,18})\/?$/.exec(
      text.trim().toLowerCase(),
    );
  const host = match?.[1];
  if (!host || host.length > 60 || file.test(host)) return null;
  return known.get(bare(host)) ?? { name: host, url: `https://${host}/` };
}
// Also with a path, which is for a browser and never for a chat.
const address = (text) =>
  !!website(text) ||
  /^(?:https?:\/\/|www\.)[^\s/]+\.[a-z]{2,18}(?:[/?#:]\S*)?$/i.test(
    String(text).trim(),
  );

// Matched against a Windows program name or a Mac bundle ID.
const browsers =
  /^(?:chrome|msedge|firefox|brave|opera|opera_gx|vivaldi|arc|zen|comet|dia|chromium|librewolf|waterfox|floorp|thorium|whale|browser|duckduckgo|iexplore|tor)\.exe$|^com\.(?:google\.chrome|microsoft\.edgemac|brave\.browser|apple\.safari|vivaldi\.vivaldi|operasoftware\.|duckduckgo\.)|^org\.(?:mozilla\.|chromium\.)|thebrowser|zen-browser|ai\.perplexity\.comet/i;
// Their large box looks like the one of a search page.
const assistants =
  /claude|anthropic|chatgpt|openai|perplexity|copilot|mistral|gemini/i;
let standard = null;
const isBrowser = (app) =>
  !!app?.id &&
  (browsers.test(app.id) ||
    (!!standard &&
      [app.id, app.file].some((n) => n?.toLowerCase() === standard)));
// The person's own browser can be one that nobody listed. By its file's name.
function defaultBrowser(name) {
  standard = name?.toLowerCase() || null;
}

// The box for an address, in this tab or a new one.
const toBar = (step) =>
  step?.action === "press" &&
  /^(?:(?:primary|ctrl|meta)\+[lt]|alt\+d)$/i.test(step.text ?? "");
const enter = (step) =>
  step?.action === "press" && step.text?.toLowerCase() === "enter";
const plain = (step) => !step?.effect || step.effect === "none";
const named = new Set(["chrome", "edge"]);

// What an AI wants to type is the address of a website, to go there. Open it
// directly, unless the address surely goes to a browser. `web` is what it did
// before in the same request, and `app` the program in front.
function direct(steps, { app = null, web = null } = {}) {
  const at = steps.findIndex(({ action }) => action === "type");
  const text = steps[at]?.text;
  const page = at >= 0 && website(text);
  if (!page || !plain(steps[at])) return steps;
  const sends = /[\r\n]\s*$/.test(text)
    ? at
    : enter(steps[at + 1])
      ? at + 1
      : 0;
  // It's a message or a form, and the person hears about that first.
  if (sends && !plain(steps[sends])) return steps;
  let first = at;
  while (
    first &&
    (steps[first - 1].action === "wait" || toBar(steps[first - 1]))
  )
    first--;
  const bar = steps.slice(first, at).some(toBar);
  const opened = steps[first - 1]?.action === "open" && steps[first - 1].text;
  // They asked for that browser. Its window has to be there before any text.
  if (named.has(opened) || (!opened && web?.named)) return steps;
  const open = () => [
    ...steps.slice(0, first),
    { action: "open", text: page.name, effect: "none" },
    ...steps.slice((sends || at) + 1),
  ];
  if (opened === "browser") return (first--, open());
  if (first && steps[first - 1].action === "click") {
    // A click into the box, the address, and Enter.
    if (!sends || !(isBrowser(app) || assistants.test(app?.id ?? "")))
      return steps;
    return (first--, open());
  }
  if (first) return steps;
  if (web?.opened) return open();
  if (bar || web?.bar) return isBrowser(app) ? steps : open();
  if (!sends) return steps;
  return isBrowser(app) || assistants.test(app?.id ?? "") ? open() : steps;
}

// What the AI did in this request that says where its next text belongs.
// `app` is there if this opens an installed app: its name, and the window that
// was in front before. People can have Perplexity as an app, and that's no
// browser.
function follow(web, step, forWindows, app = null) {
  if (step.action === "open") {
    if (app) return { app };
    if (step.text === "browser" || website(step.text) || siteOf(step.text))
      return { opened: true };
    return named.has(step.text) ? { opened: true, named: true } : null;
  }
  // From here on, it chose the window itself.
  if (step.action.includes("click")) return null;
  if (step.action !== "press") return web;
  if (toBar(step)) return { ...web, bar: true };
  return forWindows(step.text) ? null : web;
}
// “Perplexity.exe” belongs to “Perplexity – Ask Anything”.
const same = (name, program) => {
  const [a, b] = [name, program].map(
    (text) => text?.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.[0],
  );
  return !!a && a === b;
};
const siteOf = (name) =>
  Object.values(sites).some(([known]) => known === name) || null;
// Whether this text or key was meant for a browser, and another program has the
// keyboard. Null means that nobody can say which program that is. The answer is
// “app” if it was meant for an installed app, and the window from before that
// still has the keyboard.
function astray(web, step, app, window) {
  if (!web || !app) return false;
  if (web.app)
    return (
      ["type", "press"].includes(step.action) &&
      window === web.app.from &&
      !same(web.app.name, app.name) &&
      "app"
    );
  if (isBrowser(app)) return false;
  if (web.opened) return step.action === "type" || step.action === "press";
  return web.bar && step.action === "type" && address(step.text);
}
module.exports = {
  sites,
  website,
  address,
  isBrowser,
  defaultBrowser,
  direct,
  follow,
  astray,
};
