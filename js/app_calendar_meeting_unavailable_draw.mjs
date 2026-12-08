import { arguments_assert } from "./arguments_assert.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { html_div } from "./html_div.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { list_map } from "./list_map.mjs";
export function app_calendar_meeting_unavailable_draw(card, meeting) {
  arguments_assert(arguments, 2);
  ('THE SKIPPED WEEKS ARE LISTED UNDER A WEEKLY MEETING (human, 2026-11-29: "if they choose weekly but some date(s) are unavailable, then those should be listed clearly as unavailable when they see their upcoming meetings"), each date in the reader\'s own clock and language, from what the server works out on each read. A server from before it said so answers none, and nothing is drawn.');
  let unavailable_utc = property_get_or(meeting, "unavailable_utc", []);
  let b = greater_than(unavailable_utc.length, 0);
  if (not(b)) {
    return;
  }
  function unavailable_text(start_utc) {
    let r_date = new Date(start_utc).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    return r_date;
  }
  let unavailable_line = html_div(card);
  let unavailable_label = html_span_text(unavailable_line, "Not available: ");
  html_style_assign(unavailable_label, {
    "font-weight": "bold",
  });
  let text = list_map(unavailable_utc, unavailable_text).join("; ");
  html_span_text(unavailable_line, text);
}
