import { g_verify_store_download } from "./g_verify_store_download.mjs";
import { g_verify_approval_path } from "./g_verify_approval_path.mjs";
export async function g_verify_approval_read(chapter_code) {
  "Read off the bucket, the one copy the review page and the sermon loop share wherever each is running.";
  let destination = g_verify_approval_path(chapter_code);
  let r = await g_verify_store_download(destination, {
    approved: null,
  });
  return r;
}
