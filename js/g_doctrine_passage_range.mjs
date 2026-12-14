import { equal } from "./equal.mjs";
import { g_doctrine_book_codes } from "./g_doctrine_book_codes.mjs";
export function g_doctrine_passage_range(passage) {
  "$plain passage";
  "One passage as the doctrine list writes it - Rom 5:12-19, 1 Cor 11:27, Rev 13 - read into its book code, its chapter, and its first and last verse. A whole chapter has no verses named, and answers with null for both.";
  "A spelling it cannot read throws, naming the passage, because a passage read as nothing would match no sermon line and the check would report that sermon clean.";
  let found = passage.match(
    /^((?:[1-3] )?[A-Z][a-z]+) (\d+)(?::(\d+)(?:-(\d+))?)?$/,
  );
  if (equal(found, null)) {
    throw new Error("unread passage: " + passage);
  }
  let codes = g_doctrine_book_codes();
  let book_code = codes[found[1]];
  if (equal(book_code, undefined)) {
    throw new Error("unknown book in passage: " + passage);
  }
  let chapter = Number(found[2]);
  let verse_first = equal(found[3], undefined) ? null : Number(found[3]);
  let verse_last = equal(found[4], undefined) ? verse_first : Number(found[4]);
  let r = {
    book_code,
    chapter,
    verse_first,
    verse_last,
  };
  return r;
}
