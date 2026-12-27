import { g_verify_approval_namespace } from "./g_verify_approval_namespace.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { g_verify_approval_read_if_listed } from "./g_verify_approval_read_if_listed.mjs";
import { g_verify_chapter_next_generic } from "./g_verify_chapter_next_generic.mjs";
import { g_sermon_generate_chapter_passages_get } from "./g_sermon_generate_chapter_passages_get.mjs";
import { g_sermon_write_read } from "./g_sermon_write_read.mjs";
import { equal } from "./equal.mjs";
import { g_chapter_code_next } from "./g_chapter_code_next.mjs";
import { g_sermon_generate_chapter_exists } from "./g_sermon_generate_chapter_exists.mjs";
import { not } from "./not.mjs";
export async function g_verify_book_active_chapter(chapter_code) {
  "The chapter of a book the writer is working in: starting from the one named, a chapter whose every passage is written hands on to the next chapter of the same book, until one still has passages to write or the book runs out. Writing does not wait for review, so a chapter written but not yet approved hands on as well; what the human has reviewed is told apart by the approved list each chapter carries.";
  "The chapters holding an approval are listed once, before the walk, so a book of fifty chapters costs one question to the bucket rather than fifty.";
  let f_name = g_verify_approval_namespace();
  let listed = await firebase_function_chapters_uploaded(f_name);
  async function approval_get(code) {
    let r = await g_verify_approval_read_if_listed(listed, code);
    return r;
  }
  async function next_get(code) {
    let r2 = await g_verify_chapter_next_generic(
      code,
      g_sermon_generate_chapter_passages_get,
      g_sermon_write_read,
      approval_get,
    );
    return r2;
  }
  let state = await next_get(chapter_code);
  while (equal(state.action, "done")) {
    let next_code = g_chapter_code_next(state.chapter);
    let exists = await g_sermon_generate_chapter_exists(next_code);
    if (not(exists)) {
      return state;
    }
    state = await next_get(next_code);
  }
  return state;
}
