import { app_calendar_host_rules_save_press } from "./app_calendar_host_rules_save_press.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_rules_text } from "./calendar_host_rules_text.mjs";
import { not } from "./not.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { equal } from "./equal.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_rules(area, key, settings) {
  arguments_assert(arguments, 3);
  ("Booking rules: the most meetings in one day caps each day, and the most per guest caps how many upcoming meetings one guest holds (a weekly one counting once); blank means unlimited, and the screen says so. The Facebook link that turns Messenger on is asked in About you, beside the WhatsApp number, and sent back here unchanged.");
  let saved_rules = calendar_host_rules_text(settings.host);
  ('Until the rules are first saved, a line says the starting values are fine and still need Save rules (human, 2026-11-22: "should it explain if you don\'t change any values you still have to choose save rules?"), since nothing else tells a host that a screen with nothing to change is unfinished. Once saved it goes, having nothing left to say.');
  let host_first = settings.host;
  if (not(host_first && host_first.rules_saved_at)) {
    let first_line = html_div_text(
      area,
      "Keep these as they are or change them, then press Save rules - this screen is finished once you save it.",
    );
    app_shared_text_deemphasized(first_line);
  }
  let max_field = app_shared_field(area);
  html_div_text(max_field, "Max meetings per day - leave blank for unlimited");
  let max = html_input_text(max_field, "Unlimited");
  app_shared_input_style(max);
  let max_line = html_div_text(max_field, "");
  app_shared_text_deemphasized(max_line);
  function max_show(saved_max) {
    html_text_content_set(
      max_line,
      equal(saved_max, null)
        ? "Now: unlimited meetings a day"
        : "Now: at most " + saved_max + " meetings a day",
    );
  }
  let max_guest_field = app_shared_field(area);
  html_div_text(
    max_guest_field,
    "Max upcoming meetings per guest - a weekly meeting counts as 1; leave blank for unlimited",
  );
  let max_guest = html_input_text(max_guest_field, "Unlimited");
  app_shared_input_style(max_guest);
  let max_guest_line = html_div_text(max_guest_field, "");
  app_shared_text_deemphasized(max_guest_line);
  function max_guest_show(saved_max) {
    html_text_content_set(
      max_guest_line,
      equal(saved_max, null)
        ? "Now: a guest may hold any number of meetings"
        : "Now: at most " + saved_max + " upcoming meetings per guest",
    );
  }
  ("How far ahead a guest may book is two whole numbers, never blank, so they start filled in with the window every host had before (24 hours, 14 days). The soonest hour is said as notice, the way a guest is warned, rather than as a minimum, which a host reads as a meeting length.");
  let notice_field = app_shared_field(area);
  html_div_text(
    notice_field,
    "Soonest booking - how many hours' notice you need before a meeting",
  );
  let notice = html_input_text(notice_field, "24");
  app_shared_input_style(notice);
  let notice_line = html_div_text(notice_field, "");
  app_shared_text_deemphasized(notice_line);
  function notice_show(saved_hours) {
    html_text_content_set(
      notice_line,
      "Now: guests can book " + saved_hours + " hours or more ahead",
    );
  }
  let days_ahead_field = app_shared_field(area);
  html_div_text(
    days_ahead_field,
    "Furthest booking - how many days ahead guests can book",
  );
  let days_ahead = html_input_text(days_ahead_field, "14");
  app_shared_input_style(days_ahead);
  let save_press = app_calendar_host_rules_save_press(
    days_ahead_field,
    settings,
    area,
    max,
    saved_rules,
    max_guest,
    notice,
    days_ahead,
    max_show,
    max_guest_show,
    notice_show,
    key,
  );
  app_shared_button_green(area, "Save rules", save_press);
}
