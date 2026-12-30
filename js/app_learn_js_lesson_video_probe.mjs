import { playwright_chromium } from "./playwright_chromium.mjs";
import { app_learn_js_screens_seed_script } from "./app_learn_js_screens_seed_script.mjs";
export async function app_learn_js_lesson_video_probe(url_prefix, clicks) {
  "Opens the code app in a headless browser, at the size of a phone held upright, presses the buttons named in clicks one after another (each named by text it contains, separated by a bar), and reports what every screen shows and what can be pressed on it.";
  "It exists to learn what a recording of the lesson must click and type, before a recorder is written - so it reports and changes nothing.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let script = [
    "(() => {",
    "  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };",
    "  const buttons = [...document.querySelectorAll('button')].filter(seen).map(b => b.innerText.trim());",
    "  const inputs = [...document.querySelectorAll('input,textarea,[contenteditable=true]')].filter(seen).map(e => ({tag: e.tagName, type: e.type || null, value: e.value || null, placeholder: e.placeholder || null}));",
    "  return {url: location.href, text: document.body.innerText, buttons, inputs};",
    "})()",
  ].join("\n");
  let chromium = await playwright_chromium();
  let browser = await chromium.launch({
    headless: true,
    args: ["--disable-dev-shm-usage"],
  });
  let screens = [];
  try {
    let page = await browser.newPage({
      viewport: {
        width: 540,
        height: 960,
      },
    });
    let errors = [];
    function lambda(e) {
      let v = String(e);
      let r = errors.push(v);
      return r;
    }
    page.on("pageerror", lambda);
    await page.addInitScript(app_learn_js_screens_seed_script());
    await page.goto(url_prefix);
    await page.waitForTimeout(1500);
    let v2 = await page.evaluate(script);
    screens.push(v2);
    let presses = clicks.split("|");
    for (let press of presses) {
      let find = [
        "((press) => {",
        "  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };",
        "  const words = b => b.innerText.replace(/\\s+/g, ' ').trim();",
        "  const bare = b => words(b).replace(/^[^A-Za-z0-9]+/, '');",
        "  const all = [...document.querySelectorAll('button')].filter(seen);",
        "  const b = all.find(b => words(b) === press) || all.find(b => bare(b) === press) || all.find(b => words(b).includes(press));",
        "  if (!b) return false;",
        "  b.click();",
        "  return true;",
        "})(" + JSON.stringify(press) + ")",
      ].join("\n");
      let clicked = await page.evaluate(find);
      if (!clicked) {
        screens.push({ missing: press });
        break;
      }
      await page.waitForTimeout(1500);
      let v3 = await page.evaluate(script);
      v3.pressed = press;
      screens.push(v3);
    }
    screens.push({
      errors,
    });
  } finally {
    await browser.close();
  }
  return screens;
}
