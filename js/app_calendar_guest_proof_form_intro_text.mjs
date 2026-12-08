import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_proof_form_intro_text(via_fixed, host) {
  arguments_assert(arguments, 2);
  ("The bold first line of the code form: the app the code must come from when it is already chosen, else the apps this host can be reached on.");
  let b = equal(via_fixed, null);
  if (not(b)) {
    let r =
      "Before you pick a time, send me a code from your " +
      (equal(via_fixed, "messenger") ? "Facebook Messenger" : "WhatsApp") +
      ". Then I know I can reach you.";
    return r;
  }
  let r2 = host.messenger
    ? "Before you pick a time, send me a code from your WhatsApp or Facebook Messenger. Then I know I can reach you."
    : "Before you pick a time, send me a code from your WhatsApp. Then I know I can reach you.";
  return r2;
}
