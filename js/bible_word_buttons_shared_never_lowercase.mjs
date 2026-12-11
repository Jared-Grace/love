import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_word_buttons_guessed } from "./bible_word_buttons_guessed.mjs";
import { property_get } from "./property_get.mjs";
import { bible_words_written } from "./bible_words_written.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_filter } from "./list_filter.mjs";
export async function bible_word_buttons_shared_never_lowercase(bible_folder) {
  "$plain bible_folder";
  "The tapped-word buttons of one bible that say a name wrongly: the word in small letters sounds different from the name under its capital, and the bible never writes it in small letters, so the button can only mean the name.";
  "★ A WORD THE BIBLE ALSO WRITES IN SMALL LETTERS IS LEFT OUT, BECAUSE THERE THE DIFFERENCE IS A REAL CHOICE. Job and job, Mark and mark: the button is one recording for both, and which it should say is for a person to decide. A word only ever written with its capital has no ordinary reading in this bible at all, so the small-letter sound is simply the voice's own dictionary answering for a word it should not.";
  "★ FOUND 2026-12-11 BY EAR, ON SINAI. The voice's dictionary holds sinai as sign, the name list holds Sinai as sigh-nigh, and the button, spoken from sinai, never reached the name list because the small-letter word already had an answer.";
  ("It reads only. The fix for each word is its small-letter spelling filed beside the capital in data/given/speech_pronunciations.json, then ",
    fn_name("english_words_sound_remake"),
    " for those words.");
  arguments_assert(arguments, 1);
  let reported = await bible_word_buttons_guessed(bible_folder);
  let shared = property_get(reported, "shared");
  let written = await bible_words_written(bible_folder);
  function never_lowercase_is(entry) {
    let word = property_get(entry, "word");
    let b = list_includes(written, word);
    let n = not(b);
    return n;
  }
  let names = list_filter(shared, never_lowercase_is);
  return names;
}
