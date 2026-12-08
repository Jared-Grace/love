import { app_calendar_guest_times_start } from "./app_calendar_guest_times_start.mjs";
import { app_calendar_guest_redraw } from "./app_calendar_guest_redraw.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { app_calendar_guest_app_where_text } from "./app_calendar_guest_app_where_text.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container } from "./app_shared_container.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_host_window } from "./calendar_host_window.mjs";
import { app_shared_heading_big } from "./app_shared_heading_big.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_clear } from "./html_clear.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { greater_than } from "./greater_than.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_calendar_share_link_draw } from "./app_calendar_share_link_draw.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
import { list_map } from "./list_map.mjs";
import { app_shared_choice_cards } from "./app_shared_choice_cards.mjs";
import { app_calendar_guest_proof_waiting } from "./app_calendar_guest_proof_waiting.mjs";
import { app_calendar_guest_proof_form } from "./app_calendar_guest_proof_form.mjs";
export async function app_calendar_guest(parent, slug, key, on_key, on_booked) {
  arguments_assert(arguments, 5);
  ("on_booked(draw) runs once a booking is written; draw(box) draws what was booked and the guest's link into box. The page draws it at its top and goes back to its home screen, the guest's meetings with the hours under them (human, 2026-11-24: \"when booked meeting should take back to home screen that says your meetings but the info should be at the top\").");
  ("The booking screen a guest reaches from a host's link (#host=<slug>): first how to reach them and a code to send the host, then - once the host has seen the code arrive - the host's open hours in the guest's own clock and a Book that is final at once.");
  ("key is the guest's session key, or null. The first code answers a new key, handed to on_key so the page keeps it; the guest never signs in.");
  ("A host who has set a Messenger name lets the guest pick WhatsApp or Messenger; a Messenger guest gives no number, and sends the code from Messenger instead.");
  ("Hours are drawn in the guest's own time zone, read from the browser; the booking sends that zone so the host's page can say it.");
  let card = app_shared_container(parent);
  let free = await calendar_api_call(
    "GET",
    "free",
    {
      host: slug,
    },
    key,
  );
  if (not(free.body.ok)) {
    let words = equal(free.body.reason, "no_host")
      ? "This booking link is not in use."
      : "Could not load the open hours. Try again later.";
    html_div_text(card, words);
    return;
  }
  let host = free.body.host;
  let booking_window = calendar_host_window(host);
  ('The card\'s name is its biggest line, above the meeting length (human, 2026-11-25: "top main card has book a meeting be more prominent").');
  app_shared_heading_big(card, "Book a meeting with " + host.name);
  let zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  ('The length stands out on its own line, as big as a heading (human: "What about making the 25 minutes stand out more visually?").');
  app_shared_heading(card, host.meeting_minutes + " minutes (or less)");
  ('★ A GUEST MAY BE PROVEN ON BOTH APPS (human, 2026-11-24: "it should allow multiple communications as confirmed"). The page meets on the app they chose last on this device, when they have asked to be proven on it; otherwise on the one they asked for last. A server from before the list existed answers only proof, the newest.');
  let guest_proofs = property_get_or(
    free.body,
    "guest_proofs",
    free.body.proof ? [free.body.proof] : [],
  );
  let details = storage_local_get(app_calendar, "guest_details");
  function via_is_chosen(p) {
    let r = Boolean(details) && equal(p.via, details.via);
    return r;
  }
  let proof = guest_proofs.find(via_is_chosen) || guest_proofs[0] || null;
  function via_choose(v) {
    let kept = storage_local_get(app_calendar, "guest_details") || {
      name: "",
      whatsapp: "",
      profile: "",
    };
    storage_local_set(app_calendar, "guest_details", {
      ...kept,
      via: v,
    });
  }
  function app_label(v) {
    let r7 = equal(v, "messenger") ? "Facebook Messenger" : "WhatsApp";
    return r7;
  }
  let zone_line = html_div_text_content(
    card,
    app_calendar_guest_app_where_text(proof, host) +
      " Times are in your time zone: " +
      zone,
  );
  app_shared_text_deemphasized(zone_line);
  ('A guest already holding the most meetings this host allows sees no hours, only how to free one: their meetings are drawn above, each with a Cancel, and a cancel draws this screen again (human: "so that you only see existing meeting, and you can cancel to schedule a new one").');
  let guest = free.body.guest;
  if (guest && guest.full) {
    html_div_text(
      card,
      "You have " +
        guest.held +
        (equal(guest.held, 1) ? " upcoming meeting" : " upcoming meetings") +
        " with " +
        host.name +
        ", the most allowed. To book another time, cancel one first.",
    );
    return;
  }
  ("★ PROVE FIRST, THEN BOOK (human, 2026-11-20). A guest the host has not yet proven sees no times at all: first the form asking how to reach them, then the code to send. Only a proven guest sees the times, and their Book is final at once - no booking is only a request.");
  function key_keep(k) {
    key = k;
    on_key(k);
  }
  ('★ ONE CHOICE AT A TIME (human, 2026-11-25: "the screen would clear and you would have one choice at a time"): step holds one screen - which app, then the code form or the times - and each press clears it and draws the next, with ← Back to the one before. First comes which app, each saying whether booking is open now or a code comes first (human: "whatsapp (book now) / Messenger (need to confirm before booking)"). A host without Messenger has one app, so that screen is skipped.');
  let step = html_div(card);
  function back_button(box) {
    'Back wears the words and arrow every app\'s way out wears (human, 2026-11-25: "can Back button be DRY with other back buttons? same emoji?"), kept in the calendar\'s plain button dress so it sits like the buttons beside it.';
    'BACK IS AT THE TOP of every screen (human, 2026-11-26: "Back should be at the top of all step by step UI\'s for consistency?"), so it is found in one place whatever the screen holds. Callers draw it first.';
    let text2 = app_shared_button_back_text();
    app_shared_button_uncolored(box, text2, apps_show);
  }
  function apps_show() {
    html_clear(step);
    ('THE MAIN CHOICES ARE ACTIONS (human, 2026-11-25: "Book meeting on WhatsApp / Confirm your Messenger / Change your WA# / Share this website with someone else ... would be the main choices"): each app says what can be done on it now - book, send the code already asked for, or confirm first - then a change for each app already confirmed, then sharing. Host sign in stays its own section under the card.');
    ('A host with no open time says so at the top of the first screen (human, 2026-11-25: "on the main page, it should say if completely booked/no dates available"), so nobody presses Book only to learn it there. Confirming an app still works: the guest is ready when times open.');
    if (equal(free.body.slots.length, 0)) {
      let none_line = html_div_text(
        step,
        "No times are open in the next " +
          booking_window.days_ahead +
          " days - all booked or closed. Please check back later.",
      );
      html_style_assign(none_line, {
        "font-weight": "bold",
        "margin-bottom": "0.6em",
      });
    }
    let vias = host.messenger ? ["whatsapp", "messenger"] : ["whatsapp"];
    ('BOTH APPS CONFIRMED ⇒ ONE BOOK BUTTON (human, 2026-11-25: "if both are confirmed then it has book meeting button and then they choose which later?"); which app is then its own screen. With one app confirmed, its Book button names it and that screen is skipped.');
    let proven_vias = vias.filter(via_proven);
    let both = greater_than(proven_vias.length, 1);
    if (both) {
      app_shared_button_green(step, "Book a meeting", meet_on_show);
    }
    ('A CONFIRMED APP COMES FIRST (human, 2026-11-28: "if FB confirmed, then it should appear first before confirm WA#"): its Book button is the step the guest can take now, so it stands above a Confirm still to do.');
    function via_unproven(v) {
      let b = via_proven(v);
      let unproven = not(b);
      return unproven;
    }
    let v2 = vias.filter(via_unproven);
    let vias_ordered = proven_vias.concat(v2);
    for (let v of vias_ordered) {
      let p = app_calendar_guest_proof_for(v, guest_proofs);
      if (both && p && p.proven) {
        continue;
      }
      let label = app_label(v);
      ('MESSENGER NAMES WHAT IS CONFIRMED (human, 2026-11-25: "Confirm your Facebook profile to meet on Messenger" ... "instead of \\"Send your FB MSG code\\""): before the guest is proven, code sent or not, the button says it is the profile being checked and what for. WhatsApp keeps its words.');
      ('WHATSAPP NAMES THE NUMBER (human, 2026-11-26: "button should be Confirm your WhatsApp phone number"), code sent or not, as Messenger names the profile. Read as this first-screen button; the form\'s Get your code button was the other reading, and kept its words.');
      let unproven_words = equal(v, "messenger")
        ? "Confirm your Facebook profile to meet on Messenger"
        : "Confirm your WhatsApp phone number";
      let words = p && p.proven ? "Book a meeting on " + label : unproven_words;
      async function pick() {
        await app_show(v);
      }
      ('NOTHING CONFIRMED ⇒ EVERY CONFIRM BUTTON GREEN (human, 2026-11-28: "what about if nothing is confirmed then make both confirm buttons green?"): confirming is then the only next step, whichever app. Once one app is confirmed, its Book button is the green one and the other app\'s Confirm goes plain, as booking is then the next step.');
      let none_proven = equal(proven_vias.length, 0);
      if ((p && p.proven) || none_proven) {
        app_shared_button_green(step, words, pick);
      } else {
        app_shared_button_uncolored(step, words, pick);
      }
    }
    for (let v of vias) {
      let p = app_calendar_guest_proof_for(v, guest_proofs);
      if (not(p && p.proven)) {
        continue;
      }
      async function change() {
        await form_show(v);
      }
      app_shared_button_uncolored(
        step,
        equal(v, "messenger")
          ? "Change your Facebook profile"
          : "Change your WhatsApp number",
        change,
      );
    }
    function share_show() {
      html_clear(step);
      back_button(step);
      app_calendar_share_link_draw(step, slug);
    }
    app_shared_button_uncolored(
      step,
      "Share this page with someone else",
      share_show,
    );
  }
  function via_proven(v) {
    let p = app_calendar_guest_proof_for(v, guest_proofs);
    let r12 = Boolean(p) && Boolean(p.proven);
    return r12;
  }
  ("times_back is where Back on the first day screen goes: the app screen when the guest came through it, else the main choices.");
  let times_back = apps_show;
  function meet_on_show() {
    html_clear(step);
    back_button(step);
    app_shared_field_title(step, "Which app do you want to meet on?");
    function card_of(v) {
      let p = app_calendar_guest_proof_for(v, guest_proofs);
      let r10 = {
        key: v,
        title: [
          {
            text: app_label(v),
            bold: true,
          },
        ],
        details: equal(v, "messenger") ? p.profile_url : p.whatsapp,
        disabled: false,
      };
      return r10;
    }
    let vias = host.messenger ? ["whatsapp", "messenger"] : ["whatsapp"];
    let list = vias.filter(via_proven);
    let cards = list_map(list, card_of);
    function meet_on_choose(v) {
      via_choose(v);
      proof = app_calendar_guest_proof_for(v, guest_proofs);
      times_back = meet_on_show;
      app_calendar_guest_times_start(
        step,
        free,
        back_button,
        booking_window,
        times_back,
        proof,
        key,
        slug,
        zone,
        host,
        on_booked,
      );
    }
    app_shared_choice_cards(step, cards, null, meet_on_choose);
  }
  async function app_show(v) {
    times_back = apps_show;
    via_choose(v);
    let p = app_calendar_guest_proof_for(v, guest_proofs);
    if (equal(p, null)) {
      await form_show(v);
      return;
    }
    if (not(p.proven)) {
      waiting_show(p);
      return;
    }
    proof = p;
    app_calendar_guest_times_start(
      step,
      free,
      back_button,
      booking_window,
      times_back,
      proof,
      key,
      slug,
      zone,
      host,
      on_booked,
    );
  }
  ("After a code is asked for or confirmed the page is drawn again from the server; it opens on the app the guest was on, not back on the app choice, so nothing is asked twice.");
  async function redraw_on(v) {
    storage_local_set(app_calendar, "guest_resume", v);
    await app_calendar_guest_redraw(parent, slug, key, on_key, on_booked);
  }
  function waiting_show(p) {
    html_clear(step);
    app_calendar_guest_proof_waiting(step, slug, key, p, apps_show);
  }
  async function form_show(v) {
    html_clear(step);
    async function started() {
      await redraw_on(v);
    }
    ('A guest can leave the form unchanged (human, 2026-11-25: "if change wa# should be able to go back or cancel").');
    back_button(step);
    await app_calendar_guest_proof_form(
      step,
      slug,
      host,
      key,
      {
        on_key: key_keep,
        on_started: started,
      },
      v,
    );
  }
  let resume = storage_local_get(app_calendar, "guest_resume");
  storage_local_set(app_calendar, "guest_resume", null);
  if (resume) {
    await app_show(resume);
    return;
  }
  apps_show();
}
