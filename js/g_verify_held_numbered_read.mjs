import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { path_join } from "./path_join.mjs";
import { g_verify_held_read_from } from "./g_verify_held_read_from.mjs";
export async function g_verify_held_numbered_read(n) {
  "The books of the writer numbered n, from held_books_<n>.txt in the loop folder.";
  let folder = g_sermon_loop_folder();
  let path = path_join([folder, "held_books_" + n + ".txt"]);
  let held = await g_verify_held_read_from(path);
  return held;
}
