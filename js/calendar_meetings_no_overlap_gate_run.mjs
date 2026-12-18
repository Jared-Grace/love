import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_kept_world } from "./calendar_meetings_kept_world.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export async function calendar_meetings_no_overlap_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: no time is offered or booked that overlaps a meeting already held, even after the host changes how long meetings are (found 2026-12-14: with meetings at 10:00 and 10:30 booked under 30-minute blocks, making meetings 60 minutes long offered 11:00, inside the 10:30 meeting, and a guest could book it). Over a calendar in memory (",
    fn_name("calendar_meetings_kept_world"),
    "); throws so the dispatcher exits nonzero.");
  let start = "2026-12-14T10:00:00.000Z";
  let world = await calendar_meetings_kept_world(start);
  async function rules(block, meeting) {
    let body = {
      messenger: "",
      max: "",
      max_guest: "",
      notice: "24",
      days_ahead: "30",
      meeting_minutes: String(meeting),
      block_minutes: String(block),
    };
    let saved = await world.ask(
      "POST",
      "host_rules_save",
      body,
      world.host_key,
      start,
    );
    true_is_assert_json(saved.body.ok, {
      step: "rules_" + block + "_" + meeting,
      saved,
    });
  }
  async function book(minute) {
    let r3 = await book_on(world.guest_key, "2026-12-16", minute, false);
    return r3;
  }
  async function book_on(key, day, minute, weekly) {
    let body = {
      host: "h",
      timezone: "UTC",
      day,
      start_minute: minute,
      weekly,
      via: "whatsapp",
    };
    let booked = await world.ask("POST", "book", body, key, start);
    let r2 = booked.body.ok;
    return r2;
  }
  await rules(30, 30);
  true_is_assert_json((await book(600)) && (await book(630)), {
    step: "booked_10_and_10_30",
  });
  ("Someone else books this one: a weekly meeting lists only other people's meetings as the weeks it skips.");
  let enabled3 = await book_on(world.other_key, "2026-12-24", 630, false);
  true_is_assert_json(enabled3, {
    step: "booked_thursday_10_30",
  });
  await rules(60, 60);
  let free = await world.ask(
    "GET",
    "free",
    {
      host: "h",
    },
    world.guest_key,
    start,
  );
  let v = Date.parse("2026-12-16T10:00:00.000Z");
  let v2 = Date.parse("2026-12-16T10:30:00.000Z");
  let held = [v, v2];
  let hour = 3600000;
  function overlaps(s) {
    let at = Date.parse(s.start_utc);
    function lambda(h) {
      let r3 = less_than(at, h + hour) && less_than(h, at + hour);
      return r3;
    }
    let r = held.some(lambda);
    return r;
  }
  let clashing = free.body.slots.filter(overlaps);
  let enabled = equal(clashing.length, 0);
  true_is_assert_json(enabled, {
    step: "none_offered_overlapping",
    clashing,
  });
  let eleven = await book(660);
  let enabled2 = not(eleven);
  true_is_assert_json(enabled2, {
    step: "eleven_refused",
  });
  let nine = await book(540);
  true_is_assert_json(nine, {
    step: "nine_still_open",
  });
  ("A weekly 10:00 on Thursdays must step around the single Thursday meeting at 10:30 a week later, which its hour overlaps.");
  function lambda2(s) {
    let r4 = equal(s.day, "2026-12-17") && equal(s.start_minute, 600);
    return r4;
  }
  let thursday = free.body.slots.find(lambda2);
  function lambda3(c) {
    let r5 = c.day;
    return r5;
  }
  let clash_days = thursday.weekly_clashes.map(lambda3);
  let enabled4 = clash_days.includes("2026-12-24");
  true_is_assert_json(enabled4, {
    step: "weekly_sees_later_overlap",
    thursday,
  });
  let enabled5 = await book_on(world.guest_key, "2026-12-17", 600, true);
  true_is_assert_json(enabled5, {
    step: "weekly_booked",
  });
  let after = await world.ask(
    "GET",
    "free",
    {
      host: "h",
    },
    world.guest_key,
    start,
  );
  function lambda4(s) {
    let r6 = equal(s.day, "2026-12-31") && equal(s.start_minute, 600);
    return r6;
  }
  let thursday_later = after.body.slots.filter(lambda4);
  let enabled6 = equal(thursday_later.length, 0);
  true_is_assert_json(enabled6, {
    step: "weekly_holds_after_the_skip",
  });
  ("The guest sees the skipped week listed as unavailable on their weekly meeting.");
  let listed = await world.ask("GET", "upcoming", {}, world.guest_key, start);
  function lambda5(m) {
    let r7 = m.weekly;
    return r7;
  }
  let weekly = listed.body.meetings.filter(lambda5);
  function lambda6(m) {
    let r8 = m.unavailable_utc;
    return r8;
  }
  let skipped = weekly.flatMap(lambda6);
  let enabled7 = skipped.includes("2026-12-24T10:00:00.000Z");
  true_is_assert_json(enabled7, {
    step: "skipped_week_shown",
    weekly,
  });
}
