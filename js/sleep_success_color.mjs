import { fn_name } from "./fn_name.mjs";
import { app_shared_animation_duration } from "./app_shared_animation_duration.mjs";
import { equal } from "./equal.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
export async function sleep_success_color() {
  ('2026-12-09, the human: "the steps still have a slight pause on each step, it seems, when fast-forwarding". The green hold was a fixed 0.55 s that the step= skip did not reach, so it ends at once while ',
    fn_name("app_shared_animation_skip_set"),
    " has animations off (the duration then reads 0). Not picked: holding green for ",
    fn_name("app_shared_animation_duration"),
    "() always, which would also move the normal hold from 550 ms to 555 ms.");
  let duration = app_shared_animation_duration();
  if (equal(duration, 0)) {
    return;
  }
  await sleep_seconds(0.55);
}
