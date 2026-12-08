import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_calendar_guest_apps_show } from "./app_calendar_guest_apps_show.mjs";
import { app_calendar_guest_app_label } from "./app_calendar_guest_app_label.mjs";
import { app_calendar_guest_via_proven } from "./app_calendar_guest_via_proven.mjs";
import { app_calendar_guest_times_start } from "./app_calendar_guest_times_start.mjs";
import { app_calendar_guest_meet_on_draw } from "./app_calendar_guest_meet_on_draw.mjs";
import { app_calendar_guest_via_choose } from "./app_calendar_guest_via_choose.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_calendar_guest_redraw } from "./app_calendar_guest_redraw.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest_proof_waiting } from "./app_calendar_guest_proof_waiting.mjs";
import { app_calendar_guest_form_show } from "./app_calendar_guest_form_show.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
export async function app_calendar_guest_steps(
  parent,
  card,
  slug,
  key,
  on_key,
  on_booked,
  free,
  host,
  booking_window,
  zone,
  guest_proofs,
  proof,
) {
  arguments_assert(arguments, 12);
  ("The guest page from its first choice on, once the host is read and the guest may book: key, proof and times_back change as the guest goes, and every reader of them is in here, so what the page above handed in is never read again after it changes.");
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
    let text = app_shared_button_back_text();
    app_shared_button_uncolored(box, text, apps_show);
  }
  function apps_show() {
    let r = app_calendar_guest_apps_show(
      step,
      free,
      booking_window,
      host,
      via_proven,
      meet_on_show,
      guest_proofs,
      app_calendar_guest_app_label,
      app_show,
      form_show,
      back_button,
      slug,
    );
    return r;
  }
  function via_proven(v) {
    let r5 = app_calendar_guest_via_proven(v, guest_proofs);
    return r5;
  }
  ("times_back is where Back on the first day screen goes: the app screen when the guest came through it, else the main choices.");
  let times_back = apps_show;
  function times_show() {
    "Reads proof, times_back and key as they stand when the times are opened.";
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
  function meet_on_show() {
    app_calendar_guest_meet_on_draw(
      step,
      back_button,
      host,
      guest_proofs,
      via_proven,
      meet_on_choose,
    );
  }
  function meet_on_choose(v) {
    app_calendar_guest_via_choose(v);
    proof = app_calendar_guest_proof_for(v, guest_proofs);
    times_back = meet_on_show;
    times_show();
  }
  async function app_show(v) {
    times_back = apps_show;
    app_calendar_guest_via_choose(v);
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
    times_show();
  }
  ("After a code is asked for or confirmed the page is drawn again from the server; it opens on the app the guest was on, not back on the app choice, so nothing is asked twice.");
  async function redraw_on(v) {
    "Written here and not handed out, because key_keep writes key after this is made: a copy taken now would redraw a new guest with no key (the guest walk caught exactly that, 2026-12-08).";
    storage_local_set(app_calendar, "guest_resume", v);
    await app_calendar_guest_redraw(parent, slug, key, on_key, on_booked);
  }
  function waiting_show(p) {
    html_clear(step);
    app_calendar_guest_proof_waiting(step, slug, key, p, apps_show);
  }
  async function form_show(v) {
    let r3 = await app_calendar_guest_form_show(
      v,
      step,
      redraw_on,
      back_button,
      slug,
      host,
      key,
      key_keep,
    );
    return r3;
  }
  let resume = storage_local_get(app_calendar, "guest_resume");
  storage_local_set(app_calendar, "guest_resume", null);
  if (resume) {
    await app_show(resume);
    return;
  }
  apps_show();
}
