import { app_learn_eng_gloss_authored_get } from "./app_learn_eng_gloss_authored_get.mjs";
import { property_get } from "./property_get.mjs";
import { folder_user_storage_function_each } from "./folder_user_storage_function_each.mjs";
import { file_read } from "./file_read.mjs";
import { text_includes } from "./text_includes.mjs";
import { not } from "./not.mjs";
import { text_replace } from "./text_replace.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
import { g_generate_upload_single_recorded } from "./g_generate_upload_single_recorded.mjs";
import { list_add } from "./list_add.mjs";
import { path_name } from "./path_name.mjs";
export async function app_learn_eng_gloss_text_replace(
  language_code,
  before,
  after,
) {
  "Change one spelling to another in every stored chapter of English words explained in this language, and publish each chapter that changed.";
  "For a name or word the writers spelled differently from the reader's own Bible: it finds its own chapters, so the caller names the spelling and never a list.";
  "$plain language_code";
  "the code is a language's short name, like tgl or vie. It picks an entry from a fixed list and nothing that runs.";
  "$plain before";
  "the spelling being replaced - a few words of explanation text, compared as text and never run.";
  "$plain after";
  "the spelling put in its place - a few words of explanation text, written into a chapter and never run.";
  let store = app_learn_eng_gloss_authored_get(language_code);
  let fn = property_get(store, "generate");
  let path_get = property_get(store, "upload_path");
  let changed = [];
  await folder_user_storage_function_each(fn, file_each);
  async function file_each(file) {
    let contents = await file_read(file);
    let found = text_includes(contents, before);
    if (not(found)) {
      return;
    }
    let replaced = text_replace(contents, before, after);
    await file_overwrite(file, replaced);
    await g_generate_upload_single_recorded(fn, path_get, file);
    let item = path_name(file);
    list_add(changed, item);
  }
  return changed;
}
