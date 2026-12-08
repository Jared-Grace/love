import { arguments_assert } from "./arguments_assert.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { calendar_minute_text } from "./calendar_minute_text.mjs";
import { not } from "./not.mjs";
import { multiply } from "./multiply.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { not_equal } from "./not_equal.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_shared_color_red } from "./app_shared_color_red.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_div } from "./html_div.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_shared_input_time } from "./app_shared_input_time.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function app_calendar_host_busy(area, key, settings) {
  arguments_assert(arguments, 3);
  ('Times the host is busy on one date - an appointment, a trip - when no guest may book, though the weekly free hours say they are free (human, 2026-12-06: "host needs to be able to add items to their calendar - these items would make them unavailable at that time").');
  ('★ ONE QUESTION PER SCREEN, like the rest of the page (human, 2026-12-06: "should be like a wizard - only one step at a time like the rest of the ui"): the list, then the day, then the start, then the end, then a last look and Save. Each has Back at its top, to the screen before it.');
  ("A busy time is an openings_dated row with open false, which the free hours already leave out; it is saved and removed through the dated_save and dated_delete routes, keyed by its day and start minute. Meetings already booked in it stay booked.");
  let today = date_today_iso();
  function busy_upcoming() {
    function kept(d) {
      let r = equal(d.open, 0) && greater_than_equal(d.day, today);
      return r;
    }
    function by_time(a, b) {
      let r2 = equal(a.day, b.day)
        ? subtract(a.start_minute, b.start_minute)
        : less_than(a.day, b.day)
          ? -1
          : 1;
      return r2;
    }
    let r3 = settings.dated.filter(kept).sort(by_time);
    return r3;
  }
  function range_text(day, start_minute, end_minute) {
    let r4 =
      calendar_day_text(day) +
      " · " +
      calendar_minute_text(start_minute) +
      " – " +
      calendar_minute_text(end_minute);
    return r4;
  }
  function minute_read(value) {
    "A time box's 'HH:MM' as minutes of the day, or null when it is empty.";
    if (not(value)) {
      return null;
    }
    let parts = value.split(":");
    let left = Number(parts[0]);
    let r5 = multiply(left, 60) + Number(parts[1]);
    return r5;
  }
  function screen(title, back) {
    html_clear(area);
    let field = app_shared_field(area);
    if (not_equal(back, null)) {
      let text = app_shared_button_back_text();
      app_shared_button_uncolored(field, text, back);
    }
    app_shared_field_title(field, title);
    return field;
  }
  function problem_line(field) {
    let line = html_div_text(field, "");
    html_style_assign(line, {
      color: app_shared_color_red(),
    });
    return line;
  }
  function list_show() {
    let field = screen("Times you are busy", null);
    let about = html_div_text(
      field,
      "Guests can't book a meeting during a busy time. Meetings already booked then stay booked.",
    );
    app_shared_text_deemphasized(about);
    let items = busy_upcoming();
    if (equal(items.length, 0)) {
      let none = html_div_text(field, "No busy times yet.");
      app_shared_text_deemphasized(none);
    }
    for (let item of items) {
      let row = html_div(field);
      let text2 = range_text(item.day, item.start_minute, item.end_minute);
      html_div_text(row, text2);
      async function remove() {
        async function busy_remove() {
          let deleted = await calendar_api_call(
            "POST",
            "dated_delete",
            {
              day: item.day,
              start_minute: item.start_minute,
            },
            key,
          );
          if (not(deleted.body.ok)) {
            let r8 = "Could not remove. Try again.";
            return r8;
          }
          function other(d) {
            let r6 = not(
              equal(d.day, item.day) &&
                equal(d.start_minute, item.start_minute),
            );
            return r6;
          }
          settings.dated = settings.dated.filter(other);
          let r9 = "Removed.";
          return r9;
        }
        let told = await app_shared_toast_saving(busy_remove);
        if (equal(told, "Removed.")) {
          list_show();
        }
      }
      app_shared_button_uncolored(row, "Remove", remove);
    }
    app_shared_button_green(field, "Add a busy time", day_show);
  }
  function day_show() {
    let field = screen("What day are you busy?", list_show);
    let input = app_shared_input_date(field, "Day");
    app_shared_input_style(input);
    let problem = problem_line(field);
    function next() {
      let day = html_value_get(input);
      if (not(day)) {
        html_text_content_set(problem, "Pick a day first.");
        return;
      }
      if (less_than(day, today)) {
        html_text_content_set(problem, "Pick today or a day after it.");
        return;
      }
      start_show(day);
    }
    app_shared_button_green(field, "Next", next);
  }
  function start_show(day) {
    function back() {
      day_show();
    }
    let field = screen(
      "What time does it start on " + calendar_day_text(day) + "?",
      back,
    );
    let input = app_shared_input_time(field, "Starts at");
    app_shared_input_style(input);
    let problem = problem_line(field);
    function next() {
      let value2 = html_value_get(input);
      let start_minute = minute_read(value2);
      if (equal(start_minute, null)) {
        html_text_content_set(problem, "Pick a time first.");
        return;
      }
      end_show(day, start_minute);
    }
    app_shared_button_green(field, "Next", next);
  }
  function end_show(day, start_minute) {
    function back() {
      start_show(day);
    }
    let field = screen(
      "What time does it end? It starts at " +
        calendar_minute_text(start_minute) +
        ".",
      back,
    );
    let input = app_shared_input_time(field, "Ends at");
    app_shared_input_style(input);
    let problem = problem_line(field);
    function next() {
      let value3 = html_value_get(input);
      let end_minute = minute_read(value3);
      if (equal(end_minute, null)) {
        html_text_content_set(problem, "Pick a time first.");
        return;
      }
      ("Midnight as an end is the end of the day, so a busy time may run to it.");
      if (equal(end_minute, 0)) {
        end_minute = 1440;
      }
      if (less_than_equal(end_minute, start_minute)) {
        html_text_content_set(
          problem,
          "Pick a time after " + calendar_minute_text(start_minute) + ".",
        );
        return;
      }
      confirm_show(day, start_minute, end_minute);
    }
    app_shared_button_green(field, "Next", next);
  }
  function confirm_show(day, start_minute, end_minute) {
    function back() {
      end_show(day, start_minute);
    }
    let field = screen("Save this busy time?", back);
    let text3 = range_text(day, start_minute, end_minute);
    let chosen = html_div_text(field, text3);
    html_style_assign(chosen, {
      "font-size": "1.3em",
      "font-weight": "bold",
    });
    async function save() {
      async function busy_save() {
        let saved = await calendar_api_call(
          "POST",
          "dated_save",
          {
            day,
            start_minute,
            end_minute,
            open: false,
          },
          key,
        );
        if (not(saved.body.ok)) {
          let r10 = equal(saved.body.reason, "no_host")
            ? "Save your booking link name in About you first."
            : "Could not save. Try again.";
          return r10;
        }
        function other(d) {
          let r7 = not(
            equal(d.day, day) && equal(d.start_minute, start_minute),
          );
          return r7;
        }
        settings.dated = settings.dated.filter(other).concat([
          {
            day,
            start_minute,
            end_minute,
            open: 0,
          },
        ]);
        let r11 = "Saved.";
        return r11;
      }
      let told = await app_shared_toast_saving(busy_save);
      if (equal(told, "Saved.")) {
        list_show();
      }
    }
    app_shared_button_green(field, "Save busy time", save);
  }
  list_show();
}
