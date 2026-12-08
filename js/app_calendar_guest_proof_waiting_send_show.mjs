import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { window_open } from "./window_open.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
export function app_calendar_guest_proof_waiting_send_show({
  top_draw,
  copy_show,
  confirm_first,
  screen,
  app_name,
  proof,
  sent_key,
  waiting_show,
  code_draw,
  code_copy,
  messenger,
}) {
  arguments_assert(arguments, 1);
  top_draw(copy_show, confirm_first);
  html_div_text(screen, "Send the code to me on " + app_name + ":");
  function send_then_wait() {
    window_open(proof.send_url);
    storage_local_set(app_calendar, sent_key, proof.code);
    waiting_show();
  }
  app_shared_button_green(
    screen,
    "Send code to me on " + app_name,
    send_then_wait,
  );
  code_draw("1.2em");
  app_shared_button_uncolored(screen, "Copy code again", code_copy);
  let sent_from = messenger
    ? "Send it from the Facebook profile you want me to reach you on."
    : "Send it from the WhatsApp number you want me to reach you on.";
  let from_line = html_div_text(screen, sent_from);
  app_shared_text_deemphasized(from_line);
}
