import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_app_where_text(proof, host) {
  arguments_assert(arguments, 2);
  ('Both apps are named only while both are still a choice; a guest who has proved one is told just that one (human, 2026-11-24: "should it always say that or just what theyve configured/confirmed?").');
  let proved = proof;
  if (proved) {
    let r = equal(proved.via, "messenger") ? "On Messenger." : "On WhatsApp.";
    return r;
  }
  let r5 = host.messenger ? "On WhatsApp or Messenger." : "On WhatsApp.";
  return r5;
}
