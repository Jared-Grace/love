import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
export function app_calendar_invite_form_via(card) {
  arguments_assert(arguments, 1);
  app_shared_heading(card, "Make a link for one person");
  let intro = html_div_text(
    card,
    "Paste it in their chat. They pick a time at once, with no code. Only send it to the chat you typed here.",
  );
  app_shared_text_deemphasized(intro);
  let via = "whatsapp";
  return via;
}
