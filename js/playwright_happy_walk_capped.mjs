import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { playwright_happy_walk_until } from "./playwright_happy_walk_until.mjs";
import { false_get } from "./false_get.mjs";
import { property_get } from "./property_get.mjs";
export async function playwright_happy_walk_capped(page, steps_max) {
  "$plain steps_max";
  "walk an app as somebody who gets everything right, the same way the whole-course walk does, but stop quietly after the number of steps asked for and say whether the end was reached - so a short look at a few screens can use the very walk the gate trusts instead of a second copy of it";
  ("The walk itself is ",
    fn_name("playwright_happy_walk_until"),
    "'s, told never to stop early - that one is where answering is kept apart from leaving, and where every step is kept.");
  arguments_assert(arguments, 2);
  let walked = await playwright_happy_walk_until(page, steps_max, false_get);
  let steps = property_get(walked, "steps");
  let trail = property_get(walked, "trail");
  let ended = property_get(walked, "ended");
  let result = {
    steps,
    trail,
    ended,
  };
  return result;
}
