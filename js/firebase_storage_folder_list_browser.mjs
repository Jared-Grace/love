import {getStorage, listAll, ref} from "firebase/storage";
import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_app_initialize } from "./firebase_app_initialize.mjs";
import { list_map_property } from "./list_map_property.mjs";
export async function firebase_storage_folder_list_browser(folder) {
  "$plain folder";
  "What one folder in storage holds, asked in a browser as whoever is signed in: { files, folders }, each the full paths of what sits directly inside it - a folder inside it is named, not opened. Fails when this person may not look.";
  arguments_assert(arguments, 1);
  let app = await firebase_app_initialize();
  let storage = getStorage(app);
  let folder_ref = ref(storage, folder);
  let answer = await listAll(folder_ref);
  let files = list_map_property(answer.items, "fullPath");
  let folders = list_map_property(answer.prefixes, "fullPath");
  let r = {
    files,
    folders,
  };
  return r;
}
