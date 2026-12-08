import { arguments_assert } from "./arguments_assert.mjs";
import { gloss_word_sound_speed } from "./gloss_word_sound_speed.mjs";
import { speech_word_sayings_sound_generic } from "./speech_word_sayings_sound_generic.mjs";
export async function speech_word_alone_voice_sayings_sound(
  word,
  voice,
  sayings,
) {
  "$plain word";
  "$plain voice";
  "$plain sayings";
  "Speaks one word on its own once per candidate phoneme spelling, in one voice of the word-button cast at the button speed, and writes a page to pick by ear - for the voice the others' spelling did not fix.";
  "★ A SPELLING THAT FIXES THREE VOICES CAN LEAVE THE FOURTH AS IT WAS. Measured 2026-12-08: 'scavenge' ending in ch was heard whole from michael, sarah and adam, while af_bella still said 'scaven'. The said-alone file can hold a spelling per voice, so the one voice is auditioned alone.";
  arguments_assert(arguments, 3);
  let speed = gloss_word_sound_speed();
  let r = await speech_word_sayings_sound_generic(
    word,
    word,
    sayings,
    true,
    [voice],
    [speed],
  );
  return r;
}
