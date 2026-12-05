import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_menu_container } from "./app_g_menu_container.mjs";
import { app_g_container_text } from "./app_g_container_text.mjs";
import { app_g_button_back } from "./app_g_button_back.mjs";
export function app_g_menu_frame(overlay, close) {
  arguments_assert(arguments, 2);
  ("the top of the tap-yourself menu: the heading card asking what the player would like to do, and the way back out. Every game that opens a menu by tapping the player opens it through this, so the question and the way out read the same in each, and only the choices under them differ.");
  let container = app_g_menu_container(overlay);
  app_g_container_text(container, "What would you like to do?");
  app_g_button_back(container, close);
  return container;
}
