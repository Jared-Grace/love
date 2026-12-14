import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_zone_align } from "./calendar_meetings_zone_align.mjs";
import { list_map } from "./list_map.mjs";
import { equal } from "./equal.mjs";
import { subtract } from "./subtract.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export function calendar_meetings_zone_align_gate_run() {
  arguments_assert(arguments, 0);
  ('QA gate: a meeting booked while the host was in another zone keeps its moment (human, 2026-12-14: "add any needed tests for everything to be fully tested?"). Runs ',
    fn_name("calendar_meetings_zone_align"),
    " itself, so it needs no network. Throws so the dispatcher exits nonzero.");
  ("Booked in Manila, the host now in London. Manila keeps no summer time and London's begins 2027-03-28, so a weekly 10:00 Manila meeting is 02:00 London in winter and 03:00 from then on.");
  let once = {
    id: "once",
    day: "2026-12-16",
    weekday: 3,
    start_minute: 600,
    weekly: 0,
    host_timezone: "Asia/Manila",
  };
  let weekly = {
    id: "weekly",
    day: "2026-12-07",
    weekday: 1,
    start_minute: 600,
    weekly: 1,
    host_timezone: "Asia/Manila",
  };
  let here = {
    id: "here",
    day: "2026-12-15",
    weekday: 2,
    start_minute: 600,
    weekly: 0,
    host_timezone: "Europe/London",
  };
  let rows = calendar_meetings_zone_align(
    [once, weekly, here],
    "Europe/London",
    "2026-12-14T00:00:00.000Z",
    20,
  );
  function show(r) {
    let text = [r.id, r.day, r.weekday, r.start_minute, r.weekly].join(" ");
    return text;
  }
  let shown = list_map(rows, show);
  let want = [
    "once 2026-12-16 3 120 0",
    "weekly 2026-12-14 1 120 1",
    "weekly 2027-03-29 1 180 0",
    "weekly 2027-04-05 1 180 0",
    "weekly 2027-04-12 1 180 0",
    "weekly 2027-04-19 1 180 0",
    "weekly 2027-04-26 1 180 0",
  ];
  ("The row already in London comes back as the very same object, so a host whose zone never changed sees no difference.");
  let kept = equal(rows[subtract(rows.length, 1)], here);
  let left = shown.slice(0, want.length).join("|");
  let right = want.join("|");
  let same = equal(left, right);
  true_is_assert_json(
    same && kept && equal(rows.length, want.length + 1),
    shown,
  );
}
