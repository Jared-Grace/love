import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_happy_trail_quizzes_skipped } from "./app_learn_js_happy_trail_quizzes_skipped.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
import { playwright_happy_trail_wide } from "./playwright_happy_trail_wide.mjs";
export function app_learn_js_happy_trail_assert(trail) {
  "the checks a walk of the code course must pass besides reaching the end, read back out of the trail it left: no question passed without being answered, and no screen wider than a phone";
  "REACHING THE END IS NOT THE WHOLE OF PASSING. The walk presses whatever the screen marks as the way on, and a quiz marks both its answer and its Next - so it only answers the question first because the answer stands earlier in the page, which nothing anywhere enforces. Drawn the other way round, the walk would press straight on past every question, reach the end just the same, report the same thousands of steps, and have stopped asking anything at all.";
  "So the trail is read back for questions that were passed in fewer than two presses, and there must be none. Measured over the whole course before this was written, there were none - so this is a rule that holds today being kept, rather than a hope.";
  arguments_assert(arguments, 1);
  let skipped = app_learn_js_happy_trail_quizzes_skipped(trail);
  list_empty_is_assert_json(skipped, {
    hint: "the walk reached the end of the course without answering these questions - it pressed the way on while the question was still standing, so whatever these screens mark as the way on is being found before the answer they also mark. the walk is no longer testing them",
  });
  let wide = playwright_happy_trail_wide(trail);
  list_empty_is_assert_json(wide, {
    hint: "these screens drew something wider than a phone, so a learner has to scroll the whole page sideways to read them - each address is where it was measured and each part is the innermost one reaching past the edge. measured over the whole course on 2026-10-09 there were none, so this keeps a rule that holds rather than a hope",
  });
}
