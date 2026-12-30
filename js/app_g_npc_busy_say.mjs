import { arguments_assert } from "./arguments_assert.mjs";
import { g_busy } from "./g_busy.mjs";
import { app_g_npc_says } from "./app_g_npc_says.mjs";
import { app_g_button_conversation_end } from "./app_g_button_conversation_end.mjs";
export function app_g_npc_busy_say(npc, overlay, overlay_close) {
  arguments_assert(arguments, 3);
  ("a person the day has not chosen says, kindly, that they cannot talk now, and the player says goodbye.");
  let npc_says = g_busy();
  app_g_npc_says(npc, overlay, npc_says);
  app_g_button_conversation_end(overlay, overlay_close);
}
