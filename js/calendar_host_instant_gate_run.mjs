import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_db_memory } from "./calendar_db_memory.mjs";
import { calendar_api_handle } from "./calendar_api_handle.mjs";
import { calendar_db_session_create } from "./calendar_db_session_create.mjs";
import { equal } from "./equal.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export async function calendar_host_instant_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: on the live Worker's settings only the host's own confirmed WhatsApp number is offered, and can book, the time 7 minutes from now (human, 2026-12-03: \"what about recognizing the host phone number and allowing instant book like local?\"). Runs ",
    fn_name("calendar_api_handle"),
    " itself over a database in memory, so it needs no network. Throws so the dispatcher exits nonzero.");
  ("The host has no opening hours, so the instant time is the only time anyone could be shown. Each guest is asked for the times and then tries to book that very minute, since a page could send it without being shown it.");
  let now_iso = "2026-12-03T10:00:30.000Z";
  let db = calendar_db_memory();
  async function write(sql, values) {
    await db
      .prepare(sql)
      .bind(...values)
      .run();
  }
  async function person_add(uid, whatsapp) {
    await write(
      "INSERT INTO people (uid, name, whatsapp, timezone, created_at) VALUES (?1, '', ?2, 'UTC', ?3)",
      [uid, whatsapp, now_iso],
    );
  }
  async function host_add(uid, slug, whatsapp) {
    await person_add(uid, whatsapp);
    await write(
      "INSERT INTO hosts (uid, slug, block_minutes, meeting_minutes, created_at) VALUES (?1, ?2, 30, 25, ?3)",
      [uid, slug, now_iso],
    );
  }
  async function guest_add(uid, host_uid, via, whatsapp, confirmed_at) {
    await person_add(uid, whatsapp);
    await write(
      "INSERT INTO proofs (host_uid, guest_uid, via, whatsapp, code, created_at, confirmed_at) VALUES (?1, ?2, ?3, ?4, 'code', ?5, ?6)",
      [host_uid, uid, via, whatsapp, now_iso, confirmed_at],
    );
  }
  await host_add("host_a", "a", "+1 555 000 0001");
  await host_add("host_b", "b", "15550000009");
  await host_add("host_short", "short", "1 2345");
  let number = "15550000001";
  let cases = [
    ["other_number", "host_a", "a", "whatsapp", "15550000002", now_iso, null],
    ["code_waiting", "host_a", "a", "whatsapp", number, null, null],
    ["messenger", "host_a", "a", "messenger", number, now_iso, null],
    ["proven_elsewhere", "host_b", "a", "whatsapp", number, now_iso, null],
    ["not_this_host", "host_b", "b", "whatsapp", number, now_iso, null],
    ["short", "host_short", "short", "whatsapp", "1 2345", now_iso, null],
    ["test_worker", "host_b", "b", "whatsapp", "15550000003", now_iso, 5],
    ["host_number", "host_a", "a", "whatsapp", number, now_iso, null],
  ];
  function yes() {
    return true;
  }
  let ids = 0;
  function uid_new() {
    ids = ids + 1;
    let r = "meeting_" + ids;
    return r;
  }
  async function ask(method, route, body, key, soon_minutes) {
    let outside = {
      rate_ok: yes,
      turnstile_ok: yes,
      uid_new,
      soon_minutes,
    };
    let answer = await calendar_api_handle(
      db,
      outside,
      method,
      route,
      body,
      key,
      now_iso,
    );
    return answer;
  }
  function booking(slug, start_minute) {
    let r2 = {
      host: slug,
      timezone: "UTC",
      day: "2026-12-03",
      start_minute,
      weekly: false,
      via: null,
    };
    return r2;
  }
  for (let c of cases) {
    let [uid, host_uid, slug, via, whatsapp, confirmed_at, soon] = c;
    await guest_add(uid, host_uid, via, whatsapp, confirmed_at);
    let key = await calendar_db_session_create(db, uid, now_iso);
    let offered = equal(uid, "host_number") || equal(uid, "test_worker");
    let wait = equal(soon, null) ? 7 : soon;
    let minute = 600 + wait;
    let free = await ask(
      "GET",
      "free",
      {
        host: slug,
      },
      key,
      soon,
    );
    let count = offered ? 1 : 0;
    let shown_right =
      equal(free.status, 200) &&
      equal(free.body.slots.length, count) &&
      (equal(count, 0) || equal(free.body.slots[0].start_minute, minute));
    true_is_assert_json(shown_right, {
      case: uid,
      free,
    });
    let body = booking(slug, minute);
    let booked = await ask("POST", "book", body, key, soon);
    let unproven = equal(uid, "code_waiting") || equal(uid, "proven_elsewhere");
    let refusal = unproven ? "unproven" : "not_open";
    let reason = offered ? null : refusal;
    let booked_right =
      equal(booked.body.ok, offered) && equal(booked.body.reason, reason);
    true_is_assert_json(booked_right, {
      case: uid,
      booked,
    });
  }
  ("A quick time inside a test call already booked is not shown (human, 2026-12-16, choosing that test calls follow the overlap rule): test_worker holds 10:05 for 25 minutes, so 10:15 is not offered.");
  let again_key = await calendar_db_session_create(db, "test_worker", now_iso);
  let again = await ask(
    "GET",
    "free",
    {
      host: "b",
    },
    again_key,
    15,
  );
  let enabled = equal(again.body.slots.length, 0);
  true_is_assert_json(enabled, {
    case: "inside_test_call",
    again,
  });
  let stranger = await ask(
    "GET",
    "free",
    {
      host: "a",
    },
    null,
    null,
  );
  let none = equal(stranger.body.slots.length, 0);
  true_is_assert_json(none, {
    case: "no_key",
    stranger,
  });
}
