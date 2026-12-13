import { g_sermon_loop_folder } from "./g_sermon_loop_folder.mjs";
import { folder_read } from "./folder_read.mjs";
import { path_join } from "./path_join.mjs";
import { g_verify_held_read_from } from "./g_verify_held_read_from.mjs";
export async function g_verify_held_read() {
  "Every book held by a writer of its own, from every held list in the loop folder - held_books.txt and each held_books_<n>.txt - the books the shared loop check leaves out. Found by name, so a new writer's list needs no edit here.";
  let folder = g_sermon_loop_folder();
  let names = await folder_read(folder);
  let held = [];
  for (let name of names) {
    if (name.startsWith("held_books") && name.endsWith(".txt")) {
      let path = path_join([folder, name]);
      let books = await g_verify_held_read_from(path);
      held = held.concat(books);
    }
  }
  return held;
}
