import { app_shared_data_delete_request_path } from "./app_shared_data_delete_request_path.mjs";
import { firebase_upload_object_browser } from "./firebase_upload_object_browser.mjs";
import { html_url } from "./html_url.mjs";
import { date_now_iso } from "./date_now_iso.mjs";
export async function app_shared_data_delete_request_send() {
  "Ask for everything this phone has sent to be deleted, by writing one request file named after the phone into the deletion requests folder (human 2026-11-29: a button that only sends the device id).";
  "A file of its own rather than a Contact message, so the inbox holds only what people wrote to be read, and the carrying out finds a request by where it is rather than by matching words a person could also type. The phone's id is the file's name, so the request says whose data to delete without the reader ever seeing or typing an id.";
  let path = await app_shared_data_delete_request_path();
  await firebase_upload_object_browser(path, {
    url: html_url(),
    when: date_now_iso(),
  });
}
