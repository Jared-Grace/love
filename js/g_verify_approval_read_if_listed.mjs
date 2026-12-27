import { arguments_assert } from "./arguments_assert.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { g_verify_approval_read } from "./g_verify_approval_read.mjs";
export async function g_verify_approval_read_if_listed(listed, chapter_code) {
  "The same answer as reading the chapter's approval, given the chapters the bucket holds an approval for, asked once beforehand. A chapter not on that list has no file, and a missing file reads as nothing approved, so it is answered without asking the bucket.";
  "Written for a walk over many chapters. Asking the bucket once per chapter took over five minutes for five books, and almost none of the chapters walked has an approval at all.";
  arguments_assert(arguments, 2);
  let has = list_includes(listed, chapter_code);
  if (not(has)) {
    let r = {
      approved: null,
    };
    return r;
  }
  let r2 = await g_verify_approval_read(chapter_code);
  return r2;
}
