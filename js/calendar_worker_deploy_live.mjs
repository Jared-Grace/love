import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_host_instant_gate_run } from "./calendar_host_instant_gate_run.mjs";
import { calendar_worker_deploy_test } from "./calendar_worker_deploy_test.mjs";
import { calendar_e2e_life_walk } from "./calendar_e2e_life_walk.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { calendar_e2e_weekly_walk } from "./calendar_e2e_weekly_walk.mjs";
import { calendar_e2e_zone_walk } from "./calendar_e2e_zone_walk.mjs";
import { calendar_api_shapes_old_missing } from "./calendar_api_shapes_old_missing.mjs";
import { equal } from "./equal.mjs";
import { calendar_saved_rows_check } from "./calendar_saved_rows_check.mjs";
import { calendar_worker_routes } from "./calendar_worker_routes.mjs";
import { calendar_worker_stage } from "./calendar_worker_stage.mjs";
import { npx_run } from "./npx_run.mjs";
import { calendar_api_shapes_remember } from "./calendar_api_shapes_remember.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
import { calendar_e2e_live_walk } from "./calendar_e2e_live_walk.mjs";
export async function calendar_worker_deploy_live() {
  arguments_assert(arguments, 0);
  ("Sends the live calendar Worker to its routes on christarose.org. Run it only once the human has entered the real TURNSTILE_SECRET on it; until then every booking on the live page is refused.");
  ('★ THE SAME CODE GOES TO THE TEST SERVER FIRST AND MUST WALK A WHOLE LIFE THERE (human, 2026-11-29: "calendar needs to have a lot of testing to make sure it works so that any future deploys won\'t break existing users"). ',
    fn_name("calendar_e2e_life_walk"),
    " asks for a code, confirms it as the host, books once and every week, cancels and deletes, the way the pages ask; if any step fails this throws naming it, and the live server is never touched.");
  (fn_name("calendar_host_instant_gate_run"),
    " runs first: only the host's own confirmed number may have the instant time. The test server gives everyone one, so no walk there could notice it given to a stranger.");
  await calendar_host_instant_gate_run();
  await calendar_worker_deploy_test();
  let life = await calendar_e2e_life_walk();
  true_is_assert_json(life.ok, life);
  (fn_name("calendar_e2e_weekly_walk"),
    " then books every week over a week someone else holds: the taken week must be listed as unavailable, and the phone alarms must hold every meeting and drop a cancelled one.");
  let weekly = await calendar_e2e_weekly_walk();
  true_is_assert_json(weekly.ok, weekly);
  (fn_name("calendar_e2e_zone_walk"),
    " then moves a host to another zone after a guest has booked: the booked moment must stay held, and the away warning must still find the meeting.");
  let zone = await calendar_e2e_zone_walk();
  true_is_assert_json(zone.ok, zone);
  ('★ AN OLDER PAGE MUST STILL READ EVERYTHING IT USED TO (human, 2026-11-30, chose to test "the old page against the new server"). Every answer the life walk got is held against the record of what the live server has ever sent; a field gone, or changed to another kind of value, throws naming it before the live server is touched. Once live, what was sent is added to the record, which is committed with the next commit.');
  let old_missing = await calendar_api_shapes_old_missing(life.shapes);
  let enabled = equal(old_missing.length, 0);
  true_is_assert_json(enabled, old_missing);
  ("★ EVERY MEETING ALREADY SAVED ON THE LIVE DATABASE MUST READ RIGHT UNDER THIS CODE (human, 2026-11-30, chose to run the saved-rows check before every live deploy). ",
    fn_name("calendar_saved_rows_check"),
    " runs this machine's code - the code about to go out - over the live rows, reading only, so a change that would break someone's booked meeting stops here, before the live server is touched.");
  let saved = await calendar_saved_rows_check("calendar");
  let enabled2 = equal(saved.problems.length, 0);
  true_is_assert_json(enabled2, saved);
  let routes = calendar_worker_routes();
  let folder = await calendar_worker_stage(routes);
  let words = ["wrangler", "deploy"];
  let printed = await npx_run(
    words,
    {
      cwd: folder,
    },
    180000,
  );
  await calendar_api_shapes_remember(life.shapes);
  ("★ THEN THE LIVE PAGE ITSELF IS WALKED (human, 2026-12-03, chose to run the live walk after every live deploy). A new version takes some seconds to reach every Cloudflare server, and a walk begun at once met the old one and failed with nothing wrong, so this waits a minute first. ",
    fn_name("calendar_e2e_live_walk"),
    " books as new guests do against a throwaway host and sweeps it after. The new server is ALREADY LIVE by then: a throw here says booking may be broken for real people now, and what went wrong.");
  await sleep_seconds(60);
  let walked = await calendar_e2e_live_walk();
  true_is_assert_json(walked.ok, {
    live_walk_failed_after_deploy: walked,
  });
  let r = {
    printed,
    walked,
  };
  return r;
}
