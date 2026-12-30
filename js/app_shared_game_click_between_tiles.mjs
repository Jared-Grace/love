import { arguments_assert } from "./arguments_assert.mjs";
import { playwright_test_url } from "./playwright_test_url.mjs";
import { list_add } from "./list_add.mjs";
import { equal_not } from "./equal_not.mjs";
export async function app_shared_game_click_between_tiles(url) {
  arguments_assert(arguments, 1);
  ("On one game's page: what happens to a tap pressed on one tile and let go on the next one. Answers what was thrown, whether the player walked, and whether each click was handed to a tile.");
  ("This is what a tap during a walk is: the map slides under the finger between the press and the release, so the two land on different tiles and the browser hands the click to the whole map instead of to either of them. It is made here by sliding the map one tile between the press and the release, so it happens every time instead of now and then. Moving the pointer instead would not do: that starts dragging the tile's picture, and no click comes at all.");
  ("The last part is the thing as it was reported - taps while a walk is really going - and is only asked not to throw, because where that walk ends depends on when each tap lands.");
  let errors = [];
  let report = {
    url,
  };
  async function walk(page) {
    function on_error(error) {
      let item = String(error);
      list_add(errors, item);
    }
    function on_console(message) {
      let text = message.text();
      if (text.includes("unhandled") || text.includes("TypeError")) {
        list_add(errors, text);
      }
    }
    page.on("pageerror", on_error);
    page.on("console", on_console);
    let player = page.locator('img[style*="pulseGlow"]').first();
    await player.waitFor();
    ("the map goes on settling after the player is first drawn");
    await page.waitForTimeout(8000);
    await page.evaluate(
      "window.click_targets = []; document.addEventListener('click', e => window.click_targets.push(e.target.classList.contains('tile')), true)",
    );
    async function place() {
      let style = await player.getAttribute("style");
      return style;
    }
    async function tap_between(tiles_x, tiles_y) {
      let box = await player.boundingBox();
      let x = box.x + box.width / 2 + tiles_x * box.width;
      let y = box.y + box.height / 2 + tiles_y * box.height;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.evaluate(
        "(() => { let e = document.querySelector('img[style*=\"pulseGlow\"]'); let width = e.getBoundingClientRect().width; while (e && !(e.scrollWidth > e.clientWidth && getComputedStyle(e).overflowX !== 'visible')) { e = e.parentElement; } e = e || document.scrollingElement; let before = e.scrollLeft; e.scrollTo({ left: before + width, behavior: 'instant' }); if (e.scrollLeft === before) { e.scrollTo({ left: before - width, behavior: 'instant' }); } })()",
      );
      await page.mouse.up();
    }
    let before = await place();
    ("some of these may be water, or road shut to people on foot, so each is tried until the player has moved. The map slides one tile left under the finger, so each lands one tile to the right of where it is written");
    let sides = [
      [1, 0],
      [-1, -2],
      [-3, 0],
      [-1, 2],
    ];
    report.moved = false;
    for (let [x, y] of sides) {
      await tap_between(x, y);
      await page.waitForTimeout(4000);
      let after = await place();
      if (equal_not(before, after)) {
        report.moved = true;
        break;
      }
    }
    for (let [x, y] of sides) {
      await tap_between(x, y);
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(3000);
    report.clicks_on_a_tile = await page.evaluate("window.click_targets");
  }
  await playwright_test_url(url, walk);
  report.errors = errors;
  return report;
}
