import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_backwards } from "./app_learn_js_lesson_array_for_backwards.mjs";
import { app_learn_js_lesson_function_push } from "./app_learn_js_lesson_function_push.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_move_right() {
  arguments_assert(arguments, 0);
  ('a function moving every item of the array handed to it one place to the right, from index writes alone: function move_right(list) { for (let i = list.length; i > 0; i--) { list[i] = list[i - 1]; } } let words = ["joy", "peace"]; move_right(words); console.log(words); writes out ["joy", "joy", "peace"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: the step unshift and putting one in both stand on, so that neither needs splice. The one new thing is copying each item into the place on its right, running down from one past the end, so that nothing is written over before it is copied.");
  ("The front item is left where it was as well, so it shows twice; that is what makes room for a new one, which the next lesson puts there.");
  ("Not picked: running up, which copies the front item into every place; and starting at list.length - 1, as Backwards did, which would write the last item over the one before it and never make the array longer.");
  ("A set is four arrays of 2 or 3 words, shuffled. Reading backwards, the wrong program asks i > 1, for a learner who counts places from 1, so the item at index 0 is never copied. The wrong output is the array as it was handed in, as if nothing moved.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      words: ["peace", "hope"],
    },
    {
      words: ["kind", "good", "true"],
    },
    {
      words: ["grace", "mercy"],
    },
    {
      words: ["joy", "rest", "light"],
    },
  ];
  function program_with(input, line_for) {
    "move_right declared, the words, move_right called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_right(list) {",
      line_for,
      "    list[i] = list[i - 1];",
      "  }",
      "}",
      "let words = [" + joined + "];",
      "move_right(words);",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(
      input2,
      "  for (let i = list.length; i > 0; i--) {",
    );
    return code2;
  }
  function wrong_programs_of(input3) {
    "stops before i is 1, so the front item is never copied";
    let v = program_with(input3, "  for (let i = list.length; i > 1; i--) {");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the array as it was handed in";
    let text = js_value_console_text(input4.words);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "Backwards and Add one at the end remembered, then what each step of the loop does";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_backwards,
      ["", "i--", " makes a for loop run down"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_push,
      ["", "list[list.length] = item;", " puts ", "item", " just past the end"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list[i] = list[i - 1];",
      " copies the item on the left of ",
      "i",
      " into ",
      "i",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "i",
      " starts at ",
      "list.length",
      ", just past the end, so the array grows by one",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Running down, each item is copied before it is written over",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The last copy is when ",
      "i",
      " is ",
      "1",
      ", so the front item is still there too: it shows twice",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      words: ["joy", "peace"],
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Move every item right",
    "list[i] = list[i - 1];",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      above,
      inputs_get,
      program_of,
      wrong_programs_of,
      wrong_outputs_of,
    },
    true,
  );
  return lesson;
}
