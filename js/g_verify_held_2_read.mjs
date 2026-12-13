import { g_verify_held_read_from } from "./g_verify_held_read_from.mjs";
import { g_verify_held_2_path } from "./g_verify_held_2_path.mjs";
export async function g_verify_held_2_read() {
  "The books of the second writer of its own, from held_books_2.txt.";
  let path = g_verify_held_2_path();
  let held = await g_verify_held_read_from(path);
  return held;
}
