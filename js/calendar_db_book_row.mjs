import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export async function calendar_db_book_row(
  db,
  id,
  host_uid,
  guest_uid,
  host_timezone,
  day,
  start_minute,
  weekly,
  now_iso,
  max_per_day,
  meeting_minutes,
) {
  arguments_assert(arguments, 11);
  ("A meeting already there clashes when it overlaps this one's minutes, meeting_minutes long, not only when it starts at the same minute (see ",
    fn_name("calendar_meeting_minutes_overlap"),
    ").");
  ("Writes one meeting row - once on day, or every week from it when weekly is 1 - and answers whether it was written. max_per_day is the host's cap to check on that day, or null to skip it.");
  ("★ THE CLASH CHECK AND THE WRITE ARE ONE STATEMENT. Checking first and writing after lets two guests both pass the check; an INSERT that only writes when no clashing meeting exists cannot be split, and the unique indexes back it up. The clashes: the same day, an earlier weekly meeting reaching this day, or - for a weekly row - any meeting on this weekday at or after its first day. The cap is counted in the same statement, so two guests taking the last place of a day cannot both get it.");
  ("★ THE ROW IS CONFIRMED IN THE SAME STATEMENT THAT WRITES IT (human, 2026-12-14: \"don't want people's scheduled meetings getting missed\"). Only a proven guest can book, so every meeting is confirmed the moment it exists; a second statement marking it confirmed could fail after the first landed, and the meeting would then never ring the host's phone and would be cancelled 24 hours later as an unconfirmed booking.");
  ("A meeting on the day before or after clashes too when one runs across midnight into the other - it counts 1440 minutes earlier or later - the same three days ",
    fn_name("calendar_meeting_holds_minute"),
    " checks before a time is offered.");
  let weekday = new Date(day + "T00:00:00Z").getUTCDay();
  let written = null;
  try {
    written = await db
      .prepare(
        `INSERT INTO meetings (id, host_uid, guest_uid, host_timezone, day, weekday, start_minute, weekly, created_at, confirmed_at)
SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?9
WHERE NOT EXISTS (
  SELECT 1 FROM meetings
  WHERE host_uid = ?2 AND cancelled_at IS NULL AND (
    (start_minute < ?7 + ?11 AND ?7 < start_minute + ?11
      AND (day = ?5
        OR (weekly = 1 AND weekday = ?6 AND day <= ?5)
        OR (?8 = 1 AND weekday = ?6 AND day >= ?5)))
    OR (start_minute - 1440 < ?7 + ?11 AND ?7 < start_minute - 1440 + ?11
      AND (day = date(?5, '-1 day')
        OR (weekly = 1 AND weekday = (?6 + 6) % 7 AND day <= date(?5, '-1 day'))
        OR (?8 = 1 AND weekday = (?6 + 6) % 7 AND day >= date(?5, '-1 day'))))
    OR (start_minute + 1440 < ?7 + ?11 AND ?7 < start_minute + 1440 + ?11
      AND (day = date(?5, '+1 day')
        OR (weekly = 1 AND weekday = (?6 + 1) % 7 AND day <= date(?5, '+1 day'))
        OR (?8 = 1 AND weekday = (?6 + 1) % 7 AND day >= date(?5, '+1 day'))))))
  AND (?10 IS NULL OR (
    SELECT COUNT(*) FROM meetings
    WHERE host_uid = ?2 AND cancelled_at IS NULL
      AND (day = ?5 OR (weekly = 1 AND weekday = ?6 AND day <= ?5))) < ?10)`,
      )
      .bind(
        id,
        host_uid,
        guest_uid,
        host_timezone,
        day,
        weekday,
        start_minute,
        weekly,
        now_iso,
        max_per_day,
        meeting_minutes,
      )
      .run();
  } catch (e) {
    let b = String(e.message).includes("UNIQUE");
    if (not(b)) {
      throw e;
    }
  }
  let b2 = equal(written, null);
  let r = not(b2) && equal(written.meta.changes, 1);
  return r;
}
