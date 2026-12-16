import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_db_memory } from "./calendar_db_memory.mjs";
import { calendar_db_book_row } from "./calendar_db_book_row.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { equal } from "./equal.mjs";
import { calendar_db_waiting_expire } from "./calendar_db_waiting_expire.mjs";
export async function calendar_book_row_confirmed_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: a meeting written by ",
    fn_name("calendar_db_book_row"),
    " is confirmed by that one write, with nothing after it, so the 24-hour cleanup of unconfirmed bookings (",
    fn_name("calendar_db_waiting_expire"),
    ") a day later cancels nothing (human, 2026-12-14: \"don't want people's scheduled meetings getting missed\"). Over a database in memory; throws so the dispatcher exits nonzero.");
  let now_iso = "2026-12-14T10:00:00.000Z";
  let db = calendar_db_memory();
  for (let uid of ["fb_host", "guest"]) {
    await db
      .prepare(
        "INSERT INTO people (uid, name, whatsapp, timezone, created_at) VALUES (?1, ?1, '', 'UTC', ?2)",
      )
      .bind(uid, now_iso)
      .run();
  }
  await db
    .prepare(
      "INSERT INTO hosts (uid, slug, block_minutes, meeting_minutes, created_at) VALUES ('fb_host', 'h', 60, 30, ?1)",
    )
    .bind(now_iso)
    .run();
  let written = await calendar_db_book_row(
    db,
    "m1",
    "fb_host",
    "guest",
    "UTC",
    "2026-12-16",
    600,
    0,
    now_iso,
    null,
    30,
  );
  true_is_assert_json(written, {
    step: "written",
  });
  let row = await db
    .prepare("SELECT confirmed_at, cancelled_at FROM meetings WHERE id = 'm1'")
    .first();
  let enabled = equal(row.confirmed_at, now_iso);
  true_is_assert_json(enabled, {
    step: "confirmed_by_the_write",
    row,
  });
  let a_day_later = "2026-12-15T11:00:00.000Z";
  let expired = await calendar_db_waiting_expire(db, a_day_later);
  let after = await db
    .prepare("SELECT cancelled_at FROM meetings WHERE id = 'm1'")
    .first();
  true_is_assert_json(equal(expired, 0) && equal(after.cancelled_at, null), {
    step: "not_expired",
    expired,
    after,
  });
}
