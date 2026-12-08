import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_pick_screen_start } from "./app_calendar_guest_pick_screen_start.mjs";
import { not } from "./not.mjs";
import { app_calendar_guest_days_open } from "./app_calendar_guest_days_open.mjs";
import { app_calendar_guest_unavailable_show } from "./app_calendar_guest_unavailable_show.mjs";
import { app_calendar_guest_pick_days_show } from "./app_calendar_guest_pick_days_show.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_pick_months_show(pick, first_back) {
  arguments_assert(arguments, 2);
  ("The screen of months: each open one a button to its dates, each closed one a line saying so. Back goes to first_back, the weekday-or-month screen.");
  function months_again() {
    app_calendar_guest_pick_months_show(pick, first_back);
  }
  app_calendar_guest_pick_screen_start(pick, "Pick a month:", first_back);
  for (let month of pick.months) {
    let b = app_calendar_guest_days_open(month.days);
    if (not(b)) {
      app_calendar_guest_unavailable_show(pick.list, month.label + " is", "");
      continue;
    }
    function month_pick() {
      app_calendar_guest_pick_days_show(pick, {
        label: "in " + month.label,
        days: month.days,
        back: months_again,
      });
    }
    app_shared_button_uncolored(pick.list, month.label, month_pick);
  }
}
