import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_rules_max_guest_show } from "./app_calendar_host_rules_max_guest_show.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
export function app_calendar_host_rules_notice_show(settings, area) {
  arguments_assert(arguments, 2);
  let r = app_calendar_host_rules_max_guest_show(settings, area);
  let max_guest_show = property_get(r, "max_guest_show");
  let max_guest = property_get(r, "max_guest");
  let max_show = property_get(r, "max_show");
  let max = property_get(r, "max");
  let saved_rules = property_get(r, "saved_rules");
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
  let r2 = {
    max_guest_show,
    max_guest,
    max_show,
    max,
    saved_rules,
    notice,
    notice_show,
  };
  return r2;
}
