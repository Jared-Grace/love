import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container } from "./app_shared_container.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { calendar_time_range_local_text } from "./calendar_time_range_local_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_calendar_private_link_draw } from "./app_calendar_private_link_draw.mjs";
export function app_calendar_guest_draw_done({
  box,
  booked,
  host,
  app_name,
  weekly_booked,
  slug,
  key,
}) {
  arguments_assert(arguments, 1);
  let done = app_shared_container(box);
  ("The guest was proven before booking, so the meeting is final the moment it is written, and the page says so plainly: booked.");
  let booked_line = html_div_text_content(
    done,
    "✅ Booked: " +
      calendar_time_range_local_text(
        booked.body.start_utc,
        host.meeting_minutes,
      ) +
      " (" +
      host.meeting_minutes +
      " minutes)",
  );
  ('The length is said beside the times, not left to be worked out from them (human, 2026-11-24: "booked should say meeting length").');
  html_style_assign(booked_line, {
    "font-size": "1.3em",
    "font-weight": "bold",
  });
  ('IF GOD WILLS (human, 2026-11-26: "Booked... I will meet you / Can it say / If God wills I will meet you"), as the proof form already says "if God wills you can schedule a meeting".');
  html_div_text(
    done,
    "If God wills, I will meet you on " +
      app_name +
      (weekly_booked ? " at this time every week." : " at this time."),
  );
  html_div_text(
    done,
    "To change or cancel this meeting, or to book another, use your private link.",
  );
  app_calendar_private_link_draw(done, slug, key);
}
