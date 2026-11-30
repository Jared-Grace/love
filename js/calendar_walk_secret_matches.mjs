import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_walk_secret_matches(given, kept) {
  arguments_assert(arguments, 2);
  ("Whether the words a request sent (given) are the server's calendar walk secret (kept). Never true when kept is empty - a server never handed a secret lets nobody past - nor when given is empty.");
  ("Every character is compared, however early a difference shows, so how long the answer takes says nothing about how much of a guess was right.");
  if (
    equal(given.length, 0) ||
    equal(kept.length, 0) ||
    not_equal(given.length, kept.length)
  ) {
    return false;
  }
  let difference = 0;
  for (let i = 0; less_than(i, kept.length); i++) {
    difference = difference | (given.charCodeAt(i) ^ kept.charCodeAt(i));
  }
  let r = equal(difference, 0);
  return r;
}
