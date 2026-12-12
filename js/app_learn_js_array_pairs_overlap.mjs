import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_array_pair_sized } from "./app_learn_js_array_pair_sized.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
export function app_learn_js_array_pairs_overlap() {
  arguments_assert(arguments, 0);
  ("six inputs [a, b] for the lessons that ask one array whether it holds the items of another: a and b each two or three different numbers from 1 to 9, sharing one, or one or two, so a has items b does not, b has items a does not, and some items are in both. Every wrong program of In both, In a, not in b and In either then writes out something other than the answer, with no input tried again.");
  ("2026-11-25, at the human's asking: three items each rather than four or five, so the step-by-step quiz has short loops to walk - In either walks two of them. The step quiz is made from the same inputs as every other quiz of the lesson, so all of them got shorter. Not picked: a separate, shorter input only for the step quiz, which the lesson maker has no slot for.");
  ("2026-12-12, at the human's asking - the time is short, so a walk through should not repeat itself: two of the six are two items each, sharing one, so the step-by-step quiz, which takes the inputs with the fewest loop runs, walks four runs rather than six, while the other quizzes keep three items. Two items each, sharing one, is the fewest that still leaves an item only in a, one only in b and one in both, and every wrong program of the four lessons still writes out something else: with a = [x, y] and b = [y, z], In both is [y] against [x], [x, y] and []; In a, not in b is [x] against [y], [] and [x, y]; In either is [x, y, z] against [x, y, y, z], [x, y] and []; In only one is [x, z] against [x], [x, y, z] and [y, y].");
  let shapes = [
    [2, 2, 1],
    [3, 3, 2],
    [3, 3, 1],
    [2, 2, 1],
    [3, 3, 1],
    [3, 3, 2],
  ];
  let pairs = list_map(shapes, app_learn_js_array_pair_sized);
  let shuffled = list_shuffle_take(pairs, 6);
  return shuffled;
}
