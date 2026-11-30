import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_shapes_path } from "./calendar_api_shapes_path.mjs";
import { file_read_json_initialize } from "./file_read_json_initialize.mjs";
import { calendar_api_shapes_merge } from "./calendar_api_shapes_merge.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
export async function calendar_api_shapes_remember(shapes) {
  arguments_assert(arguments, 1);
  ("Adds the answer shapes the live calendar server now sends to the record of what live pages may read, keeping everything already in it. Called once the server is live, never before, so the record only ever holds what really went out.");
  let path = calendar_api_shapes_path();
  let remembered = await file_read_json_initialize(path, {});
  let merged = calendar_api_shapes_merge(remembered, shapes);
  await file_overwrite_json(path, merged);
  return merged;
}
