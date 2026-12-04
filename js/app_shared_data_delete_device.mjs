import { arguments_assert } from "./arguments_assert.mjs";
import { text_empty_not_is_assert } from "./text_empty_not_is_assert.mjs";
import { text_includes } from "./text_includes.mjs";
import { not } from "./not.mjs";
import { assert } from "./assert.mjs";
import { firebase_bucket } from "./firebase_bucket.mjs";
import { messages_firebase_path } from "./messages_firebase_path.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_data_delete_device_owns } from "./app_shared_data_delete_device_owns.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_shared_data_delete_request_prefix } from "./app_shared_data_delete_request_prefix.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { list_filter_not } from "./list_filter_not.mjs";
import { list_map_unordered_async } from "./list_map_unordered_async.mjs";
import { list_concat } from "./list_concat.mjs";
import { folder_private_storage_path } from "./folder_private_storage_path.mjs";
import { folder_exists } from "./folder_exists.mjs";
import { folder_read_recursive_async } from "./folder_read_recursive_async.mjs";
import { path_join } from "./path_join.mjs";
import { list_map } from "./list_map.mjs";
import { file_delete } from "./file_delete.mjs";
export async function app_shared_data_delete_device(device_id) {
  arguments_assert(arguments, 1);
  ("Deletes everything one phone has sent: every file in storage filed under its id, and this machine's private copy of each. Answers with the storage addresses and the disk paths it took away.");
  ("★ STORAGE FIRST, THEN THE DISK. The disk copy is brought down from storage by a reader that fetches whatever the disk lacks, so a disk deleted first would be filled straight back in by the next reading while storage still held the files.");
  ("The id is refused when empty or when it holds a slash: an empty id or one spanning two steps is not a phone, and a bad id here is the one way this could take away somebody else's words.");
  text_empty_not_is_assert(device_id);
  let slashed = text_includes(device_id, "/");
  let b = not(slashed);
  assert(b);
  let bucket = await firebase_bucket();
  let prefix = messages_firebase_path();
  let [all] = await bucket.getFiles({
    prefix,
  });
  function item_owned(item) {
    let name = property_get(item, "name");
    let owned = app_shared_data_delete_device_owns(name, device_id);
    return owned;
  }
  let owned_items = list_filter(all, item_owned);
  async function item_delete(item) {
    await item.delete();
    let name = property_get(item, "name");
    return name;
  }
  ("★ THE REQUEST GOES LAST. Deleted alongside the rest, a run that stopped part way could take the request and leave the data, and nothing would ever ask again; kept until everything else is gone, a stopped run is simply run again.");
  let request_prefix = app_shared_data_delete_request_prefix();
  function item_request_is(item) {
    let name = property_get(item, "name");
    let is = text_starts_with(name, request_prefix);
    return is;
  }
  let requests = list_filter(owned_items, item_request_is);
  let rest = list_filter_not(owned_items, item_request_is);
  let storage_rest = await list_map_unordered_async(rest, item_delete);
  let storage_requests = await list_map_unordered_async(requests, item_delete);
  let storage = list_concat(storage_rest, storage_requests);
  let root = folder_private_storage_path(prefix);
  let there = await folder_exists(root);
  let disk = [];
  if (there) {
    let relatives = await folder_read_recursive_async(root);
    function relative_owned(relative) {
      let owned = app_shared_data_delete_device_owns(relative, device_id);
      return owned;
    }
    let owned_relatives = list_filter(relatives, relative_owned);
    function relative_path(relative) {
      let joined = path_join([root, relative]);
      return joined;
    }
    let paths = list_map(owned_relatives, relative_path);
    async function path_delete(f_path) {
      await file_delete(f_path);
      return f_path;
    }
    disk = await list_map_unordered_async(paths, path_delete);
  }
  let r = {
    device_id,
    storage,
    disk,
  };
  return r;
}
