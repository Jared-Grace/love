import { app_learn_js_button_lesson_complete_mark } from "./app_learn_js_button_lesson_complete_mark.mjs";
import { app_learn_js_lesson_current_number } from "./app_learn_js_lesson_current_number.mjs";
import { app_learn_js_review_due_is } from "./app_learn_js_review_due_is.mjs";
import { app_learn_js_lesson_current_last_is } from "./app_learn_js_lesson_current_last_is.mjs";
import { not } from "./not.mjs";
import { and } from "./and.mjs";
import { app_learn_js_quiz_index_reset } from "./app_learn_js_quiz_index_reset.mjs";
import { app_learn_js_after_lesson } from "./app_learn_js_after_lesson.mjs";
import { fn_name } from "./fn_name.mjs";
import { emoji_arrow_right } from "./emoji_arrow_right.mjs";
import { text_combine } from "./text_combine.mjs";
import { text_combine_middle_space_nb } from "./text_combine_middle_space_nb.mjs";
import { app_shared_button_wide_spaced } from "./app_shared_button_wide_spaced.mjs";
import { app_learn_js_button_skip_lesson_past_review } from "./app_learn_js_button_skip_lesson_past_review.mjs";
export function app_learn_js_button_skip_lesson(context, parent) {
  "a 'Skip to the next lesson' button that jumps straight to the next lesson the learner has not finished (or the review, at a checkpoint), the same as finishing this lesson - shared by the examples screen and the quiz screen so either offers the escape. Renders nothing (returns null) on the last lesson when no review follows it";
  "2026-12-13, at the human's asking: a button that marks the lesson complete and goes on is drawn first, above the skip button, so every screen that offers the skip offers it too - on the last lesson as well, where there is nowhere further to skip to but a lesson can still be marked finished";
  app_learn_js_button_lesson_complete_mark(context, parent);
  let number = app_learn_js_lesson_current_number(context);
  let has_review = app_learn_js_review_due_is(number);
  ("HIDDEN ON THE LAST LESSON UNLESS A REVIEW COMES AFTER IT. There is no lesson further on, and the way on never goes round the top of the list, so a button saying next would have nowhere to go. It used to carry a learner back to lesson 1 from here, back when the way on wrapped round.");
  ("It still never stands beside the note saying the course is done: that note is shown only where there is no review and no lesson after this one, and both of those hide this button too.");
  let last = app_learn_js_lesson_current_last_is(context);
  let left2 = not(has_review);
  let no_next = and(left2, last);
  if (no_next) {
    return null;
  }
  async function skip() {
    app_learn_js_quiz_index_reset(context);
    await app_learn_js_after_lesson(context);
  }
  ("when this lesson is a checkpoint, ",
    fn_name("app_learn_js_after_lesson"),
    " goes to the REVIEW next, so the button should say review, not lesson");
  let destination = "lesson";
  if (has_review) {
    destination = "review";
  }
  let left = emoji_arrow_right();
  let right = text_combine("Skip to the next ", destination);
  let skip_text = text_combine_middle_space_nb(left, right);
  let skip_button = app_shared_button_wide_spaced(parent, skip_text, skip);
  ("where that button says review, the lesson AFTER the review is offered beside it, so the review is something the learner may walk past rather than the only door out of the lesson. It draws nothing anywhere else, so every screen that already asks for the skip button gets the pair without asking for it - the two belong together and are never wanted apart");
  app_learn_js_button_skip_lesson_past_review(context, parent);
  return skip_button;
}
