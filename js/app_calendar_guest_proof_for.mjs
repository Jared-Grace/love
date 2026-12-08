import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_proof_for(v, guest_proofs) {
  arguments_assert(arguments, 2);
  function is_v(p) {
    let r = equal(p.via, v);
    return r;
  }
  let r8 = guest_proofs.find(is_v) || null;
  return r8;
}
