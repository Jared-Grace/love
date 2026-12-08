import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
export function app_calendar_guest_via_proven(v, guest_proofs) {
  arguments_assert(arguments, 2);
  let p = app_calendar_guest_proof_for(v, guest_proofs);
  let r = Boolean(p) && Boolean(p.proven);
  return r;
}
