import { arguments_assert } from "./arguments_assert.mjs";
import { psalms_chapters_verse_last_with } from "./psalms_chapters_verse_last_with.mjs";
import { psalms_chapter_verse_last_cache } from "./psalms_chapter_verse_last_cache.mjs";
export async function psalms_chapters_verse_last_cache(chapter_numbers) {
  "How far each of a set of Psalms runs, kept under its chapter, each chapter read once and then kept on this disk.";
  arguments_assert(arguments, 1);
  let v = await psalms_chapters_verse_last_with(
    chapter_numbers,
    psalms_chapter_verse_last_cache,
  );
  return v;
}
