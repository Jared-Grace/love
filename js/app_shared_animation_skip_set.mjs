import { arguments_assert } from "./arguments_assert.mjs";
import { global_function_property_set } from "./global_function_property_set.mjs";
import { app_shared_animation_duration } from "./app_shared_animation_duration.mjs";
export function app_shared_animation_skip_set(skip) {
  arguments_assert(arguments, 1);
  ('2026-12-09, the human: "can step= skip animations for skipped steps?" While skip is true every animation the apps time by the shared duration takes no time, so presses made for the learner land at once; set back to false, they take their time again');
  global_function_property_set(app_shared_animation_duration, "skip", skip);
}
