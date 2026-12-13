import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { path_join } from "./path_join.mjs";
export function g_verify_held_2_path() {
  "Absolute path of held_books_2.txt - the books of the second writer of its own, kept apart from held_books.txt so the two writers never take the same book.";
  let folder = g_sermon_loop_folder();
  let path = path_join([folder, "held_books_2.txt"]);
  return path;
}
