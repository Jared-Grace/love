import { arguments_assert } from "./arguments_assert.mjs";
import { subtract } from "./subtract.mjs";
import { math_max } from "./math_max.mjs";
export function app_learn_js_lines_indent_braces(lines) {
  arguments_assert(arguments, 1);
  ("The lines indented by the { } they stand inside, in the order given: two spaces for each { still open, a line starting with } standing at the depth it closes. The indent each line came with is dropped, since it belongs to whatever order it was first written in");
  ("A [ left open at the end of a line counts the same as a {, and a line starting with ] closes it, because a list written one item to a line indents its items exactly as a block does (2026-12-11: a lesson listing people one to a line drew them flush left in the unscramble quiz, unlike the lesson). The other repair, writing such a list's items flush left in the lesson itself, was passed over: it teaches a layout no formatter writes.");
  let depth = 0;
  let r = [];
  for (let line of lines) {
    let text = line.trim();
    if (text.startsWith("}") || text.startsWith("]")) {
      let b = subtract(depth, 1);
      depth = math_max(0, b);
    }
    r.push("  ".repeat(depth) + text);
    if (text.endsWith("{") || text.endsWith("[")) {
      depth++;
    }
  }
  return r;
}
