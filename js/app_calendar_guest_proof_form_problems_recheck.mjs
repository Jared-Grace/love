import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export function app_calendar_guest_proof_form_problems_recheck(
  marked,
  form_problem,
  problem_clear,
) {
  arguments_assert(arguments, 3);
  if (equal(marked, null)) {
    return;
  }
  let problem = form_problem();
  if (equal(problem, null) || not(equal(problem.words, marked.words))) {
    problem_clear();
  }
}
