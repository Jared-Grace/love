import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { global_function_property_exists } from "./global_function_property_exists.mjs";
import { global_function_property_get } from "./global_function_property_get.mjs";
export function app_shared_animation_duration() {
  arguments_assert(arguments, 0);
  ("how long a thing on any of the screens takes to move from where it was to where it is going, in thousandths of a second");
  ("Long enough that the eye follows the thing rather than finding it again somewhere else, short enough that a learner pressing twice in a row is not made to wait on the first press.");
  ("One time for all the screens, so that two screens moving at different speeds is a decision somebody has to have made on purpose rather than the leftover of two people picking a number.");
  ("No time at all while presses are being made for the learner, as a link with step= in it makes them; see ",
    fn_name("app_shared_animation_skip_set"));
  let skip_said = global_function_property_exists(
    app_shared_animation_duration,
    "skip",
  );
  if (
    skip_said &&
    global_function_property_get(app_shared_animation_duration, "skip")
  ) {
    let r = 0;
    return r;
  }
  let duration = 555;
  return duration;
}
