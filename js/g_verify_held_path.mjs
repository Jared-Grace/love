import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { path_join } from "./path_join.mjs";
export function g_verify_held_path() {
  "Absolute path of held_books.txt - the books a writer of its own is working through, one chapter code per line, as chapters.txt spells it. The shared loop check leaves a held book alone, so two writers never take the same passage.";
  let folder = g_sermon_loop_folder();
  let path = path_join([folder, "held_books.txt"]);
  return path;
}
