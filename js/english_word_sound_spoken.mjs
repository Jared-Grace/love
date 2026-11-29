import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { list_get } from "./list_get.mjs";
import { english_the_thee_before_is } from "./english_the_thee_before_is.mjs";
import { null_is } from "./null_is.mjs";
import { text_to } from "./text_to.mjs";
import { english_word_sound_verse_word } from "./english_word_sound_verse_word.mjs";
export function english_word_sound_spoken(
  word,
  words,
  index,
  chapter_code,
  verse_number,
) {
  "$plain word";
  "$plain words";
  "$plain chapter_code";
  "The recording to play for one tapped English word in its verse: the word itself, or the name of another saying of it there.";
  ("★ THE IS DECIDED BY THE WORD AFTER IT, NOT BY THE VERSE - thee before a vowel sound, by ",
    fn_name("english_the_thee_before_is"),
    ", because one verse says the both ways: the earth and the heavens. A the that ends the verse has nothing after it and keeps its usual saying.");
  ("Every other word is decided by the verse, by ",
    fn_name("english_word_sound_verse_word"),
    "; a card that knows no chapter plays the usual saying.");
  arguments_assert(arguments, 5);
  let lower = text_lower_to(word);
  if (equal(lower, "the")) {
    let next_index = index + 1;
    if (less_than(next_index, words.length)) {
      let next_word = list_get(words, next_index);
      if (english_the_thee_before_is(next_word)) {
        let r2 = "the-2";
        return r2;
      }
    }
    return word;
  }
  if (null_is(chapter_code)) {
    return word;
  }
  let verse = text_to(verse_number);
  let r = english_word_sound_verse_word(chapter_code, [verse], word);
  return r;
}
