import { messages_firebase_path } from "./messages_firebase_path.mjs";
import { app_shared_data_delete_request_folder } from "./app_shared_data_delete_request_folder.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_data_delete_request_prefix() {
  "the opening every deletion request's address starts with, and nothing else does";
  "The button writes under it, the carrying out lists it, and the inbox reader skips it - spelled once, so none of the three can come to disagree about which files are requests.";
  let opening = messages_firebase_path();
  let folder = app_shared_data_delete_request_folder();
  let prefix = text_combine(opening, folder);
  return prefix;
}
