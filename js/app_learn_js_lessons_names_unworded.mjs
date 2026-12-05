import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { js_parse_try } from "./js_parse_try.mjs";
import { js_declared_names } from "./js_declared_names.mjs";
import { text_split } from "./text_split.mjs";
import { list_any } from "./list_any.mjs";
import { app_learn_js_name_part_unworded_is } from "./app_learn_js_name_part_unworded_is.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_lessons_exercises_each } from "./app_learn_js_lessons_exercises_each.mjs";
import { list_unique } from "./list_unique.mjs";
import { list_sort_text } from "./list_sort_text.mjs";
export function app_learn_js_lessons_names_unworded() {
  arguments_assert(arguments, 0);
  ("every name the code lessons declare in a program a learner reads - each function, each variable - that has a piece between its underscores which is not a whole word or a whole number, sorted, each named once");
  ("The programs are read off the exercises themselves, so a lesson added is checked without anybody remembering to add it. Three rounds, because a lesson varies the program it shows each round and a name may appear in only some of them.");
  let rounds = 3;
  let found = [];
  function on_exercise(exercise_visit) {
    let exercise = property_get(exercise_visit, "exercise");
    let code = property_get(exercise, "question");
    if (not_equal(typeof code, "string")) {
      return;
    }
    let ast = js_parse_try(code);
    if (equal(ast, null)) {
      return;
    }
    let names = js_declared_names(ast);
    for (let name of names) {
      let parts = text_split(name, "_");
      let unworded = list_any(parts, app_learn_js_name_part_unworded_is);
      if (unworded) {
        list_add(found, name);
      }
    }
  }
  app_learn_js_lessons_exercises_each(rounds, on_exercise);
  let unique = list_unique(found);
  let sorted = list_sort_text(unique);
  return sorted;
}
