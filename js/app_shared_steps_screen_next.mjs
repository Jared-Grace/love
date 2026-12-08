import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_steps_unfinished_first } from "./app_shared_steps_unfinished_first.mjs";
import { equal } from "./equal.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { list_next_try } from "./list_next_try.mjs";
export async function app_shared_steps_screen_next(refresh, steps, step, draw) {
  arguments_assert(arguments, 4);
  await refresh();
  let target = app_shared_steps_unfinished_first(steps);
  if (equal(target, step)) {
    app_shared_toast("Save this screen first.");
    return;
  }
  if (equal(target, null)) {
    target = list_next_try(steps, step);
  }
  await draw(target);
}
