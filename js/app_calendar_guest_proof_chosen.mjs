import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_proof_chosen(guest_proofs) {
  arguments_assert(arguments, 1);
  ("The proof the page meets on: the one for the app chosen last on this device, else the newest, else null.");
  let details = storage_local_get(app_calendar, "guest_details");
  function via_is_chosen(p) {
    let r = Boolean(details) && equal(p.via, details.via);
    return r;
  }
  let proof = guest_proofs.find(via_is_chosen) || guest_proofs[0] || null;
  return proof;
}
