import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { floor } from "./floor.mjs";
import { divide } from "./divide.mjs";
import { list_get } from "./list_get.mjs";
export function float_list_quiet_level(levels) {
  "The level a fifth of the way up the windows that hold any sound at all, or 0 when none do: a guess at the room's own noise, which speaking stands above.";
  arguments_assert(arguments, 1);
  function heard_is(v) {
    let g = greater_than(v, 0);
    return g;
  }
  function ascending(a, b) {
    let difference = subtract(a, b);
    return difference;
  }
  let heard = levels.filter(heard_is).sort(ascending);
  if (equal(heard.length, 0)) {
    let r = 0;
    return r;
  }
  let p = divide(heard.length, 5);
  let index = floor(p);
  let level = list_get(heard, index);
  return level;
}
