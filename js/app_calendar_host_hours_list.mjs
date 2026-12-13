import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { calendar_host_schedule_current } from "./calendar_host_schedule_current.mjs";
import { greater_than } from "./greater_than.mjs";
import { html_div } from "./html_div.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { calendar_openings_week_text } from "./calendar_openings_week_text.mjs";
import { app_calendar_host_hours_grid } from "./app_calendar_host_hours_grid.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_calendar_host_hours_move } from "./app_calendar_host_hours_move.mjs";
import { app_calendar_host_hours_remove } from "./app_calendar_host_hours_remove.mjs";
import { equal } from "./equal.mjs";
import { app_calendar_host_hours_away_meetings } from "./app_calendar_host_hours_away_meetings.mjs";
import { app_calendar_host_hours_day } from "./app_calendar_host_hours_day.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export async function app_calendar_host_hours_list(hours) {
  arguments_assert(arguments, 1);
  ("The first screen of the free hours step: the set in force now, then every set starting later, each with Change, and Change date and Remove on the later ones; hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  let today = hours.today;
  let settings = hours.settings;
  let field = app_calendar_host_busy_screen(
    "Your free hours",
    null,
    hours.area,
  );
  let about = html_div_text(
    field,
    "Each set of hours starts on a date and lasts until the next set starts. Pick No hours for a time you are away.",
  );
  app_shared_text_deemphasized(about);
  ("The set in force is changed under the day it started, so changing it never makes a new set or moves a date; only a set still to come can be moved.");
  let now = calendar_host_schedule_current(settings, today);
  function later(s) {
    let r = greater_than(s.from_day, today);
    return r;
  }
  let v = settings.schedules.filter(later);
  let sets = [now].concat(v);
  for (let s of sets) {
    let row = html_div(field);
    let day_text = calendar_day_text(s.from_day);
    let when = later(s) ? "From " + day_text : "Now (since " + day_text + ")";
    html_div_text(row, when + " · " + calendar_openings_week_text(s.openings));
    function edit() {
      app_calendar_host_hours_grid(hours, s.from_day, s.openings);
    }
    app_shared_button_uncolored(row, "Change", edit);
    if (later(s)) {
      function move_show() {
        app_calendar_host_hours_move(hours, s.from_day, s.openings);
      }
      app_shared_button_uncolored(row, "Change date", move_show);
      async function remove() {
        await app_calendar_host_hours_remove(hours, s.from_day);
      }
      app_shared_button_uncolored(row, "Remove", remove);
    }
    if (equal(s.openings.length, 0)) {
      let away_box = html_div(row);
      await app_calendar_host_hours_away_meetings(hours, s.from_day, away_box);
    }
  }
  function day_show() {
    app_calendar_host_hours_day(hours);
  }
  app_shared_button_green(field, "Change hours from a date", day_show);
}
