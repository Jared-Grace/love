import { firebase_storage_url_project_jg } from "./firebase_storage_url_project_jg.mjs";
import { firebase_storage_download_json_decompress } from "./firebase_storage_download_json_decompress.mjs";
import { html_loading_suppressed } from "./html_loading_suppressed.mjs";
import { http_error_message_absent_is } from "./http_error_message_absent_is.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export async function g_verify_store_download(destination, empty) {
  "The review state kept at one storage address, or the given empty value when nothing has been kept there yet.";
  "ONLY A FILE THAT IS NOT THERE READS AS EMPTY. Every other failure throws, because the approvals are read, added to and saved back: an approval list read as empty after a dropped connection, then saved, would wipe every passage already approved.";
  "The same call serves the page and the machine running the sermon loop, because reading needs no sign-in and both fetch the same public address.";
  arguments_assert(arguments, 2);
  let project_url = firebase_storage_url_project_jg();
  async function download() {
    let value = await firebase_storage_download_json_decompress(
      project_url,
      destination,
    );
    return value;
  }
  try {
    let value2 = await html_loading_suppressed(download);
    return value2;
  } catch (failed) {
    let message = String(failed && failed.message);
    let absent = http_error_message_absent_is(message);
    if (absent) {
      return empty;
    }
    throw failed;
  }
}
