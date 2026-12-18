import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_overlapping } from "./calendar_meetings_overlapping.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { json_equal } from "./json_equal.mjs";
export function calendar_meetings_overlapping_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: ",
    fn_name("calendar_meetings_overlapping"),
    " finds meetings that overlap at today's length, single or weekly, and leaves out ones that only touch or whose clashing week is skipped. Throws so the dispatcher exits nonzero.");
  function m(id, next_utc, weekly, minutes, unavailable_utc) {
    let r = {
      id,
      next_utc,
      weekly,
      meeting_minutes: minutes,
      unavailable_utc,
    };
    return r;
  }
  let v = m("a", "2026-12-16T10:00:00.000Z", false, 60, []);
  let v2 = m("b", "2026-12-16T10:30:00.000Z", false, 60, []);
  let v3 = m("a", "2026-12-16T10:00:00.000Z", false, 60, []);
  let v4 = m("b", "2026-12-16T11:00:00.000Z", false, 60, []);
  let v5 = m("w", "2026-12-17T10:00:00.000Z", true, 60, []);
  let v6 = m("s", "2026-12-31T10:30:00.000Z", false, 60, []);
  let v7 = m("x", "2026-12-18T10:00:00.000Z", false, 60, []);
  let v8 = m("w", "2026-12-17T10:00:00.000Z", true, 60, [
    "2026-12-31T10:00:00.000Z",
  ]);
  let v9 = m("s", "2026-12-31T10:30:00.000Z", false, 60, []);
  let v10 = m("w1", "2026-12-17T10:00:00.000Z", true, 30, []);
  let v11 = m("w2", "2027-01-14T10:15:00.000Z", true, 30, []);
  let v12 = m("short", "2026-12-16T10:00:00.000Z", false, 15, []);
  let v13 = m("long", "2026-12-16T09:30:00.000Z", false, 30, []);
  let cases = [
    ["longer_now", [v, v2], ["a", "b"]],
    ["touching", [v3, v4], []],
    ["weekly_meets_later_single", [v5, v6, v7], ["w", "s"]],
    ["clashing_week_skipped", [v8, v9], []],
    ["two_weekly_later_start", [v10, v11], ["w1", "w2"]],
    ["each_own_length", [v12, v13], []],
    ["none", [], []],
  ];
  for (let [name, meetings, wanted] of cases) {
    function lambda(x) {
      let r2 = x.id;
      return r2;
    }
    let found = calendar_meetings_overlapping(meetings).map(lambda);
    let enabled = json_equal(found, wanted);
    true_is_assert_json(enabled, {
      case: name,
      found,
      wanted,
    });
  }
}
