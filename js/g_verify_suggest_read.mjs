import { g_verify_suggest_passage_path } from "./g_verify_suggest_passage_path.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
export async function g_verify_suggest_read(chapter_code, key) {
  "$plain chapter_code";
  let destination = g_verify_suggest_passage_path(chapter_code, key);
  let r = await g_verify_store_download(destination, {
    key: "",
    text: "",
  });
  return r;
}
