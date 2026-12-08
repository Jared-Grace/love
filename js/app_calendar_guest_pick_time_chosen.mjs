import { arguments_assert } from "./arguments_assert.mjs";
import { each } from "./each.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest_chosen_line_set } from "./app_calendar_guest_chosen_line_set.mjs";
import { text_combine } from "./text_combine.mjs";
import { app_shared_button_back_arrow } from "./app_shared_button_back_arrow.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_pick_time_chosen(
  pick,
  day,
  time,
  time_back,
) {
  arguments_assert(arguments, 4);
  ("A time is pressed: it is chosen and said large, Back becomes Change time (to time_back), and the last screen - how often, and Book - shows.");
  pick.final.chosen_set(time.slot);
  each([pick.list, pick.back_box], html_clear);
  app_calendar_guest_chosen_line_set(
    pick.chosen_line,
    "Chosen: " + day.label + ", " + time.label,
    true,
  );
  let left = app_shared_button_back_arrow();
  let text = text_combine(left, " Change time");
  app_shared_button_uncolored(pick.back_box, text, time_back);
  pick.final.show(day, time);
}
