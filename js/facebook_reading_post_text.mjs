import { arguments_assert } from "./arguments_assert.mjs";
import { facebook_bible_chapter_post_text } from "./facebook_bible_chapter_post_text.mjs";
export async function facebook_reading_post_text(title, chapter_code) {
  "$plain title";
  "$plain chapter_code";
  "The words of a facebook post for one read-aloud chapter video: its youtube title, such as 'Psalm 1 read aloud', then a blank line, then every verse of the chapter on a line of its own - the same shape as a song post, with the title in place of 'put to music using AI'.";
  "★ THE CHAPTER POST'S OWN HEADING IS LEFT OUT. The daily chapter post's first line, such as 'Psalm 1 (BSB)', is what finds that post afterwards, so a reel carrying the same line could be taken for it.";
  arguments_assert(arguments, 2);
  let chapter_text = await facebook_bible_chapter_post_text(chapter_code);
  let verses = chapter_text.split("\n").slice(2);
  let r = [title, ""].concat(verses).join("\n");
  return r;
}
