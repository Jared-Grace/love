import { arguments_assert } from "./arguments_assert.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { html_text_content_get } from "./html_text_content_get.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_expression_replaced_set } from "./app_learn_js_expression_replaced_set.mjs";
import { html_descendants_innermost } from "./html_descendants_innermost.mjs";
import { html_style_opacity } from "./html_style_opacity.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_expression_chosen_room_clear } from "./app_learn_js_expression_chosen_room_clear.mjs";
import { app_shared_animation_duration } from "./app_shared_animation_duration.mjs";
import { html_style_set } from "./html_style_set.mjs";
import { html_size } from "./html_size.mjs";
import { html_size_animate } from "./html_size_animate.mjs";
import { app_shared_animation_duration_quick } from "./app_shared_animation_duration_quick.mjs";
import { html_opacity_transition } from "./html_opacity_transition.mjs";
import { app_shared_animation_sleep_quick } from "./app_shared_animation_sleep_quick.mjs";
import { app_learn_js_expression_colored_quickly } from "./app_learn_js_expression_colored_quickly.mjs";
import { app_learn_js_expression_chosen_uncolored } from "./app_learn_js_expression_chosen_uncolored.mjs";
import { html_move_animate_settle } from "./html_move_animate_settle.mjs";
export async function app_learn_js_expression_replaced_settle(
  line,
  node_span,
  value,
) {
  arguments_assert(arguments, 3);
  ("swap the working out for what it came to, and let the rest of the line slide along into the room that frees up rather than jumping into it");
  ("A value is nearly always shorter than the working it replaces, so everything standing to the right of it has to close up by the difference. Closed up at once, the learner looks back at a line whose pieces are all somewhere else and has to find their place in it again; slid, they watch the same pieces arrive.");
  ("Every innermost piece of the line is offered, not only the ones expected to move - the ones that stay put are measured to the same place twice and simply do not move, so nothing here has to work out which side of the swap anything is on.");
  function change() {
    '2026-12-09, the human, of 0 flown into i in i + 1: "it shouldn\'t become invisible just to be come visible again?" A value already standing written in the block, as one flown down from its note is, is left showing; only a value written here for the first time is hidden to fade in. Not picked: asking the answerer whether it flew, which the settling is written to never ask';
    let code_text = js_value_code(value);
    ('2026-12-09, the human again: "0 still disappeared briefly". The block was first read by its inner HTML, which for a value written in a piece of its own is the wrapping and never equals the value, so the value was written again hidden and faded back in. It is read by its words. Found by reading the 0\'s opacity ten times a second after the press, rather than from pictures.');
    let left = html_text_content_get(node_span);
    let shown_already = equal(left, code_text);
    if (shown_already) {
      return;
    }
    app_learn_js_expression_replaced_set(node_span, value);
    ('2026-12-09, the human, of { first: "John", last: "Mark" } standing in for people[1]: "when the object is substituted for array[n] it just appears - maybe it should be animated? grow/shrink and fade-in?" So the value is written unseen, the rest of the line slides to make room for it or close up after it - the slide being the growing and shrinking - and the value fades in once that room is made. Not picked: sliding the blue block\'s own width, which needs the block drawn as one box, and one box cannot break across rows as a long value in a narrow line has to');
    ('2026-12-09, the human, after the value faded in WHILE the line slid: ".first animation was slower, so .first was on top of the obj temporarily". A value wider than its working takes its whole width at once, and what stands after it starts from where it stood and slides out across it, so the fade now waits for the slide. Not picked: fading over the same while, which showed the two on top of each other');
    let drawn = html_descendants_innermost(node_span);
    for (let value_piece of drawn) {
      html_style_opacity(value_piece, 0);
      list_add(value_pieces, value_piece);
    }
  }
  let value_pieces = [];
  function room_clear() {
    app_learn_js_expression_chosen_room_clear(node_span);
  }
  let duration = app_shared_animation_duration();
  ("2026-12-09, the human: \"the blue wide appears first, then .first follows - should .first always be outisde the blue? does the blue animate to get wider?\" Yes to both. The blue block is already one box while chosen, so its own width slides from the working's to the value's, and what stands after it rides its edge by the page's own layout, never inside it. Not picked: the blue taking its new width at once with the rest sliding after it, which slid the rest out from inside the blue");
  ("held to the top of its row while it slides, because a box that hides what overflows sits on the line by its bottom edge rather than by its lettering, and would rise for as long as the slide lasted");
  html_style_set(node_span, "vertical-align", "top");
  let width_from = html_size(node_span, "width");
  change();
  let width_to = html_size(node_span, "width");
  ('2026-12-09, the human, of the blue sliding wider: "vertically the blue temporarily expanded to two lines or something". Held narrower than the value it now holds, the box wrapped that value onto a second row - unseen, but the box grew to hold it. So its lettering is kept on one row while it slides, and given back its wrapping once it has arrived; the width it slides to is measured before that, so a value too long for the row still ends at the width it wraps to');
  html_style_set(node_span, "white-space", "nowrap");
  await html_size_animate(node_span, "width", width_from, width_to, duration);
  html_style_set(node_span, "white-space", "");
  let duration_fade = app_shared_animation_duration_quick();
  for (let value_shown of value_pieces) {
    html_opacity_transition(value_shown, 1, duration_fade);
  }
  await app_shared_animation_sleep_quick();
  ("the value used to be held blue here, standing still, wherever the learner had not followed the swap down - a whole moment in which nothing at all moved. It went because a hold is read as the step having ended, and the step has not ended: the blue still has to go and the line still has to close up. So the learner was made to sit through a stop and then watch two more things happen after it.");
  ("Nothing is lost by dropping it. The blue was already up through the holding before the swap and the whole of the swap itself, so it has had far longer than any other success in the app to be seen; what the hold added was a second look at a colour that was never taken away.");
  ("the blue is let go on its own, with nothing moving under it, and only then the room it needed");
  ("Three things want to happen at this moment and the learner can follow one at a time: the value arriving in the room its working was holding, the blue leaving, and the line closing up. So they are given one after another rather than together. Read together, the block is watched narrowing while it is still half blue, and a colour that goes as its block shrinks reads as having been squeezed out - where the same colour, gone before anything moves, reads as having finished.");
  ("the fading is asked for here rather than being carried over from when the blue was given, because both the travelling and the settling wiped it: a piece is told once what may be slowed about it, and being told to move slowly throws the earlier telling away");
  ("and it is asked for over the SHORT while, not the whole one. The blue coming up was news and was watched; the blue going says only that the news has been read, and the learner is by then looking at the next thing to press. Fading it over the whole while made the two ends of one step feel like two steps.");
  app_learn_js_expression_colored_quickly(node_span);
  app_learn_js_expression_chosen_uncolored(node_span);
  await app_shared_animation_sleep_quick();
  ("and the line is measured afresh before it closes up, because every piece of it has just slid and where they were read the first time is where none of them is standing now");
  let pieces_faded = html_descendants_innermost(line);
  ("closing up is given the short while rather than the full one: it is the only thing left moving, it moves by the width of a little padding, and there is nothing in it the learner has not already been shown");
  let duration_quick = app_shared_animation_duration_quick();
  await html_move_animate_settle(pieces_faded, room_clear, duration_quick);
}
