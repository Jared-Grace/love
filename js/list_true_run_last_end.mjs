import { arguments_assert } from "./arguments_assert.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { list_true_run_at } from "./list_true_run_at.mjs";
export function list_true_run_last_end(flags, size) {
  "Where the last stretch of size true entries in flags ends - the index of its final entry - or -1 when there is none.";
  arguments_assert(arguments, 2);
  for (let i = subtract(flags.length, 1); greater_than_equal(i, 0); i--) {
    if (list_true_run_at(flags, subtract(i, size) + 1, size)) {
      return i;
    }
  }
  let r = -1;
  return r;
}
