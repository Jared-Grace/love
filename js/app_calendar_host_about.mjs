import { property_get } from "./property_get.mjs";
import { app_calendar_host_about_slug_field } from "./app_calendar_host_about_slug_field.mjs";
import { app_calendar_host_about_save_press } from "./app_calendar_host_about_save_press.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_about(area, key, settings) {
  arguments_assert(arguments, 3);
  ("The host's first screen: their name, the WhatsApp number guests send codes to, the Facebook link that lets guests choose Messenger, and their booking link name, saved by one button. The time zone is this device's, shown and saved with them.");
  ('THE LINK NAME IS HERE, NOT ON THE SHARE SCREEN (human, 2026-11-22: "a link would be last? Because you\'d create your hours first before a link?"). The server files hours and rules under the link name, so it has to exist before either can be saved; sharing the link is what comes last. Rejected: letting the server save hours before a link name exists - more change for the same screens.');
  let zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  let name_field = app_shared_field(area);
  let r = app_calendar_host_about_slug_field(name_field, area);
  let slug_field = property_get(r, "slug_field");
  let messenger = property_get(r, "messenger");
  let whatsapp = property_get(r, "whatsapp");
  let name = property_get(r, "name");
  html_div_text(
    slug_field,
    "Your booking link name (lowercase letters, digits, _)",
  );
  let slug = html_input_text(slug_field, "your_name");
  app_shared_input_style(slug);
  let person = settings.person;
  let save_press = app_calendar_host_about_save_press({
    person,
    name,
    whatsapp,
    settings,
    slug,
    messenger,
    area,
    zone,
    key,
  });
  app_shared_button_green(area, "Save", save_press);
}
