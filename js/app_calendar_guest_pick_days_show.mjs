import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_pick_screen_start } from "./app_calendar_guest_pick_screen_start.mjs";
import { equal } from "./equal.mjs";
import { app_calendar_guest_unavailable_show } from "./app_calendar_guest_unavailable_show.mjs";
import { app_calendar_guest_pick_times_show } from "./app_calendar_guest_pick_times_show.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_pick_days_show(pick, group) {
  arguments_assert(arguments, 2);
  ("The screen of dates in group ({label, days, back}): each open one a button to its times, each full one a line saying so.");
  function days_again() {
    app_calendar_guest_pick_days_show(pick, group);
  }
  app_calendar_guest_pick_screen_start(
    pick,
    "Pick a date - " + group.label + ":",
    group.back,
  );
  for (let day of group.days) {
    if (equal(day.times.length, 0)) {
      app_calendar_guest_unavailable_show(pick.list, day.label + " is", "");
      continue;
    }
    function day_pick() {
      app_calendar_guest_pick_times_show(pick, day, days_again);
    }
    app_shared_button_uncolored(pick.list, day.label, day_pick);
  }
}
