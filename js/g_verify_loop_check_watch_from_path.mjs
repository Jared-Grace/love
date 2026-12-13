import { g_verify_held_read_from } from "./g_verify_held_read_from.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { json_to } from "./json_to.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
export async function g_verify_loop_check_watch_from_path(path) {
  "A held-books writer's monitor over the held list at path: checks the loop state every three seconds and prints the action on a line of its own each time it changes to a write, a suggestion or done, then ends at done. Each line is what wakes the monitor; the answer at the end is only the last action. The list is read again on every check.";
  let previous = null;
  while (true) {
    let held = await g_verify_held_read_from(path);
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
