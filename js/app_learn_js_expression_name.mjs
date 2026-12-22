import { app_learn_js_expression_name_mark } from "./app_learn_js_expression_name_mark.mjs";
import { property_set } from "./property_set.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_learn_js_expression_name(name, value) {
  arguments_assert(arguments, 2);
  ("a name standing in an expression shape, still to be read, with the value it will be read as: the a in a + 1 while a is 3");
  ("2026-10-17, at the human's asking: a program's line is solved in the order JavaScript solves it, which reads a name only when it reaches it - after everything to its left, and so after any operator to its left that is done first, as the second s in ++s * s is read only once ++s is done. So a name is a part of the line pressed in its turn like an operator, rather than all of a line's names being put in first. Not picked: putting in each name just before the operator that uses it, which reads the left s in s + ++s after the ++ and gets 6 where JavaScript gets 5");
  ("Told apart from an operator by having no operator, so a line no program built - every expression lesson's - never holds one");
  ("2026-12-22: and from a value a program worked out by holding the mark only this writes");
  let named = {
    name,
    value,
  };
  let property_name = app_learn_js_expression_name_mark();
  property_set(named, property_name, true);
  return named;
}
