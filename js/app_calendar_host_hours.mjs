import { arguments_assert } from "./arguments_assert.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { date_week_sunday } from "./date_week_sunday.mjs";
import { week_dates } from "./week_dates.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { subtract } from "./subtract.mjs";
import { divide } from "./divide.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { calendar_host_openings_current } from "./calendar_host_openings_current.mjs";
import { greater_than } from "./greater_than.mjs";
import { html_div } from "./html_div.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { calendar_openings_to_ranges } from "./calendar_openings_to_ranges.mjs";
import { calendar_ranges_to_openings } from "./calendar_ranges_to_openings.mjs";
import { week_calendar } from "./week_calendar.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
export function app_calendar_host_hours(area, key, settings) {
  arguments_assert(arguments, 3);
  ("The host's weekly free hours, as sets that each start on a date and run until the next one starts (human, 2026-12-11: \"available hours has an effective/starting date ... then date c, no available hours because travelling\"). One question per screen, like the busy times: the list of sets, a set's grid, or the date a new set starts.");
  ("Changing the set in force now saves it as starting today, so days before today keep the hours they had; a set starting later is saved under its own date. A set with no hours closes every day from its date until the next set.");
  let today = date_today_iso();
  let sunday_iso = date_week_sunday(today);
  let dates = week_dates(sunday_iso);
  function set_put(from_day, openings) {
    function other(s) {
      let b2 = equal(s.from_day, from_day);
      let r = not(b2);
      return r;
    }
    function by_start(a, b) {
      let r2 = less_than(a.from_day, b.from_day) ? -1 : 1;
      return r2;
    }
    settings.schedules = settings.schedules
      .filter(other)
      .concat([
        {
          from_day,
          openings,
        },
      ])
      .sort(by_start);
  }
  async function save(from_day, openings) {
    let saved = await calendar_api_call(
      "POST",
      "schedule_save",
      {
        from_day,
        openings,
      },
      key,
    );
    if (saved.body.ok) {
      set_put(from_day, openings);
    }
    let told = saved.body.ok
      ? "Saved."
      : equal(saved.body.reason, "no_host")
        ? "Save your booking link name in About you first."
        : "Could not save. Try again.";
    return told;
  }
  function hours_text(openings) {
    let minutes = 0;
    for (let opening of openings) {
      minutes = subtract(minutes + opening.end_minute, opening.start_minute);
    }
    if (equal(minutes, 0)) {
      let r3 = "No hours";
      return r3;
    }
    let hours = divide(minutes, 60);
    let r4 = hours + (equal(hours, 1) ? " hour" : " hours") + " a week";
    return r4;
  }
  function list_show() {
    let field = app_calendar_host_busy_screen("Your free hours", null, area);
    let about = html_div_text(
      field,
      "Each set of hours starts on a date and lasts until the next set starts. Pick No hours for a time you are away.",
    );
    app_shared_text_deemphasized(about);
    let now = {
      from_day: today,
      openings: calendar_host_openings_current(settings, today),
    };
    function later(s) {
      let r5 = greater_than(s.from_day, today);
      return r5;
    }
    let v = settings.schedules.filter(later);
    let sets = [now].concat(v);
    for (let s of sets) {
      let row = html_div(field);
      let when = equal(s.from_day, today)
        ? "Now"
        : "From " + calendar_day_text(s.from_day);
      html_div_text(row, when + " · " + hours_text(s.openings));
      function edit() {
        grid_show(s.from_day, s.openings);
      }
      app_shared_button_uncolored(row, "Change", edit);
      if (later(s)) {
        async function remove() {
          async function schedule_remove() {
            let removed = await calendar_api_call(
              "POST",
              "schedule_delete",
              {
                from_day: s.from_day,
              },
              key,
            );
            if (not(removed.body.ok)) {
              let r6 = "Could not remove. Try again.";
              return r6;
            }
            function other(t) {
              let b3 = equal(t.from_day, s.from_day);
              let r7 = not(b3);
              return r7;
            }
            settings.schedules = settings.schedules.filter(other);
            let r8 = "Removed.";
            return r8;
          }
          await app_shared_toast_saving(schedule_remove);
          list_show();
        }
        app_shared_button_uncolored(row, "Remove", remove);
      }
    }
    app_shared_button_green(field, "Change hours from a date", day_show);
  }
  function grid_show(from_day, openings) {
    let title = equal(from_day, today)
      ? "Your hours now"
      : "Your hours from " + calendar_day_text(from_day);
    let field = app_calendar_host_busy_screen(title, list_show, area);
    let holder = html_div(field);
    let initial = calendar_openings_to_ranges(openings, dates);
    async function changed(ranges) {
      let openings2 = calendar_ranges_to_openings(ranges, dates);
      async function hours_save() {
        let r9 = await save(from_day, openings2);
        return r9;
      }
      await app_shared_toast_saving(hours_save);
    }
    week_calendar(holder, dates, initial, changed, true);
  }
  function day_show() {
    let field = app_calendar_host_busy_screen(
      "From what day?",
      list_show,
      area,
    );
    let input = app_shared_input_date(field, "Day");
    app_shared_input_style(input);
    let problem = app_calendar_host_busy_problem_line(field);
    function day_read() {
      let day = html_value_get(input);
      if (not(day)) {
        html_text_content_set(problem, "Pick a day first.");
        let r10 = null;
        return r10;
      }
      if (less_than(day, today)) {
        html_text_content_set(problem, "Pick today or a day after it.");
        let r11 = null;
        return r11;
      }
      return day;
    }
    function hours_choose() {
      let day = day_read();
      if (equal(day, null)) {
        return;
      }
      let current = calendar_host_openings_current(settings, day);
      grid_show(day, current);
    }
    async function none_choose() {
      let day = day_read();
      if (equal(day, null)) {
        return;
      }
      async function none_save() {
        let r12 = await save(day, []);
        return r12;
      }
      await app_shared_toast_saving(none_save);
      list_show();
    }
    app_shared_button_green(field, "Set hours", hours_choose);
    app_shared_button_uncolored(field, "No hours (away)", none_choose);
  }
  list_show();
}
