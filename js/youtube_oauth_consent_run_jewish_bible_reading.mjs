import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_consent_run } from "./youtube_oauth_consent_run.mjs";
export async function youtube_oauth_consent_run_jewish_bible_reading() {
  "Asks once for permission to edit the Jewish Bible Reading channel, and keeps it in that channel's own file. The person picks that channel on the consent page; picking another keeps a permission that will be refused on that channel's videos.";
  arguments_assert(arguments, 0);
  let channel_id = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(channel_id);
  let r = await youtube_oauth_consent_run();
  return r;
}
