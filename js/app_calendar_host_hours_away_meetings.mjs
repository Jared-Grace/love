import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { calendar_schedule_end_day } from "./calendar_schedule_end_day.mjs";
import { calendar_meetings_in_days } from "./calendar_meetings_in_days.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { calendar_host_link } from "./calendar_host_link.mjs";
import { app_calendar_meetings_meeting } from "./app_calendar_meetings_meeting.mjs";
export async function app_calendar_host_hours_away_meetings(
  hours,
  from_day,
  box,
) {
  arguments_assert(arguments, 3);
  ('Under a set with no hours, the meetings still booked in that time, drawn as the same cards Your meetings draws, so the host can see whom to message before going away (human, 2026-12-13: "would it reuse the same existing meetings ui just with warning added?"). Draws nothing when none fall in it. hours is as ',
    fn_name("app_calendar_host_hours"),
    " builds it.");
  ("A cancel on a card redraws the whole list into the box and then calls the change it was given, so the change draws this warning again over it; a confirm redraws the whole list and calls nothing, so after one the box shows every meeting until the list is opened again.");
  let answer = await calendar_api_call("GET", "upcoming", {}, hours.key);
  html_clear(box);
  if (not(answer.body.ok)) {
    return;
  }
  let today = hours.today;
  let start_day = greater_than(from_day, today) ? from_day : today;
  let end_day = calendar_schedule_end_day(hours.settings.schedules, from_day);
  ("Meetings the host booked with someone else are listed too, since being away misses those just the same.");
  let away = calendar_meetings_in_days(
    answer.body.meetings,
    start_day,
    end_day,
  );
  if (equal(away.length, 0)) {
    return;
  }
  let warning = html_div_text(
    box,
    "⚠️ These meetings still happen in this time. Message them, or cancel:",
  );
  html_style_assign(warning, {
    "font-weight": "bold",
  });
  let host_now = hours.settings.host;
  let link = host_now ? calendar_host_link(host_now.slug) : null;
  async function redraw() {
    await app_calendar_host_hours_away_meetings(hours, from_day, box);
  }
  app_calendar_meetings_meeting(away, box, hours.key, link, redraw, true);
}
