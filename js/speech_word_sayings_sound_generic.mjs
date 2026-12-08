import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { speech_sayings_sound_items } from "./speech_sayings_sound_items.mjs";
export async function speech_word_sayings_sound_generic(
  word,
  sentence,
  sayings,
  citation,
  voices,
  speeds,
) {
  "$plain word";
  "$plain sentence";
  "$plain sayings";
  "$plain citation";
  "$plain voices";
  "$plain speeds";
  "Speaks one sentence once per candidate phoneme spelling of one word in it - per voice and per speed asked for - into the dev sound folder, and writes a page with a play button on each, so the spelling the voice really says can be picked by ear from a phone.";
  "★ THE PHONEMES BEING RIGHT DOES NOT MEAN THE SOUND IS. The voice can swallow part of a correct phoneme string - an unstressed last consonant most of all, and most of all when the word stands alone with nothing after it - so the candidates are told apart by ear, never by their strings.";
  "★ A LONE WORD AND A WORD IN A VERSE ARE DIFFERENT RECORDINGS AND CAN FAIL APART. Measured 2026-12-08: verse 15 of Psalm 59 said 'scavenge' whole, while the word button said 'scaven'. citation true speaks the sentence the way a word button is spoken; null voices or speeds mean the chapter reader's own.";
  "The word is the spelling the sentence writes it with, because that is the only spelling the reader looks it up under. The sayings are comma-joined phoneme strings; the first is usually what the reading says now, so the page shows the fault beside its candidate fixes.";
  arguments_assert(arguments, 6);
  let folder_name = citation ? word + "_alone" : word;
  let items = [
    {
      word,
      sentence,
      sayings: text_split_comma(sayings),
    },
  ];
  let r = await speech_sayings_sound_items(
    items,
    folder_name,
    citation,
    voices,
    speeds,
  );
  return r;
}
