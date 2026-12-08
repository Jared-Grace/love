import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_via_proven } from "./app_calendar_guest_via_proven.mjs";
export function app_calendar_guest_via_proven_of(guest_proofs) {
  arguments_assert(arguments, 1);
  ("Answers a test of an app: whether the guest is proven on it, by these proofs.");
  function via_proven(v) {
    let r = app_calendar_guest_via_proven(v, guest_proofs);
    return r;
  }
  return via_proven;
}
