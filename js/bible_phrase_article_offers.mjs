import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_word_article_sites_published } from "./bible_word_article_sites_published.mjs";
import { bible_word_article_offers_at } from "./bible_word_article_offers_at.mjs";
export async function bible_phrase_article_offers(
  words,
  chapter_code,
  verse_number,
) {
  arguments_assert(arguments, 3);
  ("$plain words");
  ("$plain chapter_code");
  ("$plain verse_number");
  ("the words are the bare words of a phrase in order, the code and number say where it starts; they are looked up, and nothing in them runs.");
  ("Every article whose name of several words stands inside the phrase, each once.");
  ("AN ARTICLE ABOUT ONE WORD IS LEFT OUT, because that word's own card offers it, and a phrase of ten words would otherwise offer dozens of articles about its parts.");
  let sites = await bible_word_article_sites_published();
  let seen = new Set();
  let r = [];
  for (let index of words.keys()) {
    let offers = await bible_word_article_offers_at(
      words,
      index,
      chapter_code,
      verse_number,
      sites,
    );
    for (let offer of offers) {
      let key = offer.site.name + "|" + offer.article[2];
      let several = offer.article[0].includes(" ");
      if (several && not(seen.has(key))) {
        seen.add(key);
        r.push(offer);
      }
    }
  }
  return r;
}
