import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_back_draw(box, on_back) {
  arguments_assert(arguments, 2);
  ("Back wears the words and arrow every app's way out wears (human, 2026-11-25: \"can Back button be DRY with other back buttons? same emoji?\"), kept in the calendar's plain button dress so it sits like the buttons beside it.");
  ('BACK IS AT THE TOP of every screen (human, 2026-11-26: "Back should be at the top of all step by step UI\'s for consistency?"), so it is found in one place whatever the screen holds. Callers draw it first.');
  let text = app_shared_button_back_text();
  app_shared_button_uncolored(box, text, on_back);
}
