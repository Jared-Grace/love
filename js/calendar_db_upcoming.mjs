import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_map } from "./list_map.mjs";
import { calendar_weekly_unavailable_utc } from "./calendar_weekly_unavailable_utc.mjs";
import { calendar_weekly_closed_utc } from "./calendar_weekly_closed_utc.mjs";
import { calendar_meeting_next_utcs } from "./calendar_meeting_next_utcs.mjs";
import { not } from "./not.mjs";
import { calendar_send_url } from "./calendar_send_url.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
export async function calendar_db_upcoming(db, uid, now_iso) {
  arguments_assert(arguments, 3);
  ("The meetings uid has not cancelled and that have not all passed, both the ones uid booked and the ones booked with uid as host, soonest first. Each names the other person - name, WhatsApp, time zone - since that is who to call, and says when it next starts in UTC. waiting is true until the host has confirmed the guest's code; code is shown to both, so the guest can send it again.");
  ("via says which app the meeting is held on; send_url opens that app to the host with the code typed, and profile_url is the Messenger profile the host confirmed it from.");
  let read = await db
    .prepare(
      `SELECT meetings.id, meetings.host_uid, meetings.guest_uid, meetings.host_timezone, meetings.day, meetings.weekday, meetings.start_minute, meetings.weekly, meetings.code, meetings.confirmed_at, meetings.via, meetings.profile_url,
  other.uid AS other_uid, other.name AS other_name, other.whatsapp AS other_whatsapp, other.timezone AS other_timezone,
  h.messenger AS host_messenger, h.meeting_minutes AS meeting_minutes, hp.whatsapp AS host_whatsapp
FROM meetings JOIN people AS other
  ON other.uid = CASE WHEN meetings.host_uid = ?1 THEN meetings.guest_uid ELSE meetings.host_uid END
LEFT JOIN hosts AS h ON h.uid = meetings.host_uid
LEFT JOIN people AS hp ON hp.uid = meetings.host_uid
WHERE meetings.cancelled_at IS NULL AND (meetings.host_uid = ?1 OR meetings.guest_uid = ?1)`,
    )
    .bind(uid)
    .all();
  let upcoming = [];
  for (let meeting of read.results) {
    let next_utc = calendar_meeting_next_utc(meeting, now_iso);
    ("A weekly meeting carries the earlier weeks it skips, worked out from the one-time meetings someone else holds at this host and time (",
      fn_name("calendar_weekly_unavailable_utc"),
      "); never whose they are. Empty for a one-time meeting.");
    ("Someone else's meeting counts when it overlaps this one's minutes, not only when it starts at the same minute, the same rule the booking steps around (",
      fn_name("calendar_meeting_minutes_overlap"),
      ").");
    ("A meeting the day before or after counts too when one runs across midnight into the other: it is moved 1440 minutes and read as the day it reaches, the same three days ",
      fn_name("calendar_meeting_holds_minute"),
      " checks.");
    let unavailable_utc = [];
    if (equal(meeting.weekly, 1) && not_equal(next_utc, null)) {
      let others = await db
        .prepare(
          "SELECT day FROM meetings WHERE host_uid = ?1 AND guest_uid != ?2 AND start_minute < ?3 + ?5 AND ?3 < start_minute + ?5 AND weekly = 0 AND cancelled_at IS NULL AND day < ?4" +
            " UNION SELECT date(day, '+1 day') AS day FROM meetings WHERE host_uid = ?1 AND guest_uid != ?2 AND start_minute - 1440 < ?3 + ?5 AND ?3 < start_minute - 1440 + ?5 AND weekly = 0 AND cancelled_at IS NULL AND date(day, '+1 day') < ?4" +
            " UNION SELECT date(day, '-1 day') AS day FROM meetings WHERE host_uid = ?1 AND guest_uid != ?2 AND start_minute + 1440 < ?3 + ?5 AND ?3 < start_minute + 1440 + ?5 AND weekly = 0 AND cancelled_at IS NULL AND date(day, '-1 day') < ?4",
        )
        .bind(
          meeting.host_uid,
          meeting.guest_uid,
          meeting.start_minute,
          meeting.day,
          meeting.meeting_minutes,
        )
        .all();
      function other_day(o) {
        let r_day = o.day;
        return r_day;
      }
      let taken_days = list_map(others.results, other_day);
      unavailable_utc = calendar_weekly_unavailable_utc(
        meeting,
        taken_days,
        now_iso,
      );
      ("★ WEEKS THE HOST HAS CLOSED ARE UNAVAILABLE TOO (human, 2026-11-30, chose \"show host closed days as unavailable\"): every closed stretch on the meeting's weekday that touches its minutes, from the series' first day on (",
        fn_name("calendar_weekly_closed_utc"),
        "). The next time shown then skips a closed week, so the page never names as next a week it also lists as not available.");
      let busy_read = await db
        .prepare(
          "SELECT day, start_minute, end_minute FROM openings_dated WHERE host_uid = ?1 AND open = 0 AND day >= ?2",
        )
        .bind(meeting.host_uid, meeting.day)
        .all();
      let closed_utc = calendar_weekly_closed_utc(
        meeting,
        meeting.meeting_minutes,
        busy_read.results,
        now_iso,
      );
      let starts = calendar_meeting_next_utcs(
        meeting,
        now_iso,
        closed_utc.length + 1,
      );
      function open_start(s) {
        let b2 = closed_utc.includes(s);
        let r_open = not(b2);
        return r_open;
      }
      next_utc = starts.find(open_start) ?? null;
      let v = unavailable_utc.concat(closed_utc);
      unavailable_utc = [...new Set(v)].sort();
    }
    if (not_equal(next_utc, null)) {
      upcoming.push({
        id: meeting.id,
        hosting: equal(meeting.host_uid, uid),
        weekly: equal(meeting.weekly, 1),
        waiting: equal(meeting.confirmed_at, null),
        code: meeting.code,
        via: meeting.via,
        profile_url: meeting.profile_url,
        send_url: equal(meeting.code, null)
          ? null
          : calendar_send_url(
              meeting.via,
              meeting.host_whatsapp,
              meeting.host_messenger,
              meeting.code,
            ),
        next_utc,
        unavailable_utc,
        meeting_minutes: meeting.meeting_minutes,
        other: {
          uid: meeting.other_uid,
          name: meeting.other_name,
          whatsapp: meeting.other_whatsapp,
          timezone: meeting.other_timezone,
        },
      });
    }
  }
  function lambda(a, b) {
    let r = less_than(a.next_utc, b.next_utc)
      ? -1
      : greater_than(a.next_utc, b.next_utc)
        ? 1
        : 0;
    return r;
  }
  upcoming.sort(lambda);
  return upcoming;
}
