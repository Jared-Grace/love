import { g_verify_suggest_pending_first } from "./g_verify_suggest_pending_first.mjs";
import { not_equal } from "./not_equal.mjs";
import { readFileSync } from "fs";
import { fn_name } from "./fn_name.mjs";
import { g_verify_active_chapters_path } from "./g_verify_active_chapters_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { not } from "./not.mjs";
import { g_verify_held_read } from "./g_verify_held_read.mjs";
import { list_includes } from "./list_includes.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
export async function g_verify_loop_check() {
  "Multi-book loop state: read the active-chapter list, one chapter code per line, and report each book's chapter, whether it is approved, its latest and next verse, and its state, through the shared cross-book next-step function. The action it returns is one of write, wait, or done, the write form carrying the chapter and verse key it wants written.";
  "The chapter list lives on a removable data disk. If it isn't mounted, report wait instead of throwing - a stack trace would make the watching monitor's grep miss, and the loop would go silently dead rather than resuming once the disk is back.";
  let ACTIVE_CHAPTERS_PATH = g_verify_active_chapters_path();
  let listed = await file_exists(ACTIVE_CHAPTERS_PATH);
  if (not(listed)) {
    let r = {
      books: [],
      action: "wait",
    };
    return r;
  }
  function lambda(s) {
    let r2 = s.trim();
    return r2;
  }
  let chapters = readFileSync(ACTIVE_CHAPTERS_PATH, "utf8")
    .trim()
    .split("\n")
    .map(lambda)
    .filter(Boolean);
  ("A book listed in held_books.txt has a writer of its own, asking ",
    fn_name("g_verify_loop_check_book"),
    " for it, so this shared check leaves it out - two writers never take the same passage.");
  let held = await g_verify_held_read();
  function held_not(c) {
    let b = list_includes(held, c);
    let r3 = not(b);
    return r3;
  }
  let shared = chapters.filter(held_not);
  let result = await g_verify_loop_check_chapters(shared);
  ("A suggestion sent on a chapter no writer is on - an older one being reviewed - is surfaced by this shared check alone, so exactly one loop answers it.");
  let waiting = await g_verify_suggest_pending_first();
  if (not_equal(waiting, null) && not(result.action.startsWith("suggest:"))) {
    let r4 = {
      books: result.books,
      action: "suggest:" + waiting.chapter + ":" + waiting.key,
    };
    return r4;
  }
  return result;
}
