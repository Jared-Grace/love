import { arguments_assert } from "./arguments_assert.mjs";
import { html_style_margin_top } from "./html_style_margin_top.mjs";
export function app_shared_button_danger_gap_above(button) {
  "Stand a button that cannot be taken back - a delete - well off from the buttons stacked above it, so a thumb going for the one above does not land on it (human 2026-12-01: delete video lower, harder to press by accident).";
  "Several lines of room, not the one gap every column of buttons is spaced by: that gap is about a line, and a finger is wider than a line. REJECTED: a smaller or fainter button - it would still sit where the thumb lands; the box that asks first already catches a press, and this keeps the press from happening.";
  arguments_assert(arguments, 1);
  html_style_margin_top(button, "3em");
}
