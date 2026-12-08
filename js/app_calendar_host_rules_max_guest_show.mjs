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
export function app_calendar_host_rules_max_guest_show(settings, area) {
  arguments_assert(arguments, 2);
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
  let r = {
    saved_rules,
    max,
    max_show,
    max_guest,
    max_guest_show,
  };
  return r;
}
