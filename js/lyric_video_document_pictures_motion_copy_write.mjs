import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { lyric_video_document_pictures } from "./lyric_video_document_pictures.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
export async function lyric_video_document_pictures_motion_copy_write(
  path_from,
  paths_to,
) {
  arguments_assert(arguments, 2);
  ("$plain path_from");
  ("$plain paths_to");
  ("Gives other singings the camera path one document authored for each picture, matching pictures by name and changing nothing else.");
  ("A picture with no authored path in the first document is left as it was in the others.");
  let from = await file_read_json(path_from);
  let pictures_from = lyric_video_document_pictures(from);
  let targets = text_split_comma(paths_to);
  let written = [];
  for (let path_to of targets) {
    let document = await file_read_json(path_to);
    let names = [];
    for (let picture of lyric_video_document_pictures(document)) {
      for (let source of pictures_from) {
        let same = equal(source.name, picture.name);
        if (same && not_equal(source.motion, undefined)) {
          picture.motion = source.motion;
          names.push(picture.name);
        }
      }
    }
    await file_overwrite_json(path_to, document);
    written.push({
      path_to,
      names,
    });
  }
  let r = {
    written,
  };
  return r;
}
