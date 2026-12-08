import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { html_copy_fly_text_rect_kept } from "./html_copy_fly_text_rect_kept.mjs";
import { html_remove } from "./html_remove.mjs";
export async function html_copy_fly_text_rect(component, rect_to, duration) {
  arguments_assert(arguments, 3);
  ("send a copy of some words across to a given place on the screen and let it go once it arrives, the words themselves left where they stand, and the copy looking as they do");
  ("A sibling of ",
    fn_name("html_copy_fly_rect"),
    " for words that take their look from what they stand in, as a piece of a line of code does: the copy hangs off the page, out of that line, and would arrive in the page's own font and colour. Not picked: copying the look in ",
    fn_name("html_copy_fly_rect"),
    " itself, which would change how every chip it already sends is drawn on the way.");
  ("duration is how long a short flight takes; a longer one is given longer, by ",
    fn_name("html_move_duration_distance"),
    ". 2026-10-23, at the human's asking");
  let clone = await html_copy_fly_text_rect_kept(component, rect_to, duration);
  ("2026-10-23: let go by a remove that asks nothing of where the copy hangs, because a screen drawn afresh while the copy is crossing has already taken it off the page, and a learner leaving mid-flight was shown an error");
  html_remove(clone);
}
