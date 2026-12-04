import { text_frozen } from "./text_frozen.mjs";
export function app_shared_data_delete_request_folder() {
  "the folder deletion requests sit in, one step inside the place a person's own uploads are kept, beside the device and error reports - one file per phone, named after it";
  "Its own folder rather than a message, so a request is found by where it is and never by matching words somebody could also type, and the inbox holds only what people wrote to be read.";
  "Frozen, because once a phone has sent one, the file sits under this word.";
  let folder = text_frozen("delete/");
  return folder;
}
