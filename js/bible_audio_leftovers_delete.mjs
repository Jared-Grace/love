import { arguments_assert } from "./arguments_assert.mjs";
import { bible_audio_unaligned_chapters } from "./bible_audio_unaligned_chapters.mjs";
import { bible_audio_chapter_leftovers_delete } from "./bible_audio_chapter_leftovers_delete.mjs";
import { list_add } from "./list_add.mjs";
import { each_async } from "./each_async.mjs";
export async function bible_audio_leftovers_delete(bible_folder) {
  "$plain bible_folder";
  "Deletes the leftover end pieces of every recorded chapter of a bible that does not line up, and answers which pieces went from which chapter and which chapters still do not line up.";
  arguments_assert(arguments, 1);
  let chapter_codes = await bible_audio_unaligned_chapters(bible_folder);
  let chapters = [];
  async function chapter_each(chapter_code) {
    let deleted = await bible_audio_chapter_leftovers_delete(
      bible_folder,
      chapter_code,
    );
    let row = {
      chapter_code,
      deleted,
    };
    list_add(chapters, row);
  }
  await each_async(chapter_codes, chapter_each);
  let unaligned = await bible_audio_unaligned_chapters(bible_folder);
  let report = {
    chapters,
    unaligned,
  };
  return report;
}
