import { app_learn_eng_gloss_authored_get } from "./app_learn_eng_gloss_authored_get.mjs";
import { property_get } from "./property_get.mjs";
import { folder_user_storage_function_each } from "./folder_user_storage_function_each.mjs";
import { path_name } from "./path_name.mjs";
import { text_includes } from "./text_includes.mjs";
import { not } from "./not.mjs";
import { file_read } from "./file_read.mjs";
import { text_replace } from "./text_replace.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
import { g_generate_upload_single_recorded } from "./g_generate_upload_single_recorded.mjs";
import { list_add } from "./list_add.mjs";
export async function app_learn_eng_gloss_text_replace_search(
  language_code,
  search,
  before,
  after,
) {
  "Change one spelling to another in the stored chapters of English words explained in this language whose name holds the search, and publish each chapter that changed.";
  "For a word the reader's own Bible says differently from book to book: the search narrows the change to a book or one chapter, and an empty search reaches every chapter.";
  "$plain language_code";
  "the code is a language's short name, like tgl or vie. It picks an entry from a fixed list and nothing that runs.";
  "$plain search";
  "part of a chapter's name, like LUK or REV11, or nothing at all; it is compared against the chapter's file name as text and never run.";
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
    let name = path_name(file);
    let named = text_includes(name, search);
    if (not(named)) {
      return;
    }
    let contents = await file_read(file);
    let found = text_includes(contents, before);
    if (not(found)) {
      return;
    }
    let replaced = text_replace(contents, before, after);
    await file_overwrite(file, replaced);
    await g_generate_upload_single_recorded(fn, path_get, file);
    list_add(changed, name);
  }
  return changed;
}
