import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_problem_clear } from "./app_shared_problem_clear.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
import { app_shared_problem_words_set } from "./app_shared_problem_words_set.mjs";
import { app_shared_problem_show } from "./app_shared_problem_show.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { calendar_guest_link } from "./calendar_guest_link.mjs";
import { html_clear } from "./html_clear.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { clipboard_copy_browser } from "./clipboard_copy_browser.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { calendar_chat_url } from "./calendar_chat_url.mjs";
import { window_open } from "./window_open.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export async function app_calendar_proofs_waiting_proof_confirm({
  sender,
  status,
  confirm_button,
  messenger,
  proof,
  key,
  who,
  link,
  card,
  on_confirmed,
}) {
  arguments_assert(arguments, 1);
  app_shared_problem_clear(sender, status, confirm_button);
  let typed = html_value_get(sender);
  let confirm_body = messenger
    ? {
        via: "messenger",
        code: proof.code,
        profile: typed,
      }
    : {
        code: proof.code,
        whatsapp: typed,
      };
  let sent = await calendar_api_call("POST", "confirm", confirm_body, key);
  if (not(sent.body.ok)) {
    let words = {
      number: "Type the number the code came from, like +1 555 123 4567.",
      profile: "Paste a Facebook or Messenger profile link.",
      no_code: "That code is not waiting any more.",
    };
    let text = property_get_or(
      words,
      sent.body.reason,
      "Could not confirm. Try again.",
    );
    ('THE ANSWER SHOWS WHERE CONFIRM WAS PRESSED (human, 2026-11-28: "clicked confirm in waiting for code - nothing changed? page just reloaded"): a refusal is red, with a toast, and a yes replaces this card with the reply, instead of a plain line above the box and a card added below every other one, off screen.');
    ('THE BOX IS RINGED WHEN IT IS WHAT IS WRONG, the same ring and ❌ as every other form (human, 2026-11-28: "This should be DRY? so at least have the border?").');
    if (equal(sent.body.reason, "no_code")) {
      app_shared_problem_words_set(status, text);
    } else {
      app_shared_problem_show(sender, text, status, confirm_button);
    }
    app_shared_toast("❌ " + text);
    return;
  }
  app_shared_toast("✅ Confirmed " + who);
  ('THE GUEST\'S OWN LINK, NOT THE PUBLIC ONE (human, 2026-11-28: "that link is the regular link, not the link that takes them to their page"): the answer carries a key for the guest just proven, so the link opens their own page on any phone; the public link stays only for an older server that sends no key.');
  let own =
    sent.body.key && sent.body.slug
      ? calendar_guest_link(sent.body.slug, sent.body.key)
      : link;
  ("THE REPLY'S WORDS ARE THE HOST'S (human, 2026-11-28: \"Thank you! I got your code. If you want, here's a link so you can schedule a meeting, if God wills: ...\"); \"If you want\" was then dropped (human, 2026-11-28: \"Maybe we can just say 'here's a link so you can schedule a meeting, if God wills' because that's presumably their goal\"); with no link to give, the same words point back to the page.");
  let reply = own
    ? "Thank you! I got your code. Here's a link so you can schedule a meeting, if God wills: " +
      own
    : "Thank you! I got your code. Open the page again so you can schedule a meeting, if God wills.";
  html_clear(card);
  html_div_text(card, "✅ Confirmed. Send " + who + " this:");
  html_div_text_content(card, reply);
  async function reply_copy() {
    await clipboard_copy_browser(reply);
    app_shared_toast("✅ Copied");
  }
  ('THE BUTTON SAYS WHAT IT COPIES (human, 2026-11-28: "Copy should be Copy their private link?"): it copies the whole reply, the private link inside it, so it says both - the same words as the link for one person.');
  app_shared_button_uncolored(
    card,
    "Copy message with their private link",
    reply_copy,
  );
  let chat = calendar_chat_url(proof.via, typed, reply);
  function chat_open() {
    window_open(chat);
  }
  app_shared_button_green(card, "Open the chat", chat_open);
  app_shared_button_green(card, "Done", on_confirmed);
}
