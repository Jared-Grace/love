import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { path_base } from "./path_base.mjs";
import { path_without_extension } from "./path_without_extension.mjs";
import { facebook_bible_chapter_name } from "./facebook_bible_chapter_name.mjs";
import { app_bible_record_tester_steps } from "./app_bible_record_tester_steps.mjs";
import { facebook_bible_chapter_url } from "./facebook_bible_chapter_url.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
export async function app_bible_record_chapter_video_description_file_write(
  file_path,
) {
  "$plain file_path";
  "Writes the title and description of one joined reading video beside it, as file_path.description.txt - the first line the title, the rest the description - the shape the youtube description writer reads.";
  ("The chapter is the video's own name (PSA001.mp4 is Psalm 1), the name $fn ",
    fn_name("app_bible_record_chapter_video_write"),
    " gives it. The description links the chapter on the site, so a viewer can read along, then says how to record one's own.");
  arguments_assert(arguments, 1);
  let p = path_base(file_path);
  let chapter_code = path_without_extension(p);
  let name = facebook_bible_chapter_name(chapter_code);
  let lines2 = app_bible_record_tester_steps();
  let lines = [
    name + " read aloud",
    "Read " +
      name +
      " (BSB) for free here: " +
      facebook_bible_chapter_url(chapter_code),
    "",
  ].concat(lines2);
  let path_words = file_path + ".description.txt";
  let contents = lines.join("\n");
  await file_overwrite(path_words, contents);
  let r = {
    path_words,
    title: lines[0],
  };
  return r;
}
