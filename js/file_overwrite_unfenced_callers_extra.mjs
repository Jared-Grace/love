import { file_overwrite_unfenced_callers } from "./file_overwrite_unfenced_callers.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_difference } from "./list_difference.mjs";
export async function file_overwrite_unfenced_callers_extra() {
  "Every function using the writer that refuses no path, other than the two it was built for. One refuses those paths first and the other is the named way past the refusal.";
  "It asks who uses the name in code, not who spells it in a string, so listing the name in text is not counted as a caller.";
  arguments_assert(arguments, 0);
  let allowed = [
    fn_name("file_overwrite_unfenced"),
    fn_name("file_overwrite_uncached_node"),
    fn_name("file_overwrite_deciding"),
  ];
  let found = await file_overwrite_unfenced_callers();
  let extra = list_difference(found, allowed);
  return extra;
}
