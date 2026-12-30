import { g_verify_status_path } from "./g_verify_status_path.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
export async function g_verify_status_read(chapter_code) {
  "Reads the saved verify status for one chapter: whether a check is busy, which verse it is on, and its note. When nothing has been saved yet it answers not busy, with an empty verse and note.";
  let destination = g_verify_status_path(chapter_code);
  let r = await g_verify_store_download(destination, {
    busy: false,
    verse: "",
    note: "",
  });
  return r;
}
