import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
import { g_sermon_write_upload_path } from "./g_sermon_write_upload_path.mjs";
export async function g_sermon_write_download_or_empty(chapter_code) {
  "$plain chapter_code";
  "A chapter's written sermon lines, read off the bucket the save step sends them to, so a page anywhere reads what this machine wrote. The same answer as reading the file here, and the same empty chapter when nothing is written yet.";
  "Read fresh every time rather than remembered, because the review page asks again while the writer is still adding passages.";
  arguments_assert(arguments, 1);
  let destination = g_sermon_write_upload_path(chapter_code);
  let r = await g_verify_store_download(destination, {
    chapter_code,
    passages: [],
  });
  return r;
}
