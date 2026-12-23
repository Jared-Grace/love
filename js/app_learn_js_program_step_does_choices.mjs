import { text_frozen } from "./text_frozen.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_is } from "./null_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_first } from "./list_first.mjs";
import { list_second } from "./list_second.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
export function app_learn_js_program_step_does_choices(does) {
  arguments_assert(arguments, 1);
  ("what a learner may choose a.map(f) or a.filter(f) does, does saying which of the two it is, the function handed it and the array it is called on: the right words, the wrong ones, and what the guide says; null when the function handed has no words written for it here, so the line is asked for its value alone as before");
  ("2026-12-23, at the human's asking, whose words were: what about a multiple choice? doubles each item in a list, triples each item in a list... wrong answers would be map replaced with some other fn and double with some other fn, and user would select the entire .m...). So each wrong one changes one thing: the function handed swapped for another, map and filter swapped, or the array itself changed rather than a new one made, which is what map and filter never do. Not picked: words for the function's own lines, which the learner reads on the screen already");
  let method = property_get(does, "method");
  let function_name = property_get(does, "function_name");
  let array_name = property_get(does, "array_name");
  ("each function a lesson hands map or filter, by what it makes of an item and, for one giving true or false, which items it keeps");
  let eaches = {
    double: "doubled",
    triple: "tripled",
    add_1: "plus 1",
    has_e: "checked for an e",
  };
  let keeps = {
    has_e: ["have an e", "have no e"],
  };
  let item_made = property_get_or(eaches, function_name, null);
  if (null_is(item_made)) {
    return null;
  }
  function each_words(each_this) {
    let r = "Makes a new list with each item " + each_this;
    return r;
  }
  if (equal(method, "map")) {
    let right = each_words(item_made);
    let wrongs = [];
    let t = text_frozen("add_1");
    let numbers = ["double", "triple", t];
    if (list_includes(numbers, function_name)) {
      for (let other of numbers) {
        if (not_equal(other, function_name)) {
          let value = property_get(eaches, other);
          let item = each_words(value);
          list_add(wrongs, item);
        }
      }
    }
    list_add(
      wrongs,
      "Changes " + array_name + " itself, each item " + item_made,
    );
    let guide = [
      "",
      "map",
      " makes a new list of what ",
      function_name,
      " gives back for each item",
    ];
    let r2 = {
      right,
      wrongs,
      guide,
    };
    return r2;
  }
  let keep = property_get_or(keeps, function_name, null);
  if (null_is(keep)) {
    return null;
  }
  let keep_yes = list_first(keep);
  let keep_no = list_second(keep);
  let right2 = "Makes a new list of only the items that " + keep_yes;
  let v = each_words(item_made);
  let wrongs2 = [
    "Makes a new list of only the items that " + keep_no,
    v,
    "Takes the items that " + keep_no + " out of " + array_name + " itself",
  ];
  let guide2 = [
    "",
    "filter",
    " makes a new list of the items ",
    function_name,
    " gives back true for",
  ];
  let r3 = {
    right: right2,
    wrongs: wrongs2,
    guide: guide2,
  };
  return r3;
}
