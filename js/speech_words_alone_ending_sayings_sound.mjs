import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { web_assets_folder_join } from "./web_assets_folder_join.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { list_find } from "./list_find.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { text_suffix_without } from "./text_suffix_without.mjs";
import { list_map } from "./list_map.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { speech_sayings_sound_items } from "./speech_sayings_sound_items.mjs";
import { gloss_word_sound_voices } from "./gloss_word_sound_voices.mjs";
import { gloss_word_sound_speed } from "./gloss_word_sound_speed.mjs";
export async function speech_words_alone_ending_sayings_sound(
  words,
  ending,
  ending_after,
  folder_name,
) {
  "$plain words";
  "$plain ending";
  "$plain ending_after";
  "$plain folder_name";
  "Speaks each of several word buttons twice - as the button phonemes spell it now, and with its last phonemes swapped from ending to ending_after - in every button voice at the button speed, on one dev page, so whether one ending rule fixes a whole family of words can be heard in one listen.";
  "★ ASKED BECAUSE ONE VOICE DROPPED A FINAL j SOUND. Measured 2026-12-08: af_bella said the button 'scavenge' as 'scaven' for every spelling ending in ʤ or ʧ, and whole only when the ending was written dʒ, as two sounds. Whether that is a fact about one word or about every word ending in ʤ is what this page asks.";
  "words is comma-joined; each one's present phonemes are read from the learn_eng pronunciations file, and a word whose phonemes do not end in ending throws, because swapping nothing would play the same sound twice and look like a verdict.";
  arguments_assert(arguments, 4);
  let path = web_assets_folder_join("app/learn_eng/pronunciations.json");
  let pronunciations = await file_read_json(path);
  function item_of(word) {
    function is_word(e) {
      let eq = equal(e.word, word);
      return eq;
    }
    let entry = list_find(pronunciations.words, is_word);
    let phonemes = entry.phonemes;
    let b = text_ends_with(phonemes, ending);
    if (not(b)) {
      throw new Error(word + " does not end in " + ending + ": " + phonemes);
    }
    let after = text_suffix_without(phonemes, ending) + ending_after;
    let r2 = {
      word,
      sentence: word,
      sayings: [phonemes, after],
    };
    return r2;
  }
  let list = text_split_comma(words);
  let items = list_map(list, item_of);
  let voices = gloss_word_sound_voices();
  let speed = gloss_word_sound_speed();
  let r = await speech_sayings_sound_items(items, folder_name, true, voices, [
    speed,
  ]);
  return r;
}
