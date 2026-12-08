import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_steps_draw } from "./app_shared_steps_draw.mjs";
import { app_shared_steps_home_next } from "./app_shared_steps_home_next.mjs";
export function app_shared_steps_step(
  parent,
  steps,
  home_draw,
  home_go,
  refresh,
  fallback_key,
) {
  arguments_assert(arguments, 6);
  let draw = app_shared_steps_draw({
    parent,
    steps,
    go,
    home_next,
    home_draw,
    home_go,
    refresh,
  });
  async function home_next() {
    let r = await app_shared_steps_home_next(
      refresh,
      steps,
      fallback_key,
      draw,
    );
    return r;
  }
  async function go(step) {
    await refresh();
    await draw(step);
  }
  let r2 = {
    draw,
    go,
  };
  return r2;
}
