import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_map } from "./list_map.mjs";
import { calendar_meetings_in_days } from "./calendar_meetings_in_days.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export function calendar_meetings_in_days_gate_run() {
  arguments_assert(arguments, 0);
  ('QA gate: which meetings the away warning lists for an away time (human, 2026-12-14: "add any needed tests for everything to be fully tested?"). Runs ',
    fn_name("calendar_meetings_in_days"),
    " itself, so it needs no network. Throws so the dispatcher exits nonzero.");
  ("Every time is built in the machine's own zone, the zone the function reads days in, so the gate answers the same in any zone.");
  function at(day, hour) {
    let r = new Date(
      day + "T" + String(hour).padStart(2, "0") + ":00:00",
    ).toISOString();
    return r;
  }
  function meeting(id, weekly, day, skipped) {
    function lambda(s) {
      let r3 = at(s, 9);
      return r3;
    }
    let r2 = {
      id,
      weekly,
      next_utc: at(day, 9),
      unavailable_utc: list_map(skipped, lambda),
    };
    return r2;
  }
  let v = meeting("once_in", false, "2026-12-26", []);
  let v2 = meeting("once_out", false, "2027-01-10", []);
  let v3 = meeting("weekly_mon", true, "2026-12-14", []);
  let v4 = meeting("weekly_fri", true, "2026-12-18", []);
  let v5 = meeting("weekly_fri_skipped", true, "2026-12-18", ["2026-12-25"]);
  let all = [v, v2, v3, v4, v5];
  ("Each case: the away time's first day, the day it ends before or null for no end, then the meetings listed. A weekly meeting is listed when one of its weeks falls inside and is not already a week it skips.");
  let cases = [
    ["2026-12-24", "2026-12-28", "once_in,weekly_fri"],
    [
      "2026-12-24",
      "2027-01-05",
      "once_in,weekly_mon,weekly_fri,weekly_fri_skipped",
    ],
    ["2027-01-08", null, "once_out,weekly_mon,weekly_fri,weekly_fri_skipped"],
    ["2026-12-15", "2026-12-17", ""],
    ["2026-12-14", "2026-12-15", "weekly_mon"],
  ];
  let wrong = [];
  for (let [start_day, end_day, want] of cases) {
    function lambda2(m) {
      let r4 = m.id;
      return r4;
    }
    let list = calendar_meetings_in_days(all, start_day, end_day);
    let got = list_map(list, lambda2).join(",");
    let b = equal(got, want);
    if (not(b)) {
      wrong.push({
        start_day,
        end_day,
        want,
        got,
      });
    }
  }
  let enabled = equal(wrong.length, 0);
  true_is_assert_json(enabled, wrong);
}
