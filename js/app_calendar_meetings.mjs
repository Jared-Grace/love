import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_calendar_proofs_waiting } from "./app_calendar_proofs_waiting.mjs";
import { equal } from "./equal.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_centered } from "./html_centered.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_container_centered } from "./app_shared_container_centered.mjs";
import { calendar_time_range_local_text } from "./calendar_time_range_local_text.mjs";
import { calendar_time_local_text } from "./calendar_time_local_text.mjs";
import { html_div } from "./html_div.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { greater_than } from "./greater_than.mjs";
import { list_map } from "./list_map.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { calendar_person_label } from "./calendar_person_label.mjs";
import { html_a_href_text_new_tab } from "./html_a_href_text_new_tab.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_confirm_over_red } from "./app_shared_confirm_over_red.mjs";
import { app_shared_button_red } from "./app_shared_button_red.mjs";
export async function app_calendar_meetings(
  box,
  key,
  link,
  on_change,
  empty_shown,
) {
  arguments_assert(arguments, 5);
  ("link is the host's booking link, for the reply to a guest whose code arrived, or null on a guest's page, which has no codes to confirm.");
  ('empty_shown says whether an empty list still draws, as "Your meetings" over "None yet.". The host\'s page passes true, because no bookings is news to a host. The guest\'s page passes false and draws nothing, because the list sits at the top of the guest\'s page, and an empty heading there is the first thing a returning guest would see while telling them nothing.');
  ("on_change runs after a cancel, so whatever else the page shows can catch up - the guest's open hours above, where the freed time must show again (a cancel left a weekday saying it was unavailable until the page was reloaded).");
  ("Draws, inside box, every upcoming meeting the session key belongs to - the ones it booked and the ones it hosts - soonest first, and draws them again after any change.");
  ("A meeting still waiting says so. The guest sees the code and a button that opens WhatsApp to the host with it typed, to send again. The host sees who booked and a place to type the number the code came from, then confirm. Both may cancel.");
  ("A Messenger meeting is confirmed with the link to the sender's profile instead of a number, and once confirmed the host can open that profile.");
  ("Everything a guest typed is drawn as plain text, never markup, because the host's page shows it.");
  ("The box is emptied only once the answer is in, so the meetings already drawn stay on screen through the wait instead of leaving a blank that reads as nothing happening.");
  let answer = await calendar_api_call("GET", "upcoming", {}, key);
  html_clear(box);
  if (not(answer.body.ok)) {
    html_div_text(box, "Could not load your meetings. Try again later.");
    return;
  }
  let meetings = answer.body.meetings;
  ("A host sees first the guests waiting for them to see a code arrive, since each is waiting on the host before they can pick a time. A guest's answer holds none.");
  async function redraw() {
    await app_calendar_meetings(box, key, link, on_change, empty_shown);
  }
  let proofs = property_get_or(answer.body, "proofs", []);
  app_calendar_proofs_waiting(box, proofs, key, link, redraw);
  let empty = equal(meetings.length, 0);
  if (empty && not(empty_shown)) {
    return;
  }
  let heading = app_shared_heading(box, "Your meetings");
  html_centered(heading);
  if (empty) {
    let none = html_div_text(box, "None yet.");
    app_shared_text_deemphasized(none);
    return;
  }
  for (let meeting of meetings) {
    let card = app_shared_container_centered(box);
    ("The end shows when the server says how long the meeting is; a server from before it said so answers no length, and the start alone still shows.");
    let when = meeting.meeting_minutes
      ? calendar_time_range_local_text(
          meeting.next_utc,
          meeting.meeting_minutes,
        )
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
        if (greater_than(index, 0)) {
          html_span_text(when_line, ", ");
        }
        let bold_part = html_span_text(when_line, text);
        html_style_assign(bold_part, {
          "font-weight": "bold",
        });
      }
      parts.forEach(part_draw);
      html_span_text(when_line, ")");
    }
    ('THE SKIPPED WEEKS ARE LISTED UNDER A WEEKLY MEETING (human, 2026-11-29: "if they choose weekly but some date(s) are unavailable, then those should be listed clearly as unavailable when they see their upcoming meetings"), each date in the reader\'s own clock and language, from what the server works out on each read. A server from before it said so answers none, and nothing is drawn.');
    let unavailable_utc = property_get_or(meeting, "unavailable_utc", []);
    if (greater_than(unavailable_utc.length, 0)) {
      function unavailable_text(start_utc) {
        let r_date = new Date(start_utc).toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        return r_date;
      }
      let unavailable_line = html_div(card);
      let unavailable_label = html_span_text(
        unavailable_line,
        "Not available: ",
      );
      html_style_assign(unavailable_label, {
        "font-weight": "bold",
      });
      let text3 = list_map(unavailable_utc, unavailable_text).join("; ");
      html_span_text(unavailable_line, text3);
    }
    let other = meeting.other;
    let with_whom = meeting.hosting ? "Booked by " : "With ";
    html_div_text_content(
      card,
      with_whom +
        calendar_person_label(other.name, other.whatsapp, meeting.profile_url),
    );
    let whatsapp_digits = String(other.whatsapp).replace(/\D/g, "");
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
        ("The guest typed their own profile link when booking; it is shown to open and filled in below, so the host confirms as it is when the code came from that profile, or pastes the real sender's link when it did not.");
        if (meeting.profile_url) {
          html_a_href_text_new_tab(
            card,
            meeting.profile_url,
            "Open the profile they gave",
          );
        }
        let profile_hint = html_div_text(
          card,
          "When the code arrives, check the link below is the profile that sent it, then Confirm:",
        );
        app_shared_text_deemphasized(profile_hint);
        let profile = html_input_text(card, "facebook.com/their.name");
        app_shared_input_style(profile);
        if (meeting.profile_url) {
          html_value_set(profile, meeting.profile_url);
        }
        async function profile_confirm() {
          let sent = await calendar_api_call(
            "POST",
            "confirm",
            {
              via: "messenger",
              code: meeting.code,
              profile: html_value_get(profile),
            },
            key,
          );
          if (not(sent.body.ok)) {
            let words = {
              profile: "Paste a Facebook or Messenger profile link.",
              no_code: "That code is not waiting any more.",
            };
            let text = property_get_or(
              words,
              sent.body.reason,
              "Could not confirm. Try again.",
            );
            html_text_content_set(status, text);
            return;
          }
          await app_calendar_meetings(box, key, link, on_change, empty_shown);
        }
        app_shared_button_green(card, "Confirm", profile_confirm);
      } else if (meeting.hosting) {
        let number_hint = html_div_text(
          card,
          "When the code arrives, type the number it came from:",
        );
        app_shared_text_deemphasized(number_hint);
        let number = html_input_text(card, "+1 555 123 4567");
        app_shared_input_style(number);
        async function lambda() {
          let sent = await calendar_api_call(
            "POST",
            "confirm",
            {
              code: meeting.code,
              whatsapp: html_value_get(number),
            },
            key,
          );
          if (not(sent.body.ok)) {
            let words = {
              number: "That number did not book this meeting.",
              no_code: "That code is not waiting any more.",
            };
            let text2 = property_get_or(
              words,
              sent.body.reason,
              "Could not confirm. Try again.",
            );
            html_text_content_set(status, text2);
            return;
          }
          await app_calendar_meetings(box, key, link, on_change, empty_shown);
        }
        app_shared_button_green(card, "Confirm", lambda);
      } else {
        html_a_href_text_new_tab(
          card,
          meeting.send_url,
          "Send the code on " + app_name,
        );
      }
    } else {
      ('The app is bold, so where the meeting happens reads at a glance (human, 2026-11-25: "And WhatsApp should be bold"). A later error replaces the whole line, bold part included.');
      html_span_text(status, "Confirmed on ");
      let app_part = html_span_text(status, app_name);
      html_style_assign(app_part, {
        "font-weight": "bold",
      });
      if (meeting.hosting && messenger && meeting.profile_url) {
        html_a_href_text_new_tab(
          card,
          meeting.profile_url,
          "Open their profile",
        );
        let profile_line = html_div_text_content(card, meeting.profile_url);
        app_shared_text_deemphasized(profile_line);
      } else if (meeting.hosting && not(messenger)) {
        html_a_href_text_new_tab(
          card,
          "https://wa.me/" + whatsapp_digits,
          "Message on WhatsApp",
        );
      }
    }
    async function lambda2() {
      let cancelled = await calendar_api_call(
        "POST",
        "cancel",
        {
          id: meeting.id,
        },
        key,
      );
      if (not(cancelled.body.ok)) {
        html_text_content_set(status, "Could not cancel. Try again.");
        return;
      }
      await app_calendar_meetings(box, key, link, on_change, empty_shown);
      await on_change();
    }
    ('Cancel asks first, in a box over the page (human, 2026-11-24: "cancel meeting button should confirm dialog"): a cancel frees the time for anyone, so a slip of the finger could lose it.');
    function cancel_ask() {
      app_shared_confirm_over_red(
        "Cancel this meeting? Its time is then open for anyone to book.",
        "Yes, cancel the meeting",
        "Keep your meeting",
        lambda2,
      );
    }
    ('ONE VOICE: "your" (human, 2026-11-26, chose it after asking "Should first/second person be consistent?" of "Your meetings" over "Cancel my meeting"): the page is the host speaking to the guest, buttons included.');
    app_shared_button_red(card, "Cancel your meeting", cancel_ask);
  }
}
