import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meeting_holds_minute } from "./calendar_meeting_holds_minute.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export function calendar_meeting_holds_minute_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: ",
    fn_name("calendar_meeting_holds_minute"),
    " finds a meeting running at a time on the same day, and across midnight from the day before or into the day after, once or weekly. Throws so the dispatcher exits nonzero.");
  function m(day, start_minute, weekly) {
    let r = {
      day,
      weekday: new Date(day + "T00:00:00Z").getUTCDay(),
      start_minute,
      weekly,
    };
    return r;
  }
  let v = m("2026-12-23", 600, 0);
  let v2 = m("2026-12-23", 600, 0);
  let v3 = m("2026-12-23", 1410, 0);
  let v4 = m("2026-12-23", 1410, 0);
  let v5 = m("2026-12-24", 0, 0);
  let v6 = m("2026-12-16", 1410, 1);
  let v7 = m("2026-12-30", 1410, 1);
  let v8 = m("2026-12-25", 600, 0);
  let v9 = m("2026-12-31", 1420, 0);
  let cases = [
    ["same_day", v, "2026-12-23", 615, 30, true],
    ["touching", v2, "2026-12-23", 630, 30, false],
    ["late_runs_past_midnight", v3, "2026-12-24", 0, 60, true],
    ["late_fits", v4, "2026-12-24", 0, 30, false],
    ["quick_call_past_midnight", v5, "2026-12-23", 1430, 30, true],
    ["weekly_day_before", v6, "2026-12-24", 10, 60, true],
    ["weekly_not_started", v7, "2026-12-24", 10, 60, false],
    ["other_day", v8, "2026-12-23", 600, 30, false],
    ["month_end", v9, "2027-01-01", 5, 30, true],
  ];
  for (let [name, meeting, day, minute, minutes, wanted] of cases) {
    let found = calendar_meeting_holds_minute(meeting, day, minute, minutes);
    let enabled = equal(found, wanted);
    true_is_assert_json(enabled, {
      case: name,
      found,
      wanted,
    });
  }
}
