import { g_verify_suggest_pending_all } from "./g_verify_suggest_pending_all.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export async function g_verify_suggest_pending_first() {
  "The first chapter, in file order, holding a suggestion the reviewer sent and the loop has not handled yet, as the chapter and the passage key; null when none is waiting.";
  "EVERY CHAPTER IS ASKED, not only the ones being written. A reviewer approves older chapters too, and a suggestion sent there was never seen, because the loop only looked at the chapters it was writing.";
  arguments_assert(arguments, 0);
  let pending = await g_verify_suggest_pending_all();
  if (equal(pending.length, 0)) {
    return null;
  }
  let r = pending[0];
  return r;
}
