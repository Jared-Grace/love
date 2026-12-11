import { arguments_assert } from "./arguments_assert.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { divide } from "./divide.mjs";
export function calendar_openings_week_text(openings) {
  arguments_assert(arguments, 1);
  ("How many hours a week one set of weekly openings holds, for a host reading their list of sets: '12 hours a week', '1 hour a week', or 'No hours' for a set that closes its days.");
  let minutes = 0;
  for (let opening of openings) {
    minutes = subtract(minutes + opening.end_minute, opening.start_minute);
  }
  if (equal(minutes, 0)) {
    let r = "No hours";
    return r;
  }
  let hours = divide(minutes, 60);
  let r2 = hours + (equal(hours, 1) ? " hour" : " hours") + " a week";
  return r2;
}
