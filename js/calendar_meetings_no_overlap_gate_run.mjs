import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_kept_world } from "./calendar_meetings_kept_world.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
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
      days_ahead: "14",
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
    let body = {
      host: "h",
      timezone: "UTC",
      day: "2026-12-16",
      start_minute: minute,
      weekly: false,
      via: "whatsapp",
    };
    let booked = await world.ask("POST", "book", body, world.guest_key, start);
    let r2 = booked.body.ok;
    return r2;
  }
  await rules(30, 30);
  true_is_assert_json((await book(600)) && (await book(630)), {
    step: "booked_10_and_10_30",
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
}
