import { not_equal } from "./not_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_slots_by_month } from "./calendar_slots_by_month.mjs";
import { calendar_days_by_weekday } from "./calendar_days_by_weekday.mjs";
export function calendar_dates_order_gate_run() {
  arguments_assert(arguments, 0);
  ('QA gate: the booking page lists its dates soonest first, the host\'s own instant time today included (human, 2026-12-04: "dec 11 / dec 18 / dec 4 - should be in order?"). Runs ',
    fn_name("calendar_slots_by_month"),
    " and ",
    fn_name("calendar_days_by_weekday"),
    " themselves, so it needs no network. Throws so the dispatcher exits nonzero.");
  ("Every time is built in the machine's own zone and every expected label is read with the same words the page uses, so the gate answers the same in any zone.");
  function label(year, month, day) {
    let text = new Date(year, month, day).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    return text;
  }
  function iso(year, month, day, hour, minute) {
    let text = new Date(year, month, day, hour, minute).toISOString();
    return text;
  }
  let now_iso = iso(2026, 11, 4, 13, 0);
  ("Today's instant time, 7 minutes away, comes before the 24-hour notice; the same weekday a week and two weeks later comes after it.");
  let slots = [
    {
      start_utc: iso(2026, 11, 4, 13, 7),
    },
    {
      start_utc: iso(2026, 11, 11, 13, 0),
    },
    {
      start_utc: iso(2026, 11, 18, 13, 0),
    },
  ];
  let months = calendar_slots_by_month(slots, now_iso, 24, 21);
  function lambda2(m) {
    function lambda(d) {
      let r2 = d.label;
      return r2;
    }
    let r3 = m.days.map(lambda);
    return r3;
  }
  let all = months.flatMap(lambda2);
  let first_expected = label(2026, 11, 4);
  if (not_equal(all[0], first_expected)) {
    throw new Error("first date is " + all[0] + ", expected " + first_expected);
  }
  function lambda4(g) {
    function lambda3(d) {
      let g2 = greater_than(d.times.length, 0);
      return g2;
    }
    let r4 = g.days.some(lambda3);
    return r4;
  }
  let group = calendar_days_by_weekday(months).find(lambda4);
  function lambda5(d) {
    let r5 = d.label;
    return r5;
  }
  let order = group.days.slice(0, 3).map(lambda5);
  let v = label(2026, 11, 4);
  let v2 = label(2026, 11, 11);
  let v3 = label(2026, 11, 18);
  let order_expected = [v, v2, v3];
  let left = order.join(" | ");
  let right = order_expected.join(" | ");
  if (not_equal(left, right)) {
    throw new Error(
      "weekday dates are " +
        order.join(" | ") +
        ", expected " +
        order_expected.join(" | "),
    );
  }
  ("With no open time at all the dates still start at the notice: the day after now, for three days.");
  function lambda7(m) {
    function lambda6(d) {
      let r6 = d.label;
      return r6;
    }
    let r7 = m.days.map(lambda6);
    return r7;
  }
  let empty = calendar_slots_by_month([], now_iso, 24, 3).flatMap(lambda7);
  let v4 = label(2026, 11, 5);
  let v5 = label(2026, 11, 6);
  let v6 = label(2026, 11, 7);
  let empty_expected = [v4, v5, v6];
  let left2 = empty.join(" | ");
  let right2 = empty_expected.join(" | ");
  if (not_equal(left2, right2)) {
    throw new Error(
      "dates with no open time are " +
        empty.join(" | ") +
        ", expected " +
        empty_expected.join(" | "),
    );
  }
  let r = {
    ok: true,
  };
  return r;
}
