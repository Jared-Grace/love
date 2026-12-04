import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
export async function app_bible_record_native_blob_send(blob, piece_send) {
  "Hands a file to the Android app this page is running inside, as text, because a page can hand the app nothing else: piece_send is given each base64 piece in order. Each piece is a whole number of three-byte groups, so it decodes on its own.";
  arguments_assert(arguments, 2);
  let left = multiply(3, 256);
  let piece = multiply(left, 1024);
  for (let at = 0; less_than(at, blob.size); at += piece) {
    let part = blob.slice(at, at + piece);
    let data_url = await new Promise(function lambda(resolve, reject) {
      let reader = new FileReader();
      reader.onload = function lambda2() {
        resolve(reader.result);
      };
      reader.onerror = function lambda3() {
        reject(reader.error);
      };
      reader.readAsDataURL(part);
    });
    let base = data_url.slice(data_url.indexOf(",") + 1);
    piece_send(base);
  }
}
