import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
export function app_calendar_guest_proof_form_intro_set(
  via,
  intro,
  intro_first,
) {
  arguments_assert(arguments, 3);
  ('MESSENGER, IN THE HOST\'S OWN WORDS (human, 2026-11-25: "First provide a link to your profile. Then I will confirm the link works. After you wait for confirmation, then if God wills you can schedule a meeting."). Set again whenever the app changes. WhatsApp says the same three steps for a number, so both apps read alike (human, 2026-11-25, chose "matching WhatsApp words"). With no app picked yet, the older words stay, as they name both apps.');
  if (equal(via, "messenger")) {
    html_text_content_set(
      intro,
      "First send me a code from your Facebook Messenger. Then I will confirm I got it. After you wait for confirmation, then if God wills you can schedule a meeting.",
    );
    return;
  }
  if (equal(via, "whatsapp")) {
    html_text_content_set(
      intro,
      "First send me a code from your WhatsApp. Then I will confirm I got it. After you wait for confirmation, then if God wills you can schedule a meeting.",
    );
    return;
  }
  html_text_content_set(intro, intro_first);
}
