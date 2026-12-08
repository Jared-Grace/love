import { property_get } from "./property_get.mjs";
import { app_calendar_host_rules_notice_show } from "./app_calendar_host_rules_notice_show.mjs";
import { app_calendar_host_rules_save_press } from "./app_calendar_host_rules_save_press.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_rules(area, key, settings) {
  arguments_assert(arguments, 3);
  ("Booking rules: the most meetings in one day caps each day, and the most per guest caps how many upcoming meetings one guest holds (a weekly one counting once); blank means unlimited, and the screen says so. The Facebook link that turns Messenger on is asked in About you, beside the WhatsApp number, and sent back here unchanged.");
  let r = app_calendar_host_rules_notice_show(settings, area);
  let notice_show = property_get(r, "notice_show");
  let notice = property_get(r, "notice");
  let saved_rules = property_get(r, "saved_rules");
  let max = property_get(r, "max");
  let max_show = property_get(r, "max_show");
  let max_guest = property_get(r, "max_guest");
  let max_guest_show = property_get(r, "max_guest_show");
  let days_ahead_field = app_shared_field(area);
  html_div_text(
    days_ahead_field,
    "Furthest booking - how many days ahead guests can book",
  );
  let days_ahead = html_input_text(days_ahead_field, "14");
  app_shared_input_style(days_ahead);
  let save_press = app_calendar_host_rules_save_press({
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
  });
  app_shared_button_green(area, "Save rules", save_press);
}
