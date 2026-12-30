import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_day_talkable_is } from "./app_g_day_talkable_is.mjs";
import { app_g_overlay } from "./app_g_overlay.mjs";
import { app_g_npc_busy_say } from "./app_g_npc_busy_say.mjs";
import { html_remove } from "./html_remove.mjs";
export function app_g_day_busy_tap_if(div_map, npc) {
  arguments_assert(arguments, 2);
  ("tapping somebody who is not one of today's people: they say they are busy straight away, and true is handed back so the tap goes no further. false for everybody in the ordinary game, where no day has chosen anyone.");
  ("this is asked BEFORE whether the player has prayed or studied. asked after, the player was sent away to pray for a conversation, came back having prayed, and was then told no - by somebody who was always going to say no.");
  ("nothing is written into the saved game, because there is no conversation to come back to. saved, it would reopen without its day as a real conversation nobody had prayed for.");
  let talkable = app_g_day_talkable_is(npc);
  if (talkable) {
    return false;
  }
  let overlay = app_g_overlay(div_map);
  function overlay_close() {
    html_remove(overlay);
  }
  app_g_npc_busy_say(npc, overlay, overlay_close);
  return true;
}
