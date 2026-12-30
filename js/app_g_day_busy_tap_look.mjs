import { arguments_assert } from "./arguments_assert.mjs";
import { app_g } from "./app_g.mjs";
import { app_shared_url_dev_local } from "./app_shared_url_dev_local.mjs";
import { list_add } from "./list_add.mjs";
import { playwright_test_url } from "./playwright_test_url.mjs";
import { text_combine } from "./text_combine.mjs";
export async function app_g_day_busy_tap_look(hash) {
  arguments_assert(arguments, 1);
  ("On one screen of the game, in a fresh browser: walk up to the nearest person who already believed before the page was opened, without having prayed, and answer what the screen then says and how many crosses of each colour are on the map.");
  ("A new game has no believers in it, so the four people nearest the player are made believers as the save is read back - the same field a finished conversation writes.");
  let errors = [];
  let report = {
    hash,
    errors,
  };
  let base = await app_shared_url_dev_local(app_g);
  async function look(page) {
    function on_error(error) {
      let item = String(error);
      list_add(errors, item);
    }
    page.on("pageerror", on_error);
    let player = page.locator('img[style*="pulseGlow"]').first();
    await player.waitFor();
    ("long enough for the new game to have been saved");
    await page.waitForTimeout(6000);
    await page.addInitScript(
      "(() => { let parse = JSON.parse; JSON.parse = function (...a) { let g = parse.apply(this, a); if (g && g.player && Array.isArray(g.npcs)) { let p = g.player; let far = n => Math.abs(n.x - p.x) + Math.abs(n.y - p.y); let near = [...g.npcs].sort((a, b) => far(a) - far(b)).slice(0, 4); near.forEach(n => { n.christian = true; }); window.look_game = g; window.look_person = near[0]; } return g; }; })()",
    );
    let url = text_combine(base, hash);
    ("by way of an empty page, because only the end of the address differs and the browser would otherwise not open it afresh");
    await page.goto("about:blank");
    await page.goto(url);
    await player.waitFor();
    await page.waitForTimeout(8000);
    report.crosses = await page.evaluate(
      "(() => { let c = {}; document.querySelectorAll('[class*=\"ri-cross\"], i, svg').forEach(e => { if (e.getBoundingClientRect().width) { let k = getComputedStyle(e).color; c[k] = (c[k] || 0) + 1; } }); return c; })()",
    );
    ("one green cross more than there are people is right: the game keeps one off the screen to get the icon letters loaded early");
    let away = await page.evaluate(
      "({ x: window.look_person.x - window.look_game.player.x, y: window.look_person.y - window.look_game.player.y, name: window.look_person.name })",
    );
    report.person = away;
    let box = await player.boundingBox();
    let x = box.x + box.width / 2 + away.x * box.width;
    let y = box.y + box.height / 2 + away.y * box.height;
    report.words_before = await page.locator("body").innerText();
    await page.mouse.click(x, y);
    await page.waitForTimeout(6000);
    report.words = await page.locator("body").innerText();
    report.view = await page.evaluate("window.look_game.view");
  }
  await playwright_test_url(base, look);
  return report;
}
