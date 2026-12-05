import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_overlay } from "./app_g_overlay.mjs";
import { html_remove } from "./html_remove.mjs";
import { app_g_menu_frame } from "./app_g_menu_frame.mjs";
import { app_g_menu_delete_request } from "./app_g_menu_delete_request.mjs";
export function app_g_menu_delete_only(div_map) {
  arguments_assert(arguments, 1);
  ('the menu that opens when the player taps themselves, the same frame the main game\'s menu wears, holding the one choice this game has to offer there: asking for everything this phone has sent to be deleted (human 2026-12-05: "tapping on player should open menu (DRY with g) but only choice is delete data").');
  let overlay = app_g_overlay(div_map);
  function close() {
    html_remove(overlay);
  }
  let container = app_g_menu_frame(overlay, close);
  app_g_menu_delete_request(container);
}
