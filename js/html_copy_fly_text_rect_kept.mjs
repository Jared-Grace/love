import { arguments_assert } from "./arguments_assert.mjs";
import { html_clone_over } from "./html_clone_over.mjs";
import { html_style_text_look_copy } from "./html_style_text_look_copy.mjs";
import { html_bounding_client_rect } from "./html_bounding_client_rect.mjs";
import { html_move_duration_distance } from "./html_move_duration_distance.mjs";
import { html_move_animate_rect } from "./html_move_animate_rect.mjs";
export async function html_copy_fly_text_rect_kept(
  component,
  rect_to,
  duration,
) {
  arguments_assert(arguments, 3);
  ("send a copy of some words across to a given place on the screen, looking as they do, and hand the copy back once it arrives, still standing there, for the caller to let go when what it stands for is shown");
  ('2026-12-08, made for the learn_js step-through, where one line of code may fly up as several pieces that land at different moments, each flight paced by its own distance: a piece let go on landing left its place blank until the line\'s last piece came in, and the human saw "some blank-ness when it should be filled with chars". Not picked: one flight time for every piece of a line, which undoes the pacing by distance the human asked for on 2026-10-23');
  let clone = html_clone_over(component);
  html_style_text_look_copy(component, clone);
  let rect_from = html_bounding_client_rect(clone);
  let paced = html_move_duration_distance(rect_from, rect_to, duration);
  await html_move_animate_rect(clone, rect_from, rect_to, paced);
  return clone;
}
