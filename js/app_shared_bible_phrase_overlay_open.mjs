import { subtract } from "./subtract.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_phrase_text } from "./app_shared_bible_phrase_text.mjs";
import { bible_phrase_article_offers } from "./bible_phrase_article_offers.mjs";
import { null_is } from "./null_is.mjs";
import { app_shared_bible_verse_reference_reading } from "./app_shared_bible_verse_reference_reading.mjs";
import { equal } from "./equal.mjs";
import { app_shared_bible_word_overlay_articles_open_google } from "./app_shared_bible_word_overlay_articles_open_google.mjs";
import { app_shared_bible_phrase_question_text_get } from "./app_shared_bible_phrase_question_text_get.mjs";
import { app_shared_bible_phrase_google_question_text_get } from "./app_shared_bible_phrase_google_question_text_get.mjs";
import { app_shared_bible_word_overlay_ask_draw } from "./app_shared_bible_word_overlay_ask_draw.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_bible_words_highlight_clear } from "./app_shared_bible_words_highlight_clear.mjs";
export async function app_shared_bible_phrase_overlay_open(elements) {
  arguments_assert(arguments, 1);
  ("$plain elements");
  ("the elements are the drawn words of a phrase in reading order; they are only read.");
  ("The card for a phrase, asked for by the human 2026-12-03: the phrase as its title, the articles about a name inside it, a Google search and the AIs to ask, all about the whole phrase.");
  ("WHAT ONLY A SINGLE WORD HAS IS LEFT OUT: the recordings are of single words, and BibleHub's page is one word's number.");
  ("THE HIGHLIGHT STAYS WHILE THE CARD IS UP AND GOES WHEN IT CLOSES, so the next tap starts fresh. Rejected: leaving it, because a reader done with a phrase would have to clear it by hand.");
  let phrase = app_shared_bible_phrase_text(elements);
  function record_of(element) {
    let record = element.bible_word;
    return record;
  }
  let records = elements.map(record_of);
  function bare_of(record) {
    let bare = record.bare;
    return bare;
  }
  let words = records.map(bare_of);
  let first = records.at(0);
  let last = records.at(-1);
  let chapter_code = first.chapter_code;
  let verse_number = first.verse_number;
  let offers = await bible_phrase_article_offers(
    words,
    chapter_code,
    verse_number,
  );
  let b = null_is(chapter_code);
  let known = not(b);
  let reference = null;
  if (known) {
    reference = await app_shared_bible_verse_reference_reading(
      chapter_code,
      verse_number,
    );
    let one_verse = equal(verse_number, last.verse_number);
    if (not(one_verse)) {
      reference = reference + "-" + last.verse_number;
    }
  }
  function text_of(record) {
    let text = record.verse_text;
    return text;
  }
  function line_first(record, index) {
    let previous = records[subtract(index, 1)];
    let r2 = equal(index, 0) || not_equal(previous.words, record.words);
    return r2;
  }
  let verse_text = records.filter(line_first).map(text_of).join(" ");
  let r = app_shared_bible_word_overlay_articles_open_google({
    word: phrase,
    language_code: null,
    strong_url: null,
    offers,
    known,
    reference,
    verse_text,
    spoken: null,
    on_select: null,
    question_get: app_shared_bible_phrase_question_text_get,
    question_verse_get: app_shared_bible_phrase_google_question_text_get,
  });
  app_shared_bible_word_overlay_ask_draw(r);
  let on_close = property_get(r, "on_close");
  on_close(app_shared_bible_words_highlight_clear);
}
