import { greater_than } from "./greater_than.mjs";
import { not_equal } from "./not_equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named } from "./calendar_db_named.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
import { calendar_db_upcoming } from "./calendar_db_upcoming.mjs";
import { calendar_db_host_alarms } from "./calendar_db_host_alarms.mjs";
export async function calendar_saved_rows_check(database_name) {
  arguments_assert(arguments, 1);
  ('Reads every meeting saved in the named calendar database - calendar (live) or calendar_test - and runs the very code the server runs over them, so rows written by older versions are proven to read right under the current code (human, 2026-11-30, chose to "check what the saved database holds"). Only reads: every statement is a SELECT, and the two server functions it calls write nothing.');
  ("Each saved meeting must have a real date, the weekday of that date, a minute inside the day, a time zone the clock library knows, and a next time that can be worked out. Then for every person still in a meeting the meetings list must answer, each next time a real moment still ahead and never also listed as not available; and for every host the alarms must answer, every ring a real moment still ahead, soonest first.");
  ("★ NAMES NOTHING ABOUT ANYONE. Problems are told by meeting number, or by a person's or host's place in the order read, never by uid, slug, name or number, so the answer can be printed and kept.");
  let db = calendar_db_named(database_name);
  let now_iso = new Date().toISOString();
  let now_ms = Date.parse(now_iso);
  let problems = [];
  function moment_ahead(value) {
    let ms = Date.parse(value);
    let r = Number.isFinite(ms) && greater_than(ms, now_ms);
    return r;
  }
  let read = await db
    .prepare(
      "SELECT id, host_uid, guest_uid, host_timezone, day, weekday, start_minute, weekly, cancelled_at FROM meetings",
    )
    .all();
  let rows = read.results;
  let people = new Set();
  for (let row of rows) {
    let where = "meeting " + row.id;
    let v = String(row.day);
    let b = /^\d{4}-\d{2}-\d{2}$/.test(v);
    if (not(b)) {
      problems.push(where + ": day is not a date");
      continue;
    }
    let left = new Date(row.day + "T00:00:00Z").getUTCDay();
    if (not_equal(left, row.weekday)) {
      problems.push(where + ": weekday is not the weekday of its day");
    }
    if (
      not(
        greater_than_equal(row.start_minute, 0) &&
          less_than(row.start_minute, 1440),
      )
    ) {
      problems.push(where + ": start minute is outside the day");
    }
    try {
      new Intl.DateTimeFormat("en", {
        timeZone: row.host_timezone,
      });
      calendar_meeting_next_utc(row, now_iso);
    } catch (e) {
      problems.push(where + ": " + String(e.message).slice(0, 120));
    }
    if (equal(row.cancelled_at, null)) {
      people.add(row.host_uid);
      people.add(row.guest_uid);
    }
  }
  let people_index = 0;
  let meetings_listed = 0;
  for (let uid of people) {
    people_index += 1;
    let where = "person " + people_index;
    try {
      let listed = await calendar_db_upcoming(db, uid, now_iso);
      for (let meeting of listed.meetings) {
        meetings_listed += 1;
        let b2 = moment_ahead(meeting.next_utc);
        if (not(b2)) {
          problems.push(
            where +
              ", meeting " +
              meeting.id +
              ": next time is not a moment ahead",
          );
        }
        let unavailable = meeting.unavailable_utc ?? [];
        let b3 = unavailable.every(moment_ahead);
        if (not(b3)) {
          problems.push(
            where +
              ", meeting " +
              meeting.id +
              ": a not-available week is not a moment ahead",
          );
        }
        if (unavailable.includes(meeting.next_utc)) {
          problems.push(
            where +
              ", meeting " +
              meeting.id +
              ": next time is also listed as not available",
          );
        }
      }
    } catch (e) {
      problems.push(
        where + ": meetings list threw " + String(e.message).slice(0, 120),
      );
    }
  }
  let hosts = await db.prepare("SELECT slug FROM hosts").all();
  let host_index = 0;
  let rings = 0;
  for (let host of hosts.results) {
    host_index += 1;
    let where = "host " + host_index;
    try {
      let alarms = await calendar_db_host_alarms(db, host.slug, now_iso);
      function start_of(m) {
        let r2 = m.start_utc;
        return r2;
      }
      let starts = alarms.meetings.map(start_of);
      rings += starts.length;
      let b4 = starts.every(moment_ahead);
      if (not(b4)) {
        problems.push(where + ": an alarm is not a moment ahead");
      }
      let left2 = starts.join();
      let right = [...starts].sort().join();
      if (not_equal(left2, right)) {
        problems.push(where + ": alarms are not soonest first");
      }
    } catch (e) {
      problems.push(
        where + ": alarms threw " + String(e.message).slice(0, 120),
      );
    }
  }
  let r3 = {
    meetings_saved: rows.length,
    people: people.size,
    meetings_listed,
    hosts: hosts.results.length,
    alarms: rings,
    problems,
  };
  return r3;
}
