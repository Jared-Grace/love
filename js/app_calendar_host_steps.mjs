import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_hours_summary } from "./app_calendar_host_hours_summary.mjs";
import { app_calendar_host_busy_summary } from "./app_calendar_host_busy_summary.mjs";
import { app_calendar_host_rules_done } from "./app_calendar_host_rules_done.mjs";
import { not } from "./not.mjs";
import { app_calendar_host_rules_summary } from "./app_calendar_host_rules_summary.mjs";
import { app_calendar_host_share_summary } from "./app_calendar_host_share_summary.mjs";
import { app_calendar_host_step } from "./app_calendar_host_step.mjs";
import { app_calendar_host_about } from "./app_calendar_host_about.mjs";
import { app_calendar_host_hours } from "./app_calendar_host_hours.mjs";
import { app_calendar_host_busy } from "./app_calendar_host_busy.mjs";
import { app_calendar_host_rules } from "./app_calendar_host_rules.mjs";
import { app_calendar_host_share } from "./app_calendar_host_share.mjs";
export function app_calendar_host_steps(
  settings_get,
  today,
  about_done,
  hours_done,
  no_link_name,
  about_summary,
  key,
) {
  arguments_assert(arguments, 7);
  ("settings_get and not the settings themselves, because the host page fetches them again after each save and replaces the whole record; a copy handed in once would draw every step from the first fetch (found 2026-12-08, after a cut handed it in once).");
  function hours_summary() {
    let settings = settings_get();
    let r8 = app_calendar_host_hours_summary(settings, today);
    return r8;
  }
  function busy_summary() {
    let settings2 = settings_get();
    let r9 = app_calendar_host_busy_summary(today, settings2);
    return r9;
  }
  function never_unfinished() {
    return null;
  }
  function rules_done() {
    let settings3 = settings_get();
    let r11 = app_calendar_host_rules_done(settings3);
    return r11;
  }
  function never_locked() {
    return false;
  }
  function share_locked() {
    let r = not(about_done() && hours_done() && rules_done());
    return r;
  }
  function rules_summary() {
    let settings4 = settings_get();
    let r13 = app_calendar_host_rules_summary(settings4, no_link_name);
    return r13;
  }
  function share_summary() {
    let settings5 = settings_get();
    let r14 = app_calendar_host_share_summary(
      share_locked,
      settings5,
      no_link_name,
    );
    return r14;
  }
  let step = app_calendar_host_step(
    "about",
    "About you",
    about_done,
    never_locked,
    about_summary,
    app_calendar_host_about,
    key,
    settings_get,
  );
  let step2 = app_calendar_host_step(
    "hours",
    "Free hours",
    hours_done,
    never_locked,
    hours_summary,
    app_calendar_host_hours,
    key,
    settings_get,
  );
  let step3 = app_calendar_host_step(
    "busy",
    "Busy times",
    never_unfinished,
    never_locked,
    busy_summary,
    app_calendar_host_busy,
    key,
    settings_get,
  );
  let step4 = app_calendar_host_step(
    "rules",
    "Rules",
    rules_done,
    never_locked,
    rules_summary,
    app_calendar_host_rules,
    key,
    settings_get,
  );
  let step5 = app_calendar_host_step(
    "share",
    "Share",
    never_unfinished,
    share_locked,
    share_summary,
    app_calendar_host_share,
    key,
    settings_get,
  );
  let steps = [step, step2, step3, step4, step5];
  return steps;
}
