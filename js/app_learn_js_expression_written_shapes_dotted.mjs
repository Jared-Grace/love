import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { app_learn_js_expression_from_js } from "./app_learn_js_expression_from_js.mjs";
import { list_map } from "./list_map.mjs";
export function app_learn_js_expression_written_shapes_dotted() {
  arguments_assert(arguments, 0);
  ('lines built with a property read off an object written out and with the actions reached by a dot that take two inputs or none, alone and inside other operators, so the sweep sees how each prints: p.name + " of " + p.town, s.slice(1, 1 + 2) + "!", !s.startsWith("jo", 0), s.indexOf("e", 2) + 1, s.replace("e", "a"), s.replaceAll("e", "a") + "!", s.toUpperCase() + "!", "PEACE".toLowerCase(), and two that need their brackets kept, (s + "!").toUpperCase() and (s + "!").slice(1, 3)');
  ("Arrived 2026-12-25: the property read and the actions .slice, .startsWith, .indexOf, .replace and .replaceAll with two inputs, and .toUpperCase and .toLowerCase with none, were each given a strength on 2026-12-22 and 2026-12-23 for the lessons that step through them, but no shape here ever held one, so the gate named all eight as never printed.");
  ("Read out of lines of javascript, by the reader the lessons' own lines are read by, rather than built node by node: the lines are what a learner sees, and a shape built by hand could be one no lesson's line ever turns into.");
  let values = {
    p: {
      name: "Ruth",
      town: "Moab",
    },
    s: "peace",
  };
  let lines = [
    'p.name + " of " + p.town',
    's.slice(1, 1 + 2) + "!"',
    '!s.startsWith("jo", 0)',
    's.indexOf("e", 2) + 1',
    's.replace("e", "a")',
    's.replaceAll("e", "a") + "!"',
    's.toUpperCase() + "!"',
    '"PEACE".toLowerCase()',
    '(s + "!").toUpperCase()',
    '(s + "!").slice(1, 3)',
  ];
  function shape_of(line) {
    let expression = js_parse_expression(line);
    let shape = app_learn_js_expression_from_js(expression, values);
    return shape;
  }
  let shapes = list_map(lines, shape_of);
  return shapes;
}
