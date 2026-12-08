import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_calendar_guest_proof_waiting_warning_draw } from "./app_calendar_guest_proof_waiting_warning_draw.mjs";
export function app_calendar_guest_proof_waiting_top_draw(go, first, screen) {
  arguments_assert(arguments, 3);
  html_clear(screen);
  let text = app_shared_button_back_text();
  app_shared_button_uncolored(screen, text, go);
  app_calendar_guest_proof_waiting_warning_draw(
    first + ". Then you can pick a time for our meeting.",
    "",
    screen,
  );
}
