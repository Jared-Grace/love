import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_current_id } from "./app_learn_js_lesson_current_id.mjs";
import { app_learn_js_progress_ids_complete_mark } from "./app_learn_js_progress_ids_complete_mark.mjs";
import { app_learn_js_quiz_index_reset } from "./app_learn_js_quiz_index_reset.mjs";
import { app_learn_js_after_lesson } from "./app_learn_js_after_lesson.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { text_combine_middle_space_nb } from "./text_combine_middle_space_nb.mjs";
import { app_shared_button_wide_spaced } from "./app_shared_button_wide_spaced.mjs";
export function app_learn_js_button_lesson_complete_mark(context, parent) {
  arguments_assert(arguments, 2);
  ("a 'Mark complete and go on' button inside a lesson: pressed, it writes the lesson down as finished, the same way marking lessons finished in settings does, and then goes on exactly as finishing the lesson does - to the review at a checkpoint, otherwise to the next lesson");
  ("2026-12-13, at the human's asking: a learner who already knows a lesson can say so from inside it, rather than answering every quiz or going to settings. Not picked: leaving it out on a lesson already finished would be tidier, but it is drawn there too, as a plain way on, because hiding it is a rule the learner would have to learn");
  ("on the last lesson with no review after it there is nowhere to go on to, so the press only marks the lesson, and the lesson is drawn again showing it finished");
  async function on_complete() {
    let id = app_learn_js_lesson_current_id(context);
    app_learn_js_progress_ids_complete_mark(context, [id]);
    app_learn_js_quiz_index_reset(context);
    await app_learn_js_after_lesson(context);
  }
  let check = emoji_check();
  let complete_text = text_combine_middle_space_nb(
    check,
    "Mark complete and go on",
  );
  let complete_button = app_shared_button_wide_spaced(
    parent,
    complete_text,
    on_complete,
  );
  return complete_button;
}
