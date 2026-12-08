import { arguments_assert } from "./arguments_assert.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_problem_clear } from "./app_shared_problem_clear.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
import { app_shared_problem_show } from "./app_shared_problem_show.mjs";
import { app_shared_problem_words_set } from "./app_shared_problem_words_set.mjs";
import { calendar_guest_link } from "./calendar_guest_link.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { clipboard_copy_browser } from "./clipboard_copy_browser.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { calendar_chat_url } from "./calendar_chat_url.mjs";
import { window_open } from "./window_open.mjs";
export async function app_calendar_invite_form_link_make({
  contact,
  via,
  key,
  result,
  contact_field,
  status,
  make_button,
}) {
  arguments_assert(arguments, 1);
  let typed = html_value_get(contact).trim();
  let sent = await calendar_api_call(
    "POST",
    "invite",
    {
      name: "",
      via,
      contact: typed,
    },
    key,
  );
  ("The last link and message stay on screen until the answer is in, so the wait never shows a blank.");
  html_clear(result);
  app_shared_problem_clear(contact_field, status, make_button);
  if (not(sent.body.ok)) {
    let words = {
      whatsapp: "That WhatsApp number does not look right.",
      profile: "Paste a Messenger chat link or a Facebook profile link.",
      messenger: "Save your Messenger name in the booking rules first.",
      no_host: "Save your booking link above first.",
    };
    let text = property_get_or(
      words,
      sent.body.reason,
      "Could not make the link. Try again.",
    );
    ("A refusal reads like every other form's: in the shared red, and when the box is what is wrong, the box is ringed too.");
    if (
      equal(sent.body.reason, "whatsapp") ||
      equal(sent.body.reason, "profile")
    ) {
      app_shared_problem_show(contact_field, text, status, make_button);
    } else {
      app_shared_problem_words_set(status, text);
    }
    return;
  }
  let link = calendar_guest_link(sent.body.slug, sent.body.key);
  let message = "Pick a time for our call here: " + link;
  html_div_text(result, "Send this in their chat:");
  html_div_text_content(result, message);
  async function message_copy() {
    await clipboard_copy_browser(message);
    app_shared_toast("✅ Copied");
  }
  ('THE BUTTON SAYS WHAT IT COPIES (human, 2026-11-28: "Copy should be Copy their private link?"): it copies the whole message, the private link inside it, so it says both.');
  app_shared_button_green(
    result,
    "Copy message with their private link",
    message_copy,
  );
  let chat = calendar_chat_url(via, typed, message);
  ('A BUTTON, LIKE COPY BESIDE IT (human, 2026-11-21: "open the chat should be a button?").');
  function chat_open() {
    window_open(chat);
  }
  app_shared_button_green(result, "Open the chat", chat_open);
}
