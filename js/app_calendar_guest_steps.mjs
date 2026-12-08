import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_back_draw } from "./app_calendar_guest_back_draw.mjs";
import { app_calendar_guest_apps_show } from "./app_calendar_guest_apps_show.mjs";
import { app_calendar_guest_app_label } from "./app_calendar_guest_app_label.mjs";
import { app_calendar_guest_via_proven_of } from "./app_calendar_guest_via_proven_of.mjs";
import { app_calendar_guest_times_start } from "./app_calendar_guest_times_start.mjs";
import { app_calendar_guest_meet_on_draw } from "./app_calendar_guest_meet_on_draw.mjs";
import { app_calendar_guest_via_choose } from "./app_calendar_guest_via_choose.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { app_calendar_guest_unproven_show } from "./app_calendar_guest_unproven_show.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_calendar_guest_redraw } from "./app_calendar_guest_redraw.mjs";
import { app_calendar_guest_waiting_draw } from "./app_calendar_guest_waiting_draw.mjs";
import { app_calendar_guest_form_show } from "./app_calendar_guest_form_show.mjs";
import { app_calendar_guest_resume_take } from "./app_calendar_guest_resume_take.mjs";
export async function app_calendar_guest_steps({
  parent,
  step,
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
}) {
  arguments_assert(arguments, 1);
  ("The guest page from its first choice on, once the host is read and the guest may book: key, proof and times_back change as the guest goes, and every reader of them is in here, so what the page above handed in is never read again after it changes.");
  ('★ ONE CHOICE AT A TIME (human, 2026-11-25: "the screen would clear and you would have one choice at a time"): step holds one screen - which app, then the code form or the times - and each press clears it and draws the next, with ← Back to the one before. First comes which app, each saying whether booking is open now or a code comes first (human: "whatsapp (book now) / Messenger (need to confirm before booking)"). A host without Messenger has one app, so that screen is skipped.');
  function key_keep(k) {
    key = k;
    on_key(k);
  }
  function back_button(box) {
    app_calendar_guest_back_draw(box, apps_show);
  }
  function apps_show() {
    app_calendar_guest_apps_show(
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
  }
  let via_proven = app_calendar_guest_via_proven_of(guest_proofs);
  ("times_back is where Back on the first day screen goes: the app screen when the guest came through it, else the main choices.");
  let times_back = apps_show;
  function times_show() {
    "Reads proof, times_back and key as they stand when the times are opened.";
    app_calendar_guest_times_start({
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
    });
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
    if (await app_calendar_guest_unproven_show(p, v, form_show, waiting_show)) {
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
    app_calendar_guest_waiting_draw(step, slug, key, p, apps_show);
  }
  async function form_show(v) {
    await app_calendar_guest_form_show({
      v,
      step,
      redraw_on,
      back_button,
      slug,
      host,
      key,
      key_keep,
    });
  }
  let resume = app_calendar_guest_resume_take();
  if (resume) {
    await app_show(resume);
  } else {
    apps_show();
  }
}
