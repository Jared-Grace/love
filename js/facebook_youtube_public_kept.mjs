import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_uploads_all } from "./youtube_channel_uploads_all.mjs";
import { file_exists } from "./file_exists.mjs";
import { not } from "./not.mjs";
import { file_read_json_exists_ensure } from "./file_read_json_exists_ensure.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
export async function facebook_youtube_public_kept(
  channel_id,
  kept_path,
  title_start,
) {
  "$plain channel_id";
  "$plain kept_path";
  "$plain title_start";
  "The videos of a youtube channel that are public and whose title starts with title_start, oldest first, as {videos, youtube_error}. Each time youtube answers, the list is kept at kept_path; when youtube refuses, the kept list is answered instead and youtube_error says why.";
  "★ A REFUSED YOUTUBE SIGN-IN DOES NOT STOP THE FACEBOOK POSTS. A sign-in lasts 7 days while the app is in Google's testing mode, and on 2026-10-22 an expired one stopped a post. The kept list only lacks what went public since it was kept, so posting from it never posts anything that was not public.";
  "With nothing kept yet there is nothing to fall back on, so youtube's own refusal is thrown.";
  arguments_assert(arguments, 3);
  let videos = null;
  try {
    videos = await youtube_channel_uploads_all(channel_id);
  } catch (e) {
    let b2 = await file_exists(kept_path);
    if (not(b2)) {
      throw e;
    }
    let kept = await file_read_json_exists_ensure(kept_path);
    let fallen = {
      videos: kept.videos,
      youtube_error: e.message,
    };
    return fallen;
  }
  function lambda(v) {
    let r2 = equal(v.privacy, "public") && v.title.startsWith(title_start);
    return r2;
  }
  videos = videos.filter(lambda);
  function lambda2(a, b) {
    let r3 = less_than(a.published_at, b.published_at) ? -1 : 1;
    return r3;
  }
  videos.sort(lambda2);
  await file_overwrite_json(kept_path, {
    videos,
  });
  let r = {
    videos,
    youtube_error: null,
  };
  return r;
}
