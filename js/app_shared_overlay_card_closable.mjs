import { arguments_assert } from "./arguments_assert.mjs";
import { html_overlay_backdrop_card } from "./html_overlay_backdrop_card.mjs";
import { property_get } from "./property_get.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { equal } from "./equal.mjs";
import { html_on_click } from "./html_on_click.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { emoji_x_red } from "./emoji_x_red.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { app_shared_close_text } from "./app_shared_close_text.mjs";
export function app_shared_overlay_card_closable() {
  "A card over the whole screen that stays open while the reader uses it, and closes only when they ask: an X at its top corner, a Close button at its foot, or a tap on the dimmed backdrop outside it. Returns the title, beside the X, and the body below it, above Close - both empty, to draw into.";
  "A TAP INSIDE THE CARD DOES NOT CLOSE IT, asked for by the human 2026-11-01, so a reader can open one choice after another from it - each opens in a new tab - without tapping the word again each time.";
  "TWO WAYS OUT THAT CAN BE SEEN, so nobody is left stuck: a tap on the backdrop is invisible, and a card taller than the screen hides whichever end is scrolled away, so there is a way out at each end.";
  arguments_assert(arguments, 0);
  let r = html_overlay_backdrop_card();
  let card = property_get(r, "card");
  let card_close = property_get(r, "close");
  ("WHAT IS HANDED TO on_close RUNS HOWEVER THE CARD IS CLOSED, so what the card was about can be put back - a highlighted phrase let go.");
  let closers = [];
  function on_close(lambda) {
    closers.push(lambda);
  }
  function close() {
    card_close();
    for (let closer of closers) {
      closer();
    }
  }
  let backdrop = property_get(r, "backdrop");
  let element = html_component_element_get(backdrop);
  function on_backdrop(event) {
    if (equal(event.target, element)) {
      close();
    }
  }
  html_on_click(backdrop, on_backdrop);
  ("THE X SHARES A ROW WITH THE TITLE, asked for by the human 2026-11-01, so it takes no line of its own: the title fills the row and the X sits at its end, held to the top of the row - the corner where a reader looks for a way out - rather than centred against a title that may be tall or run onto two lines.");
  ("THE TITLE STAYS IN THE MIDDLE OF THE CARD, asked for by the human 2026-11-01. The row is three columns, the outer two always equal, so the X in the right one does not push the title left: an empty left column balances it.");
  let top = html_div(card);
  html_style_assign(top, {
    display: "grid",
    "grid-template-columns":
      "minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr)",
    "align-items": "start",
    gap: "0.5em",
  });
  ("THE X NEVER HANGS OVER THE CARD'S EDGE, reported by the human 2026-11-28 on the word merrymakers: with 1fr auto 1fr a title wider than the card squeezed both outer columns to nothing and the X was pushed past the edge. Each outer column is now at least as wide as what it holds, and the title takes only what is left, breaking a long word only when it cannot fit whole.");
  ("THE LEFT COLUMN HOLDS AN INVISIBLE TWIN OF THE X, so both outer columns hold the same width at the least as well as at the most, and the title stays in the middle however narrow the card. Being invisible, it cannot be tapped or read aloud.");
  let x = emoji_x_red();
  let start = html_div(top);
  html_style_assign(start, {
    visibility: "hidden",
  });
  app_shared_button(start, x, close);
  let title = html_div(top);
  html_style_assign(title, {
    "min-width": "0",
    "overflow-wrap": "anywhere",
  });
  let end = html_div(top);
  html_style_assign(end, {
    "text-align": "end",
  });
  app_shared_button(end, x, close);
  let body = html_div(card);
  let text = app_shared_close_text();
  app_shared_button(card, text, close);
  let r2 = {
    title,
    body,
    close,
    on_close,
  };
  return r2;
}
