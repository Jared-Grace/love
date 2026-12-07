import { arguments_assert } from "./arguments_assert.mjs";
import { less_than } from "./less_than.mjs";
import { list_true_run_at } from "./list_true_run_at.mjs";
export function list_true_run_first(flags, size) {
  "Where the first stretch of size true entries in flags begins, or -1 when there is none.";
  arguments_assert(arguments, 2);
  for (let i = 0; less_than(i, flags.length); i++) {
    if (list_true_run_at(flags, i, size)) {
      return i;
    }
  }
  let r = -1;
  return r;
}
