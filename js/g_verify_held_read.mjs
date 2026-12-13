import { g_verify_held_1_read } from "./g_verify_held_1_read.mjs";
import { g_verify_held_2_read } from "./g_verify_held_2_read.mjs";
import { list_concat } from "./list_concat.mjs";
export async function g_verify_held_read() {
  "Every book held by a writer of its own, from both held lists - the books the shared loop check leaves out.";
  let first = await g_verify_held_1_read();
  let second = await g_verify_held_2_read();
  let held = list_concat(first, second);
  return held;
}
