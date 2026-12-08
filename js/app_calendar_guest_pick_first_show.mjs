import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { app_calendar_guest_pick_weekdays_show } from "./app_calendar_guest_pick_weekdays_show.mjs";
import { app_calendar_guest_pick_months_show } from "./app_calendar_guest_pick_months_show.mjs";
import { app_calendar_guest_pick_screen_start } from "./app_calendar_guest_pick_screen_start.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_pick_first_show(pick) {
  arguments_assert(arguments, 1);
  ('WEEKDAY OR MONTH IS ITS OWN SCREEN (human, 2026-11-25: "should it be two buttons: I want to choose a day of the week / I want to choose a month?"), overriding the earlier rejection of "a first screen asking which way to browse": one choice per screen now outranks one press saved. With the open hours inside one month there is no month to pick, so the weekdays come at once, with no screen to go back to.');
  let b = greater_than(pick.months.length, 1);
  if (not(b)) {
    app_calendar_guest_pick_weekdays_show(pick, null);
    return;
  }
  function first_again() {
    app_calendar_guest_pick_first_show(pick);
  }
  function weekdays_show() {
    app_calendar_guest_pick_weekdays_show(pick, first_again);
  }
  function months_show() {
    app_calendar_guest_pick_months_show(pick, first_again);
  }
  ('Worded by the human (2026-11-25: "What day do you want to meet?").');
  app_calendar_guest_pick_screen_start(
    pick,
    "What day do you want to meet?",
    null,
  );
  app_shared_button_uncolored(
    pick.list,
    "Choose a day of the week",
    weekdays_show,
  );
  app_shared_button_uncolored(pick.list, "Choose a month", months_show);
}
