import { fn_name } from "./fn_name.mjs";
import { property_name_internal_names } from "./property_name_internal_names.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { js_key_params_where } from "./js_key_params_where.mjs";
export function js_key_params_words(ast, reassigned) {
  '2026-12-10, for the learn_js lesson map_property(list, key), which reads item[key]: the parameter names that can only ever hold a safe word, because the function they belong to is only ever called right here, and every call hands that parameter a written word that is not one of the language\'s own names - constructor, __proto__ and the rest. map_property(people, "town") makes key safe; map_property(people, "constructor") does not.';
  ("The same strict rules as the one for numbers, through ",
    fn_name("js_key_params_where"),
    ": declared once, not exported, every other mention of the function is the callee of a call with as many arguments as parameters, and the parameter is bound once and never given a new value. Not picked: a call passing a name already proven a safe word, which would have this check trust the other one as well.");
  let internal = property_name_internal_names();
  function written_safe_word_is(argument) {
    let is =
      equal(argument.type, "Literal") &&
      equal(typeof argument.value, "string") &&
      not(internal.includes(argument.value));
    return is;
  }
  let names = js_key_params_where(ast, reassigned, written_safe_word_is);
  return names;
}
