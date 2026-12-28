import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
import { g_sermon_generate_upload_path } from "./g_sermon_generate_upload_path.mjs";
import { property_get } from "./property_get.mjs";
export async function g_sermon_generate_chapter_passages_download(
  chapter_code,
) {
  "$plain chapter_code";
  "A chapter's passages, in order, read off the bucket - the page's twin of reading them from the generated file on this machine.";
  arguments_assert(arguments, 1);
  let destination = g_sermon_generate_upload_path(chapter_code);
  let chapter = await g_verify_store_download(destination, {
    passages: [],
  });
  let passages = property_get(chapter, "passages");
  return passages;
}
