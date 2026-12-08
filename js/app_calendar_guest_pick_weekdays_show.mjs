import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_pick_screen_start } from "./app_calendar_guest_pick_screen_start.mjs";
import { not } from "./not.mjs";
import { app_calendar_guest_days_open } from "./app_calendar_guest_days_open.mjs";
import { app_calendar_guest_weekday_closed_draw } from "./app_calendar_guest_weekday_closed_draw.mjs";
import { app_calendar_guest_pick_days_show } from "./app_calendar_guest_pick_days_show.mjs";
import { app_calendar_guest_weekday_button_draw } from "./app_calendar_guest_weekday_button_draw.mjs";
export function app_calendar_guest_pick_weekdays_show(pick, first_back) {
  arguments_assert(arguments, 2);
  ("The screen of weekdays: each open one a button to its dates, each closed one a line saying so. Back goes to first_back, the weekday-or-month screen - or, null when there is none, to before the first screen.");
  function weekdays_again() {
    app_calendar_guest_pick_weekdays_show(pick, first_back);
  }
  app_calendar_guest_pick_screen_start(
    pick,
    "Pick a day of the week:",
    first_back,
  );
  for (let weekday of pick.weekdays) {
    let b = app_calendar_guest_days_open(weekday.days);
    if (not(b)) {
      app_calendar_guest_weekday_closed_draw(pick.list, weekday.label);
      continue;
    }
    function weekday_pick() {
      app_calendar_guest_pick_days_show(pick, {
        label: weekday.label + "s",
        days: weekday.days,
        back: weekdays_again,
      });
    }
    app_calendar_guest_weekday_button_draw(
      pick.list,
      weekday.label,
      weekday_pick,
    );
  }
}
