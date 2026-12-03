import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { text_split_space } from "./text_split_space.mjs";
import { html_span_space } from "./html_span_space.mjs";
import { text_split_dashes_kept } from "./text_split_dashes_kept.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { text_punctuation_apostrophe_kept_removed } from "./text_punctuation_apostrophe_kept_removed.mjs";
import { text_empty_is } from "./text_empty_is.mjs";
import { app_shared_bible_word_record_set } from "./app_shared_bible_word_record_set.mjs";
import { app_shared_bible_word_select } from "./app_shared_bible_word_select.mjs";
import { bible_word_strong_url_or_null } from "./bible_word_strong_url_or_null.mjs";
import { promise_start_unawait } from "./promise_start_unawait.mjs";
import { app_shared_bible_word_overlay_articles_open } from "./app_shared_bible_word_overlay_articles_open.mjs";
import { app_shared_bible_word_selected_tap } from "./app_shared_bible_word_selected_tap.mjs";
import { html_loading_immediate } from "./html_loading_immediate.mjs";
import { html_on_click } from "./html_on_click.mjs";
import { each } from "./each.mjs";
export function app_shared_bible_words_on_click_overlay(
  top,
  text,
  chapter_code,
  verse_number,
  language_code,
) {
  arguments_assert(arguments, 5);
  ("$plain language_code");
  ("the language code says which language the text is in, or is null where the caller does not know; it is handed on to the card, which offers to say a word only when it knows the word is English.");
  ("$plain chapter_code");
  ("$plain verse_number");
  ("the code and number say which verse the text is, or the code is null where the caller does not know; both are data handed on to find a tapped word's Strong's number.");
  ("A TAPPED HEBREW OR GREEK WORD IS LOOKED UP BY ITS VERSE before the card opens, by ",
    fn_name("bible_word_strong_url_or_null"),
    ", so the card can offer the word on BibleHub; any other word, or a verse not known, answers null and the card opens as before.");
  ("A MAQAF JOINS TWO HEBREW WORDS THE WAY A DASH JOINS TWO ENGLISH ONES, so each half is tapped alone - the interlinear numbers them as two words.");
  ("The word is shown exactly as the verse spells it, punctuation and all, and the word looked up is the bare word, so a comma or a full stop the word happened to sit in front of never reaches the search");
  ("A TAP OPENS A CHOICE RATHER THAN A SEARCH: the word, large, with an article about it when one is known, a Google search and the AI chat sites to ask beside it.");
  ("WORDS JOINED BY A DASH ARE TWO WORDS - a-b, or two words with an em dash between them - so each half is tapped and looked up on its own. The dash is drawn between them and is not tapped, because there is no word in it to look up.");
  ("EVERY TAP KNOWS ITS VERSE: the bare words are gathered in order and the tapped one's place among them is handed on, so a word inside a name of several words - Valley of Succoth - can offer that name's article.");
  let split = text_split_space(text);
  let words = [];
  function lambda(item) {
    html_span_space(top);
    let pieces = text_split_dashes_kept(item);
    function piece_draw(piece) {
      let span = html_span_text(top, piece);
      let bare = text_punctuation_apostrophe_kept_removed(piece);
      if (text_empty_is(bare)) {
        return;
      }
      let index = words.length;
      words.push(bare);
      app_shared_bible_word_record_set(span, {
        bare,
        words,
        chapter_code,
        verse_number,
        language_code,
        verse_text: text,
      });
      function on_select() {
        app_shared_bible_word_select(span);
      }
      async function open() {
        "THE STRONG'S LOOKUP RUNS WHILE THE ARTICLES ARE FETCHED: the card is handed the pending answer, because awaited here first, a Hebrew or Greek tap paid for a whole chapter download before the articles were even asked for.";
        async function strong_start() {
          let loading = await bible_word_strong_url_or_null(
            chapter_code,
            verse_number,
            bare,
          );
          return loading;
        }
        ("STARTED THROUGH ",
          fn_name("promise_start_unawait"),
          " because the auto pass writes a wait into a bare call, which put the Strong's lookup back in front of the articles.");
        let strong_url_loading = promise_start_unawait(strong_start);
        await app_shared_bible_word_overlay_articles_open({
          word: bare,
          strong_url_loading,
          words,
          index,
          chapter_code,
          verse_number,
          language_code,
          verse_text: text,
          on_select,
        });
      }
      ("A TAP SHOWS THE LOADING COVER UNTIL THE CARD IS UP, asked about by the human 2026-11-19: the card waits on downloads that can take seconds, and with nothing on screen a reader tapped again and opened a second card. The cover fills the screen, so a tap made while waiting lands on it rather than on another word; a card served from memory hides it at once, so a quick tap shows no flash.");
      async function open_covered() {
        ("A TAP WHILE A WORD IS SELECTED lets it go or makes a phrase, by ",
          fn_name("app_shared_bible_word_selected_tap"),
          "; only a tap it did not use opens the word's own card.");
        let used = await app_shared_bible_word_selected_tap(span);
        if (used) {
          return;
        }
        await html_loading_immediate(open);
      }
      html_on_click(span, open_covered);
    }
    each(pieces, piece_draw);
  }
  each(split, lambda);
}
