import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { not } from "./not.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_change_buttons(
  step,
  vias,
  guest_proofs,
  form_show,
) {
  arguments_assert(arguments, 4);
  ("One plain button for each app the guest is already proven on, opening the form again so they can change the number or profile it holds.");
  for (let v of vias) {
    let p = app_calendar_guest_proof_for(v, guest_proofs);
    if (not(p && p.proven)) {
      continue;
    }
    async function change() {
      await form_show(v);
    }
    app_shared_button_uncolored(
      step,
      equal(v, "messenger")
        ? "Change your Facebook profile"
        : "Change your WhatsApp number",
      change,
    );
  }
}
