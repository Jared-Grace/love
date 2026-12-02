import { getStorage, ref, uploadBytesResumable } from "firebase/storage";
import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_app_initialize } from "./firebase_app_initialize.mjs";
export async function firebase_upload_blob_browser_progress(
  destination,
  blob,
  on_progress,
) {
  "$plain destination";
  "$plain blob";
  "$plain on_progress";
  "Send one file's bytes up to storage from a browser, with nothing drawn over the page, telling on_progress (sent, size) in bytes as they go (human 2026-12-02: a thin bar showing how much of a large video has gone up). The kind of file is the one the browser already knows it to be.";
  arguments_assert(arguments, 3);
  let app = await firebase_app_initialize();
  let storage = getStorage(app);
  let file_ref = ref(storage, destination);
  let task = uploadBytesResumable(file_ref, blob, {
    contentType: blob.type,
  });
  function executor(resolve, reject) {
    function changed(snapshot) {
      on_progress(snapshot.bytesTransferred, snapshot.totalBytes);
    }
    task.on("state_changed", changed, reject, resolve);
  }
  await new Promise(executor);
}
