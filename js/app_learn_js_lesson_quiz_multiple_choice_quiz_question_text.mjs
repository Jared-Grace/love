import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_quiz_multiple_choice_quiz_answer } from "./app_learn_js_lesson_quiz_multiple_choice_quiz_answer.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_lesson_quiz_multiple_choice_tailored } from "./app_learn_js_lesson_quiz_multiple_choice_tailored.mjs";
export function app_learn_js_lesson_quiz_multiple_choice_quiz_question_text(
  info,
  qa,
  batch_get,
) {
  arguments_assert(arguments, 3);
  let r2 = app_learn_js_lesson_quiz_multiple_choice_quiz_answer(
    info,
    qa,
    batch_get,
  );
  let quiz_answer = property_get(r2, "quiz_answer");
  let quiz_answer_text = property_get(r2, "quiz_answer_text");
  app_learn_js_lesson_quiz_multiple_choice_tailored(r2, quiz_answer);
  let r2_r = property_get(r2, "r3");
  let r = {
    question_property: property_get(r2, "question_property"),
    quiz_question_text: property_get(r2, "quiz_question_text"),
    answer_count_max: property_get(r2, "answer_count_max"),
    next_get: property_get(r2, "next_get"),
    distractor_count: property_get(r2, "distractor_count"),
    seen: property_get(r2, "seen"),
    distractors: property_get(r2, "distractors"),
    answer_property: property_get(r2_r, "answer_property"),
  };
  let answer_property = property_get(r, "answer_property");
  let distractors = property_get(r, "distractors");
  let seen = property_get(r, "seen");
  let distractor_count = property_get(r, "distractor_count");
  let next_get = property_get(r, "next_get");
  let answer_count_max = property_get(r, "answer_count_max");
  let quiz_question_text = property_get(r, "quiz_question_text");
  let r3 = {
    quiz_answer_text,
    r,
    answer_property,
    distractors,
    seen,
    distractor_count,
    next_get,
    answer_count_max,
    quiz_question_text,
  };
  return r3;
}
