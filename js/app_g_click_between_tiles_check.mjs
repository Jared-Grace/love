import { json_to } from "./json_to.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_g } from "./app_g.mjs";
import { app_g_bless } from "./app_g_bless.mjs";
import { app_g_hero } from "./app_g_hero.mjs";
import { app_shared_game_click_between_tiles } from "./app_shared_game_click_between_tiles.mjs";
import { app_shared_url_dev_local } from "./app_shared_url_dev_local.mjs";
import { assert_message } from "./assert_message.mjs";
import { bless_hash_street } from "./bless_hash_street.mjs";
import { each } from "./each.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
import { list_map_unordered_async } from "./list_map_unordered_async.mjs";
import { text_combine } from "./text_combine.mjs";
export async function app_g_click_between_tiles_check() {
  arguments_assert(arguments, 0);
  ("A tap pressed on one tile and let go on the next one still walks the player, and nothing is thrown - in every game that finds the tapped tile the shared way, and on the day page where it was first seen to throw.");
  let g = await app_shared_url_dev_local(app_g);
  let day = text_combine(g, "day_baptisms_collect");
  ("the praying game is opened past the prayer at its door, which would otherwise be standing over the whole map");
  let bless_url = await app_shared_url_dev_local(app_g_bless);
  let street = bless_hash_street();
  let bless = text_combine(bless_url, street);
  let hero = await app_shared_url_dev_local(app_g_hero);
  let urls = [g, day, bless, hero];
  let reports = await list_map_unordered_async(
    urls,
    app_shared_game_click_between_tiles,
  );
  let json = json_to(reports);
  console.log(json);
  function report_check(report) {
    "this is only about anything if a click really did miss every tile";
    let missed = report.clicks_on_a_tile.includes(false);
    assert_message(missed, "no click landed between two tiles");
    list_empty_is_assert_json(report.errors, {
      hint: "a tap let go on a different tile than it was pressed on threw",
    });
    assert_message(report.moved, "a tap let go on the next tile walked nobody");
  }
  each(reports, report_check);
  return reports;
}
