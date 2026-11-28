import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { english_the_said_exceptions } from "./english_the_said_exceptions.mjs";
import { property_get } from "./property_get.mjs";
import { list_includes } from "./list_includes.mjs";
export function english_the_thee_before_is(next_word) {
  "$plain next_word";
  "Whether the reader says the as thee before this word: before a vowel sound, guessed from the first letter, with the bible words whose first letter misleads looked up instead - hour gets thee, one gets thuh.";
  ("The words that mislead are the reader's own answers, written by ",
    fn_name("english_the_said_write"),
    ", so this agrees with how a whole verse is read aloud.");
  arguments_assert(arguments, 1);
  let lower = text_lower_to(next_word);
  let exceptions = english_the_said_exceptions();
  let thee = property_get(exceptions, "thee");
  if (list_includes(thee, lower)) {
    return true;
  }
  let thuh = property_get(exceptions, "thuh");
  if (list_includes(thuh, lower)) {
    return false;
  }
  let first = lower.slice(0, 1);
  let r = "aeiou".includes(first);
  return r;
}
