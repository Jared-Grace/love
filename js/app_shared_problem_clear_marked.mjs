import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_shared_problem_clear } from "./app_shared_problem_clear.mjs";
export function app_shared_problem_clear_marked(marked, status, button) {
  arguments_assert(arguments, 3);
  ("Takes the red ring off the problem marked, when one is, and answers null - what is marked once it is cleared.");
  if (equal(marked, null)) {
    return null;
  }
  app_shared_problem_clear(marked.field, status, button);
  return null;
}
