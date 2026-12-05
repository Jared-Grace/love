import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_data_delete_request_button_with } from "./app_shared_data_delete_request_button_with.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
export function app_shared_data_delete_request_button(container) {
  arguments_assert(arguments, 1);
  ("the button that asks for everything this phone has sent to be deleted, drawn into a settings screen; the tick put on it afterwards is the whole of the answer (human 2026-11-29: a button that only sends the request).");
  ("One unit for every settings screen that offers it, so the words, the send and the tick afterwards are the same wherever a reader finds it, and a change to any of them reaches all of them.");
  let delete_button = app_shared_data_delete_request_button_with(
    container,
    app_shared_button_wide,
  );
  return delete_button;
}
