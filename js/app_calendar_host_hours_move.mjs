import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { app_calendar_host_hours_day_read } from "./app_calendar_host_hours_day_read.mjs";
import { equal } from "./equal.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_calendar_host_hours_save } from "./app_calendar_host_hours_save.mjs";
import { equal_not } from "./equal_not.mjs";
import { app_calendar_host_hours_delete } from "./app_calendar_host_hours_delete.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_hours_move(hours, from_day, openings) {
  arguments_assert(arguments, 3);
  ('Moves a set of hours that has not started yet to another day, today or later, keeping its hours (human, 2026-12-11: "the start dates should be editable? ... or maybe past ones" are not). A set that has started keeps its date, because moving it would only change days already gone or would be a new set. hours is as ',
    fn_name("app_calendar_host_hours"),
    " builds it.");
  ("The set is saved under the new day before the old one is taken away, so a failure between the two leaves the hours twice rather than nowhere, and the host is told which.");
  let today = hours.today;
  let field = app_calendar_host_busy_screen(
    "Move to what day?",
    hours.list_show,
    hours.area,
  );
  let input = app_shared_input_date(field, "Day");
  app_shared_input_style(input);
  html_value_set(input, from_day);
  let problem = app_calendar_host_busy_problem_line(field);
  async function move_press() {
    let day = app_calendar_host_hours_day_read(input, problem, today);
    if (equal(day, null)) {
      return;
    }
    if (equal(day, from_day)) {
      hours.list_show();
      return;
    }
    function starts_then(s) {
      let r = equal(s.from_day, day);
      return r;
    }
    let taken = hours.settings.schedules.some(starts_then);
    if (taken) {
      html_text_content_set(problem, "A set of hours already starts that day.");
      return;
    }
    async function schedule_move() {
      let told = await app_calendar_host_hours_save(hours, day, openings);
      if (equal_not(told, "Saved.")) {
        return told;
      }
      let ok = await app_calendar_host_hours_delete(hours, from_day);
      let r2 = ok
        ? "Moved."
        : "Saved on the new day, but the old day is still there. Remove it.";
      return r2;
    }
    await app_shared_toast_saving(schedule_move);
    hours.list_show();
  }
  app_shared_button_green(field, "Move", move_press);
}
