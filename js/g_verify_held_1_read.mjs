import { g_verify_held_read_from } from "./g_verify_held_read_from.mjs";
import { g_verify_held_path } from "./g_verify_held_path.mjs";
export async function g_verify_held_1_read() {
  "The books of the first writer of its own, from held_books.txt.";
  let path = g_verify_held_path();
  let held = await g_verify_held_read_from(path);
  return held;
}
