import { arguments_assert } from "./arguments_assert.mjs";
import { psalms_chapters_verse_last_with } from "./psalms_chapters_verse_last_with.mjs";
import { psalms_chapter_verse_last } from "./psalms_chapter_verse_last.mjs";
export async function psalms_chapters_verse_last(chapter_numbers) {
  "How far each of a set of Psalms runs, as the number of its last verse, kept under the chapter it belongs to. Every chapter is asked afresh; the sibling ending in cache keeps what it has read on this disk.";
  arguments_assert(arguments, 1);
  let v = await psalms_chapters_verse_last_with(
    chapter_numbers,
    psalms_chapter_verse_last,
  );
  return v;
}
