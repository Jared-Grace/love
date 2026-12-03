import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
export async function calendar_db_soon_minutes(db, slug, uid, soon_minutes) {
  arguments_assert(arguments, 4);
  ("How many minutes from now this guest is offered one extra time with the host at slug, or null for none (human, 2026-12-03: \"what about recognizing the host phone number and allowing instant book like local?\"). soon_minutes is the Worker's own setting: the test Worker gives everyone its extra time, the live one gives null and then only the host's own number gets one, 7 minutes from now.");
  ("★ A TYPED NUMBER NEVER UNLOCKS THIS. Only a WhatsApp proof this same host has confirmed counts - a code still waiting, a Messenger proof, or a proof made with another host does not - and its number must be the one the host saved for themselves.");
  ("Numbers match on their digits alone, so +63 917 and 63917 are one number; fewer than six digits matches nothing.");
  let b = equal(soon_minutes, null);
  let set = not(b);
  if (set) {
    return soon_minutes;
  }
  if (equal(uid, null)) {
    return null;
  }
  let row = await db
    .prepare(
      `SELECT pr.whatsapp AS guest_number, p.whatsapp AS host_number
FROM proofs pr JOIN hosts h ON h.uid = pr.host_uid JOIN people p ON p.uid = h.uid
WHERE h.slug = ?1 AND pr.guest_uid = ?2 AND pr.via = 'whatsapp' AND pr.confirmed_at IS NOT NULL`,
    )
    .bind(slug, uid)
    .first();
  if (equal(row, null)) {
    return null;
  }
  function digits(text) {
    let d = String(text).replace(/\D/g, "");
    return d;
  }
  let host_digits = digits(row.host_number);
  let guest_digits = digits(row.guest_number);
  if (less_than(host_digits.length, 6)) {
    return null;
  }
  let same = equal(host_digits, guest_digits);
  let r = same ? 7 : null;
  return r;
}
