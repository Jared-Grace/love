import { property_exists_not } from "./property_exists_not.mjs";
import { js_code_index } from "./js_code_index.mjs";
import { app_learn_js_expression_name_kept_is } from "./app_learn_js_expression_name_kept_is.mjs";
import { app_learn_js_expression_names_kept_drawn } from "./app_learn_js_expression_names_kept_drawn.mjs";
import { equal } from "./equal.mjs";
import { list_first } from "./list_first.mjs";
import { list_skip } from "./list_skip.mjs";
import { html_display_inline_block } from "./html_display_inline_block.mjs";
import { app_learn_js_operators_method_none_symbols } from "./app_learn_js_operators_method_none_symbols.mjs";
import { html_wbr } from "./html_wbr.mjs";
import { app_learn_js_expression_node_pair_is } from "./app_learn_js_expression_node_pair_is.mjs";
import { app_learn_js_operators_method_two_symbols } from "./app_learn_js_operators_method_two_symbols.mjs";
import { app_learn_js_operator_method_two_dotted } from "./app_learn_js_operator_method_two_dotted.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_value_code } from "./app_learn_js_expression_value_code.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_span } from "./html_span.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_node_index_is } from "./app_learn_js_expression_node_index_is.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_operators_called_two } from "./app_learn_js_operators_called_two.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
import { app_learn_js_expression_node_property_is } from "./app_learn_js_expression_node_property_is.mjs";
import { app_learn_js_operator_rank } from "./app_learn_js_operator_rank.mjs";
import { app_learn_js_expression_paint_side } from "./app_learn_js_expression_paint_side.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
import { app_learn_js_expression_paint_before_side } from "./app_learn_js_expression_paint_before_side.mjs";
import { app_learn_js_operator_rank_least_left } from "./app_learn_js_operator_rank_least_left.mjs";
import { app_learn_js_operator_rank_least_right } from "./app_learn_js_operator_rank_least_right.mjs";
export function app_learn_js_expression_paint(parent, item, on_operator) {
  arguments_assert(arguments, 3);
  ("write an expression shape into a parent as separate pieces rather than as one piece of text, so that each operator standing in it is its own thing on the page and can be pressed");
  ("The same line ",
    fn_name("app_learn_js_expression_code"),
    " writes, character for character - the spacing and the parentheses are decided by the same two helpers, so a learner pressing a line and a learner reading one are looking at the same line.");
  ("on_operator receives the operator, the piece of page the symbol was written into, and the piece holding the symbol together with both of its sides; the caller decides from there what pressing it does: the lesson makes the one that may be worked out next pressable and leaves the rest plain.");
  if (app_learn_js_expression_name_kept_is(item)) {
    let name_kept = property_get(item, "name");
    let kept_piece = html_span_text(parent, name_kept);
    html_display_inline_block(kept_piece);
    return;
  }
  ("A node keeping a name is painted as it is drawn, and the node handed back to on_operator is the node itself, since the lesson finds the piece pressed by being that very piece");
  let drawn = app_learn_js_expression_names_kept_drawn(item);
  let b = equal(drawn, item);
  if (not(b)) {
    function on_operator_drawn(pressed, piece, span) {
      let original = equal(pressed, drawn) ? item : pressed;
      on_operator(original, piece, span);
    }
    app_learn_js_expression_paint(parent, drawn, on_operator_drawn);
    return;
  }
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    ("nothing but a value, so there is no operator to offer and the number is written as it stands");
    let text = app_learn_js_expression_value_code(item);
    let value_piece = html_span_text(parent, text);
    ('2026-12-23: a value is one box, so a line never breaks at a space inside a string. Found when the walk of Count capitals drew "Peter wept bitterly".split(" ") with " " torn across two lines, one quote mark ending the first and the other starting the second. A value wider than the whole line still breaks inside its own box, as the code style lets any piece');
    html_display_inline_block(value_piece);
    return;
  }
  ("whatever is pressed is written inside a piece of its own, so a lesson can colour the whole of what one press is about to work out and not the pressed symbol alone; every kind below shares this one piece, so no kind can forget it");
  let node_span = html_span(parent);
  if (app_learn_js_expression_called_is(item)) {
    ("2026-12-03, at the human's asking: a call of a program's own function is pressed by its name alone, before and after its inputs are values, since a button growing to f(5, 3) once it may be called would give the answer away; the whole call turns blue once pressed. Not picked: the whole call pressed once its inputs are values, as an item read by its index is");
    let inputs = property_get(item, "inputs");
    let function_name = property_get(item, "operator");
    let function_piece = html_span_text(node_span, function_name);
    html_span_text(node_span, "(");
    let first = true;
    for (let input of inputs) {
      if (not(first)) {
        html_span_text(node_span, ", ");
      }
      first = false;
      app_learn_js_expression_paint(node_span, input, on_operator);
    }
    html_span_text(node_span, ")");
    on_operator(item, function_piece, node_span);
    return;
  }
  let index_read_is =
    app_learn_js_expression_node_index_is(item) &&
    property_exists_not(item, "name");
  if (index_read_is) {
    ("2026-12-29: an item read off an array that is a step of its own, as ",
      fn_name("app_learn_js_expression_node_index_read"),
      " makes one, is written as the array as it stands, pressed in its turn as a property's object is, then the brackets as the piece pressed: [0] whole once the index is a value, the opening bracket alone while the index is still to be worked out inside them");
    let symbol_index = property_get(item, "operator");
    let rank_index = app_learn_js_operator_rank(symbol_index);
    let array_read = property_get(item, "left");
    app_learn_js_expression_paint_side(
      node_span,
      array_read,
      rank_index,
      on_operator,
    );
    let index_read = property_get(item, "right");
    let index_read_node_is = app_learn_js_expression_node_is(index_read);
    if (not(index_read_node_is)) {
      let index_read_code = app_learn_js_expression_code(index_read);
      let brackets_text = js_code_index("", index_read_code);
      let brackets_piece = html_span_text(node_span, brackets_text);
      on_operator(item, brackets_piece, node_span);
      return;
    }
    let bracket_piece = html_span_text(node_span, "[");
    app_learn_js_expression_paint(node_span, index_read, on_operator);
    html_span_text(node_span, "]");
    on_operator(item, bracket_piece, node_span);
    return;
  }
  if (app_learn_js_expression_node_index_is(item)) {
    ("2026-11-09: an item read by its index is written as the array's name and the index in brackets, the way ",
      fn_name("app_learn_js_expression_code"),
      " writes it; the name is the piece pressed, as a called operator's name is, since the brackets cannot be one piece with the index between them");
    let array_name = property_get(item, "name");
    let index = property_get(item, "right");
    ("2026-11-10, at the human's asking: once the index is a value, the whole a[2] is the one piece pressed, since it is the whole thing read next; the name alone with the brackets left out looked like only a was being read");
    let index_node_is = app_learn_js_expression_node_is(index);
    if (not(index_node_is)) {
      let whole_text = app_learn_js_expression_code(item);
      let whole_piece = html_span_text(node_span, whole_text);
      on_operator(item, whole_piece, node_span);
      return;
    }
    let name_piece = html_span_text(node_span, array_name);
    html_span_text(node_span, "[");
    app_learn_js_expression_paint(node_span, index, on_operator);
    html_span_text(node_span, "]");
    on_operator(item, name_piece, node_span);
    return;
  }
  ("2026-10-17: a name not yet read is one piece the learner can press, the name itself, so it is handed over as its own operator piece and its own whole");
  if (app_learn_js_expression_name_is(item)) {
    let name = property_get(item, "name");
    ("2026-11-09: the name is not its own whole, because a press colours the whole and then uncolours every pressable piece; one span serving as both lost its colour");
    let name_span = html_span_text(node_span, name);
    on_operator(item, name_span, node_span);
    return;
  }
  let symbol = property_get(item, "operator");
  ('2026-12-08, seen on the human\'s phone: a call taking two inputs is written as its name, then both inputs in its brackets with a comma between, Object.hasOwn(counts, "love"), the way ',
    fn_name("app_learn_js_expression_code"),
    ' writes it; the name is the piece pressed, as a called operator\'s name is. Before this it was written between its inputs, counts Object.hasOwn "love", which is not code. Each input is written whole, with no gathering, since the brackets and the comma already keep them apart');
  let called_two = app_learn_js_operators_called_two();
  if (list_includes(called_two, symbol)) {
    let called_name = html_span_text(node_span, symbol);
    html_span_text(node_span, "(");
    let first_input = property_get(item, "left");
    app_learn_js_expression_paint(node_span, first_input, on_operator);
    html_span_text(node_span, ", ");
    let second_input = property_get(item, "right");
    app_learn_js_expression_paint(node_span, second_input, on_operator);
    html_span_text(node_span, ")");
    on_operator(item, called_name, node_span);
    return;
  }
  if (app_learn_js_expression_node_property_is(item)) {
    ("2026-12-08, at the human's asking: a property read by its name is written as the object, then the dot and the name as one piece, the piece pressed, the way ",
      fn_name("app_learn_js_expression_code"),
      " writes it: people[1].first is pressed at people[1] first, then at .first");
    let rank_property = app_learn_js_operator_rank(symbol);
    let object_read = property_get(item, "left");
    app_learn_js_expression_paint_side(
      node_span,
      object_read,
      rank_property,
      on_operator,
    );
    let key_read = property_get(item, "right");
    let property_piece = html_span_text(node_span, symbol + key_read);
    on_operator(item, property_piece, node_span);
    return;
  }
  ("2026-12-22: the two inputs of an action, still to be worked out, are written with a comma between and no piece of their own to press, since the pair does nothing; each input is pressed in its turn");
  if (app_learn_js_expression_node_pair_is(item)) {
    let pair_first = property_get(item, "left");
    app_learn_js_expression_paint(node_span, pair_first, on_operator);
    html_span_text(node_span, ", ");
    let pair_second = property_get(item, "right");
    app_learn_js_expression_paint(node_span, pair_second, on_operator);
    return;
  }
  let methods_two = app_learn_js_operators_method_two_symbols();
  if (list_includes(methods_two, symbol)) {
    ("2026-12-22: an action with two inputs, as s.slice(i, i + 1), is written as the one with one input is, its name the piece pressed, its two inputs in the brackets");
    let rank_two = app_learn_js_operator_rank(symbol);
    let acted_two = property_get(item, "left");
    app_learn_js_expression_paint_side(
      node_span,
      acted_two,
      rank_two,
      on_operator,
    );
    let dotted = app_learn_js_operator_method_two_dotted(symbol);
    html_wbr(node_span);
    let action_two_piece = html_span_text(node_span, dotted);
    html_span_text(node_span, "(");
    let inputs_two = property_get(item, "right");
    if (app_learn_js_expression_node_pair_is(inputs_two)) {
      app_learn_js_expression_paint(node_span, inputs_two, on_operator);
    } else {
      ('2026-12-23: each input is painted as a value of its own, so one is a box the line cannot break inside, as any value is. Found when the walk of Replace drew .replace(", ", " and ") with ", " torn across two lines. The comma between them stays a place the line may break');
      let input_first = list_first(inputs_two);
      app_learn_js_expression_paint(node_span, input_first, on_operator);
      let inputs_rest = list_skip(inputs_two, 1);
      for (let input_next of inputs_rest) {
        html_span_text(node_span, ", ");
        app_learn_js_expression_paint(node_span, input_next, on_operator);
      }
    }
    html_span_text(node_span, ")");
    on_operator(item, action_two_piece, node_span);
    return;
  }
  let methods = app_learn_js_operators_method();
  if (list_includes(methods, symbol)) {
    ("2026-12-19: an action reached by a dot, as b.includes(a[i]), is written the way ",
      fn_name("app_learn_js_expression_code"),
      " writes it: what it acts on, gathered only if something weaker stands there, then .includes as the piece pressed, then its input whole in the brackets. Without this it would be written between its sides, b .includes a[i], which is not code");
    let rank_action = app_learn_js_operator_rank(symbol);
    let acted = property_get(item, "left");
    app_learn_js_expression_paint_side(
      node_span,
      acted,
      rank_action,
      on_operator,
    );
    ('2026-12-22: the line may break just before the dot. Found when the walk of Replace by hand drew let i = "peace, joy, love".indexOf(", "); wider than a phone: once its sides are values, an action by a dot has no space outside a string to break at. Not picked: letting a string break at its own spaces, which splits a value the learner reads as one');
    html_wbr(node_span);
    let action_piece = html_span_text(node_span, symbol);
    html_span_text(node_span, "(");
    let handed = property_get(item, "right");
    app_learn_js_expression_paint(node_span, handed, on_operator);
    html_span_text(node_span, ")");
    on_operator(item, action_piece, node_span);
    return;
  }
  let before_is = app_learn_js_expression_node_before_is(item);
  if (before_is) {
    ("a one-sided operator is written in front of the one thing it acts on, with no space between them and no side to its left, and how that one thing is gathered depends on how the operator is spelled");
    let rank = app_learn_js_operator_rank(symbol);
    let methods_none = app_learn_js_operators_method_none_symbols();
    if (list_includes(methods_none, symbol)) {
      ("2026-12-23: an action with nothing in its brackets, as .toUpperCase(), is written after what it acts on, the line free to break before its dot, as the other actions by a dot are");
      let acted_after = property_get(item, "right");
      app_learn_js_expression_paint_side(
        node_span,
        acted_after,
        rank,
        on_operator,
      );
      html_wbr(node_span);
      let operator_span_after = html_span_text(node_span, symbol);
      on_operator(item, operator_span_after, node_span);
      return;
    }
    let operator_span_before = html_span_text(node_span, symbol);
    let acted_on = property_get(item, "right");
    app_learn_js_expression_paint_before_side(
      node_span,
      acted_on,
      symbol,
      rank,
      on_operator,
    );
    on_operator(item, operator_span_before, node_span);
    return;
  }
  ("each side asks for the strength it has to reach, out of the same two places the written line asks, so the pressable line cannot grow or lose a parenthesis the written one did not");
  let rank_left = app_learn_js_operator_rank_least_left(symbol);
  let left = property_get(item, "left");
  app_learn_js_expression_paint_side(node_span, left, rank_left, on_operator);
  html_span_text(node_span, " ");
  let operator_span = html_span_text(node_span, symbol);
  html_span_text(node_span, " ");
  let rank_right = app_learn_js_operator_rank_least_right(symbol);
  let right = property_get(item, "right");
  app_learn_js_expression_paint_side(node_span, right, rank_right, on_operator);
  ("handed over once the whole piece is written, so the caller receives an operator that already has its sides standing beside it");
  on_operator(item, operator_span, node_span);
}
