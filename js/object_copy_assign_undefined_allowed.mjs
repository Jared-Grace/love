import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function object_copy_assign_undefined_allowed(object, assigned) {
  arguments_assert(arguments, 2);
  ("a copy of object with the properties of assigned written over it, as ",
    fn_name("object_copy_assign"),
    " makes, except that a property holding undefined is copied as it stands rather than refused. 2026-12-09, for a learn_js step whose value is undefined, as list[2] is when a loop reads one past the end of a two item array: the program really does come to undefined there, and the step has to carry it");
  let copy = {
    ...object,
    ...assigned,
  };
  return copy;
}
