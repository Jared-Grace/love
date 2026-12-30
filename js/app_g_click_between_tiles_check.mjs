import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_dev_local } from "./app_shared_url_dev_local.mjs";
import { app_g } from "./app_g.mjs";
import { playwright_test_url } from "./playwright_test_url.mjs";
import { list_add } from "./list_add.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
import { assert_message } from "./assert_message.mjs";
import { equal } from "./equal.mjs";
import { equal_not } from "./equal_not.mjs";
export async function app_g_click_between_tiles_check() {
  arguments_assert(arguments, 0);
  ("A tap pressed on one tile and let go on the next one still walks the player, and nothing is thrown.");
  ("This is what a tap during a walk is: the map slides under the finger between the press and the release, so the two land on different tiles and the browser hands the click to the whole map instead of to either of them. It is made here by sliding the map one tile between the press and the release, so it happens every time instead of now and then. Moving the pointer instead would not do: that starts dragging the tile's picture, and no click comes at all.");
  ("The last part is the thing as it was reported - taps while a walk is really going - and is only asked not to throw, because where that walk ends depends on when each tap lands.");
  let url = await app_shared_url_dev_local(app_g);
  let errors = [];
  let report = {};
  async function walk(page) {
    function on_error(error) {
      list_add(errors, String(error));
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
    ("one of the four sides may be water, so each is tried until the player has moved");
    let sides = [
      [1, 0],
      [-3, 0],
      [0, 2],
      [0, -2],
    ];
    report.moved = false;
    for (let [x, y] of sides) {
      await tap_between(x, y);
      await page.waitForTimeout(2500);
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
  console.log(JSON.stringify(report));
  ("the check is only about anything if the clicks really did miss every tile");
  let missed = report.clicks_on_a_tile.filter((on_tile) => equal(on_tile, false));
  assert_message(missed.length > 0, "no click landed between two tiles");
  list_empty_is_assert_json(errors, {
    hint: "a tap let go on a different tile than it was pressed on threw",
  });
  assert_message(report.moved, "a tap let go on the next tile walked nobody");
  return report;
}
