import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_kept_world } from "./calendar_meetings_kept_world.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { equal } from "./equal.mjs";
import { calendar_meetings_kept_expect } from "./calendar_meetings_kept_expect.mjs";
export async function calendar_meetings_kept_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: a booked meeting is never lost (human, 2026-12-14: \"the goal for tests is that this app is very reliable - don't want people's scheduled meetings getting missed\"). Books one meeting once and one weekly over a calendar in memory, then moves the clock forward through what happens to a host - a day passing, moving to another time zone, saving a time away - and checks at each moment, through ",
    fn_name("calendar_meetings_kept_expect"),
    ", that both are still listed, still ring the host's phone at the same moment, and are offered to nobody else. Then the one-time meeting passes, the weekly one moves to its next week, and a cancel takes it off everywhere. Needs no network. Throws so the dispatcher exits nonzero.");
  ("A day passing is a step of its own because unconfirmed bookings are cancelled 24 hours after booking, and a real meeting must not be taken for one.");
  let start = "2026-12-14T10:00:00.000Z";
  let later = "2026-12-15T11:00:00.000Z";
  let world = await calendar_meetings_kept_world(start);
  async function book(day, weekly) {
    let body = {
      host: "h",
      timezone: "UTC",
      day,
      start_minute: 600,
      weekly,
      via: "whatsapp",
    };
    let booked = await world.ask("POST", "book", body, world.guest_key, start);
    true_is_assert_json(equal(booked.status, 200) && booked.body.ok, {
      day,
      weekly,
      booked,
    });
    let r = booked.body.ids[0];
    return r;
  }
  let once = await book("2026-12-16", false);
  let weekly = await book("2026-12-17", true);
  let both = [
    [once, "2026-12-16T10:00:00.000Z"],
    [weekly, "2026-12-17T10:00:00.000Z"],
  ];
  await calendar_meetings_kept_expect(world, start, "booked", both);
  await calendar_meetings_kept_expect(
    world,
    later,
    "a_day_after_booking",
    both,
  );
  async function host_post(route, body) {
    let said = await world.ask("POST", route, body, world.host_key, later);
    true_is_assert_json(equal(said.status, 200) && said.body.ok, {
      route,
      said,
    });
  }
  await host_post("person_save", {
    name: "host",
    whatsapp: "15550000001",
    timezone: "Asia/Manila",
  });
  await calendar_meetings_kept_expect(world, later, "host_moved_zone", both);
  await host_post("schedule_save", {
    from_day: "2026-12-16",
    openings: [],
  });
  await calendar_meetings_kept_expect(world, later, "host_away", both);
  let at_once_passed = "2026-12-16T12:00:00.000Z";
  await calendar_meetings_kept_expect(world, at_once_passed, "once_passed", [
    [once, null],
    [weekly, "2026-12-17T10:00:00.000Z"],
  ]);
  let at_week_passed = "2026-12-17T12:00:00.000Z";
  await calendar_meetings_kept_expect(
    world,
    at_week_passed,
    "weekly_next_week",
    [
      [once, null],
      [weekly, "2026-12-24T10:00:00.000Z"],
    ],
  );
  let cancelled = await world.ask(
    "POST",
    "cancel",
    {
      id: weekly,
    },
    world.guest_key,
    at_week_passed,
  );
  let enabled = equal(cancelled.status, 200);
  true_is_assert_json(enabled, cancelled);
  let rings = await calendar_meetings_kept_expect(
    world,
    at_week_passed,
    "weekly_cancelled",
    [
      [once, null],
      [weekly, null],
    ],
  );
  let enabled2 = equal(rings, 0);
  true_is_assert_json(enabled2, {
    step: "nothing_rings_after_cancel",
    rings,
  });
}
