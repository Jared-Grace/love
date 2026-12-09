import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_step_hash_key } from "./app_learn_js_step_hash_key.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_shared_animation_skip_set } from "./app_shared_animation_skip_set.mjs";
import { html_happy_answers_press } from "./html_happy_answers_press.mjs";
export async function app_learn_js_hash_step_restore(hash) {
  arguments_assert(arguments, 1);
  ("Take how many right answers the address asks to have pressed, and start pressing them. It is not waited on: the page has not been drawn yet, and the presser waits for each answer to be up by itself.");
  ("The example is drawn afresh with random names each time, so step=15 reaches the same place in the walk, not the same letters.");
  let word = app_learn_js_step_hash_key();
  let said = property_get_or_null(hash, word);
  let present = null_not_is(said);
  if (present) {
    let counted = Number(said);
    ('2026-12-09, the human: "can step= skip animations for skipped steps?" So every press made here lands at once, and what the last of them sets going lands at once too. Animations take their time again from the learner\'s own first press - it is the first moment that is certainly theirs, since the presser hands back as soon as it has clicked, while what that click set going is still running. Not picked: turning them back on as the presser hands back, which would play the last step half instant and half slow');
    app_shared_animation_skip_set(true);
    function skip_end() {
      app_shared_animation_skip_set(false);
    }
    let options = {
      once: true,
      capture: true,
    };
    document.addEventListener("pointerdown", skip_end, options);
    await html_happy_answers_press(counted);
  }
}
