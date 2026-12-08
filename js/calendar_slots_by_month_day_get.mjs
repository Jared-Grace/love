import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function calendar_slots_by_month_day_get(at, months) {
  arguments_assert(arguments, 2);
  let month_label = at.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
  });
  let day_label = at.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  function lambda(m) {
    let eq = equal(m.label, month_label);
    return eq;
  }
  let month = months.find(lambda);
  if (equal(month, undefined)) {
    month = {
      label: month_label,
      days: [],
    };
    months.push(month);
  }
  function lambda2(d) {
    let eq2 = equal(d.label, day_label);
    return eq2;
  }
  let day = month.days.find(lambda2);
  if (equal(day, undefined)) {
    day = {
      label: day_label,
      number: at.getDay(),
      weekday: at.toLocaleDateString(undefined, {
        weekday: "long",
      }),
      times: [],
    };
    month.days.push(day);
  }
  return day;
}
