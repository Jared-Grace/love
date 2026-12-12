import { arguments_assert } from "./arguments_assert.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
import { list_slice } from "./list_slice.mjs";
import { list_get } from "./list_get.mjs";
import { subtract } from "./subtract.mjs";
import { list_first } from "./list_first.mjs";
import { equal } from "./equal.mjs";
import { list_map } from "./list_map.mjs";
import { list_size } from "./list_size.mjs";
export function app_learn_js_array_splice_inputs() {
  arguments_assert(arguments, 0);
  ("six inputs for the lessons taking an item out of an array at an index or putting one in: items, three, four or five different numbers from 1 to 9; index, where; and item, one more number from 1 to 9 that is not among them, for the lessons putting one in");
  ("2026-11-22: the index is the first item once, the last once, and inside the array four times, so the step-through shows an item leaving or arriving at both ends as well as in the middle");
  ("2026-12-12, at the human's asking - the time is short, so a walk through should not repeat itself: the first, the last and one inside are three items, and the other three inside are four, five and five, so the step-by-step quiz of Put one in, which takes the inputs with the fewest loop runs, walks three runs rather than four and still sees both ends and the middle. In three items the only index inside is 1. Every wrong program still differs at index 1 of three; at the last index, splice with 2 in place of 1 takes out the same one item, as it always did.");
  let shapes = [
    {
      kind: "first",
      size: 3,
    },
    {
      kind: "inside",
      size: 3,
    },
    {
      kind: "last",
      size: 3,
    },
    {
      kind: "inside",
      size: 4,
    },
    {
      kind: "inside",
      size: 5,
    },
    {
      kind: "inside",
      size: 5,
    },
  ];
  function input_of(shape) {
    let kind = shape.kind;
    let size = shape.size;
    let numbers = list_shuffle_take([1, 2, 3, 4, 5, 6, 7, 8, 9], size + 1);
    let items = list_slice(numbers, 0, size);
    let item = list_get(numbers, size);
    let last = subtract(size, 1);
    let insides = [1, 2];
    if (equal(size, 3)) {
      insides = [1];
    }
    let list = list_shuffle_take(insides, 1);
    let index = list_first(list);
    if (equal(kind, "first")) {
      index = 0;
    }
    if (equal(kind, "last")) {
      index = last;
    }
    let input = {
      items,
      index,
      item,
    };
    return input;
  }
  let inputs = list_map(shapes, input_of);
  let count = list_size(inputs);
  let shuffled = list_shuffle_take(inputs, count);
  return shuffled;
}
