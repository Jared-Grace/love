import { arguments_assert } from "./arguments_assert.mjs";
import { gloss_word_sound_voices } from "./gloss_word_sound_voices.mjs";
import { gloss_word_sound_speed } from "./gloss_word_sound_speed.mjs";
import { speech_word_sayings_sound_generic } from "./speech_word_sayings_sound_generic.mjs";
export async function speech_word_alone_sayings_sound(word, sayings) {
  "$plain word";
  "$plain sayings";
  "Speaks one word on its own once per candidate phoneme spelling, in every voice of the word-button cast at the button speed, and writes a page to pick by ear the spelling each voice really says - the way a tapped word is recorded.";
  arguments_assert(arguments, 2);
  let voices = gloss_word_sound_voices();
  let speed = gloss_word_sound_speed();
  let r = await speech_word_sayings_sound_generic(
    word,
    word,
    sayings,
    true,
    voices,
    [speed],
  );
  return r;
}
