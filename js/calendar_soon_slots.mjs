import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { date_time_zone_from_iso } from "./date_time_zone_from_iso.mjs";
import { multiply } from "./multiply.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { calendar_meeting_minutes_overlap } from "./calendar_meeting_minutes_overlap.mjs";
export function calendar_soon_slots(
  zone,
  now_iso,
  soon_minutes,
  hours_grace,
  meetings,
  meeting_minutes,
) {
  arguments_assert(arguments, 6);
  ("★ A QUICK TEST TIME FOLLOWS THE OVERLAP RULE LIKE ANY OTHER (human, 2026-12-16, choosing this over letting test calls overlap): a minute is left out while any meeting, single or weekly, still runs over it (see ",
    fn_name("calendar_meeting_minutes_overlap"),
    "), so what is shown can always be booked; to test again sooner, cancel the last test call.");
  ("The extra times offered to everyone on the test Worker, and on the live one only to the host's own number, outside every opening and the notice (human, 2026-11-23: \"offer a time 2 minutes from now? goal is rapid iteration\"): soon_minutes null - every other guest on the live Worker - gives none. Otherwise the page (hours_grace 0) gets the one whole minute soon_minutes from now, and a booking (hours_grace 1) every whole minute from an hour before that up to it that has not yet started, so a time shown when the page opened can still be booked a while later, the way an ordinary hour can. Each comes in the host's zone and day, like an ordinary one.");
  ("A minute a meeting already holds is left out, so the test time cannot be booked twice.");
  if (equal(soon_minutes, null)) {
    let r2 = [];
    return r2;
  }
  let moment_now = date_time_zone_from_iso(now_iso).setZone(zone);
  let minute_now = moment_now.startOf("minute");
  let slots = [];
  for (
    let back = multiply(hours_grace, 60);
    greater_than_equal(back, 0);
    back--
  ) {
    let moment_slot = minute_now.plus({
      minutes: subtract(soon_minutes, back),
    });
    if (less_than_equal(moment_slot, moment_now)) {
      continue;
    }
    let day = moment_slot.toISODate();
    let minute = multiply(moment_slot.hour, 60) + moment_slot.minute;
    let weekday = new Date(day + "T00:00:00Z").getUTCDay();
    function held(m) {
      let r =
        equal(m.cancelled_at, null) &&
        (equal(m.day, day) ||
          (equal(m.weekly, 1) &&
            equal(m.weekday, weekday) &&
            less_than_equal(m.day, day))) &&
        calendar_meeting_minutes_overlap(
          m.start_minute,
          minute,
          meeting_minutes,
        );
      return r;
    }
    if (meetings.some(held)) {
      continue;
    }
    slots.push({
      day,
      start_minute: minute,
      start_utc: moment_slot.toUTC().toISO(),
      soon: true,
    });
  }
  return slots;
}
