import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_data_delete_request_button_with } from "./app_shared_data_delete_request_button_with.mjs";
import { app_g_button_uncolored } from "./app_g_button_uncolored.mjs";
export function app_g_menu_delete_request(container) {
  arguments_assert(arguments, 1);
  ('the button in the tap-yourself menu that asks for everything this phone has sent to be deleted, in the menu\'s own look of button (human 2026-12-05: "for g: add to menu (tapping player)").');
  let button = app_shared_data_delete_request_button_with(
    container,
    app_g_button_uncolored,
  );
  return button;
}
