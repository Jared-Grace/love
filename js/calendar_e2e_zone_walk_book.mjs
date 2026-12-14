import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_guest_proven } from "./calendar_e2e_test_guest_proven.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
export async function calendar_e2e_zone_walk_book(
  host,
  check,
  keys,
  slot,
  weekly,
  whatsapp,
) {
  arguments_assert(arguments, 6);
  ("One new guest of the walk host books slot, every week when weekly is true, for ",
    fn_name("calendar_e2e_zone_walk"),
    "; answers the id of the meeting written. The guest's key is pushed onto keys so it is deleted after.");
  let guest = await calendar_e2e_test_guest_proven(
    host.slug,
    host.host_key,
    whatsapp,
  );
  let b = equal(guest.key, null);
  let n = not(b);
  check("guest_proven", n, guest.said);
  keys.push(guest.key);
  let body = {
    host: host.slug,
    timezone: "UTC",
    day: slot.day,
    start_minute: slot.start_minute,
    weekly,
    via: "whatsapp",
  };
  let booked = await calendar_e2e_test_ask("POST", "book", body, guest.key);
  check(
    weekly ? "guest_books_weekly" : "guest_books_once",
    equal(booked.status, 200) && booked.body.ok,
    booked,
  );
  let r = booked.body.ids[0];
  return r;
}
