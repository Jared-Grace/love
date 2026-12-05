import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_value } from "./app_learn_js_expression_value.mjs";
import { property_get } from "./property_get.mjs";
import { list_concat } from "./list_concat.mjs";
import { equal_not } from "./equal_not.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_unique } from "./list_unique.mjs";
export function app_learn_js_expression_value_decoys_called(current, node) {
  arguments_assert(arguments, 2);
  ("the wrong values to offer beside the right one when the part pressed is a call of a function taught before, stepped over as double(3) is in double(3) + 1: each input left as it was, the slip of reading past the call as if it did nothing, and the value the whole line comes to, the slip of answering the line instead of the step");
  ("2026-12-05, at the human's asking, for functions calling functions. Nothing nudged: a number one more or one less than the right one asks about arithmetic, not about what the function does");
  ("A candidate equal to the right answer is dropped, so a call that gives back its input, or a call that is the whole line, offers only what is left");
  let value = app_learn_js_expression_value(node);
  let inputs = property_get(node, "inputs");
  let whole = app_learn_js_expression_value(current);
  let candidates = list_concat(inputs, [whole]);
  function wrong_is(candidate) {
    let differs = equal_not(candidate, value);
    return differs;
  }
  let wrong = list_filter(candidates, wrong_is);
  let decoys = list_unique(wrong);
  return decoys;
}
