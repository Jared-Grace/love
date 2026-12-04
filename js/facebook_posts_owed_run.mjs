import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { facebook_bible_chapter_post_next } from "./facebook_bible_chapter_post_next.mjs";
import { facebook_psalm_video_post_next } from "./facebook_psalm_video_post_next.mjs";
import { facebook_bible_sermon_post_next } from "./facebook_bible_sermon_post_next.mjs";
import { facebook_reading_video_post_next } from "./facebook_reading_video_post_next.mjs";
import { facebook_posts_owed } from "./facebook_posts_owed.mjs";
import { integer_random } from "./integer_random.mjs";
import { sleep } from "./sleep.mjs";
import { not } from "./not.mjs";
export async function facebook_posts_owed_run() {
  arguments_assert(arguments, 0);
  ("Posts to facebook whatever today still owes after a restart ended or missed a timer, one kind at a time with ten to thirty minutes before each; run once when this machine starts.");
  ("★ WHAT IS OWED IS ASKED AGAIN AFTER EVERY WAIT, so a post a person made meanwhile is not made twice, and past midnight nothing is owed.");
  ("★ EACH KIND IS TRIED ONCE. One that fails is answered as its error and the next is still posted.");
  ("The waits keep the posts human-paced, and let the network come up after a start. The browser profile's own queue keeps this out of any timer's way.");
  let posters = {
    chapter: facebook_bible_chapter_post_next,
    psalm: facebook_psalm_video_post_next,
    sermon: facebook_bible_sermon_post_next,
    reading: facebook_reading_video_post_next,
  };
  let first = await facebook_posts_owed();
  let tried = [];
  for (let kind of first.owed) {
    let minutes = integer_random(10, 30);
    let left = multiply(minutes, 60);
    let ms = multiply(left, 1000);
    await sleep(ms);
    let again = await facebook_posts_owed();
    let b = again.owed.includes(kind);
    if (not(b)) {
      tried.push({
        kind,
        skipped: "no longer owed",
      });
      continue;
    }
    let post_next = posters[kind];
    try {
      let result = await post_next();
      tried.push({
        kind,
        result,
      });
    } catch (e) {
      tried.push({
        kind,
        error: e.message,
      });
    }
  }
  let r = {
    unsure: first.unsure,
    tried,
  };
  return r;
}
