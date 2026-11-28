import { arguments_assert } from "./arguments_assert.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_map } from "./list_map.mjs";
import { list_first } from "./list_first.mjs";
import { list_second } from "./list_second.mjs";
import { each } from "./each.mjs";
export function app_learn_js_lesson_inputs_remembered_attach(
  lesson,
  inputs_by_code,
) {
  arguments_assert(arguments, 2);
  ("for a lesson that builds its wrong answers from the input each program was made from, remembered in inputs_by_code: gives lesson inputs_saved and inputs_restore, so a review can carry those inputs with the questions it saves and hand them back to the fresh copy of the lesson that rebuilds them, which never made those programs. 2026-11-28, at the human's asking, after reviews 355 and 440 threw on a question rebuilt with nothing remembered");
  function inputs_saved(codes) {
    "for each of codes this lesson made, the code and the input it was made from";
    function known_is(code) {
      let known = inputs_by_code.has(code);
      return known;
    }
    let known_codes = list_filter(codes, known_is);
    function pair_of(code) {
      let input = inputs_by_code.get(code);
      let pair = [code, input];
      return pair;
    }
    let pairs = list_map(known_codes, pair_of);
    return pairs;
  }
  function inputs_restore(pairs) {
    "remember again each code and the input it was made from, as inputs_saved handed them out";
    function restore(pair) {
      let code = list_first(pair);
      let input = list_second(pair);
      inputs_by_code.set(code, input);
    }
    each(pairs, restore);
  }
  lesson.inputs_saved = inputs_saved;
  lesson.inputs_restore = inputs_restore;
}
