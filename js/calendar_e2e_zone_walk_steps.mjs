import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { calendar_e2e_zone_walk_book } from "./calendar_e2e_zone_walk_book.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_e2e_zone_walk_away } from "./calendar_e2e_zone_walk_away.mjs";
export async function calendar_e2e_zone_walk_steps(host, check, keys) {
  arguments_assert(arguments, 3);
  ("The steps of ",
    fn_name("calendar_e2e_zone_walk"),
    ", which sets up the host and sweeps after: host is the walk host, check(step, passed, said) records a step or stops the walk, and each guest key made is pushed onto keys so it is deleted after.");
  ("One guest books once and another every week, both while the host is in UTC; the host then moves to Manila. Neither zone keeps summer time, so each week of the weekly meeting is exactly seven days of clock time after the one before.");
  async function hours_slots() {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: host.slug,
      },
      null,
    );
    let eq = equal(free.status, 200);
    check("free_answers", eq, free);
    function lambda(s) {
      let n = not(s.soon);
      return n;
    }
    let r = free.body.slots.filter(lambda);
    return r;
  }
  let before = await hours_slots();
  let g = greater_than(before.length, 1);
  check("free_open", g, {
    slots: before.length,
  });
  let once_slot = before[0];
  let weekly_slot = before[1];
  let once_id = await calendar_e2e_zone_walk_book(
    host,
    check,
    keys,
    once_slot,
    false,
    "15550000003",
  );
  let weekly_id = await calendar_e2e_zone_walk_book(
    host,
    check,
    keys,
    weekly_slot,
    true,
    "15550000004",
  );
  let person = {
    name: "Walk host",
    whatsapp: "15550000000",
    timezone: "Asia/Manila",
  };
  let moved = await calendar_e2e_test_ask(
    "POST",
    "person_save",
    person,
    host.host_key,
  );
  check("host_moves_zone", equal(moved.status, 200) && moved.body.ok, moved);
  let after = await hours_slots();
  let g2 = greater_than(after.length, 0);
  check("hours_offered_in_new_zone", g2, {
    slots: after.length,
  });
  let week = multiply(7, 86400000);
  let v = Date.parse(once_slot.start_utc);
  let held = [v];
  for (let k = 0; less_than(k, 3); k++) {
    held.push(Date.parse(weekly_slot.start_utc) + multiply(k, week));
  }
  function lambda2(s) {
    let v2 = Date.parse(s.start_utc);
    let r2 = held.includes(v2);
    return r2;
  }
  let offered = after.filter(lambda2);
  let eq2 = equal(offered.length, 0);
  check("booked_moments_still_held", eq2, {
    offered,
  });
  await calendar_e2e_zone_walk_away(host, check, once_slot, once_id, weekly_id);
}
