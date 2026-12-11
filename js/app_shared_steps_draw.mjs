import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { equal } from "./equal.mjs";
import { app_shared_container } from "./app_shared_container.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_button_disabled_set } from "./app_shared_button_disabled_set.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { app_shared_steps_screen_next } from "./app_shared_steps_screen_next.mjs";
export function app_shared_steps_draw({
  parent,
  steps,
  go,
  home_next,
  home_draw,
  home_go,
  refresh,
}) {
  "Draws a page made of steps: with no step open, a home card listing every step with a done mark, its summary, and a button that opens it unless it is locked; with one open, that step's own screen.";
  arguments_assert(arguments, 1);
  async function draw(step) {
    html_clear(parent);
    if (equal(step, null)) {
      let home_card = app_shared_container(parent);
      for (let each_step of steps) {
        let done = each_step.done();
        let mark = equal(done, true) ? "✅ " : equal(done, false) ? "⭕ " : "";
        async function open() {
          await go(each_step);
        }
        let button = app_shared_button_uncolored(
          home_card,
          mark + each_step.title,
          open,
        );
        let disabled = each_step.locked();
        app_shared_button_disabled_set(button, disabled);
        let text = each_step.summary();
        let line = html_div_text(home_card, text);
        app_shared_text_deemphasized(line);
      }
      app_shared_button_green(parent, "Next", home_next);
      let div = html_div(parent);
      await home_draw(div);
      return;
    }
    app_shared_button_uncolored(parent, "🏠 Home", home_go);
    let card = app_shared_container(parent);
    app_shared_heading(card, step.title);
    await step.draw(card);
    app_shared_button_green(parent, "Next", screen_next);
    async function screen_next() {
      let r = await app_shared_steps_screen_next(refresh, steps, step, draw);
      return r;
    }
  }
  return draw;
}
