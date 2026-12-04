import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named } from "./calendar_db_named.mjs";
import { calendar_db_host_alarms } from "./calendar_db_host_alarms.mjs";
export async function calendar_host_alarms_check(database_name) {
  arguments_assert(arguments, 1);
  ("Why a host's phone might not ring for a meeting on the named calendar database (calendar is live). For each signed-in host, in the order read, counts their meetings made in the last two days by state - waiting for a code, confirmed, cancelled - and gives how many entries and the soonest start the alarms answer holds, which is what the phone reads.");
  ("★ NAMES NOTHING ABOUT ANYONE. No uid, slug, name or number leaves here, only counts and times. Only reads: every statement is a SELECT.");
  let db = calendar_db_named(database_name);
  let now_iso = new Date().toISOString();
  let since_iso = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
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
        "SELECT confirmed_at, cancelled_at, created_at FROM meetings WHERE host_uid = ?1",
      )
      .bind(host.uid)
      .all();
    let recent = 0;
    let waiting = 0;
    let confirmed = 0;
    let cancelled = 0;
    for (let row of rows.results) {
      if (row.created_at < since_iso) {
        continue;
      }
      recent = recent + 1;
      if (row.cancelled_at !== null) {
        cancelled = cancelled + 1;
      } else if (row.confirmed_at !== null) {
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
      alarm_entries: alarms.meetings.length,
      soonest_alarm_start_utc:
        alarms.meetings.length > 0 ? alarms.meetings[0].start_utc : null,
    });
  }
  let r = {
    now_iso,
    hosts: answers,
  };
  return r;
}
