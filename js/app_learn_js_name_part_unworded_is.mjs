import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_digits_only } from "./text_digits_only.mjs";
import { text_letters_only } from "./text_letters_only.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { list_includes } from "./list_includes.mjs";
export function app_learn_js_name_part_unworded_is(part) {
  arguments_assert(arguments, 1);
  ("whether one piece of a name a code lesson teaches, cut at its underscores, is not a whole word or a whole number: letters and digits glued together, as in average3 or r1, or a number spelled out in letters, as in four_times or last_two_sum");
  ("2026-12-05, at the human's asking: the idea of a name is brevity, and each piece of it between underscores should be a word or a number, so a learner reads average_3 rather than having to find where a word stops inside average3. A number is written in digits, as in times_4 and double_plus_1, because a digit is shorter and is read the same in every language.");
  ("Tested by what the piece is made of, not against a list of English words. Such a list would also catch two words run together, but this repo has no word list of its own, and one read off the machine would make the gate answer differently on another machine. The rejected reading is recorded here so it can be taken up again if run-together words turn up.");
  let digits = text_digits_only(part);
  let letters = text_letters_only(part);
  let glued = not_equal(digits, "") && not_equal(letters, "");
  if (glued) {
    return true;
  }
  let number_words = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
  ];
  let lower = text_lower_to(part);
  let spelled = list_includes(number_words, lower);
  return spelled;
}
