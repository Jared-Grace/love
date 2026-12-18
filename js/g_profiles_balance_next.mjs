import { g_profiles_balance_next_skip } from "./g_profiles_balance_next_skip.mjs";
export function g_profiles_balance_next(cast, taken) {
  "Out of a dealt cast, which number to take next so that what has been taken lands as near the target spread as one more person can put it - or nothing at all when every one of them is taken.";
  "THE WHOLE DECISION AND NONE OF THE LOOKING UP, which is why it is here rather than inside the caller that reads the store. Everything this needs arrives as two plain lists, so it can be asked a question with an answer that was worked out by hand - and the hazard it exists to remove is precisely the kind that a caller reading real files cannot be shown to have avoided.";
  "TIES GO TO THE LOWER NUMBER. Several people usually mend the spread by exactly the same amount, and any rule that broke ties another way would make two callers holding the same store disagree about who to write - which is two arcs for one person and none for another.";
  "IT SCORES EVERY REMAINING PERSON RATHER THAN THE FIRST THAT HELPS. The person who mends the most is not usually near the front: the front is whoever the deal happened to hand out first, and taking the first improvement would follow pool order almost all of the way down.";
  let r = g_profiles_balance_next_skip(cast, taken, taken);
  return r;
}
