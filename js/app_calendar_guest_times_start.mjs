import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_slots_by_month } from "./calendar_slots_by_month.mjs";
import { calendar_days_by_weekday } from "./calendar_days_by_weekday.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div } from "./html_div.mjs";
import { app_calendar_guest_book_final_make } from "./app_calendar_guest_book_final_make.mjs";
import { app_calendar_guest_pick_first_show } from "./app_calendar_guest_pick_first_show.mjs";
export function app_calendar_guest_times_start({
  step,
  free,
  back_button,
  booking_window,
  times_back,
  proof,
  key,
  slug,
  zone,
  host,
  on_booked,
}) {
  arguments_assert(arguments, 1);
  html_clear(step);
  let slots = free.body.slots;
  if (equal(slots.length, 0)) {
    back_button(step);
    html_div_text(
      step,
      "No open hours in the next " + booking_window.days_ahead + " days.",
    );
    return;
  }
  ("A time is picked in steps: first a day of the week or, when the open hours reach into more than one month, a month; then a date; then a time. Each step has a Back button to the one before.");
  ("Rejected: month only (a guest free only on Saturdays must open every date to find them); weekday only (a guest planning a set week thinks in dates).");
  let now_iso = new Date().toISOString();
  let months = calendar_slots_by_month(
    slots,
    now_iso,
    booking_window.notice_hours,
    booking_window.days_ahead,
  );
  let weekdays = calendar_days_by_weekday(months);
  ('The prompt and its buttons sit in one field, spaced off from what follows like the host\'s fields (human: "Pick a day of the week and its buttons should look like a group").');
  let pick_field = app_shared_field(step);
  ("back_box holds this screen's Back, above its prompt, as every screen has it at the top.");
  let back_box = html_div(pick_field);
  let chosen_line = html_div_text(pick_field, "");
  ('No scroll box: each screen holds one short list, and a box scrolling inside the page hid where one choice ended and the next began (human, 2026-11-25: "container below with scroll but it includes pick month - this isn\'t correct?").');
  let list = html_div(pick_field);
  ("pick is what every screen of picking a time shares; nothing in it is written again, so each screen may be its own function. What changes as the guest goes - the time chosen, how often, a problem ringed - is held by final.");
  let pick = {
    list,
    back_box,
    chosen_line,
    final: app_calendar_guest_book_final_make({
      step,
      pick_field,
      proof,
      slug,
      zone,
      key,
      host,
      on_booked,
    }),
    times_back,
    months,
    weekdays,
  };
  app_calendar_guest_pick_first_show(pick);
}
