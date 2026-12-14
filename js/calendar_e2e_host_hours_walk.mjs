import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_host_hours_walk_setup } from "./calendar_e2e_host_hours_walk_setup.mjs";
import { calendar_e2e_host_hours_walk_page } from "./calendar_e2e_host_hours_walk_page.mjs";
import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { list_map } from "./list_map.mjs";
export async function calendar_e2e_host_hours_walk() {
  arguments_assert(arguments, 0);
  ('Walks the Free hours screen on the dev page as a host with a meeting booked inside a time they will be away, and answers {ok, steps, failed} (human, 2026-12-14: "add any needed tests for everything to be fully tested?"). Run before the calendar page is released.');
  ("Checked: the set in force reads Now with its start; only the two sets still to come can have their date changed; the away set warns about the booked meeting and shows its card; and Change date moves a set on the server, the old day gone and the new one saved.");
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
        fn_name("calendar_e2e_host_hours_walk") + " stopped at " + step,
      );
    }
    steps.push(step);
  }
  let keys = [];
  try {
    await calendar_e2e_host_hours_walk_setup(host, check, keys);
    let seen = await calendar_e2e_host_hours_walk_page(host);
    let eq = equal(seen.errors.length, 0);
    check("page_no_errors", eq, seen);
    let eq2 = equal(seen.now_shown, 1);
    check("now_row_shown", eq2, seen);
    let eq3 = equal(seen.change_dates, 2);
    check("change_date_on_later_sets_only", eq3, seen);
    let g = greater_than(seen.warned, 0);
    check("away_warns_with_card", g, seen);
    let settings = await calendar_e2e_test_ask(
      "GET",
      "settings",
      {},
      host.host_key,
    );
    function lambda(s) {
      let r2 = s.from_day;
      return r2;
    }
    let days = list_map(settings.body.settings.schedules, lambda);
    let moved =
      days.includes(seen.moved_to) && not(days.includes(seen.moved_from));
    check("change_date_moves_on_server", moved, {
      days,
      seen,
    });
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
