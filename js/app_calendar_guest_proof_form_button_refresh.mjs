import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_calendar_guest_proof_form_code_text } from "./app_calendar_guest_proof_form_code_text.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { not } from "./not.mjs";
import { app_shared_button_disabled_set } from "./app_shared_button_disabled_set.mjs";
export function app_calendar_guest_proof_form_button_refresh(
  code_button,
  check_ready,
  via,
) {
  arguments_assert(arguments, 3);
  if (equal(code_button, null)) {
    return;
  }
  let words = check_ready
    ? app_calendar_guest_proof_form_code_text(via)
    : "Waiting for Cloudflare check…";
  html_text_content_set(code_button, words);
  let disabled = not(check_ready);
  app_shared_button_disabled_set(code_button, disabled);
}
