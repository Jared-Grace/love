import { app_learn_eng_gloss_authored_get } from "./app_learn_eng_gloss_authored_get.mjs";
import { property_get } from "./property_get.mjs";
import { gloss_write_chapter_file_path } from "./gloss_write_chapter_file_path.mjs";
import { path_basename } from "./path_basename.mjs";
import { path_join } from "./path_join.mjs";
import { file_copy_overwrite } from "./file_copy_overwrite.mjs";
import { app_learn_eng_gloss_write_chapter_file } from "./app_learn_eng_gloss_write_chapter_file.mjs";
export async function app_learn_eng_gloss_write_chapter_file_from_temp(
  language_code,
  chapter_code,
) {
  "Save a whole chapter of English words explained in the reader's language from a file of the same name made in scripts/temp, by copying it into the handover folder and then saving it exactly as the plain chapter write does.";
  "A scratch script there can build the chapter from what is already stored, but it runs read-only and the shell may only send its output into scripts/temp, so without this the finished chapter has to be typed out again in full to reach the handover folder.";
  "$plain language_code";
  "the code is a language's short name, like tgl or es. It picks an entry from a fixed list and nothing that runs.";
  "$plain chapter_code";
  "the code is a chapter's name, like JHN01, chosen from the Bible's own book and chapter numbering. It names text to store and nothing that runs.";
  let store = app_learn_eng_gloss_authored_get(language_code);
  let fn = property_get(store, "generate");
  let path = gloss_write_chapter_file_path(chapter_code, fn);
  let base = await path_basename(path);
  let from = path_join(["scripts", "temp", base]);
  await file_copy_overwrite(from, path);
  let r = await app_learn_eng_gloss_write_chapter_file(
    language_code,
    chapter_code,
  );
  return r;
}
