import { calendar_hours_default_start } from "./calendar_hours_default_start.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_host_schedule_current } from "./calendar_host_schedule_current.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { calendar_schedule_end_day } from "./calendar_schedule_end_day.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export function calendar_hours_sets_gate_run() {
  arguments_assert(arguments, 0);
  ('QA gate: which set of free hours is in force, and when a set ends (human, 2026-12-14: "add any needed tests for everything to be fully tested?"). Runs ',
    fn_name("calendar_host_schedule_current"),
    " and ",
    fn_name("calendar_schedule_end_day"),
    " themselves, so it needs no network. Throws so the dispatcher exits nonzero.");
  let a = {
    from_day: "2026-11-20",
    openings: [1],
  };
  let b = {
    from_day: "2026-12-05",
    openings: [2],
  };
  let c = {
    from_day: "2027-01-05",
    openings: [],
  };
  ("Each case: the sets saved, today, then the start and the number of hours of the set in force. With none started yet, the default start and no hours.");
  let v = calendar_hours_default_start();
  let v2 = calendar_hours_default_start();
  let cases = [
    [[], "2026-12-11", v, 0],
    [[c], "2026-12-11", v2, 0],
    [[c, b, a], "2026-12-11", "2026-12-05", 1],
    [[a], "2026-12-11", "2026-11-20", 1],
    [[a, b, c], "2027-01-05", "2027-01-05", 0],
  ];
  let wrong = [];
  for (let [schedules, today, from_day, count] of cases) {
    let current = calendar_host_schedule_current(
      {
        schedules,
      },
      today,
    );
    if (
      not(
        equal(current.from_day, from_day) &&
          equal(current.openings.length, count),
      )
    ) {
      wrong.push({
        today,
        from_day,
        got: current,
      });
    }
  }
  ("Each case: the set's start, then the start of the next set, or null when none comes after.");
  let ends = [
    ["2026-11-20", "2026-12-05"],
    ["2026-12-05", "2027-01-05"],
    ["2027-01-05", null],
  ];
  for (let [from_day, end_day] of ends) {
    let got = calendar_schedule_end_day([c, a, b], from_day);
    let b2 = equal(got, end_day);
    if (not(b2)) {
      wrong.push({
        from_day,
        end_day,
        got,
      });
    }
  }
  let enabled = equal(wrong.length, 0);
  true_is_assert_json(enabled, wrong);
}
