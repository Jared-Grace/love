import { arguments_assert } from "./arguments_assert.mjs";
import { date_time_zone_from_iso } from "./date_time_zone_from_iso.mjs";
import { modulo } from "./modulo.mjs";
import { multiply } from "./multiply.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
import { calendar_meeting_next_utcs } from "./calendar_meeting_next_utcs.mjs";
export function calendar_meetings_zone_align(meetings, zone, now_iso, weeks) {
  arguments_assert(arguments, 4);
  ("The meetings rows, each written as its day, weekday and start_minute in zone, the host's zone now, so the checks that keep one time from being booked twice, which compare a host's own day and minute, also see a meeting booked while the host's zone was another one. A row written in zone already comes back as it was, so a host whose zone never changed sees no difference.");
  ("★ A MEETING KEEPS ITS MOMENT. A meeting booked at 10:00 in one zone still starts at that instant after the host moves, so it is moved to whatever clock time that instant is in zone, never kept at 10:00 there; the guest's time does not change.");
  ("A weekly one becomes a weekly row from its next week, at that week's clock time in zone, plus a one-time row for each of its next weeks that lands at another clock time there, which happens when the two zones change clocks on different dates. Those later weeks are counted only as far as weeks ahead; the weekly row also holds the first week's clock time in a week that moved, so a check may keep back an hour that is free but never offers one that is held.");
  function at_zone(start_utc, weekly, m) {
    let moment = date_time_zone_from_iso(start_utc).setZone(zone);
    let r = {
      ...m,
      day: moment.toISODate(),
      weekday: modulo(moment.weekday, 7),
      start_minute: multiply(moment.hour, 60) + moment.minute,
      weekly,
      host_timezone: zone,
    };
    return r;
  }
  let rows = [];
  for (let m of meetings) {
    if (equal(m.host_timezone, zone)) {
      rows.push(m);
      continue;
    }
    let b = equal(m.weekly, 1);
    if (not(b)) {
      let first = calendar_meeting_next_utc(m, "1970-01-01T00:00:00.000Z");
      let v = at_zone(first, 0, m);
      rows.push(v);
      continue;
    }
    let starts = calendar_meeting_next_utcs(m, now_iso, weeks);
    if (equal(starts.length, 0)) {
      continue;
    }
    let weekly_row = at_zone(starts[0], 1, m);
    rows.push(weekly_row);
    for (let start_utc of starts) {
      let single = at_zone(start_utc, 0, m);
      let moved = not(
        equal(single.weekday, weekly_row.weekday) &&
          equal(single.start_minute, weekly_row.start_minute),
      );
      if (moved) {
        rows.push(single);
      }
    }
  }
  return rows;
}
