import { arguments_assert } from "./arguments_assert.mjs";
import { speech_word_sayings_sound_generic } from "./speech_word_sayings_sound_generic.mjs";
export async function speech_word_sayings_sound(word, sentence, sayings) {
  "$plain word";
  "$plain sentence";
  "$plain sayings";
  "Speaks one sentence once per candidate phoneme spelling of one word in it, the way a chapter is read, and writes a page to pick the right one by ear.";
  arguments_assert(arguments, 3);
  let r = await speech_word_sayings_sound_generic(
    word,
    sentence,
    sayings,
    false,
    null,
    null,
  );
  return r;
}
