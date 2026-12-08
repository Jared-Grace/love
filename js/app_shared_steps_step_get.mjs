import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_shared_steps_step_get(key, steps) {
  arguments_assert(arguments, 2);
  for (let step of steps) {
    if (equal(step.key, key)) {
      return step;
    }
  }
  return null;
}
