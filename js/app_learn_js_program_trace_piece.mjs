import { app_learn_js_expression_value_read_first_is } from "./app_learn_js_expression_value_read_first_is.mjs";
import { app_learn_js_program_trace_name_own_function_is } from "./app_learn_js_program_trace_name_own_function_is.mjs";
import { app_learn_js_expression_value_long_is } from "./app_learn_js_expression_value_long_is.mjs";
import { app_learn_js_program_step_does_values_wrong } from "./app_learn_js_program_step_does_values_wrong.mjs";
import { app_learn_js_operator_method_none_symbol } from "./app_learn_js_operator_method_none_symbol.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { list_all } from "./list_all.mjs";
import { not } from "./not.mjs";
import { js_value_name_built_in_is } from "./js_value_name_built_in_is.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { property_list_map } from "./property_list_map.mjs";
import { property_set } from "./property_set.mjs";
import { js_value_names } from "./js_value_names.mjs";
import { subtract } from "./subtract.mjs";
import { text_slice } from "./text_slice.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_learn_js_program_trace_record } from "./app_learn_js_program_trace_record.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_program_trace_piece_solved } from "./app_learn_js_program_trace_piece_solved.mjs";
import { app_learn_js_program_trace_piece_named } from "./app_learn_js_program_trace_piece_named.mjs";
import { property_exists } from "./property_exists.mjs";
import { js_code_length } from "./js_code_length.mjs";
import { text_is } from "./text_is.mjs";
import { text_size } from "./text_size.mjs";
import { list_size } from "./list_size.mjs";
import { object_is } from "./object_is.mjs";
import { list_last } from "./list_last.mjs";
import { app_learn_js_operator_property_symbol } from "./app_learn_js_operator_property_symbol.mjs";
import { app_learn_js_expression_node } from "./app_learn_js_expression_node.mjs";
import { list_is } from "./list_is.mjs";
import { error } from "./error.mjs";
import { app_learn_js_line_pieces_text } from "./app_learn_js_line_pieces_text.mjs";
import { app_learn_js_program_trace_name } from "./app_learn_js_program_trace_name.mjs";
import { app_learn_js_line_pieces_add } from "./app_learn_js_line_pieces_add.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { app_learn_js_program_trace_method_is } from "./app_learn_js_program_trace_method_is.mjs";
import { app_learn_js_program_trace_pop } from "./app_learn_js_program_trace_pop.mjs";
import { app_learn_js_program_trace_reverse } from "./app_learn_js_program_trace_reverse.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_learn_js_operators_called } from "./app_learn_js_operators_called.mjs";
import { property_list_size } from "./property_list_size.mjs";
import { app_learn_js_operators_called_two } from "./app_learn_js_operators_called_two.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
import { app_learn_js_operators_method_two } from "./app_learn_js_operators_method_two.mjs";
import { list_any } from "./list_any.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_first } from "./list_first.mjs";
import { list_second } from "./list_second.mjs";
import { app_learn_js_operator_method_two_symbol } from "./app_learn_js_operator_method_two_symbol.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { app_learn_js_expression_stops_early_marked } from "./app_learn_js_expression_stops_early_marked.mjs";
import { app_learn_js_expression_node_index } from "./app_learn_js_expression_node_index.mjs";
import { app_learn_js_expression_node_before } from "./app_learn_js_expression_node_before.mjs";
import { property_list_first } from "./property_list_first.mjs";
export function app_learn_js_program_trace_piece(state, piece, side) {
  arguments_assert(arguments, 3);
  ("what a piece of the expression comes to, any evaluating it took added to state's actions; side says it stands on a side of an operator rather than being the whole expression");
  ("state holds what every piece of one expression shares: the program's code, the values its names hold, the actions, the pieces of the line already written as their values, the evaluates of operators so far, and where the whole expression starts and ends");
  let type = property_get(piece, "type");
  ("2026-10-17, at the human's asking: NaN, Infinity and undefined are names JavaScript gives a value itself, so they read as a value written out does, with nothing to evaluate - the program never said what they hold, so there is no line a learner could look it up on. A name the program holds is read as one of its own. Not picked: asking for them as names, which points the learner at a note no line of the program wrote");
  let values_held = property_get(state, "values");
  function written_is(part) {
    let part_type = property_get(part, "type");
    if (equal(part_type, "Literal")) {
      return true;
    }
    if (equal(part_type, "ArrayExpression")) {
      ("2026-11-10, at the human's asking, so the array lessons can be stepped through: an array whose items are each written out is itself written out, with nothing to evaluate, as the array lessons write every array");
      let elements = property_get(part, "elements");
      let all_written = list_all(elements, written_is);
      return all_written;
    }
    if (equal(part_type, "ObjectExpression")) {
      ("2026-12-08, at the human's asking, so a function can take a square as one object, as in grid_steps({ row: 1, col: 2 }, ...): an object whose values are each written out, under plain names, is itself written out, with nothing to evaluate, as an array whose items are written out is");
      let properties = property_get(part, "properties");
      let all_plain = list_all(properties, property_written_is);
      return all_plain;
    }
    if (equal(part_type, "UnaryExpression")) {
      ("a minus straight before a value written out is that value's sign, so -1 is a value written out as 5 is, with nothing to evaluate - the minus lesson teaches it as the negative sign; -Infinity reads the same way. Added 2026-10-17 so the programs of Square inside the grid, whose squares one past an edge sit at -1, can be stepped through. Not picked: evaluating it as an operator before its number, as ! is, which would ask the learner to solve a number they can already read. 2026-12-02: read here, so an item of an array can be negative too");
      let left3 = property_get(part, "operator");
      let minus_written =
        equal(left3, "-") && written_is(property_get(part, "argument"));
      return minus_written;
    }
    let b = equal(part_type, "Identifier");
    if (not(b)) {
      return false;
    }
    let name_read = property_get(part, "name");
    let built_in_is = js_value_name_built_in_is(values_held, name_read);
    return built_in_is;
  }
  function property_written_is(property_node) {
    "a property of an object written out: a plain name, then a colon, then a value written out";
    let left4 = property_get(property_node, "type");
    let plain =
      equal(left4, "Property") &&
      not(property_get(property_node, "computed")) &&
      not(property_get(property_node, "shorthand")) &&
      equal(property_path_get_2(property_node, "key", "type"), "Identifier");
    let r = plain && written_is(property_get(property_node, "value"));
    return r;
  }
  function written_value(part) {
    let part_type = property_get(part, "type");
    if (equal(part_type, "Literal")) {
      let value = property_get(part, "value");
      return value;
    }
    if (equal(part_type, "ArrayExpression")) {
      let items = property_list_map(part, "elements", written_value);
      return items;
    }
    if (equal(part_type, "ObjectExpression")) {
      let object_written = {};
      for (let property_node of property_get(part, "properties")) {
        let key_name = property_path_get_2(property_node, "key", "name");
        let value_node = property_get(property_node, "value");
        let value5 = written_value(value_node);
        property_set(object_written, key_name, value5);
      }
      return object_written;
    }
    if (equal(part_type, "UnaryExpression")) {
      let object = property_get(part, "argument");
      let value_negative = -written_value(object);
      return value_negative;
    }
    let built_in = js_value_names();
    let name_read2 = property_get(part, "name");
    let value_built_in = property_get(built_in, name_read2);
    return value_built_in;
  }
  if (written_is(piece)) {
    let value_written = written_value(piece);
    return value_written;
  }
  let code = property_get(state, "code");
  let from = side
    ? property_get(piece, "start")
    : property_get(state, "top_from");
  let to = side ? property_get(piece, "end") : property_get(state, "top_to");
  ("a side of an operator stands in the line with any ( ) written round it, since once it is solved they go with it: (3 + 5) / 2 reads 8 / 2. A ( just before a side and a ) just after it are a pair, since the side holds as many of each as it closes; and they group the side rather than belonging to a call or an if, whose ( ) hold the whole of what is in them, which here is the operator the side stands in");
  ("2026-11-12: a ( straight after a name is a call's, as Math.floor( is, so it stays with the call and the line reads Math.floor(3.5) once what it holds is solved. Not picked: telling a call's ( apart by the piece above, which a side cannot see");
  function called_bracket_is(at) {
    let from2 = subtract(at, 2);
    let to2 = subtract(at, 1);
    let before = text_slice(code, from2, to2);
    let word_is = /[\w$]/.test(before);
    return word_is;
  }
  while (
    side &&
    equal(text_slice(code, subtract(from, 1), from), "(") &&
    not(called_bracket_is(from)) &&
    equal(text_slice(code, to, to + 1), ")")
  ) {
    from = subtract(from, 1);
    to = to + 1;
  }
  let called_run = property_get_or(piece, "called_run", null);
  if (null_not_is(called_run)) {
    ("2026-12-03, for return: a call runs when the line reaches it, and what it returned stands in the line from then on, where the call was written");
    let value_called = called_run();
    app_learn_js_program_trace_record(state, from, to, value_called);
    return value_called;
  }
  let over_run = property_get_or(piece, "over_run", null);
  if (null_not_is(over_run)) {
    ("2026-12-05, at the human's asking, for functions calling functions: a call of a function taught before, made inside the new function, reads its inputs first and is then one evaluate, as Math.floor(n / 10) is - pressed once and answered with what it gives back, in the call shape the expression lessons press f() in");
    let callee_over = property_get(piece, "callee");
    let from7 = property_get(callee_over, "start");
    let to7 = property_get(callee_over, "end");
    ("2026-12-10, for map: the call is named by its callee as written, so items.map(double) reads items.map, as Math.floor reads; a plain name reads as it did");
    let over_name = text_slice(code, from7, to7);
    ("2026-12-23: a parameter holding a function is read before the inputs, as JavaScript reads it, and the call is named by the function it holds, so test(list[i]) reads has_e(list[i])");
    let callee_read = property_get_or(piece, "callee_read", false);
    if (callee_read) {
      let held = app_learn_js_program_trace_piece(state, callee_over, true);
      over_name = js_value_code(held);
    }
    ("2026-12-25, at the human's asking, so items.map(double) is seen as [3, 1, 4].map(double) before it is answered: the array a.map(f) and a.filter(f) act on is read first, as JavaScript reads it. Not picked, the 2026-12-10 reading, which kept the array's name as a.length and a[i] keep it. An array too long to write into a line, as ",
      fn_name("app_learn_js_expression_value_long_is"),
      " says, keeps its name, as it does in every other line");
    let does_array_read = property_get_or(piece, "does_array", null);
    let array_read_is = false;
    if (null_not_is(does_array_read)) {
      let array_value_read = property_get_or(
        values_held,
        does_array_read,
        null,
      );
      let b3 = app_learn_js_expression_value_long_is(array_value_read);
      array_read_is = not(b3);
    }
    if (array_read_is) {
      let held_by_over = property_get(callee_over, "object");
      app_learn_js_program_trace_piece(state, held_by_over, true);
    }
    let pieces_input = property_get(piece, "arguments");
    let inputs = [];
    for (let piece_input of pieces_input) {
      ("2026-12-23, at the human's asking: a name holding the function of the same name, as double in items.map(double), is not asked, since choosing double for double changes nothing on the line");
      let own_name_is = app_learn_js_program_trace_name_own_function_is(
        values_held,
        piece_input,
      );
      if (own_name_is) {
        let property_name2 = property_get(piece_input, "name");
        let item = property_get(values_held, property_name2);
        list_add(inputs, item);
        continue;
      }
      let input = app_learn_js_program_trace_piece(state, piece_input, true);
      list_add(inputs, input);
    }
    let value_over = over_run(inputs);
    let expression_over = {
      operator: over_name,
      inputs,
      value: value_over,
      start: property_get(piece, "start"),
    };
    let value_solved = app_learn_js_program_trace_piece_solved(
      state,
      piece,
      expression_over,
      from,
      to,
    );
    ("2026-12-24, at the human's asking, for a.map(f) and a.filter(f): the evaluate says which of the two it is and the array, so what it gives back is offered wrong arrays a learner could mistake for it. Asking what it does as well was dropped the same day: choosing what it gives back already says it");
    let does_method = property_get_or(piece, "does_method", null);
    if (null_not_is(does_method)) {
      let actions_now = property_get(state, "actions");
      let action_does = list_last(actions_now);
      let array_name_does = property_get(piece, "does_array");
      let array_held = property_get_or(values_held, array_name_does, null);
      let values_wrong = list_is(array_held)
        ? app_learn_js_program_step_does_values_wrong(
            does_method,
            array_held,
            value_over,
          )
        : [];
      property_set(action_does, "values_wrong", values_wrong);
    }
    return value_solved;
  }
  if (equal(type, "Identifier")) {
    let name_looked = property_get(piece, "name");
    let value_held = property_get(values_held, name_looked);
    let value2 = app_learn_js_program_trace_piece_named(
      state,
      name_looked,
      value_held,
      from,
      to,
      side,
    );
    return value2;
  }
  ("2026-12-09, for a function used as a value, as in let log = console.log; and call(console.log, 1);: console.log is read as one name holding the function, one press, as a.length is, since console is not a name a lesson has declared and what it holds is not taught");
  let console_log_is =
    equal(type, "MemberExpression") &&
    equal(
      text_slice(
        code,
        property_get(piece, "start"),
        property_get(piece, "end"),
      ),
      "console.log",
    ) &&
    property_exists(values_held, "console");
  if (console_log_is) {
    let log_held = property_path_get_2(values_held, "console", "log");
    let value_log = app_learn_js_program_trace_piece_named(
      state,
      "console.log",
      log_held,
      from,
      to,
      side,
    );
    return value_log;
  }
  let length_is =
    equal(type, "MemberExpression") &&
    not(property_get(piece, "computed")) &&
    equal(property_get(property_get(piece, "object"), "type"), "Identifier") &&
    equal(property_get(property_get(piece, "property"), "name"), "length");
  if (length_is) {
    ("2026-11-11, so a for loop can run while i < a.length: a.length is read as one name holding the array's size, one press, as the expression lessons read it. Not picked: reading a first and then its length, the order JavaScript reads it in, which writes the whole array into the line in place of the name the lesson is about");
    let array_name2 = property_path_get_2(piece, "object", "name");
    let items3 = property_get(values_held, array_name2);
    ("2026-12-29, at the human's asking, of a.length in the lesson on adding two arrays item by item: it doesn't substitute [7, 8] for a first? So an array written out small is read as p.name is below, a as its own step and then .length off the array it gave; a long one and a string are still one name holding the size");
    let array_read_is = app_learn_js_expression_value_read_first_is(items3);
    if (array_read_is) {
      let array_piece = property_get(piece, "object");
      let array_read = app_learn_js_program_trace_piece(
        state,
        array_piece,
        true,
      );
      let property_symbol_length = app_learn_js_operator_property_symbol();
      let length_read = app_learn_js_expression_node(
        array_read,
        property_symbol_length,
        "length",
      );
      let value_length = app_learn_js_program_trace_piece_solved(
        state,
        piece,
        length_read,
        from,
        to,
      );
      return value_length;
    }
    let length_code = js_code_length(array_name2);
    ("2026-11-13, so a loop can run over a string's letters while i < s.length: a string's length is read the same way, as one name holding how many letters it has");
    let size = null;
    if (text_is(items3)) {
      size = text_size(items3);
    } else {
      size = list_size(items3);
    }
    let value4 = app_learn_js_program_trace_piece_named(
      state,
      length_code,
      size,
      from,
      to,
      side,
    );
    return value4;
  }
  let property_read_is =
    equal(type, "MemberExpression") &&
    not(property_get(piece, "computed")) &&
    equal(property_get(property_get(piece, "object"), "type"), "Identifier") &&
    object_is(
      property_get(values_held, property_path_get_2(piece, "object", "name")),
    );
  if (property_read_is) {
    ("2026-12-08, at the human's asking, so grid_steps(from, to) can be stepped through: from.row, when from holds an object, is read as one name holding that property's value, one press, as a.length is. Not picked: reading from first and then its row, which writes the whole object into the line in place of the name the lesson is about");
    let object_name = property_path_get_2(piece, "object", "name");
    let property_name = property_path_get_2(piece, "property", "name");
    let object_held = property_get(values_held, object_name);
    ("2026-12-09, at the human's asking, whose words were: should it ask the user to choose the dot operator? should it replace the p first? It now does, as people[1].first already did: p is read as its own step, its object written in its place, and then .name is chosen and read off that object, a step of its own. This replaces the one-name reading above, which asked What is p.name? on the line after the one that gave it a new value. Not picked: keeping one question for a name holding an object while an item of an array was read in two, which taught the same . two ways");
    ("2026-12-08, at the human's asking, so the lesson on a property that is not there can be stepped through: a property the object has no property by that name for reads as undefined, as the computer reads it - which the . reads it as too");
    ("2026-12-08, at the human's asking: a property the object has none by that name for is marked on its step, so the guide can say it is not there rather than point at a note");
    let b2 = property_exists(object_held, property_name);
    if (not(b2)) {
      ("2026-12-09, seen on the human's phone in prop_missing: the two steps above stopped there, since a step solving to undefined is refused all the way through the stepping. A property that is not there is read as one name again, counts.love, as it was before the two steps, and that step is marked. Not picked: letting undefined through every place a step's value is kept, which reaches far past this lesson");
      let read_code = object_name + "." + property_name;
      let value_missing = app_learn_js_program_trace_piece_named(
        state,
        read_code,
        undefined,
        from,
        to,
        side,
      );
      let list = property_get(state, "actions");
      let step_missing = list_last(list);
      property_set(step_missing, "missing_property", property_name);
      property_set(step_missing, "missing_object", object_name);
      return value_missing;
    }
    let object_piece = property_get(piece, "object");
    let object_read = app_learn_js_program_trace_piece(
      state,
      object_piece,
      true,
    );
    let property_symbol2 = app_learn_js_operator_property_symbol();
    let property_read2 = app_learn_js_expression_node(
      object_read,
      property_symbol2,
      property_name,
    );
    let value_read = app_learn_js_program_trace_piece_solved(
      state,
      piece,
      property_read2,
      from,
      to,
    );
    return value_read;
  }
  let item_property_read_is =
    equal(type, "MemberExpression") &&
    not(property_get(piece, "computed")) &&
    equal(property_path_get_2(piece, "object", "type"), "MemberExpression") &&
    property_path_get_2(piece, "object", "computed") &&
    equal(
      property_get(property_path_get_2(piece, "object", "object"), "type"),
      "Identifier",
    ) &&
    list_is(
      property_get(
        values_held,
        property_get(property_path_get_2(piece, "object", "object"), "name"),
      ),
    );
  if (item_property_read_is) {
    ("2026-12-08, at the human's asking, so the lessons on an array of objects can be stepped through: people[0].last reads as one name holding that property's value, one press, as p.last does; an index that is a name, as i in items[i].n, is looked up first, so the name read is items[0].n. Not picked: reading people[0] first and then its last, which writes the whole object into the line in place of the property the lesson is about");
    ("2026-12-08, later, at the human's asking, whose words were: or should it solve people[1] first? It now does: people[1] is read as its own step, the index first when it is a name, and then .first is read off the object it gave, a step of its own. This replaces the one-name reading above, whose guide pointed at a note above the line that declares people[1].first, a line there is none of. Not picked: keeping one question with better words, which explains the steps rather than letting the learner press them");
    let item_piece = property_get(piece, "object");
    let item_read = app_learn_js_program_trace_piece(state, item_piece, true);
    let item_property_name = property_path_get_2(piece, "property", "name");
    let property_symbol = app_learn_js_operator_property_symbol();
    let property_read = app_learn_js_expression_node(
      item_read,
      property_symbol,
      item_property_name,
    );
    let value_item_read = app_learn_js_program_trace_piece_solved(
      state,
      piece,
      property_read,
      from,
      to,
    );
    return value_item_read;
  }
  if (equal(type, "ObjectExpression")) {
    ("2026-12-08, at the human's asking, so the lessons on building an object from names can be stepped through: an object whose values are names has each name looked up in turn, left to right, as an array's would be, and once every value is written out the object is written out, with nothing left to work out. A property written the short way, { name }, is looked up the same and written into the line the long way, name: \"Peter\", so the line still reads as code. Not picked: asking for the whole object in one press, which skips the looking up the lesson is about");
    let object_built = {};
    for (let property_node of property_get(piece, "properties")) {
      let left5 = property_get(property_node, "type");
      let property_plain =
        equal(left5, "Property") &&
        not(property_get(property_node, "computed")) &&
        equal(property_path_get_2(property_node, "key", "type"), "Identifier");
      if (not(property_plain)) {
        error({
          message: "only a property with a plain name can be built here",
          code,
        });
      }
      let key_name = property_path_get_2(property_node, "key", "name");
      let value_node = property_get(property_node, "value");
      let value_built = null;
      if (property_get(property_node, "shorthand")) {
        let from_short = property_get(value_node, "start");
        let to_short = property_get(value_node, "end");
        value_built = property_get(values_held, key_name);
        let pieces = property_get(state, "pieces");
        let from6 = property_get(state, "top_from");
        let to6 = property_get(state, "top_to");
        let within_short = app_learn_js_line_pieces_text(
          code,
          pieces,
          from6,
          to6,
        );
        let actions_short = property_get(state, "actions");
        app_learn_js_program_trace_name(
          key_name,
          value_built,
          from_short,
          to_short,
          actions_short,
          within_short,
        );
        let lead_short = key_name + ": ";
        let object2 = list_last(actions_short);
        property_set(object2, "lead", lead_short);
        let pieces2 = property_get(state, "pieces");
        let pieces_short = app_learn_js_line_pieces_add(
          pieces2,
          from_short,
          to_short,
          lead_short + js_value_code(value_built),
        );
        property_set(state, "pieces", pieces_short);
      } else {
        value_built = app_learn_js_program_trace_piece(state, value_node, true);
      }
      property_set(object_built, key_name, value_built);
    }
    return object_built;
  }
  if (
    app_learn_js_program_trace_method_is(piece, "pop") ||
    app_learn_js_program_trace_method_is(piece, "shift")
  ) {
    ("2026-11-13, at the human's asking, so console.log(a.pop()) can be stepped through: a.pop() takes the last item off first, one step, as a line of its own does, and the item it gives back is written into the line in its place, as a name solved is");
    let actions_held = property_get(state, "actions");
    let value_popped = app_learn_js_program_trace_pop(
      piece,
      actions_held,
      values_held,
    );
    let popped = list_last(actions_held);
    property_set(popped, "into", true);
    property_set(popped, "from", from);
    property_set(popped, "to", to);
    app_learn_js_program_trace_record(state, from, to, value_popped);
    return value_popped;
  }
  if (app_learn_js_program_trace_method_is(piece, "reverse")) {
    ('2026-11-23, at the human\'s asking, so a.reverse().join("") can be stepped through: a.reverse() turns a around first, one step, as a line of its own does, and the array it gives back is written into the line in its place, as a.pop() writes its item');
    let actions_reversed = property_get(state, "actions");
    let value_reversed = app_learn_js_program_trace_reverse(
      piece,
      actions_reversed,
      values_held,
    );
    let reversed = list_last(actions_reversed);
    property_set(reversed, "into", true);
    property_set(reversed, "from", from);
    property_set(reversed, "to", to);
    app_learn_js_program_trace_record(state, from, to, value_reversed);
    return value_reversed;
  }
  if (
    app_learn_js_program_trace_method_is(piece, "toUpperCase") ||
    app_learn_js_program_trace_method_is(piece, "toLowerCase")
  ) {
    ("2026-12-23, at the human's asking, whose words were: in this case, choosing the right output is fine? saying what it does is for fns like sort where there's no output? So s.toUpperCase() reads s as its own step and then works the action out, a step of its own, as p.name does, and a line holding it is pressed in order like the rest. This replaces asking which kind s holds and then what the action does, chosen 2026-11-23 when toUpperCase was the first string action, which cut the line in two so what came after it was asked. Not picked: keeping that choice first, which presses s after the action that reads it");
    let cased_callee = property_get(piece, "callee");
    let cased_object = property_get(cased_callee, "object");
    let cased_read = app_learn_js_program_trace_piece(
      state,
      cased_object,
      true,
    );
    let cased_name = property_path_get_2(cased_callee, "property", "name");
    let cased_symbol = app_learn_js_operator_method_none_symbol(cased_name);
    let cased_shape = app_learn_js_expression_node_before(
      cased_symbol,
      cased_read,
    );
    let value_cased = app_learn_js_program_trace_piece_solved(
      state,
      piece,
      cased_shape,
      from,
      to,
    );
    return value_cased;
  }
  let expression = null;
  let unary_is =
    equal(type, "UnaryExpression") &&
    list_includes(["!", "-"], property_get(piece, "operator"));
  ("2026-12-04, for Minus before a name: a minus before something that is not written out, such as -n, is an operator before its one side, solved in one evaluate as ! is. A minus before a number written out never reaches here - it is that number's sign, read above");
  let called_is = false;
  if (equal(type, "CallExpression")) {
    let callee = property_get(piece, "callee");
    let from3 = property_get(callee, "start");
    let to3 = property_get(callee, "end");
    let callee_code = text_slice(code, from3, to3);
    let called_names = app_learn_js_operators_called();
    let handed_count = property_list_size(piece, "arguments");
    let one =
      list_includes(called_names, callee_code) && equal(handed_count, 1);
    let called_two_names = app_learn_js_operators_called_two();
    let two =
      list_includes(called_two_names, callee_code) && equal(handed_count, 2);
    called_is = one || two;
  }
  let includes_is =
    equal(type, "CallExpression") &&
    equal(
      property_get(property_get(piece, "callee"), "type"),
      "MemberExpression",
    ) &&
    not(property_get(property_get(piece, "callee"), "computed")) &&
    list_includes(
      app_learn_js_operators_method(),
      "." +
        property_get(
          property_get(property_get(piece, "callee"), "property"),
          "name",
        ),
    ) &&
    equal(list_size(property_get(piece, "arguments")), 1);
  let method_two_names = app_learn_js_operators_method_two();
  function method_two_is(method_two_name) {
    let called_two = app_learn_js_program_trace_method_is(
      piece,
      method_two_name,
    );
    return called_two;
  }
  let slice_range_is =
    list_any(method_two_names, method_two_is) &&
    equal(list_size(property_get(piece, "arguments")), 2);
  if (slice_range_is) {
    ("2026-11-22, so the Slice from and to lesson and the separator lesson can be stepped through: a.slice(1, 3) reads the array or string first - a name looked up as any name is - then the two numbers in its brackets left to right, then takes the piece in one evaluate");
    ("The same day, with s.startsWith(sep, i): every action of two things in ",
      fn_name("app_learn_js_operators_method_two"),
      " is read this way, its mark the dot, its name and a comma in brackets");
    let callee_slice = property_get(piece, "callee");
    let piece_sliced = property_get(callee_slice, "object");
    let sliced_held = app_learn_js_program_trace_piece(
      state,
      piece_sliced,
      true,
    );
    let pieces_bracket = property_get(piece, "arguments");
    let piece_from = list_first(pieces_bracket);
    let slice_from = app_learn_js_program_trace_piece(state, piece_from, true);
    let piece_to = list_second(pieces_bracket);
    let slice_to = app_learn_js_program_trace_piece(state, piece_to, true);
    let object5 = property_get(callee_slice, "property");
    let callee_name = property_get(object5, "name");
    let symbol_range = app_learn_js_operator_method_two_symbol(callee_name);
    let pair = [slice_from, slice_to];
    let expression_range = app_learn_js_expression_node(
      sliced_held,
      symbol_range,
      pair,
    );
    let value_range = app_learn_js_program_trace_piece_solved(
      state,
      piece,
      expression_range,
      from,
      to,
    );
    return value_range;
  }
  if (equal(type, "BinaryExpression") || equal(type, "LogicalExpression")) {
    let piece2 = property_get(piece, "left");
    let left = app_learn_js_program_trace_piece(state, piece2, true);
    let piece3 = property_get(piece, "right");
    let operator = property_get(piece, "operator");
    ("2026-11-25, at the human's asking: an && or an || in a program stops early, as JavaScript does - once its left side decides the answer, its right side is never read. The lesson on stopping early comes before every program stepped through, and Last of each run reads a[i + 1] only when i is not the last index, which reading both sides would read past the end. Not picked, the rule of 2026-10-17: reading both sides, the beginner's rule, which was safe only while no lesson drew a right side that cannot be read");
    let logical_is = equal(type, "LogicalExpression");
    let anding = equal(operator, "&&");
    let settled = logical_is && (anding ? not(left) : not(not(left)));
    if (settled) {
      let pieces_now = property_get(state, "pieces");
      let from5 = property_get(piece3, "start");
      let to5 = property_get(piece3, "end");
      let right_text = app_learn_js_line_pieces_text(
        code,
        pieces_now,
        from5,
        to5,
      );
      let right_unread = app_learn_js_expression_name(right_text, null);
      let node_early = app_learn_js_expression_node(
        left,
        operator,
        right_unread,
      );
      expression = app_learn_js_expression_stops_early_marked(node_early);
    } else {
      let right = app_learn_js_program_trace_piece(state, piece3, true);
      expression = app_learn_js_expression_node(left, operator, right);
    }
  } else if (
    equal(type, "MemberExpression") &&
    property_get(piece, "computed") &&
    equal(property_get(property_get(piece, "object"), "type"), "Identifier")
  ) {
    ("2026-11-10, at the human's asking, so the array lessons can be stepped through: a[i] reads its index first - a name looked up as any name is - then the item at it, in one evaluate, as the expression lessons solve it. The array's name is kept as written, as those lessons keep it, so a[2] is one press");
    let array_name = property_path_get_2(piece, "object", "name");
    let items2 = property_get(values_held, array_name);
    let piece5 = property_get(piece, "property");
    let index = app_learn_js_program_trace_piece(state, piece5, true);
    expression = app_learn_js_expression_node_index(array_name, items2, index);
  } else if (unary_is) {
    let piece4 = property_get(piece, "argument");
    let argument = app_learn_js_program_trace_piece(state, piece4, true);
    let symbol_before = property_get(piece, "operator");
    expression = app_learn_js_expression_node_before(symbol_before, argument);
  } else if (includes_is) {
    ('2026-11-13, at the human\'s asking, so the string lessons can be stepped through: s.includes("e") reads the string first - a name looked up as any name is - then the piece in its brackets, then asks in one evaluate, as an operator between two things is. Not picked: reading s.includes as a name, which asks the learner about a part of the spelling rather than about what happens');
    let callee_includes = property_get(piece, "callee");
    let piece_held = property_get(callee_includes, "object");
    let held = app_learn_js_program_trace_piece(state, piece_held, true);
    let piece_part = property_list_first(piece, "arguments");
    let part = app_learn_js_program_trace_piece(state, piece_part, true);
    ("2026-11-14, at the human's asking: a.indexOf(\"joy\") is read the same way, so the mark is the dot and the action's own name");
    let object4 = property_get(callee_includes, "property");
    let method_name = property_get(object4, "name");
    let method_symbol = "." + method_name;
    expression = app_learn_js_expression_node(held, method_symbol, part);
  } else if (called_is) {
    ("2026-11-12, at the human's asking, so the Statements lessons that round or measure can be stepped through: Math.floor(n / 10) reads what is in its brackets first, then rounds it, in one evaluate - one press for the call, as the expression lessons press Math.floor. Not picked: reading Math and then floor as names, which asks the learner about a part of the spelling rather than about what happens");
    let callee_piece = property_get(piece, "callee");
    let from4 = property_get(callee_piece, "start");
    let to4 = property_get(callee_piece, "end");
    let called_name = text_slice(code, from4, to4);
    let pieces_inside = property_get(piece, "arguments");
    let piece6 = list_first(pieces_inside);
    let inside = app_learn_js_program_trace_piece(state, piece6, true);
    let left2 = list_size(pieces_inside);
    if (equal(left2, 1)) {
      expression = app_learn_js_expression_node_before(called_name, inside);
    } else {
      ("Math.max(t, 10) holds two things, read left then right as the two sides of an operator are, and is then one evaluate, as the operators between two things are");
      let piece7 = list_second(pieces_inside);
      let inside_second = app_learn_js_program_trace_piece(state, piece7, true);
      expression = app_learn_js_expression_node(
        inside,
        called_name,
        inside_second,
      );
    }
  } else {
    error({
      message:
        "only a value written out, a name, or an operator between them can be evaluated here",
      code,
      type,
    });
  }
  let value3 = app_learn_js_program_trace_piece_solved(
    state,
    piece,
    expression,
    from,
    to,
  );
  return value3;
}
