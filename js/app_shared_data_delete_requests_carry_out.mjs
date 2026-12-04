import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_data_delete_requests_devices } from "./app_shared_data_delete_requests_devices.mjs";
import { app_message_download_private_missing } from "./app_message_download_private_missing.mjs";
import { app_message_private_records } from "./app_message_private_records.mjs";
import { app_shared_data_delete_request_message } from "./app_shared_data_delete_request_message.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_map } from "./list_map.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_unique } from "./list_unique.mjs";
import { list_map_unordered_async } from "./list_map_unordered_async.mjs";
import { app_shared_data_delete_device } from "./app_shared_data_delete_device.mjs";
export async function app_shared_data_delete_requests_carry_out() {
  arguments_assert(arguments, 0);
  ("Carries out every data deletion request waiting: each phone with a file in the deletion requests folder, and each phone that sent the request button's words as a message, has everything it sent deleted. Answers with one entry per phone, naming what was taken away.");
  ("The request itself is one of the files that phone sent, so it goes with the rest - which is what makes running this again find nothing to do rather than deleting the same phone twice.");
  ("★ TWO KINDS OF REQUEST, BECAUSE THE BUTTON CHANGED. It first sent a Contact message in frozen words; it now writes a file of its own. A page a phone already holds can still send the old kind, so both are read, and the old one only ever by the button's frozen words rather than by reading what people typed: a person typing their own wish to be deleted is a message to answer, and deciding that one counts is a judgement, not a match.");
  let from_folder = await app_shared_data_delete_requests_devices();
  await app_message_download_private_missing();
  let records = await app_message_private_records();
  let words = app_shared_data_delete_request_message();
  function requested(record) {
    let message = property_get(record, "message");
    let is = equal(message, words);
    return is;
  }
  let requests = list_filter(records, requested);
  function record_who(record) {
    let who = property_get(record, "who");
    return who;
  }
  let whos = list_map(requests, record_who);
  let both = list_concat(from_folder, whos);
  let devices = list_unique(both);
  let done = await list_map_unordered_async(
    devices,
    app_shared_data_delete_device,
  );
  return done;
}
