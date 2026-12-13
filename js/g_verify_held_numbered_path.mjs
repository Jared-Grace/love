import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { path_join } from "./path_join.mjs";
export function g_verify_held_numbered_path(n) {
  "Absolute path of held_books_<n>.txt in the loop folder - the books of the writer numbered n.";
  let folder = g_sermon_loop_folder();
  let path = path_join([folder, "held_books_" + n + ".txt"]);
  return path;
}
