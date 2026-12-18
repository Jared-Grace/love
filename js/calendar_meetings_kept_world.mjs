import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_db_memory } from "./calendar_db_memory.mjs";
import { calendar_db_session_create } from "./calendar_db_session_create.mjs";
import { calendar_api_handle } from "./calendar_api_handle.mjs";
export async function calendar_meetings_kept_world(now_iso) {
  arguments_assert(arguments, 1);
  ("A whole calendar in memory for ",
    fn_name("calendar_meetings_kept_gate_run"),
    ": host h (uid fb_host, since only a Facebook or Firebase uid may act as a host; UTC, open every hour of every day from now_iso's day) and two guests already proven on WhatsApp, guest and other. Answers {ask, host_key, guest_key, other_key}; ask(method, route, body, key, at_iso) goes through ",
    fn_name("calendar_api_handle"),
    " as the Worker does, at whatever moment at_iso names, so a test can move the clock forward.");
  let db = calendar_db_memory();
  async function write(sql, values) {
    await db
      .prepare(sql)
      .bind(...values)
      .run();
  }
  let people = [
    ["fb_host", "15550000001"],
    ["guest", "15550000002"],
    ["other", "15550000004"],
  ];
  for (let [uid, whatsapp] of people) {
    await write(
      "INSERT INTO people (uid, name, whatsapp, timezone, created_at) VALUES (?1, ?1, ?2, 'UTC', ?3)",
      [uid, whatsapp, now_iso],
    );
  }
  await write(
    "INSERT INTO hosts (uid, slug, block_minutes, meeting_minutes, created_at) VALUES ('fb_host', 'h', 60, 30, ?1)",
    [now_iso],
  );
  for (let weekday of [0, 1, 2, 3, 4, 5, 6]) {
    let v = now_iso.slice(0, 10);
    await write(
      "INSERT INTO openings (host_uid, from_day, weekday, start_minute, end_minute) VALUES ('fb_host', ?1, ?2, 0, 1440)",
      [v, weekday],
    );
  }
  ("A second proven guest, other, is there for what only counts someone else's meetings, such as the weeks a weekly meeting skips.");
  for (let [uid, whatsapp] of people.slice(1)) {
    await write(
      "INSERT INTO proofs (host_uid, guest_uid, via, whatsapp, code, created_at, confirmed_at) VALUES ('fb_host', ?1, 'whatsapp', ?2, 'code', ?3, ?3)",
      [uid, whatsapp, now_iso],
    );
  }
  let host_key = await calendar_db_session_create(db, "fb_host", now_iso);
  let guest_key = await calendar_db_session_create(db, "guest", now_iso);
  let other_key = await calendar_db_session_create(db, "other", now_iso);
  let ids = 0;
  function uid_new() {
    ids = ids + 1;
    let r = "meeting_" + ids;
    return r;
  }
  function yes() {
    return true;
  }
  async function ask(method, route, body, key, at_iso) {
    let outside = {
      rate_ok: yes,
      turnstile_ok: yes,
      uid_new,
      soon_minutes: null,
    };
    let r2 = await calendar_api_handle(
      db,
      outside,
      method,
      route,
      body,
      key,
      at_iso,
    );
    return r2;
  }
  let r3 = {
    ask,
    host_key,
    guest_key,
    other_key,
  };
  return r3;
}
