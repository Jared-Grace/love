import { arguments_assert } from "./arguments_assert.mjs";
import { app_g } from "./app_g.mjs";
import { app_shared_url_dev_local } from "./app_shared_url_dev_local.mjs";
import { assert_message } from "./assert_message.mjs";
import { equal } from "./equal.mjs";
import { json_to } from "./json_to.mjs";
import { list_add } from "./list_add.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
import { not } from "./not.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
import { text_combine } from "./text_combine.mjs";
export async function app_g_day_gather_prayer_check() {
  arguments_assert(arguments, 0);
  ("Plays the end of a day in a fresh browser, with real taps, and checks that praying while gathering helps without holding the player back: the prayer is offered, gold leads to a waiting believer, the player may still walk elsewhere, a believer the prayer did not name is still gathered, and following the gold gathers the one it did.");
  ("The dev build is what is played, so it has to be built first.");
  let errors = [];
  let report = {
    prayers: [],
    steps: [],
    errors,
  };
  let base = await app_shared_url_dev_local(app_g);
  let url = text_combine(base, "day_baptisms_collect");
  async function play(page) {
    function on_error(error) {
      let item = String(error);
      list_add(errors, item);
    }
    page.on("pageerror", on_error);
    page.setDefaultTimeout(10000);
    ("the game keeps its day and its save where a page cannot reach them, so each is noted as it is first put away");
    await page.addInitScript(
      "for (let name of ['app_g_day_state', 'app_g_game_save_get']) { Object.defineProperty(Object.prototype, name, { configurable: true, enumerable: false, set(value) { window['look_' + name] = value; Object.defineProperty(this, name, { value, writable: true, enumerable: true, configurable: true }); } }); }",
    );
    await page.goto(url);
    let player = page.locator('img[style*="pulseGlow"]').first();
    await player.waitFor();
    async function look() {
      let now = await page.evaluate(
        "(() => { let d = window.look_app_g_day_state; let g = Object.values(window.look_app_g_game_save_get || {})[0]; if (!d || !d.talkable || !g) { return null; } let at = p => p && { x: p.x, y: p.y }; return { player: at(g.player), target: at(d.target), gold: at(d.guide_coords), talkable: d.talkable.length, converts: d.converts.map(at), followers: d.followers.length, dove: document.body.innerText.includes('Holy Spirit is leading') }; })()",
      );
      return now;
    }
    async function settled() {
      ("nothing about the day has changed for a second and a half: a walk is taken tile by tile, and the map slides after it");
      let before = null;
      let same_count = 0;
      for (let i = 0; i < 100; i++) {
        let now = await look();
        let box = await player.boundingBox();
        let json = json_to({
          now,
          box,
        });
        same_count = now && equal(json, before) ? same_count + 1 : 0;
        if (equal(same_count, 5)) {
          return now;
        }
        before = json;
        await page.waitForTimeout(300);
      }
      throw new Error("the game never settled");
    }
    async function tap(to) {
      let now = await look();
      let box = await player.boundingBox();
      let x = box.x + box.width / 2 + (to.x - now.player.x) * box.width;
      let y = box.y + box.height / 2 + (to.y - now.player.y) * box.height;
      await page.mouse.click(x, y);
      let after = await settled();
      return after;
    }
    async function pray() {
      let now = await look();
      await tap(now.player);
      report.screen = await page.locator("body").innerText();
      report.now = await look();
      report.box = await player.boundingBox();
      report.under = await page.evaluate(
        "(b => { let e = document.elementsFromPoint(b.x + b.width / 2, b.y + b.height / 2); return e.slice(0, 5).map(x => x.outerHTML.slice(0, 160)); })(document.querySelector('img[style*=\"pulseGlow\"]').getBoundingClientRect())",
      );
      await page.getByText("🙏 Pray", { exact: true }).click();
      let words = page.getByText(/amen/i);
      await words.first().waitFor();
      let prayer = words.last();
      let said = await prayer.innerText();
      list_add(report.prayers, said);
      await prayer.click();
      let after = await settled();
      return after;
    }
    async function follow(done) {
      let now = await look();
      for (let i = 0; i < 30 && not(done(now)); i++) {
        assert_message(now.gold, "the gold went out before it had led anywhere");
        now = await tap(now.gold);
        let { player: at, gold } = now;
        list_add(report.steps, json_to([at, gold]));
      }
      assert_message(done(now), "the gold never led there");
      return now;
    }
    ("the map goes on settling after the player is first drawn, and a tap before that is not heard");
    await page.waitForTimeout(8000);
    await settled();
    await pray();
    let gathering = await follow((now) => equal(now.talkable, 0));
    report.gathering = gathering;
    assert_message(
      equal(gathering.converts.length, 2),
      "two believers should be waiting once the last person has believed",
    );
    assert_message(
      not(gathering.target),
      "nobody should be named before the player prays",
    );
    let led = await pray();
    report.led = led;
    assert_message(led.gold, "praying while gathering must light the way");
    let named = led.target;
    let named_waits = led.converts.some(
      (c) => equal(c.x, named.x) && equal(c.y, named.y),
    );
    assert_message(named_waits, "the prayer must name a waiting believer");
    ("some of these may be water or built on, so each is tried until the player has moved");
    let sides = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
      [2, 0],
      [-2, 0],
      [0, 2],
      [0, -2],
    ];
    ("a tap on a person talks to them instead of walking, and one off the edge of the map is nothing at all");
    async function open_is(to) {
      let open = await page.evaluate(
        "(to => { let g = Object.values(window.look_app_g_game_save_get)[0]; let same = p => p.x === to.x && p.y === to.y; return g.coordinates.some(same) && !g.npcs.some(same) && !same(g.player); })(" +
          json_to(to) +
          ")",
      );
      return open;
    }
    report.wandered = false;
    for (let [x, y] of sides) {
      let from = await look();
      let to = {
        x: from.player.x + x,
        y: from.player.y + y,
      };
      let on_gold = equal(to.x, from.gold.x) && equal(to.y, from.gold.y);
      let open = await open_is(to);
      if (on_gold || not(open)) {
        continue;
      }
      let after = await tap(to);
      assert_message(not(after.dove), "a step off the gold was refused");
      let moved = not(equal(json_to(after.player), json_to(from.player)));
      if (moved) {
        report.wandered = true;
        break;
      }
    }
    assert_message(report.wandered, "no step off the gold was taken");
    ("the way to the OTHER believer is found by pointing the gold at them for the walk only; it points back at the one the prayer named before the tap that matters");
    await page.evaluate(
      "(() => { let d = window.look_app_g_day_state; window.look_named = d.target; window.look_other = d.converts.find(c => c !== d.target); d.target = window.look_other; })()",
    );
    let other = await page.evaluate(
      "({ x: window.look_other.x, y: window.look_other.y })",
    );
    let here = await look();
    let beside = {
      x: here.player.x,
      y: here.player.y,
    };
    ("tapping where the player stands opens the menu, so the first gold is asked for by a step to the side");
    for (let [x, y] of sides) {
      let to = {
        x: beside.x + x,
        y: beside.y + y,
      };
      let open = await open_is(to);
      if (not(open)) {
        continue;
      }
      let after = await tap(to);
      let moved = not(equal(json_to(after.player), json_to(beside)));
      if (moved) {
        break;
      }
    }
    let near = await follow(
      (now) =>
        now.gold && equal(now.gold.x, other.x) && equal(now.gold.y, other.y),
    );
    assert_message(
      equal(near.converts.length, 2),
      "nobody should be gathered before the tap being checked",
    );
    await page.evaluate(
      "(() => { window.look_app_g_day_state.target = window.look_named; })()",
    );
    let other_gathered = await tap(other);
    report.other_gathered = other_gathered;
    assert_message(
      equal(other_gathered.converts.length, 1),
      "a believer the prayer did not name must still be gathered",
    );
    assert_message(
      other_gathered.target && other_gathered.gold,
      "the gold must stay with the believer the prayer named",
    );
    let all = await follow((now) => equal(now.converts.length, 0));
    report.all = all;
    assert_message(
      equal(all.followers, 3) && not(all.target) && not(all.gold),
      "gathering the last one must end the leading",
    );
    let water = await pray();
    report.water = water;
    assert_message(water.gold, "with everybody gathered the prayer leads on");
  }
  try {
    await playwright_test_blank(play);
  } finally {
    let json = json_to(report);
    console.log(json);
  }
  list_empty_is_assert_json(errors, {
    hint: "the page threw while the day was played",
  });
  return report;
}
