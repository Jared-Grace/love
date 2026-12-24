import { arguments_assert } from "./arguments_assert.mjs";
import { list_is } from "./list_is.mjs";
import { null_is } from "./null_is.mjs";
export function app_learn_js_value_kind(value) {
  arguments_assert(arguments, 1);
  ("what kind of value a value is, as a learner tells them apart at a glance: an array, null, or else what typeof says - a number, a string, true or false, a function, an object, undefined. Two wrong choices of one kind can only be told from the right one by working the step out; one of another kind can be ruled out without reading it");
  if (list_is(value)) {
    let r = "array";
    return r;
  }
  if (null_is(value)) {
    let r2 = "null";
    return r2;
  }
  let kind = typeof value;
  return kind;
}
