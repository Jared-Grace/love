import { text_frozen } from "./text_frozen.mjs";
export function app_shared_data_delete_request_message() {
  "The words a deletion request arrives as in the developer's inbox - filed, like every message, under the phone's own id, which is what says whose data to delete.";
  "FROZEN: once a request has been sent it sits in the inbox in these words, and whatever is later built to find and carry out requests finds them by these exact words.";
  "Always in English whatever the reader's language, because it is read by the developer, not shown to the reader.";
  let message = text_frozen("Please delete my data");
  return message;
}
