import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { calendar_e2e_test_guest_proven } from "./calendar_e2e_test_guest_proven.mjs";
import { date_local_iso } from "./date_local_iso.mjs";
import { calendar_meetings_in_days } from "./calendar_meetings_in_days.mjs";
export async function calendar_e2e_zone_walk_steps(host, check, keys) {
  arguments_assert(arguments, 3);
  ("The steps of ",
    fn_name("calendar_e2e_zone_walk"),
    ", which sets up the host and sweeps after: host is the walk host, check(step, passed, said) records a step or stops the walk, and each guest key made is pushed onto keys so it is deleted after.");
  let slug = host.slug;
  async function hours_slots() {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      null,
    );
    let eq = equal(free.status, 200);
    check("free_answers", eq, free);
    function from_hours(s) {
      let r = not(s.soon);
      return r;
    }
    let r2 = free.body.slots.filter(from_hours);
    return r2;
  }
  let before = await hours_slots();
  let g = greater_than(before.length, 0);
  check("free_open", g, {
    slots: before.length,
  });
  let chosen = before[0];
  let guest = await calendar_e2e_test_guest_proven(
    slug,
    host.host_key,
    "15550000003",
  );
  let b = equal(guest.key, null);
  let n = not(b);
  check("guest_proven", n, guest.said);
  keys.push(guest.key);
  let body = {
    host: slug,
    timezone: "UTC",
    day: chosen.day,
    start_minute: chosen.start_minute,
    weekly: false,
    via: "whatsapp",
  };
  let booked = await calendar_e2e_test_ask("POST", "book", body, guest.key);
  check("guest_books", equal(booked.status, 200) && booked.body.ok, booked);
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
  function same_moment(s) {
    let left = Date.parse(s.start_utc);
    let right = Date.parse(chosen.start_utc);
    let r3 = equal(left, right);
    return r3;
  }
  let b2 = after.some(same_moment);
  let n2 = not(b2);
  check("booked_moment_still_held", n2, {
    start_utc: chosen.start_utc,
  });
  let g2 = greater_than(after.length, 0);
  check("hours_offered_in_new_zone", g2, {
    slots: after.length,
  });
  let upcoming = await calendar_e2e_test_ask(
    "GET",
    "upcoming",
    {},
    host.host_key,
  );
  check(
    "host_meetings_answer",
    equal(upcoming.status, 200) && upcoming.body.ok,
    upcoming,
  );
  let away_day = date_local_iso(new Date(chosen.start_utc));
  let day_after = date_local_iso(
    new Date(Date.parse(chosen.start_utc) + 86400000),
  );
  let listed = calendar_meetings_in_days(
    upcoming.body.meetings,
    away_day,
    null,
  );
  let eq2 = equal(listed.length, 1);
  check("away_lists_meeting", eq2, {
    away_day,
    listed: listed.length,
  });
  let later = calendar_meetings_in_days(
    upcoming.body.meetings,
    day_after,
    null,
  );
  let eq3 = equal(later.length, 0);
  check("away_after_skips_meeting", eq3, {
    day_after,
    listed: later.length,
  });
}
