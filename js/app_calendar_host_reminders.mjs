import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { calendar_reminders_due } from "./calendar_reminders_due.mjs";
import { equal } from "./equal.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_centered } from "./html_centered.mjs";
import { html_div } from "./html_div.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_time_local_text } from "./calendar_time_local_text.mjs";
import { calendar_reminder_message } from "./calendar_reminder_message.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_a_href_text_new_tab } from "./html_a_href_text_new_tab.mjs";
import { calendar_chat_url } from "./calendar_chat_url.mjs";
export async function app_calendar_host_reminders(box, key) {
  arguments_assert(arguments, 2);
  ("On the host's home, the confirmed meetings starting in the next 24 hours, each with the reminder written in the guest's own time zone and a link that opens their chat to send it (human, 2026-12-22, chose b: a list the host sends by hand, free, over paid WhatsApp messages).");
  ("Draws nothing when none are due, and nothing when the list cannot load - Your meetings below says that already.");
  ("On WhatsApp the link types the reminder in; Messenger keeps typed text only on some accounts, so the reminder is shown as text to copy and the link opens their profile.");
  let answer = await calendar_api_call("GET", "upcoming", {}, key);
  if (not(answer.body.ok)) {
    return;
  }
  let now_iso = new Date().toISOString();
  let due = calendar_reminders_due(answer.body.meetings, now_iso);
  if (equal(due.length, 0)) {
    return;
  }
  let heading = app_shared_heading(box, "Remind today");
  html_centered(heading);
  for (let meeting of due) {
    let card = html_div(box);
    let name = meeting.other.name || meeting.other.whatsapp;
    html_div_text(
      card,
      name + " - " + calendar_time_local_text(meeting.next_utc),
    );
    let message = calendar_reminder_message(meeting, undefined);
    let messenger = equal(meeting.via, "messenger");
    if (messenger) {
      let shown = html_div_text(card, message);
      app_shared_text_deemphasized(shown);
      if (meeting.profile_url) {
        let href = calendar_chat_url("messenger", meeting.profile_url, message);
        html_a_href_text_new_tab(card, href, "Open their profile to send it");
      }
    } else {
      let href2 = calendar_chat_url(
        "whatsapp",
        meeting.other.whatsapp,
        message,
      );
      html_a_href_text_new_tab(card, href2, "Send reminder on WhatsApp");
    }
  }
}
