import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_archive_keys } from "./giveaway_archive_keys.mjs";
import { giveaway_archive_file_url } from "./giveaway_archive_file_url.mjs";
import { object_merge_set } from "./object_merge_set.mjs";
import { giveaway_archive_ask_patient } from "./giveaway_archive_ask_patient.mjs";
import { multiply } from "./multiply.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export async function giveaway_archive_file_put_parts(
  identifier,
  path_in_item,
  body,
  headers_extra,
) {
  arguments_assert(arguments, 4);
  ("$plain identifier");
  ("$plain path_in_item");
  ("$plain body");
  ("$plain headers_extra");
  ("Sends one file to archive.org in pieces of a few megabytes, so a connection that drops costs only the piece in flight, then asks the host to join the pieces into the file. Answers in the same shape as the whole-file sender.");
  ("★ THE FILE ONLY APPEARS WHEN THE JOINING IS ASKED FOR. Until then the pieces sit unseen on the host, so a send that gives up halfway leaves nothing broken in public - and nothing public is written over, so no person's review is ever triggered.");
  ("The words that travel with a box's first file go on the opening ask, which is where the host reads them for a file sent in pieces.");
  let keys = await giveaway_archive_keys();
  let authorization = "LOW " + keys.access + ":" + keys.secret;
  let url = giveaway_archive_file_url(identifier, path_in_item);
  let bytes = Buffer.from(body);
  let left = multiply(5, 1024);
  let piece_size = multiply(left, 1024);
  let headers_open = {
    authorization: authorization,
    "x-amz-auto-make-bucket": "1",
  };
  object_merge_set(headers_open, headers_extra);
  let opened = await giveaway_archive_ask_patient(url + "?uploads", {
    method: "POST",
    headers: headers_open,
    body: null,
  });
  let tried = opened.tried;
  let failed = {
    path_in_item: path_in_item,
    status: opened.status,
    ok: false,
    tried: tried,
    threw_why: opened.threw_why,
    step: "open",
  };
  if (not(opened.ok)) {
    return failed;
  }
  let opened_text = opened.answered.bytes.toString("utf8");
  let found = opened_text.match(/<UploadId>([^<]+)<\/UploadId>/);
  if (equal(found, null)) {
    failed.threw_why = "the host opened no upload: " + opened_text;
    return failed;
  }
  let upload_id = found[1];
  let upload_query = "uploadId=" + encodeURIComponent(upload_id);
  let parts = [];
  let number = 0;
  for (
    let start = 0;
    less_than(start, bytes.length) || equal(number, 0);
    start += piece_size
  ) {
    number = number + 1;
    let piece = bytes.subarray(start, start + piece_size);
    let sent = await giveaway_archive_ask_patient(
      url + "?partNumber=" + number + "&" + upload_query,
      {
        method: "PUT",
        headers: {
          authorization: authorization,
        },
        body: piece,
      },
    );
    tried = tried + sent.tried;
    if (not(sent.ok)) {
      failed.status = sent.status;
      failed.tried = tried;
      failed.threw_why = sent.threw_why;
      failed.step = "piece " + number;
      return failed;
    }
    let etag = sent.answered.headers.etag;
    if (equal(etag, undefined)) {
      failed.threw_why = "the host gave piece " + number + " no etag";
      failed.step = "piece " + number;
      return failed;
    }
    parts.push(
      "<Part><PartNumber>" +
        number +
        "</PartNumber><ETag>" +
        etag +
        "</ETag></Part>",
    );
  }
  let joining =
    "<CompleteMultipartUpload>" + parts.join("") + "</CompleteMultipartUpload>";
  let joined = await giveaway_archive_ask_patient(url + "?" + upload_query, {
    method: "POST",
    headers: {
      authorization: authorization,
      "content-type": "application/xml",
    },
    body: joining,
  });
  tried = tried + joined.tried;
  let joined_text = equal(joined.answered, null)
    ? ""
    : joined.answered.bytes.toString("utf8");
  let error_in_body_is = joined_text.includes("<Error>");
  let ok = joined.ok && not(error_in_body_is);
  let r = {
    path_in_item: path_in_item,
    status: joined.status,
    ok: ok,
    tried: tried,
    threw_why: ok ? null : (joined.threw_why ?? joined_text),
    pieces: number,
  };
  return r;
}
