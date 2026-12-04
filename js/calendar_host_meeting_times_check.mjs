import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named } from "./calendar_db_named.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { multiply } from "./multiply.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { not_equal } from "./not_equal.mjs";
import { calendar_db_host_alarms } from "./calendar_db_host_alarms.mjs";
import { greater_than } from "./greater_than.mjs";
export async function calendar_host_meeting_times_check(database_name) {
  arguments_assert(arguments, 1);
  ("Why a host's phone might not ring for a meeting on the named calendar database (calendar is live). For each signed-in host, in the order read, counts their meetings made in the last two days by state - waiting for a code, confirmed, cancelled - and gives how many entries and the soonest start the alarms answer holds, which is what the phone reads.");
  ("★ NAMES NOTHING ABOUT ANYONE. No uid, slug, name or number leaves here, only counts and times. Only reads: every statement is a SELECT.");
  let db = calendar_db_named(database_name);
  let now_iso = new Date().toISOString();
  let left = date_now_milliseconds();
  let left2 = multiply(2, 24);
  let left3 = multiply(left2, 60);
  let left4 = multiply(left3, 60);
  let right = multiply(left4, 1000);
  let difference = subtract(left, right);
  let since_iso = new Date(difference).toISOString();
  let hosts = await db
    .prepare(
      "SELECT uid, slug FROM hosts WHERE uid LIKE 'firebase_%' OR uid LIKE 'fb_%'",
    )
    .bind()
    .all();
  let answers = [];
  for (let host of hosts.results) {
    let rows = await db
      .prepare(
        "SELECT confirmed_at, cancelled_at, created_at, day, start_minute, host_timezone FROM meetings WHERE host_uid = ?1",
      )
      .bind(host.uid)
      .all();
    ("Each recent meeting's times - when it was made, confirmed and cancelled, and its day and start in the host's zone - so a phone that missed one can be lined up against what the server held when it synced. Times only, never who.");
    let recent_times = [];
    let recent = 0;
    let waiting = 0;
    let confirmed = 0;
    let cancelled = 0;
    for (let row of rows.results) {
      if (less_than(row.created_at, since_iso)) {
        continue;
      }
      recent = recent + 1;
      recent_times.push({
        created_at: row.created_at,
        confirmed_at: row.confirmed_at,
        cancelled_at: row.cancelled_at,
        day: row.day,
        start_minute: row.start_minute,
        host_timezone: row.host_timezone,
      });
      if (not_equal(row.cancelled_at, null)) {
        cancelled = cancelled + 1;
      } else if (not_equal(row.confirmed_at, null)) {
        confirmed = confirmed + 1;
      } else {
        waiting = waiting + 1;
      }
    }
    let alarms = await calendar_db_host_alarms(db, host.slug, now_iso);
    answers.push({
      meetings_all: rows.results.length,
      made_last_two_days: recent,
      waiting_for_code: waiting,
      confirmed,
      cancelled,
      recent_times,
      alarm_entries: alarms.meetings.length,
      soonest_alarm_start_utc: greater_than(alarms.meetings.length, 0)
        ? alarms.meetings[0].start_utc
        : null,
    });
  }
  let r = {
    now_iso,
    hosts: answers,
  };
  return r;
}
