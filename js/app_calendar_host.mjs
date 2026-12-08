import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { html_clear } from "./html_clear.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { app_calendar_host_about_summary } from "./app_calendar_host_about_summary.mjs";
import { app_calendar_host_hours_done } from "./app_calendar_host_hours_done.mjs";
import { app_calendar_host_steps } from "./app_calendar_host_steps.mjs";
import { app_calendar_host_meetings_draw } from "./app_calendar_host_meetings_draw.mjs";
import { app_shared_steps } from "./app_shared_steps.mjs";
export async function app_calendar_host(parent, key, signed_out) {
  arguments_assert(arguments, 3);
  ("The host's page, for a signed-in host's session key, as screens in the order a host sets up: About you (name, WhatsApp, link name), Free hours, Busy times, Rules, then Share. Home lists them all with what each holds, and shows every upcoming meeting below, the ones waiting for a code on top of what to do.");
  ('SCREENS, NEXT, HOME (human, 2026-11-22: "each section is a button/screen", "a next button that goes to the next unfinished screen", "a link would be last?", "you can go home and see everything?", "and jump to any screen?"). About you is finished once the person and the link name are saved, Free hours once any hour is set, Rules once saved even as they start (human, 2026-11-22: "Rules should also be configured? and initially be unconfigured?"); Share has nothing to finish, and stays locked until the other three are finished (human: "share button should be disabled until everything is configured"); Next goes to what is unfinished first, then on in order. signed_out() is called by the Sign out button at the foot of home.');
  ("Answers false when the key is no longer a host session, so the page can sign in again; true once drawn.");
  let read = await calendar_api_call("GET", "settings", {}, key);
  if (not(read.body.ok)) {
    return false;
  }
  ("Whatever stood in parent while the settings were fetched - the page's loading line - goes once they arrive.");
  html_clear(parent);
  let settings = read.body.settings;
  let today = date_today_iso();
  async function refresh() {
    let again = await calendar_api_call("GET", "settings", {}, key);
    if (again.body.ok) {
      settings = again.body.settings;
    }
  }
  function no_link_name() {
    let r = "Save your booking link name in About you first";
    return r;
  }
  function about_done() {
    let r = Boolean(settings.person && settings.host);
    return r;
  }
  function about_summary() {
    let r10 = app_calendar_host_about_summary(settings);
    return r10;
  }
  function hours_done() {
    let r12 = app_calendar_host_hours_done(settings, today);
    return r12;
  }
  function settings_get() {
    return settings;
  }
  let steps = app_calendar_host_steps({
    settings_get,
    today,
    about_done,
    hours_done,
    no_link_name,
    about_summary,
    key,
  });
  async function cancelled() {
    "The host page draws its hours as openings, not as the times left free, so a cancel changes nothing else on it.";
  }
  async function meetings_draw(area) {
    let r2 = await app_calendar_host_meetings_draw(
      area,
      settings,
      key,
      cancelled,
      signed_out,
    );
    return r2;
  }
  await app_shared_steps(parent, steps, "share", refresh, meetings_draw);
  return true;
}
