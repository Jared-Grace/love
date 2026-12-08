import { arguments_assert } from "./arguments_assert.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { equal } from "./equal.mjs";
import { html_a_href_text_new_tab } from "./html_a_href_text_new_tab.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { not } from "./not.mjs";
export function app_calendar_meeting_confirmed_draw(
  card,
  status,
  meeting,
  app_name,
) {
  arguments_assert(arguments, 4);
  ('The app is bold, so where the meeting happens reads at a glance (human, 2026-11-25: "And WhatsApp should be bold"). A later error replaces the whole line, bold part included.');
  html_span_text(status, "Confirmed on ");
  let app_part = html_span_text(status, app_name);
  html_style_assign(app_part, {
    "font-weight": "bold",
  });
  let messenger = equal(meeting.via, "messenger");
  if (meeting.hosting && messenger && meeting.profile_url) {
    html_a_href_text_new_tab(card, meeting.profile_url, "Open their profile");
    let profile_line = html_div_text_content(card, meeting.profile_url);
    app_shared_text_deemphasized(profile_line);
  } else if (meeting.hosting && not(messenger)) {
    let whatsapp_digits = String(meeting.other.whatsapp).replace(/\D/g, "");
    html_a_href_text_new_tab(
      card,
      "https://wa.me/" + whatsapp_digits,
      "Message on WhatsApp",
    );
  }
}
