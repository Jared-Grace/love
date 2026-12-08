import { arguments_assert } from "./arguments_assert.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { calendar_weekly_series_plan } from "./calendar_weekly_series_plan.mjs";
import { app_calendar_guest_week_text } from "./app_calendar_guest_week_text.mjs";
import { not } from "./not.mjs";
import { app_calendar_guest_clash_text } from "./app_calendar_guest_clash_text.mjs";
import { greater_than } from "./greater_than.mjs";
import { list_map } from "./list_map.mjs";
export function app_calendar_guest_repeat_words(day, time, chosen) {
  arguments_assert(arguments, 3);
  ('What the every-week card says for the chosen time: {every_details, unavailable, shut}. unavailable is "" when every week is free.');
  ('Every week was first shut when anything was booked at this time on a later week; now only a meeting that itself repeats shuts it (see the plan below). The sentence still names what is in the way: a meeting that itself repeats takes every week from its date, a single one takes its date (human: "this should not be selectable if someone else has already booked every week at this time starting at a future week").');
  ('The taken weeks are skipped, not the card shut (human, 2026-11-25: "These mondays will be scheduled: ... And then every week beginning on ..."), by the plan the server books from. With nothing taken the card says only what it gives (human: "or if it\'s open, then don\'t need to explain"); the weeks it cannot give go on a line of their own in dark red (human: "I am not available to meet on these Mondays at ... (and different color or style so it\'s clear unavailable)").');
  let clashes = property_get_or(chosen, "weekly_clashes", []);
  let plan = calendar_weekly_series_plan(chosen.day, clashes);
  ("A host day is drawn as the guest's own date by moving the chosen meeting's moment on by whole days; across a clock change that is an hour off, which moves the date only for a meeting within an hour of midnight.");
  function week_text(d) {
    let r14 = app_calendar_guest_week_text(d, chosen);
    return r14;
  }
  function weekly_clash(c) {
    let r13 = c.weekly;
    return r13;
  }
  let weekday_plural = day.weekday + "s";
  let every_details = "The same time every week, until you cancel.";
  let unavailable = "";
  if (not(plan.open)) {
    let theirs = clashes.find(weekly_clash);
    every_details = "Not available.";
    unavailable =
      "I am not available to meet every " +
      day.weekday +
      " at " +
      time.label +
      " from " +
      app_calendar_guest_clash_text({
        start_utc: theirs.start_utc,
        weekly: false,
      }) +
      ".";
  } else if (greater_than(plan.taken.length, 0)) {
    every_details =
      "These " +
      weekday_plural +
      " will be scheduled: " +
      list_map(plan.singles, week_text).join(", ") +
      ". And then every week beginning on " +
      week_text(plan.weekly_from) +
      ".";
    unavailable =
      "I am not available to meet on these " +
      weekday_plural +
      " at " +
      time.label +
      ": " +
      list_map(plan.taken, week_text).join(", ") +
      ".";
  }
  let r = {
    every_details,
    unavailable,
    shut: not(plan.open),
  };
  return r;
}
