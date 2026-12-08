import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_shared_steps_unfinished_first(steps) {
  arguments_assert(arguments, 1);
  for (let step of steps) {
    let left = step.done();
    if (equal(left, false)) {
      return step;
    }
  }
  return null;
}
