import { arguments_assert } from "./arguments_assert.mjs";
import { gloss_word_sound_url_cycling } from "./gloss_word_sound_url_cycling.mjs";
import { english_word_sound_url } from "./english_word_sound_url.mjs";
import { english_word_sound_slow_url } from "./english_word_sound_slow_url.mjs";
import { property_get } from "./property_get.mjs";
import { html_body_div } from "./html_body_div.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { html_input_placeholder_wide } from "./html_input_placeholder_wide.mjs";
import { equal } from "./equal.mjs";
import { property_set } from "./property_set.mjs";
import { text_combine } from "./text_combine.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { html_sound_url_play } from "./html_sound_url_play.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_button } from "./html_button.mjs";
import { html_div } from "./html_div.mjs";
import { html_hash_name_second_or_empty } from "./html_hash_name_second_or_empty.mjs";
import { text_empty_is } from "./text_empty_is.mjs";
import { not } from "./not.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { list_map } from "./list_map.mjs";
export function app_learn_eng_word_sound_preview() {
  "Plays the shipped recording of any English word the gloss app can say, ordinarily or slowly, on the sandbox app at hash word_sound, so a word can be listened to without opening a chapter and hunting for it.";
  "★ IT PLAYS THE RECORDING THAT IS LIVE, NOT ONE MADE HERE FOR THE OCCASION. That is the whole worth of it: every earlier way of judging a word - a loose page of files written into a folder next to the code - answered whether the engine could say the word well, and the question a person actually has is whether the file a reader's phone fetches says it well. Those came apart twice: a recording mended on this machine and not sent up, and a recording sent up behind a stamp no phone would ask for. Both sound perfect in a folder and wrong on a phone.";
  "★ THE ADDRESS IS SHOWN UNDERNEATH, BECAUSE THE PLAYER IS DELIBERATELY SILENT WHEN IT FAILS. A word with no recording and a phone refusing to make noise both come out as nothing happening, and on a page for judging recordings that is the one place where the difference matters. The address can be opened in another tab, which separates them in one move.";
  "★ IT CYCLES THE VOICES THE WAY THE READING SCREEN DOES, WHICH IS WHY THE SAME WORD PRESSED TWICE ANSWERS TWICE OVER. Judging a recording means judging the one a reader gets, and a reader gets a different person each tap; a page that always played the first of the cast would be judging a quarter of what ships. The address shown underneath carries the name, so which person just spoke can be read rather than guessed at.";
  "★ THE SLOW ONE IS ASKED FOR ABOUT WHATEVER WAS PLAYED LAST RATHER THAN ABOUT WHAT IS TYPED, WHICH IS THE ORDER A PERSON JUDGING THEM ACTUALLY WORKS IN. They press a word, hear it go past too fast, and want that same word again more slowly - not a fresh one. It comes back in the next person in turn, exactly as the turtle does on the reading screen, so what is being judged here is what a reader gets there.";
  "The words after the slash in the address become the buttons, as in #word_sound/hanes,shemed, so a link can hand over exactly the words just re-recorded. With nothing after the slash, the words people have asked about before are shown instead.";
  "The word is typed rather than picked off a list. The list is thousands long and lives on the machine that records, not in the browser, and a person who came here came with a particular word in mind - the one they just heard go wrong.";
  arguments_assert(arguments, 0);
  let cycling = gloss_word_sound_url_cycling(
    english_word_sound_url,
    english_word_sound_slow_url,
  );
  let sound_url_get = property_get(cycling, "sound");
  let slow_url_get = property_get(cycling, "slow");
  let last = {
    word: "",
  };
  let root = html_body_div();
  html_p_text(
    root,
    "Type a word and tap Play. It fetches the same recording a reader's phone fetches - so if it sounds wrong here, it is wrong for them.",
  );
  let input = html_input_placeholder_wide(root, "a word, e.g. the");
  let shown = html_p_text(root, "");
  async function play(word) {
    let empty = equal(word, "");
    if (empty) {
      return;
    }
    property_set(last, "word", word);
    let url = sound_url_get(word);
    let text = text_combine("playing: ", url);
    html_text_content_set(shown, text);
    await html_sound_url_play(url);
  }
  async function play_slow() {
    let word = property_get(last, "word");
    let empty = equal(word, "");
    if (empty) {
      return;
    }
    let url = slow_url_get(word);
    let text = text_combine("playing slowly: ", url);
    html_text_content_set(shown, text);
    await html_sound_url_play(url);
  }
  function on_typed() {
    let word = html_value_get(input);
    play(word);
  }
  html_button(root, "Play", on_typed);
  html_button(root, "🐢 that again, slowly", play_slow);
  html_p_text(
    root,
    "The words a person has asked about, so they need no typing:",
  );
  let asked = [
    "the",
    "with",
    "of",
    "to",
    "a",
    "than",
    "isn't",
    "man's",
    "baptized",
    "righteousness",
  ];
  let row = html_div(root);
  function button_each(word) {
    function on_tapped() {
      play(word);
    }
    let r = html_button(row, word, on_tapped);
    return r;
  }
  let named = html_hash_name_second_or_empty();
  let named_empty = text_empty_is(named);
  if (not(named_empty)) {
    let words = text_split_comma(named);
    list_map(words, button_each);
    return;
  }
  list_map(asked, button_each);
}
