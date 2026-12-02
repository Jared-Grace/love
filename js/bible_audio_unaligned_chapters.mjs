import { arguments_assert } from "./arguments_assert.mjs";
import { path_join } from "./path_join.mjs";
import { bible_audio_root_folder } from "./bible_audio_root_folder.mjs";
import { folder_read } from "./folder_read.mjs";
import { bible_audio_chapter_aligned_is } from "./bible_audio_chapter_aligned_is.mjs";
import { list_map_async_filter_null_not_is } from "./list_map_async_filter_null_not_is.mjs";
export async function bible_audio_unaligned_chapters(bible_folder) {
  "$plain bible_folder";
  "The chapters of one recorded bible whose sound is not cut so that each piece holds the verses it says it holds - the recordings nothing may index by verse, so no passage of them can be cut out for a video.";
  "★ IT FINDS ITS OWN SET. A chapter recorded again writes a note that lines up and drops out of the answer by itself, so asking twice never names a chapter already mended.";
  "★ THE REPAIR QUEUE BESIDE THIS ONE CANNOT SEE THESE. It asks whether a recording says the right words, and a recording cut in the wrong places says every word right - John 1 to 20 were cut wrongly and read perfectly, so they were never in its answer.";
  arguments_assert(arguments, 1);
  let f = bible_audio_root_folder();
  let folder = path_join([f, bible_folder]);
  let chapter_codes = await folder_read(folder);
  async function chapter_each(chapter_code) {
    let aligned = await bible_audio_chapter_aligned_is(
      bible_folder,
      chapter_code,
    );
    if (aligned) {
      return null;
    }
    return chapter_code;
  }
  let unaligned = await list_map_async_filter_null_not_is(
    chapter_codes,
    chapter_each,
  );
  return unaligned;
}
