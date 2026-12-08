import { app_calendar_host_about_save_press } from "./app_calendar_host_about_save_press.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_about(area, key, settings) {
  arguments_assert(arguments, 3);
  ("The host's first screen: their name, the WhatsApp number guests send codes to, the Facebook link that lets guests choose Messenger, and their booking link name, saved by one button. The time zone is this device's, shown and saved with them.");
  ('THE LINK NAME IS HERE, NOT ON THE SHARE SCREEN (human, 2026-11-22: "a link would be last? Because you\'d create your hours first before a link?"). The server files hours and rules under the link name, so it has to exist before either can be saved; sharing the link is what comes last. Rejected: letting the server save hours before a link name exists - more change for the same screens.');
  let zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  let name_field = app_shared_field(area);
  html_div_text(name_field, "Your name");
  let name = html_input_text(name_field, "Your name");
  app_shared_input_style(name);
  let whatsapp_field = app_shared_field(area);
  html_div_text(
    whatsapp_field,
    "Your WhatsApp number - guests can send their code here",
  );
  let whatsapp = html_input_text(whatsapp_field, "+1 555 123 4567");
  app_shared_input_style(whatsapp);
  ('THE FACEBOOK LINK SITS BESIDE THE WHATSAPP NUMBER (human, 2026-11-22: "should whats app number and facebook url be configured in the same place?"): both are how guests reach the host. It used to be on Rules.');
  ('The two labels say the same thing, since a guest may send their code to either (human, 2026-11-22: "should the descriptions of wa# and fb profile be similar?"). Rejected: "leave blank for Messenger only" - the WhatsApp number is required, and every place without a Messenger name falls back to WhatsApp, never the other way.');
  ('2026-11-15: asks for the link, since that is what a host has to hand and the reader takes a whole link (human: "It says messenger name - but the field shows URL - does it want just the /... part or the whole url?").');
  let messenger_field = app_shared_field(area);
  html_div_text(
    messenger_field,
    "Your Facebook profile link - guests can send their code here too; leave blank for WhatsApp only",
  );
  let messenger = html_input_text(messenger_field, "facebook.com/your.name");
  let messenger_hint = html_div_text(
    messenger_field,
    "On Facebook, open your profile, then copy the link from the address bar or from Share.",
  );
  app_shared_text_deemphasized(messenger_hint);
  app_shared_input_style(messenger);
  let slug_field = app_shared_field(area);
  html_div_text(
    slug_field,
    "Your booking link name (lowercase letters, digits, _)",
  );
  let slug = html_input_text(slug_field, "your_name");
  app_shared_input_style(slug);
  let person = settings.person;
  let save_press = app_calendar_host_about_save_press(
    person,
    name,
    whatsapp,
    settings,
    slug,
    messenger,
    area,
    zone,
    key,
  );
  app_shared_button_green(area, "Save", save_press);
}
