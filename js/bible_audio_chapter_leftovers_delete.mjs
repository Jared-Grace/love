import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_audio_recording_translation } from "./bible_audio_recording_translation.mjs";
import { ebible_chapter_reading_units } from "./ebible_chapter_reading_units.mjs";
import { bible_audio_chunk_texts } from "./bible_audio_chunk_texts.mjs";
import { property_get } from "./property_get.mjs";
import { bible_audio_chunk_path } from "./bible_audio_chunk_path.mjs";
import { file_modified_ms } from "./file_modified_ms.mjs";
import { list_map_async } from "./list_map_async.mjs";
import { not } from "./not.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_map } from "./list_map.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { bible_audio_folder } from "./bible_audio_folder.mjs";
import { text_to } from "./text_to.mjs";
import { path_join } from "./path_join.mjs";
import { file_delete } from "./file_delete.mjs";
import { bible_audio_verses_manifest_chapter_write } from "./bible_audio_verses_manifest_chapter_write.mjs";
export async function bible_audio_chapter_leftovers_delete(
  bible_folder,
  chapter_code,
) {
  "$plain bible_folder";
  "$plain chapter_code";
  "Deletes the pieces left at the end of one recorded chapter by an older recording that was cut into more pieces, then writes the chapter's note again; answers the numbers deleted.";
  "★ A PIECE IS DELETED ONLY WHEN IT IS OLDER THAN EVERY PIECE THAT IS KEPT. Too many pieces is not proof: a chapter cut by an old rule and never recorded again also has too many, and so does one whose new recording stopped part way. In both of those a kept piece is as old as the last ones, so nothing is deleted.";
  arguments_assert(arguments, 2);
  let translation = await bible_audio_recording_translation(bible_folder);
  let units = await ebible_chapter_reading_units(translation, chapter_code);
  let chunks = await bible_audio_chunk_texts(bible_folder, chapter_code);
  let count = units.length;
  async function chunk_each(chunk) {
    let number = property_get(chunk, "chunk");
    let sound = bible_audio_chunk_path(bible_folder, chapter_code, number);
    let modified = await file_modified_ms(sound);
    let piece = {
      number,
      sound,
      modified,
    };
    return piece;
  }
  let pieces = await list_map_async(chunks, chunk_each);
  function kept_is(piece) {
    let number = property_get(piece, "number");
    let is = less_than(number, count);
    return is;
  }
  function extra_is(piece) {
    let kept_piece = kept_is(piece);
    let n = not(kept_piece);
    return n;
  }
  function modified_get(piece) {
    let modified = property_get(piece, "modified");
    return modified;
  }
  let kept = list_filter(pieces, kept_is);
  let extra = list_filter(pieces, extra_is);
  let whole = equal(kept.length, count);
  let kept_times = list_map(kept, modified_get);
  let oldest_kept = Math.min(...kept_times);
  function older_is(piece) {
    let modified = modified_get(piece);
    let is = less_than(modified, oldest_kept);
    return is;
  }
  let older = list_filter(extra, older_is);
  let all_older = equal(older.length, extra.length);
  let nothing = list_empty_is(extra);
  if (not(whole) || not(all_older) || nothing) {
    let r = [];
    return r;
  }
  async function piece_each(piece) {
    let sound = property_get(piece, "sound");
    let number = property_get(piece, "number");
    let folder = bible_audio_folder(bible_folder, chapter_code);
    let name = text_to(number) + ".txt";
    let words = path_join([folder, name]);
    await file_delete(sound);
    await file_delete(words);
    return number;
  }
  let deleted = await list_map_async(extra, piece_each);
  await bible_audio_verses_manifest_chapter_write(bible_folder, chapter_code);
  return deleted;
}
