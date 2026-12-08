import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_choice_row } from "./app_shared_choice_row.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { html_placeholder } from "./html_placeholder.mjs";
export function app_calendar_invite_form_via_show(
  via,
  via_area,
  via_pick,
  contact_label,
  contact,
) {
  arguments_assert(arguments, 5);
  let messenger = equal(via, "messenger");
  html_clear(via_area);
  let choices = [
    {
      key: "whatsapp",
      text: "WhatsApp",
    },
    {
      key: "messenger",
      text: "Messenger",
    },
  ];
  app_shared_choice_row(via_area, "Their chat is on", choices, via, via_pick);
  html_text_content_set(
    contact_label,
    messenger
      ? "Their Messenger chat link or Facebook profile link"
      : "Their WhatsApp number",
  );
  html_placeholder(
    contact,
    messenger ? "facebook.com/messages/t/..." : "+1 555 123 4567",
  );
}
