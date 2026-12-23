import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_storage_folder_list_browser } from "./firebase_storage_folder_list_browser.mjs";
import { property_get } from "./property_get.mjs";
import { list_map_limited_async } from "./list_map_limited_async.mjs";
import { list_flat } from "./list_flat.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { path_base } from "./path_base.mjs";
import { path_without_extension } from "./path_without_extension.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { list_all } from "./list_all.mjs";
import { text_digits_is } from "./text_digits_is.mjs";
import { list_add } from "./list_add.mjs";
import { list_unique } from "./list_unique.mjs";
export async function app_bible_record_storage_done_keys() {
  "The key that marks a passage recorded, for every passage storage holds a video of - sent, or backed up as a draft - in every project, every chapter (human 2026-12-22: opened from the internet address, the recorder should pick up past work). The phone keeps its videos apart for each address a page is opened from, so the recorder opened from a new address knows of none of them; storage does. The caller signs in first: only the owner may look.";
  "A FILE COUNTS ONLY WHEN NAMED THE WAY A PASSAGE IS - its verse numbers joined with commas - so anything else kept in a chapter folder is never read as a passage.";
  "One chapter is asked about at a time per question, ten questions at a time: storage names what sits directly in a folder, so a chapter is one question, and one more for its draft folder.";
  arguments_assert(arguments, 0);
  let top = await firebase_storage_folder_list_browser("bible_record");
  let projects = property_get(top, "folders");
  async function chapters_of(project) {
    let listed = await firebase_storage_folder_list_browser(project);
    let chapters = property_get(listed, "folders");
    return chapters;
  }
  let nested = await list_map_limited_async(projects, chapters_of, 10);
  let chapters = list_flat(nested);
  async function keys_of(chapter) {
    let listed = await firebase_storage_folder_list_browser(chapter);
    let files = property_get(listed, "files");
    let folders = property_get(listed, "folders");
    let draft = text_combine_multiple([chapter, "/draft"]);
    if (list_includes(folders, draft)) {
      let drafts = await firebase_storage_folder_list_browser(draft);
      let items = property_get(drafts, "files");
      list_add_multiple(files, items);
    }
    let keys = [];
    for (let file of files) {
      let name = path_base(file);
      let bare = path_without_extension(name);
      let numbers = text_split_comma(bare);
      if (list_all(numbers, text_digits_is)) {
        let key = text_combine_multiple([chapter, "/", bare, ".done"]);
        list_add(keys, key);
      }
    }
    return keys;
  }
  let nested2 = await list_map_limited_async(chapters, keys_of, 10);
  let keys = list_flat(nested2);
  let unique = list_unique(keys);
  return unique;
}
