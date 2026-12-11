import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container_centered } from "./app_shared_container_centered.mjs";
import { app_calendar_meeting_when_draw } from "./app_calendar_meeting_when_draw.mjs";
import { app_calendar_meeting_unavailable_draw } from "./app_calendar_meeting_unavailable_draw.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { calendar_person_label } from "./calendar_person_label.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { equal } from "./equal.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_calendar_meeting_profile_confirm_draw } from "./app_calendar_meeting_profile_confirm_draw.mjs";
import { app_calendar_meeting_number_confirm_draw } from "./app_calendar_meeting_number_confirm_draw.mjs";
import { html_a_href_text_new_tab } from "./html_a_href_text_new_tab.mjs";
import { app_calendar_meeting_confirmed_draw } from "./app_calendar_meeting_confirmed_draw.mjs";
import { app_calendar_meeting_cancel_draw } from "./app_calendar_meeting_cancel_draw.mjs";
export function app_calendar_meetings_meeting(
  meetings,
  box,
  key,
  link,
  on_change,
  empty_shown,
) {
  "Draws one card for each meeting: when it is, who it is with, and, while it waits for its code on WhatsApp or Messenger, the host's way to confirm that the guest sent it.";
  arguments_assert(arguments, 6);
  for (let meeting of meetings) {
    let card = app_shared_container_centered(box);
    app_calendar_meeting_when_draw(card, meeting);
    app_calendar_meeting_unavailable_draw(card, meeting);
    let other = meeting.other;
    let with_whom = meeting.hosting ? "Booked by " : "With ";
    html_div_text_content(
      card,
      with_whom +
        calendar_person_label(other.name, other.whatsapp, meeting.profile_url),
    );
    let status = html_div_text(card, "");
    let messenger = equal(meeting.via, "messenger");
    let app_name = messenger ? "Messenger" : "WhatsApp";
    if (meeting.waiting) {
      html_span_text(status, "Waiting for code " + meeting.code + " on ");
      let app_waiting = html_span_text(status, app_name);
      html_style_assign(app_waiting, {
        "font-weight": "bold",
      });
      if (meeting.hosting && messenger) {
        app_calendar_meeting_profile_confirm_draw({
          card,
          meeting,
          status,
          key,
          box,
          link,
          on_change,
          empty_shown,
        });
      } else if (meeting.hosting) {
        app_calendar_meeting_number_confirm_draw({
          card,
          meeting,
          status,
          key,
          box,
          link,
          on_change,
          empty_shown,
        });
      } else {
        html_a_href_text_new_tab(
          card,
          meeting.send_url,
          "Send the code on " + app_name,
        );
      }
    } else {
      app_calendar_meeting_confirmed_draw(card, status, meeting, app_name);
    }
    app_calendar_meeting_cancel_draw({
      card,
      meeting,
      status,
      key,
      box,
      link,
      on_change,
      empty_shown,
    });
  }
}
