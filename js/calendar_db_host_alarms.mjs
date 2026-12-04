import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_weekly_closed_utc } from "./calendar_weekly_closed_utc.mjs";
import { not } from "./not.mjs";
import { calendar_meeting_next_utcs } from "./calendar_meeting_next_utcs.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
export async function calendar_db_host_alarms(db, slug, now_iso) {
  arguments_assert(arguments, 3);
  ("What the host whose booking link is slug needs their phone to ring for: {meetings}, soonest first, each with start_utc (when it starts, the next time for a weekly one), duration_minutes (how long it lasts) and ahead_minutes (how many minutes before the start an alarm rings, one alarm for each). Answers null when no host has that link.");
  ('ahead_minutes sits on EACH MEETING (human, 2026-11-21: "ahead minutes should be per meeting?" - yes), so one meeting can later ring earlier or more often than another without the phone app changing.');
  ('★ TIMES ONLY, AND SO IT IS PUBLIC (human, 2026-11-21: "should it just have times, and then I have to consult an app while logged in? this protects user data"). No name, number, profile or code leaves here. The hours that are booked could already be worked out from the public weekly hours and the free hours the booking page shows, so this tells a stranger nothing they could not learn already.');
  ("★ ONLY CONFIRMED MEETINGS RING. One still waiting for its code is not a meeting yet - unconfirmed ones are cancelled a day after booking - and an alarm for it would ring for nobody.");
  ("The time is given in UTC and the phone writes it in its own zone, so the alarm and its label stay right when the host travels or the clocks change.");
  ('ahead_minutes is the same for every meeting for now (human, 2026-11-21: "ring ahead like 5 min - meetings could have multiple advance alarms to be safer"); a host or meeting setting can replace the list without changing the shape.');
  ('★ THE LAST ALARM RINGS AT THE START (0). The phone drops a warning whose time has passed, and the host\'s own instant time starts 7 minutes after booking, so 15 had passed before booking and 5 left under a minute to sync (human, 2026-12-04: "i synced right after schedule but no alarm" - made and confirmed 10:51:04, 5-minute warning due 10:52:00). A ring at the start is set by any sync before the meeting, and the phone needs no new app: it already sets one alarm per entry and labels it "in 0 min".');
  let host = await db
    .prepare("SELECT uid FROM hosts WHERE slug = ?1")
    .bind(slug)
    .first();
  if (equal(host, null)) {
    return null;
  }
  let read = await db
    .prepare(
      `SELECT meetings.host_timezone, meetings.day, meetings.weekday, meetings.start_minute, meetings.weekly, hosts.meeting_minutes
FROM meetings JOIN hosts ON hosts.uid = meetings.host_uid
WHERE meetings.host_uid = ?1 AND meetings.cancelled_at IS NULL AND meetings.confirmed_at IS NOT NULL`,
    )
    .bind(host.uid)
    .all();
  ('★ A WEEKLY MEETING SENDS ITS NEXT FOUR WEEKS, each its own entry (human, 2026-11-30, chose to send the alarms "more than one week ahead"): the phone keeps the last answer it read, so a phone that cannot reach the server for up to four weeks still rings every week. The phone sets one alarm per entry and already did, so no phone app needs changing. Weeks someone else holds are not among them - those are before the weekly series starts, and the one-time meetings of the same booking ring for them on their own.');
  ('A week the host has closed does not ring (human, 2026-11-30, chose "show host closed days as unavailable"): the same closed weeks the meetings list names as not available (',
    fn_name("calendar_weekly_closed_utc"),
    ") are left out of the four, so a closed week leaves a gap rather than reaching a fifth week.");
  let busy_read = await db
    .prepare(
      "SELECT day, start_minute, end_minute FROM openings_dated WHERE host_uid = ?1 AND open = 0",
    )
    .bind(host.uid)
    .all();
  let meetings = [];
  for (let meeting of read.results) {
    let closed_utc = equal(meeting.weekly, 1)
      ? calendar_weekly_closed_utc(
          meeting,
          meeting.meeting_minutes,
          busy_read.results,
          now_iso,
        )
      : [];
    function open_start(s) {
      let b2 = closed_utc.includes(s);
      let r_open = not(b2);
      return r_open;
    }
    let starts = calendar_meeting_next_utcs(meeting, now_iso, 4).filter(
      open_start,
    );
    for (let start_utc of starts) {
      meetings.push({
        start_utc,
        duration_minutes: meeting.meeting_minutes,
        ahead_minutes: [15, 5, 0],
      });
    }
  }
  function soonest(a, b) {
    let r2 = less_than(a.start_utc, b.start_utc)
      ? -1
      : greater_than(a.start_utc, b.start_utc)
        ? 1
        : 0;
    return r2;
  }
  meetings.sort(soonest);
  let r = {
    meetings,
  };
  return r;
}
