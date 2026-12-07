import { arguments_assert } from "./arguments_assert.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { list_get } from "./list_get.mjs";
export function list_true_run_at(flags, start, size) {
  "Whether the size entries of flags beginning at start are all true; false when that stretch would reach outside the list.";
  arguments_assert(arguments, 3);
  if (less_than(start, 0) || greater_than(start + size, flags.length)) {
    return false;
  }
  for (let i = start; less_than(i, start + size); i++) {
    let b = list_get(flags, i);
    if (not(b)) {
      return false;
    }
  }
  return true;
}
