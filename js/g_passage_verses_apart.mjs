import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { abs } from "./abs.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function g_passage_verses_apart(passage_a, passage_b) {
  "Whether no verse of one passage sits next to or among the verses of the other.";
  "Verses side by side so often carry one thought across the break that a wrong passage drawn from beside the answer could be argued to answer too; so a wrong passage has to keep at least one verse of distance.";
  arguments_assert(arguments, 2);
  let verses_a = property_get(passage_a, "verse_numbers");
  let verses_b = property_get(passage_b, "verse_numbers");
  let apart = true;
  for (let a of verses_a) {
    for (let b of verses_b) {
      let left = Number(a);
      let right = Number(b);
      let n = subtract(left, right);
      let distance = abs(n);
      if (less_than_equal(distance, 1)) {
        apart = false;
      }
    }
  }
  return apart;
}
