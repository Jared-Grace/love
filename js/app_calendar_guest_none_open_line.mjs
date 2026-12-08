import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_calendar_guest_none_open_line(step, slots, booking_window) {
  arguments_assert(arguments, 3);
  ('A host with no open time says so at the top of the first screen (human, 2026-11-25: "on the main page, it should say if completely booked/no dates available"), so nobody presses Book only to learn it there. Confirming an app still works: the guest is ready when times open.');
  let b = equal(slots.length, 0);
  if (not(b)) {
    return;
  }
  let none_line = html_div_text(
    step,
    "No times are open in the next " +
      booking_window.days_ahead +
      " days - all booked or closed. Please check back later.",
  );
  html_style_assign(none_line, {
    "font-weight": "bold",
    "margin-bottom": "0.6em",
  });
}
