import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { calendar_e2e_zone_walk_steps } from "./calendar_e2e_zone_walk_steps.mjs";
import { equal } from "./equal.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
export async function calendar_e2e_zone_walk() {
  arguments_assert(arguments, 0);
  ('Walks a host who moves to another time zone after a guest has booked, on the test server, and answers {ok, steps, failed} (human, 2026-12-14: "is everything fully tested? automated tests?"). The walk host starts in UTC with every hour open; a guest books one; the host saves Asia/Manila as their zone, as the About screen does when the phone has moved.');
  ("Checked: the booked moment is still held, so no second guest is offered it, while the host's hours are offered again in the new zone; and the host's meetings, put through ",
    fn_name("calendar_meetings_in_days"),
    " as the away warning does, list the booking for an away time starting on its day and not for one starting the day after.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let steps = [];
  let failed = null;
  function check(step, passed, said) {
    if (not(passed)) {
      failed = {
        step,
        said,
      };
      throw new Error(
        fn_name("calendar_e2e_zone_walk") + " stopped at " + step,
      );
    }
    steps.push(step);
  }
  let keys = [];
  try {
    await calendar_e2e_zone_walk_steps(host, check, keys);
  } catch (e) {
    if (equal(failed, null)) {
      failed = {
        step: "thrown",
        said: String(e),
      };
    }
  } finally {
    for (let key of keys) {
      await calendar_e2e_test_ask("POST", "delete_me", {}, key);
    }
    await calendar_e2e_test_hosts_remove();
  }
  let r = {
    ok: equal(failed, null),
    steps,
    failed,
  };
  return r;
}
