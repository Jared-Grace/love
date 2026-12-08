import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_meeting_number_confirm_draw({
  card,
  meeting,
  status,
  key,
  box,
  link,
  on_change,
  empty_shown,
}) {
  arguments_assert(arguments, 1);
  ("A WhatsApp meeting the host is waiting on: the host types the number the code came from, and Confirm checks it against the guest who booked.");
  let number_hint = html_div_text(
    card,
    "When the code arrives, type the number it came from:",
  );
  app_shared_text_deemphasized(number_hint);
  let number = html_input_text(card, "+1 555 123 4567");
  app_shared_input_style(number);
  async function number_confirm() {
    let sent = await calendar_api_call(
      "POST",
      "confirm",
      {
        code: meeting.code,
        whatsapp: html_value_get(number),
      },
      key,
    );
    if (not(sent.body.ok)) {
      let words = {
        number: "That number did not book this meeting.",
        no_code: "That code is not waiting any more.",
      };
      let text = property_get_or(
        words,
        sent.body.reason,
        "Could not confirm. Try again.",
      );
      html_text_content_set(status, text);
      return;
    }
    await app_calendar_meetings(box, key, link, on_change, empty_shown);
  }
  app_shared_button_green(card, "Confirm", number_confirm);
}
