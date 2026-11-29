import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { literal_duplicates_unambiguous } from "./literal_duplicates_unambiguous.mjs";
import { property_get } from "./property_get.mjs";
import { list_includes } from "./list_includes.mjs";
import { function_literal_route_any } from "./function_literal_route_any.mjs";
import { list_add } from "./list_add.mjs";
export async function function_literals_route_own(f_name) {
  "$plain f_name";
  "Routes every value one function spells out that a getter in its own family already holds, the same routing the repair across the repo does, but touching this one function only.";
  ("★ FOR A WRITER THAT LAYS A FUNCTION DOWN FROM DATA. The data holds plain words, so a rewrite types a value out again that a getter holds - jpn1965 in the language list, which ",
    fn_name("ebible_folder_japanese"),
    " already answers - and the duplicate gate goes red on the next run. Calling this last keeps the written function routed without the writer knowing which getters exist.");
  ("The set is the one ",
    fn_name("literal_duplicates_unambiguous"),
    " works out, narrowed to this function, so nothing is routed that the repo-wide repair would not route too. Returns the getters it routed to.");
  arguments_assert(arguments, 1);
  let offenders = await literal_duplicates_unambiguous();
  let routed = [];
  for (let offender of offenders) {
    let files = property_get(offender, "files");
    if (list_includes(files, f_name)) {
      let getter_f_name = property_get(offender, "f_name");
      await function_literal_route_any(f_name, getter_f_name);
      list_add(routed, getter_f_name);
    }
  }
  return routed;
}
