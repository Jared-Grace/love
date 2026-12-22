import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_reminder_message(meeting, locale) {
  arguments_assert(arguments, 2);
  ("The reminder a host sends a guest, with the meeting's start and end said in the guest's own saved time zone, so the guest never converts it (human, 2026-12-22: \"send them reminder ... of an upcoming meeting in their own timezone\").");
  ("locale is passed in rather than read from the browser, so a gate gets the same words on every machine; the page passes undefined, the host's own language.");
  let start = new Date(meeting.next_utc);
  let end = new Date(
    start.getTime() + multiply(meeting.meeting_minutes, 60000),
  );
  ('A guest with no saved zone gets the host\'s clock with its zone named, since "your time" would then be a guess.');
  let zone = meeting.other.timezone;
  let options = {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  };
  if (zone) {
    options.timeZone = zone;
  } else {
    options.timeZoneName = "short";
  }
  let format = new Intl.DateTimeFormat(locale, options);
  let when = format.formatRange(start, end);
  let yours = zone ? " (your time)" : "";
  let hello = meeting.other.name ? "Hi " + meeting.other.name + ", " : "Hi, ";
  let r = hello + "a reminder of our call: " + when + yours + ". See you then!";
  return r;
}
