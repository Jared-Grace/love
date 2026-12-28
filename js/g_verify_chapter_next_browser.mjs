import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_chapter_next_generic } from "./g_verify_chapter_next_generic.mjs";
import { g_sermon_generate_chapter_passages_download } from "./g_sermon_generate_chapter_passages_download.mjs";
import { g_sermon_write_download_or_empty } from "./g_sermon_write_download_or_empty.mjs";
import { g_verify_approval_read } from "./g_verify_approval_read.mjs";
export async function g_verify_chapter_next_browser(chapter_code) {
  "$plain chapter_code";
  "Where a sermon chapter stands, asked by a page reading the bucket rather than this machine's files.";
  arguments_assert(arguments, 1);
  let r = await g_verify_chapter_next_generic(
    chapter_code,
    g_sermon_generate_chapter_passages_download,
    g_sermon_write_download_or_empty,
    g_verify_approval_read,
  );
  return r;
}
