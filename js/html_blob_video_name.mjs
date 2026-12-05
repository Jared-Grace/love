import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function html_blob_video_name(blob, name) {
  "$plain blob";
  "$plain name";
  "name with its ending made to say what kind of video blob really holds: .webm for a browser that records WebM, and name as it is otherwise - a file named .mp4 holding WebM will not open in some players.";
  arguments_assert(arguments, 2);
  let b = blob.type.startsWith("video/webm");
  if (not(b)) {
    return name;
  }
  let dot = name.lastIndexOf(".");
  let stem = equal(dot, -1) ? name : name.slice(0, dot);
  let r = stem + ".webm";
  return r;
}
