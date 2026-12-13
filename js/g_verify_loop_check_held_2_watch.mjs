import { json_to } from "./json_to.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { g_verify_held_2_read } from "./g_verify_held_2_read.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
export async function g_verify_loop_check_held_2_watch() {
  "The second held-books writer's monitor as one command: checks the loop state every three seconds and prints the action on a line of its own each time it changes to a write, a suggestion or done, then ends at done. No argument, so it can be approved once and never ask, where the same loop typed out in the shell always asks.";
  "★ IT PRINTS AS IT GOES, BECAUSE EACH LINE IS WHAT WAKES THE MONITOR. The answer at the end is only the last action; the lines before it are the events.";
  "Like the typed loop it replaces, the books are read again on every check, so a book added to the held list while it runs is watched from the next check on.";
  let previous = null;
  while (true) {
    let held = await g_verify_held_2_read();
    let state = await g_verify_loop_check_chapters(held);
    let action = state.action;
    let changed = not_equal(action, previous);
    previous = action;
    let wakes =
      action.startsWith("write:") ||
      action.startsWith("suggest:") ||
      equal(action, "done");
    if (changed && wakes) {
      let json = json_to({
        action,
      });
      console.log(json);
    }
    if (equal(action, "done")) {
      return action;
    }
    await sleep_seconds(3);
  }
}
