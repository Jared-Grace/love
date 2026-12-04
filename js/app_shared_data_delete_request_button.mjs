import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_data_delete_request_text } from "./app_shared_data_delete_request_text.mjs";
import { app_shared_data_delete_request_send } from "./app_shared_data_delete_request_send.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { text_combine } from "./text_combine.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
export function app_shared_data_delete_request_button(container) {
  arguments_assert(arguments, 1);
  ("the button that asks for everything this phone has sent to be deleted, drawn into a settings screen; the tick put on it afterwards is the whole of the answer (human 2026-11-29: a button that only sends the request).");
  ("One unit for every settings screen that offers it, so the words, the send and the tick afterwards are the same wherever a reader finds it, and a change to any of them reaches all of them.");
  let delete_text = app_shared_data_delete_request_text();
  let delete_button = null;
  async function delete_request() {
    await app_shared_data_delete_request_send();
    let left = emoji_check();
    let sent_text = text_combine(left, delete_text);
    html_text_set(delete_button, sent_text);
  }
  delete_button = app_shared_button_wide(
    container,
    delete_text,
    delete_request,
  );
  return delete_button;
}
