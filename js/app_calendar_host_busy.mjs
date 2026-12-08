import { app_calendar_host_busy_screens } from "./app_calendar_host_busy_screens.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { calendar_minute_text } from "./calendar_minute_text.mjs";
export function app_calendar_host_busy(area, key, settings) {
  arguments_assert(arguments, 3);
  ('Times the host is busy on one date - an appointment, a trip - when no guest may book, though the weekly free hours say they are free (human, 2026-12-06: "host needs to be able to add items to their calendar - these items would make them unavailable at that time").');
  ('★ ONE QUESTION PER SCREEN, like the rest of the page (human, 2026-12-06: "should be like a wizard - only one step at a time like the rest of the ui"): the list, then the day, then the start, then the end, then a last look and Save. Each has Back at its top, to the screen before it.');
  ("A busy time is an openings_dated row with open false, which the free hours already leave out; it is saved and removed through the dated_save and dated_delete routes, keyed by its day and start minute. Meetings already booked in it stay booked.");
  let today = date_today_iso();
  function range_text(day, start_minute, end_minute) {
    let r =
      calendar_day_text(day) +
      " · " +
      calendar_minute_text(start_minute) +
      " – " +
      calendar_minute_text(end_minute);
    return r;
  }
  let list_show = app_calendar_host_busy_screens(
    area,
    today,
    settings,
    range_text,
    key,
  );
  list_show();
}
