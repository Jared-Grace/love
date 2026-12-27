import { g_verify_suggest_history_path } from "./g_verify_suggest_history_path.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
export async function g_verify_suggest_history_read(chapter_code) {
  "$plain chapter_code";
  let destination = g_verify_suggest_history_path(chapter_code);
  let r = await g_verify_store_download(destination, []);
  return r;
}
