import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_steps_unfinished_first } from "./app_shared_steps_unfinished_first.mjs";
import { app_shared_steps_step_get } from "./app_shared_steps_step_get.mjs";
export async function app_shared_steps_home_next(
  refresh,
  steps,
  fallback_key,
  draw,
) {
  arguments_assert(arguments, 4);
  await refresh();
  let target =
    app_shared_steps_unfinished_first(steps) ??
    app_shared_steps_step_get(fallback_key, steps);
  await draw(target);
}
