import { arguments_assert } from "./arguments_assert.mjs";
import { g_prayer_petitions_bowed } from "./g_prayer_petitions_bowed.mjs";
export function g_prayer_gather() {
  arguments_assert(arguments, 0);
  ("The player's prayer to be shown where somebody who believed today is waiting, so that they can be gathered and walked to the water.");
  ("It asks about a BELIEVER. The discernment prayer of the same day asks who needs to hear, and these people have heard already.");
  let line = g_prayer_petitions_bowed([
    "lead me to someone who believed today",
    "show me where a new believer is waiting",
    "guide my steps to someone who is waiting to be baptized",
    "help me find someone who believed today",
  ]);
  return line;
}
