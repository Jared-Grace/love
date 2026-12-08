import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_hours_summary } from "./app_calendar_host_hours_summary.mjs";
import { app_calendar_host_busy_summary } from "./app_calendar_host_busy_summary.mjs";
import { app_calendar_host_rules_done } from "./app_calendar_host_rules_done.mjs";
import { not } from "./not.mjs";
import { app_calendar_host_rules_summary } from "./app_calendar_host_rules_summary.mjs";
import { app_calendar_host_share_summary } from "./app_calendar_host_share_summary.mjs";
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
  let steps = [
    {
      key: "about",
      title: "About you",
      done: about_done,
      locked: never_locked,
      summary: about_summary,
      draw: function lambda(area) {
        let settings6 = settings_get();
        let r3 = app_calendar_host_about(area, key, settings6);
        return r3;
      },
    },
    {
      key: "hours",
      title: "Free hours",
      done: hours_done,
      locked: never_locked,
      summary: hours_summary,
      draw: function lambda2(area) {
        let settings7 = settings_get();
        let r4 = app_calendar_host_hours(area, key, settings7);
        return r4;
      },
    },
    {
      key: "busy",
      title: "Busy times",
      done: never_unfinished,
      locked: never_locked,
      summary: busy_summary,
      draw: function lambda5(area) {
        let settings8 = settings_get();
        let r7 = app_calendar_host_busy(area, key, settings8);
        return r7;
      },
    },
    {
      key: "rules",
      title: "Rules",
      done: rules_done,
      locked: never_locked,
      summary: rules_summary,
      draw: function lambda3(area) {
        let settings9 = settings_get();
        let r5 = app_calendar_host_rules(area, key, settings9);
        return r5;
      },
    },
    {
      key: "share",
      title: "Share",
      done: never_unfinished,
      locked: share_locked,
      summary: share_summary,
      draw: function lambda4(area) {
        let settings10 = settings_get();
        let r6 = app_calendar_host_share(area, key, settings10);
        return r6;
      },
    },
  ];
  return steps;
}
