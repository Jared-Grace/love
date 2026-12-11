import { arguments_assert } from "./arguments_assert.mjs";
import { list_is } from "./list_is.mjs";
export function console_log_value_snapshot(value) {
  arguments_assert(arguments, 1);
  ("a value as it stands when written out: an array copied, and every array inside it, so a change made to it after the writing-out does not reach back into what was written; anything else is handed back as it is");
  ("2026-12-11, for bubble sort writing the same array out after each walk: a real console writes an array as it stood at that moment, and keeping the array itself showed every line in its final order");
  ("Not picked: copying objects too, which would turn a Map or a Date into a bare object; no lesson changes an object after writing it out, so only arrays are copied");
  if (list_is(value)) {
    let copy = [];
    for (let item of value) {
      let value2 = console_log_value_snapshot(item);
      copy.push(value2);
    }
    return copy;
  }
  return value;
}
