import { arguments_assert } from "./arguments_assert.mjs";
import { door43_version_download_path } from "./door43_version_download_path.mjs";
import { file_read } from "./file_read.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { equal } from "./equal.mjs";
import { door43_version_download } from "./door43_version_download.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
export async function door43_version_download_kept(org, door43_folder, tag) {
  "The folder a door43 translation unzips into, downloading it only when what is on disk is not already that pinned release.";
  "2026-12-01, at the human's asking, after a gate comparing the English Psalms took over five minutes and sat at ten times its usual cost inside a judging: every chapter read from a door43 translation downloaded the whole translation from git.door43.org and unzipped it again - five psalms, five whole bibles, every run.";
  "Keeping it is safe because the release is pinned by its tag: the same tag names the same text, so a copy made under that tag is the answer the download would give. The tag is written beside the folder once the unzip has finished, so a change of tag downloads again, and an unzip cut off part way leaves no tag and is redone.";
  "Not picked: keying on the folder alone. A tag moved forward in the record would then keep reading the older release with nothing to say so.";
  arguments_assert(arguments, 3);
  let file_path = door43_version_download_path(door43_folder);
  let marker = file_path + "_tag.txt";
  async function read() {
    let v = await file_read(marker);
    return v;
  }
  let kept = await catch_null_async(read);
  if (equal(kept, tag)) {
    return file_path;
  }
  let downloaded = await door43_version_download(org, door43_folder, tag);
  await file_overwrite(marker, tag);
  return downloaded;
}
