import { object_property_names } from "./object_property_names.mjs";
import { not } from "./not.mjs";
import { json_extension } from "./json_extension.mjs";
import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { path_join } from "./path_join.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_sermon_generate_chapter_passages_get } from "./g_sermon_generate_chapter_passages_get.mjs";
import { g_sermon_passage_verses_key } from "./g_sermon_passage_verses_key.mjs";
import { property_get } from "./property_get.mjs";
import { g_sermon_write } from "./g_sermon_write.mjs";
import { g_sermon_write_upload_chapter } from "./g_sermon_write_upload_chapter.mjs";
import { g_verify_status_clear } from "./g_verify_status_clear.mjs";
export async function g_sermon_write_lines_chapter_file(chapter_code) {
  "$plain chapter_code";
  "Save many passages of one chapter from one JSON file, uploading once at the end: the file maps each verses-key to that passage's lines, so a whole chapter rewritten at once costs one command rather than one per passage.";
  "The file is named by convention inside the sermon-loop folder, as chapter then the chapter code, joined by an underscore.";
  let name = "chapter_" + chapter_code + json_extension();
  let folder = g_sermon_loop_folder();
  let path = path_join([folder, name]);
  let by_key = await file_read_json(path);
  let passages = await g_sermon_generate_chapter_passages_get(chapter_code);
  let saved = [];
  for (let passage of passages) {
    let key = g_sermon_passage_verses_key(passage);
    if (key in by_key) {
      let verse_numbers = property_get(passage, "verse_numbers");
      let scripture = property_get(passage, "text");
      await g_sermon_write(chapter_code, verse_numbers, scripture, by_key[key]);
      saved.push(key);
    }
  }
  function lambda(k) {
    let b = saved.includes(k);
    let n = not(b);
    return n;
  }
  let unknown = object_property_names(by_key).filter(lambda);
  await g_sermon_write_upload_chapter(chapter_code);
  await g_verify_status_clear(chapter_code);
  let r = {
    saved,
    unknown,
  };
  return r;
}
