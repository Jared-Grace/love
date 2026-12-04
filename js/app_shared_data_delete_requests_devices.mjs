import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_bucket } from "./firebase_bucket.mjs";
import { app_shared_data_delete_request_prefix } from "./app_shared_data_delete_request_prefix.mjs";
import { property_get } from "./property_get.mjs";
import { text_prefix_without } from "./text_prefix_without.mjs";
import { text_suffix_without_try } from "./text_suffix_without_try.mjs";
import { list_map } from "./list_map.mjs";
export async function app_shared_data_delete_requests_devices() {
  arguments_assert(arguments, 0);
  ("the id of every phone with a deletion request waiting in storage, read off the request files' own names");
  let bucket = await firebase_bucket();
  let prefix = app_shared_data_delete_request_prefix();
  let [all] = await bucket.getFiles({
    prefix,
  });
  function item_device(item) {
    let name = property_get(item, "name");
    let rest = text_prefix_without(name, prefix);
    let device_id = text_suffix_without_try(rest, ".json");
    return device_id;
  }
  let devices = list_map(all, item_device);
  return devices;
}
