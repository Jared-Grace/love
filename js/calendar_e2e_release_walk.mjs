import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { calendar_e2e_guest_walk } from "./calendar_e2e_guest_walk.mjs";
import { property_get } from "./property_get.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { calendar_e2e_host_steps_open } from "./calendar_e2e_host_steps_open.mjs";
import { calendar_e2e_busy_walk } from "./calendar_e2e_busy_walk.mjs";
import { calendar_e2e_busy_blocks_walk } from "./calendar_e2e_busy_blocks_walk.mjs";
import { calendar_e2e_schedule_walk } from "./calendar_e2e_schedule_walk.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_host_hours_walk } from "./calendar_e2e_host_hours_walk.mjs";
import { calendar_e2e_rules_clash_walk } from "./calendar_e2e_rules_clash_walk.mjs";
import { calendar_e2e_reminders_walk } from "./calendar_e2e_reminders_walk.mjs";
export async function calendar_e2e_release_walk() {
  arguments_assert(arguments, 0);
  ('Walks the calendar\'s dev page on this machine as guests do, and throws, naming every failure, unless every step passed. Run before the calendar is released (human: "this site will need E2E testing to confirm everything still works when releasing new versions").');
  ("The dev page and not the published one, because the dev build talks to the test Worker and uses the spam check's test key, which a headless browser passes; the published page's real key stops it. The release builds the dev bundle from the same source just before, so the walk sees the code about to ship.");
  ("host=jm is the host whose open hours are walked; the walk books and then cancels on that host.");
  let page = app_shared_url_dev_local_named("calendar");
  let url = page + "#host=jm";
  let walked = await calendar_e2e_guest_walk(url);
  let ok = property_get(walked, "ok");
  true_is_assert_json(ok, walked);
  ("The guest walk never draws the host's screens, so a host screen that broke on opening shipped past it (human, 2026-12-09: Free hours said it didn't finish loading). Every host step is opened, and a busy time is clicked through, in a browser too.");
  let steps = await calendar_e2e_host_steps_open();
  let enabled = property_get(steps, "ok");
  true_is_assert_json(enabled, steps);
  let busy = await calendar_e2e_busy_walk();
  let enabled2 = property_get(busy, "ok");
  true_is_assert_json(enabled2, busy);
  let blocks = await calendar_e2e_busy_blocks_walk();
  let enabled3 = property_get(blocks, "ok");
  true_is_assert_json(enabled3, blocks);
  let schedules = await calendar_e2e_schedule_walk();
  let enabled4 = property_get(schedules, "ok");
  true_is_assert_json(enabled4, schedules);
  (fn_name("calendar_e2e_host_hours_walk"),
    " then opens Free hours itself: the set in force, which sets can change their date, the away warning with its meeting, and a date changed for real.");
  let hours = await calendar_e2e_host_hours_walk();
  true_is_assert_json(hours.ok, hours);
  (fn_name("calendar_e2e_rules_clash_walk"),
    " then opens Rules as a host whose meetings now overlap, and checks the warning shows both of them.");
  let clash = await calendar_e2e_rules_clash_walk();
  true_is_assert_json(clash.ok, clash);
  (fn_name("calendar_e2e_reminders_walk"),
    " then opens home as a host with a meeting due today, and checks the reminder link types the guest's own hour.");
  let reminders = await calendar_e2e_reminders_walk();
  true_is_assert_json(reminders.ok, reminders);
  return walked;
}
