import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { calendar_meetings_overlapping } from "./calendar_meetings_overlapping.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { calendar_host_link } from "./calendar_host_link.mjs";
import { app_calendar_meetings_meeting } from "./app_calendar_meetings_meeting.mjs";
export async function app_calendar_host_rules_clashes(settings, key, box) {
  arguments_assert(arguments, 3);
  ("Under the booking rules, the meetings already booked that now overlap each other (",
    fn_name("calendar_meetings_overlapping"),
    "), drawn as the same cards Your meetings draws with a warning over them, so a host who made meetings longer can message or cancel one (human, 2026-12-18, chose warning over refusing the change). Draws nothing when none overlap. Built like ",
    fn_name("app_calendar_host_hours_away_meetings"),
    ".");
  let answer = await calendar_api_call("GET", "upcoming", {}, key);
  html_clear(box);
  if (not(answer.body.ok)) {
    return;
  }
  let clashing = calendar_meetings_overlapping(answer.body.meetings);
  if (equal(clashing.length, 0)) {
    return;
  }
  let warning = html_div_text(
    box,
    "⚠️ These meetings now overlap each other. Message one of them, or cancel:",
  );
  html_style_assign(warning, {
    "font-weight": "bold",
  });
  let host_now = settings.host;
  let link = host_now ? calendar_host_link(host_now.slug) : null;
  async function redraw() {
    await app_calendar_host_rules_clashes(settings, key, box);
  }
  app_calendar_meetings_meeting(clashing, box, key, link, redraw, true);
}
