import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_calendar_host_minutes } from "./app_calendar_host_minutes.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { equal } from "./equal.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
export function app_calendar_host_rules_save_press({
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
}) {
  "Fills the host's booking rules form from what is saved - meetings a day, meetings per guest, soonest and furthest booking - and answers the press handler for its Save button, which sends all four at once and says what to fix when the server refuses one.";
  arguments_assert(arguments, 1);
  let days_ahead_line = html_div_text(days_ahead_field, "");
  app_shared_text_deemphasized(days_ahead_line);
  function days_ahead_show(saved_days) {
    html_text_content_set(
      days_ahead_line,
      "Now: guests can book up to " + saved_days + " days ahead",
    );
  }
  let host = settings.host;
  let minutes = app_calendar_host_minutes(area, host);
  if (host) {
    html_value_set(max, saved_rules.max);
    html_value_set(max_guest, saved_rules.max_guest);
  }
  html_value_set(notice, saved_rules.notice);
  html_value_set(days_ahead, saved_rules.days_ahead);
  max_show(host ? host.max_per_day : null);
  max_guest_show(host ? host.max_per_guest : 2);
  notice_show(saved_rules.notice);
  days_ahead_show(saved_rules.days_ahead);
  async function rules_save() {
    let max_text = html_value_get(max).trim();
    let max_guest_text = html_value_get(max_guest).trim();
    let notice_text = html_value_get(notice).trim();
    let days_ahead_text = html_value_get(days_ahead).trim();
    let saved = await calendar_api_call(
      "POST",
      "host_rules_save",
      {
        messenger: saved_rules.messenger,
        max: max_text,
        max_guest: max_guest_text,
        notice: notice_text,
        days_ahead: days_ahead_text,
        meeting_minutes: minutes.meeting_minutes,
        block_minutes: minutes.block_minutes,
      },
      key,
    );
    if (saved.body.ok) {
      max_show(equal(max_text, "") ? null : Number(max_text));
      max_guest_show(equal(max_guest_text, "") ? null : Number(max_guest_text));
      let v = Number(notice_text);
      notice_show(v);
      let v2 = Number(days_ahead_text);
      days_ahead_show(v2);
      let done = "Saved.";
      return done;
    }
    let words = {
      max: "Type a number from 1 to 24, or leave it blank for unlimited.",
      max_guest:
        "Type a number from 1 to 24 for meetings per guest, or leave it blank for unlimited.",
      notice:
        "Type a whole number of hours from 1 to 168 for the soonest booking.",
      days_ahead:
        "Type a whole number of days from 1 to 60 for the furthest booking.",
      window:
        "The soonest booking must come before the furthest one. Use fewer hours or more days.",
      no_host: "Save your booking link name in About you first.",
      minutes:
        "Pick a meeting length that fits before the next meeting can start.",
    };
    let told = property_get_or(
      words,
      saved.body.reason,
      "Could not save. Try again.",
    );
    return told;
  }
  async function save_press() {
    await app_shared_toast_saving(rules_save);
  }
  return save_press;
}
