import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_time_range_local_text } from "./calendar_time_range_local_text.mjs";
import { calendar_time_local_text } from "./calendar_time_local_text.mjs";
import { html_div } from "./html_div.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { greater_than } from "./greater_than.mjs";
import { app_calendar_meetings_part_draw } from "./app_calendar_meetings_part_draw.mjs";
export function app_calendar_meeting_when_draw(card, meeting) {
  arguments_assert(arguments, 2);
  ("The end shows when the server says how long the meeting is; a server from before it said so answers no length, and the start alone still shows.");
  let when = meeting.meeting_minutes
    ? calendar_time_range_local_text(meeting.next_utc, meeting.meeting_minutes)
    : calendar_time_local_text(meeting.next_utc);
  ('The date and time are bold, so a list of meetings reads by when (human, 2026-11-25: "Your meetings should have bold for date and time"), and so is every week, inside its brackets (human: "\'Every week\' should be bold in (every week)").');
  let when_line = html_div(card);
  let when_part = html_span_text(when_line, when);
  html_style_assign(when_part, {
    "font-weight": "bold",
  });
  ('THE LENGTH IS SAID, BOLD (human, 2026-11-26: "Your meetings: should say 25 minutes in bold"), in brackets as the Booked line says it, and sharing them with every week: "(25 minutes, every week)". A server from before it sent the length sends none, and then only every week shows.');
  let parts = [];
  if (meeting.meeting_minutes) {
    parts.push(meeting.meeting_minutes + " minutes");
  }
  if (meeting.weekly) {
    parts.push("every week");
  }
  if (greater_than(parts.length, 0)) {
    html_span_text(when_line, " (");
    function part_draw(text, index) {
      let r = app_calendar_meetings_part_draw(text, index, when_line);
      return r;
    }
    parts.forEach(part_draw);
    html_span_text(when_line, ")");
  }
}
