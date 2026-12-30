import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_npc_cross_set } from "./app_g_npc_cross_set.mjs";
import { app_shared_game_npc_cross_get } from "./app_shared_game_npc_cross_get.mjs";
import { each } from "./each.mjs";
import { g_icon_cross_baptized } from "./g_icon_cross_baptized.mjs";
import { html_remove } from "./html_remove.mjs";
import { list_filter_object_includes } from "./list_filter_object_includes.mjs";
import { null_is } from "./null_is.mjs";
import { not } from "./not.mjs";
export function app_g_day_believers_before_mark(div_map, npcs) {
  arguments_assert(arguments, 2);
  ("as a day begins, everybody who already believed is given the BLUE cross in place of the green one. people are baptized the same day they believe, so whoever believed before today has been baptized already.");
  ("that leaves green meaning one thing for the whole day: believed today, and waiting to be gathered. with both in green, the player walked up to somebody who could never be gathered and could not see why.");
  let believers = list_filter_object_includes(npcs, {
    christian: true,
  });
  function mark(npc) {
    let green = app_shared_game_npc_cross_get(npc);
    let b = null_is(green);
    if (not(b)) {
      html_remove(green);
    }
    let blue = g_icon_cross_baptized(div_map, npc);
    app_g_npc_cross_set(npc, blue);
  }
  each(believers, mark);
}
