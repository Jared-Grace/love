import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_worker_deploy_test } from "./calendar_worker_deploy_test.mjs";
import { calendar_e2e_life_walk } from "./calendar_e2e_life_walk.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { calendar_e2e_weekly_walk } from "./calendar_e2e_weekly_walk.mjs";
import { calendar_worker_routes } from "./calendar_worker_routes.mjs";
import { calendar_worker_stage } from "./calendar_worker_stage.mjs";
import { npx_run } from "./npx_run.mjs";
export async function calendar_worker_deploy_live() {
  arguments_assert(arguments, 0);
  ("Sends the live calendar Worker to its routes on christarose.org. Run it only once the human has entered the real TURNSTILE_SECRET and FACEBOOK_APP_SECRET on it; until then every booking on the live page is refused.");
  ('★ THE SAME CODE GOES TO THE TEST SERVER FIRST AND MUST WALK A WHOLE LIFE THERE (human, 2026-11-29: "calendar needs to have a lot of testing to make sure it works so that any future deploys won\'t break existing users"). ',
    fn_name("calendar_e2e_life_walk"),
    " asks for a code, confirms it as the host, books once and every week, cancels and deletes, the way the pages ask; if any step fails this throws naming it, and the live server is never touched.");
  await calendar_worker_deploy_test();
  let life = await calendar_e2e_life_walk();
  true_is_assert_json(life.ok, life);
  (fn_name("calendar_e2e_weekly_walk"),
    " then books every week over a week someone else holds: the taken week must be listed as unavailable, and the phone alarms must hold every meeting and drop a cancelled one.");
  let weekly = await calendar_e2e_weekly_walk();
  true_is_assert_json(weekly.ok, weekly);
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
  return printed;
}
