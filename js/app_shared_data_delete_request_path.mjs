import { app_shared_contact_user_id } from "./app_shared_contact_user_id.mjs";
import { app_shared_data_delete_request_prefix } from "./app_shared_data_delete_request_prefix.mjs";
import { text_combine } from "./text_combine.mjs";
import { file_name_json } from "./file_name_json.mjs";
export async function app_shared_data_delete_request_path() {
  "where this phone's deletion request is kept: one file named after the phone, so tapping the button twice still leaves one request, and the file's own name says whose data to delete";
  let user_id = await app_shared_contact_user_id();
  let prefix = app_shared_data_delete_request_prefix();
  let name = text_combine(prefix, user_id);
  let path = file_name_json(name);
  return path;
}
