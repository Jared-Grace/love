import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { facebook_messenger_row_open } from "./facebook_messenger_row_open.mjs";
import { not } from "./not.mjs";
import { facebook_messenger_languages_last } from "./facebook_messenger_languages_last.mjs";
import { not_equal } from "./not_equal.mjs";
import { facebook_messenger_scroll_up_until } from "./facebook_messenger_scroll_up_until.mjs";
import { facebook_messenger_next_link } from "./facebook_messenger_next_link.mjs";
import { facebook_messenger_profile_languages_set } from "./facebook_messenger_profile_languages_set.mjs";
export async function facebook_messenger_list_languages_read(thread_id) {
  "$plain thread_id";
  "Opens messenger conversation number thread_id from the chat list, scrolls up until a message you sent names the languages its passage was in, and keeps those languages as that person's, in the private profiles file. Answers found false when the chat list never showed the conversation.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let o = await facebook_page_open("https://www.facebook.com/messages/");
  let page = o.page;
  try {
    await sleep_human_pace();
    let clicked = await facebook_messenger_row_open(page, thread_id);
    if (not(clicked)) {
      let r4 = {
        thread_id,
        found: false,
        link: null,
        languages: null,
      };
      return r4;
    }
    await sleep_human_pace();
    function stop(messages) {
      let left = facebook_messenger_languages_last(messages);
      let r3 = not_equal(left, null);
      return r3;
    }
    let read = await facebook_messenger_scroll_up_until(page, stop);
    let link = facebook_messenger_next_link(read.messages);
    let languages = facebook_messenger_languages_last(read.messages);
    if (not_equal(languages, null)) {
      await facebook_messenger_profile_languages_set(thread_id, languages);
    }
    let r = {
      thread_id,
      found: true,
      top: read.top,
      link,
      languages,
    };
    return r;
  } finally {
    await o.browser.close();
  }
}
