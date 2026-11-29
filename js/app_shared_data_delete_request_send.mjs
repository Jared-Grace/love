import { app_shared_data_delete_request_message } from "./app_shared_data_delete_request_message.mjs";
import { app_shared_contact_send } from "./app_shared_contact_send.mjs";
export async function app_shared_data_delete_request_send() {
  "Ask for everything this phone has sent to be deleted, by sending one Contact message that says so (human 2026-11-29: a button that only sends the device id; the deletion itself is built once somebody uses it).";
  "A Contact message is already filed under the phone's id, so the request names whose data to delete without the reader ever seeing or typing an id.";
  let message = app_shared_data_delete_request_message();
  await app_shared_contact_send(message);
}
