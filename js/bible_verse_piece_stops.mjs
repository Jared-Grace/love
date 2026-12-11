import { list_copy } from "./list_copy.mjs";
import { bible_verse_end_suffixes } from "./bible_verse_end_suffixes.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
export function bible_verse_piece_stops() {
  "The marks a verse may end on for a reading piece to end there: every mark that ends a sentence in any bible here, and the semicolon and colon besides.";
  "★ THE SENTENCE MARKS ARE ASKED FOR, NOT WRITTEN OUT AGAIN, added 2026-12-11. This list used to be '.?!;:' alone while the repo already knew the full stops of Hindi, Urdu, Chinese, Hebrew, Burmese and Amharic, so a Hindi or Hebrew Psalm 3 came out as one block of nine verses. Asking the one list means a mark added there for one bible ends pieces here too.";
  "The semicolon and colon are added because a piece is not a sentence: Psalm 136 has no full stop for twenty-two verses, each a whole singable line ending on a semicolon. The full-width forms are the same two marks as Chinese and Japanese type them.";
  let original = bible_verse_end_suffixes();
  let stops = list_copy(original);
  list_add_multiple(stops, [";", ":", "；", "："]);
  return stops;
}
