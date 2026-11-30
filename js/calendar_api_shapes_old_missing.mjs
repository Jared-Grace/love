import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json_initialize } from "./file_read_json_initialize.mjs";
import { calendar_api_shapes_path } from "./calendar_api_shapes_path.mjs";
import { calendar_api_shapes_missing } from "./calendar_api_shapes_missing.mjs";
export async function calendar_api_shapes_old_missing(shapes) {
  arguments_assert(arguments, 1);
  ("What the live calendar server has sent before, and an older page may therefore still read, that these answer shapes no longer carry. Empty means a page from any earlier deploy reads everything it used to.");
  let f_path = calendar_api_shapes_path();
  let remembered = await file_read_json_initialize(f_path, {});
  let r = calendar_api_shapes_missing(remembered, shapes);
  return r;
}
