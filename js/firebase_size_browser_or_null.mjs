import { getMetadata, getStorage, ref } from "firebase/storage";
import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_app_initialize } from "./firebase_app_initialize.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
export async function firebase_size_browser_or_null(path) {
  "$plain path";
  "How many bytes one file in storage holds, asked in a browser as whoever is signed in, or null when there is no file there. Only the file's details are fetched, never its bytes, so asking costs a moment however large the file is. A file that is not there answers null rather than failing; any other refusal - not signed in, not allowed - still fails, because then the file may well be there.";
  arguments_assert(arguments, 1);
  let app = await firebase_app_initialize();
  let storage = getStorage(app);
  let file_ref = ref(storage, path);
  try {
    let metadata = await getMetadata(file_ref);
    let size = property_get(metadata, "size");
    return size;
  } catch (e) {
    if (equal(e.code, "storage/object-not-found")) {
      return null;
    }
    throw e;
  }
}
