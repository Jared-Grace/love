import { arguments_assert } from "./arguments_assert.mjs";
import { data_identifiers_search_names } from "./data_identifiers_search_names.mjs";
import { fn_name } from "./fn_name.mjs";
export async function file_overwrite_unfenced_callers() {
  "Every function using the writer that refuses no path, the writer itself among them. It asks who uses the name in code, not who spells it in a string.";
  arguments_assert(arguments, 0);
  let callers = await data_identifiers_search_names(
    fn_name("file_overwrite_unfenced"),
  );
  return callers;
}
