import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_pick_screen_start } from "./app_calendar_guest_pick_screen_start.mjs";
import { app_calendar_guest_pick_time_chosen } from "./app_calendar_guest_pick_time_chosen.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_pick_times_show(pick, day, day_back) {
  arguments_assert(arguments, 3);
  ("The screen of open times on day: each a button that chooses it. Back goes to day_back, the dates.");
  function times_again() {
    app_calendar_guest_pick_times_show(pick, day, day_back);
  }
  app_calendar_guest_pick_screen_start(
    pick,
    "Pick a time on " + day.label + ":",
    day_back,
  );
  for (let time of day.times) {
    function time_pick() {
      app_calendar_guest_pick_time_chosen(pick, day, time, times_again);
    }
    app_shared_button_uncolored(pick.list, time.label, time_pick);
  }
}
