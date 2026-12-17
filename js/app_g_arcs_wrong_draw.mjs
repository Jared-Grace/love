import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_g_arcs_field_shaped } from "./app_g_arcs_field_shaped.mjs";
export function app_g_arcs_wrong_draw(block, wrong, voice_color) {
  "The hand-picked wrong passage of one turn, drawn under the right one: its citation and its words, labelled wrong so the two are never mistaken for each other. Nothing is drawn while none has been picked.";
  "A STALE PICK IS SAID ON ITS CITATION. The turn has changed since the pick was made, so it may now answer what the person says; the reviewer is told on the line they are already reading, rather than somewhere they would have to go looking.";
  arguments_assert(arguments, 3);
  let none = equal(wrong, null);
  if (none) {
    return;
  }
  let reference = property_get(wrong, "reference");
  let scripture = property_get(wrong, "scripture");
  let stale = property_get(wrong, "stale");
  let said = reference;
  if (stale) {
    said = text_combine_multiple([reference, "  ·  turn changed, check again"]);
  }
  app_g_arcs_field_shaped(block, "wrong", said, "fact", voice_color);
  app_g_arcs_field_shaped(block, "", scripture, "scripture", voice_color);
}
