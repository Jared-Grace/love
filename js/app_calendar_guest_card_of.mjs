import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_card_of(v, guest_proofs, app_label) {
  arguments_assert(arguments, 3);
  let p = app_calendar_guest_proof_for(v, guest_proofs);
  let r = {
    key: v,
    title: [
      {
        text: app_label(v),
        bold: true,
      },
    ],
    details: equal(v, "messenger") ? p.profile_url : p.whatsapp,
    disabled: false,
  };
  return r;
}
