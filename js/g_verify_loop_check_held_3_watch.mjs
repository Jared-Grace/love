import { g_verify_loop_check_watch_from_path } from "./g_verify_loop_check_watch_from_path.mjs";
import { g_verify_held_numbered_path } from "./g_verify_held_numbered_path.mjs";
export async function g_verify_loop_check_held_3_watch() {
  "The third held-books writer's monitor as one command, over held_books_3.txt. No argument, so it can be approved once and never ask, where the same loop typed out in the shell always asks.";
  let path = g_verify_held_numbered_path(3);
  let r = await g_verify_loop_check_watch_from_path(path);
  return r;
}
