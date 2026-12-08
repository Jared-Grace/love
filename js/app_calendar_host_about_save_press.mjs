import { arguments_assert } from "./arguments_assert.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
export function app_calendar_host_about_save_press({
  person,
  name,
  whatsapp,
  settings,
  slug,
  messenger,
  area,
  zone,
  key,
}) {
  arguments_assert(arguments, 1);
  if (person) {
    html_value_set(name, person.name);
    html_value_set(whatsapp, person.whatsapp);
  }
  let host = settings.host;
  if (host) {
    html_value_set(slug, host.slug);
    html_value_set(messenger, host.messenger);
  }
  let zone_line = html_div_text_content(area, "Time zone: " + zone);
  app_shared_text_deemphasized(zone_line);
  async function about_save() {
    let person_saved = await calendar_api_call(
      "POST",
      "person_save",
      {
        name: html_value_get(name).trim(),
        whatsapp: html_value_get(whatsapp),
        timezone: zone,
      },
      key,
    );
    if (not(person_saved.body.ok)) {
      let person_told = equal(person_saved.body.reason, "whatsapp")
        ? "That WhatsApp number does not look right."
        : "Could not save. Try again.";
      return person_told;
    }
    let host_saved = await calendar_api_call(
      "POST",
      "host_save",
      {
        slug: html_value_get(slug).trim(),
        block_minutes: 60,
        meeting_minutes: 25,
      },
      key,
    );
    if (host_saved.body.ok) {
      ("The Facebook link is saved on its own, so the rules - and whether the host ever saved them - stay as they were.");
      let rules_saved = await calendar_api_call(
        "POST",
        "host_messenger_save",
        {
          messenger: html_value_get(messenger),
        },
        key,
      );
      let rules_told = rules_saved.body.ok
        ? "Saved."
        : equal(rules_saved.body.reason, "messenger")
          ? "That Facebook link does not look right. Paste the link to your own Facebook profile."
          : "Could not save. Try again.";
      return rules_told;
    }
    let words = {
      slug: "Use 2 to 40 lowercase letters, digits or _ for the link name.",
      slug_taken: "Another host has that link name. Pick another.",
    };
    let told = property_get_or(
      words,
      host_saved.body.reason,
      "Could not save. Try again.",
    );
    return told;
  }
  async function save_press() {
    await app_shared_toast_saving(about_save);
  }
  return save_press;
}
