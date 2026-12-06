import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { facebook_messenger_messages } from "./facebook_messenger_messages.mjs";
import { facebook_messenger_languages_last } from "./facebook_messenger_languages_last.mjs";
import { facebook_messenger_next_link } from "./facebook_messenger_next_link.mjs";
import { facebook_messenger_profile_languages_set } from "./facebook_messenger_profile_languages_set.mjs";
export async function facebook_messenger_profile_languages_read(thread_id) {
  "$plain thread_id";
  "Opens the profile of person number thread_id, presses its Message button, scrolls the small chat window that opens up until a message you sent names the languages its passage was in, and keeps those languages as that person's, in the private profiles file. Answers the same shape as the chat-list reader: whether the window opened, whether its beginning was reached, the newest next-passage link, and the languages, or null for both when none of yours names them.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ THE WAY IN WHEN THE CHAT LIST FAILS: on 2026-12-06 the chat list loaded only about 16 chats in this browser, so an older conversation was never found and its languages were read as none, though the human could see them ending an earlier message. The profile's Message button (the human's idea) opened that same conversation in a small window and its ending was read at once.";
  "★ ONLY FOR A PERSON'S OWN NUMBER: a profile is addressed by a person's number; an encrypted conversation's own number is not one.";
  let o = await facebook_page_open(
    "https://www.facebook.com/profile.php?id=" + thread_id,
  );
  let page = o.page;
  try {
    await sleep_human_pace();
    await sleep_human_pace();
    let pressed = await page.evaluate(
      "(function(){var b=Array.from(document.querySelectorAll('[role=button],a')).filter(function(e){var l=(e.getAttribute('aria-label')||e.innerText||'').trim();return l==='Message'});if(!b.length)return false;b[0].click();return true})()",
    );
    let none = {
      thread_id,
      found: false,
      link: null,
      languages: null,
    };
    if (!pressed) {
      return none;
    }
    await sleep_human_pace();
    await sleep_human_pace();
    await sleep_human_pace();
    ("the small window is found from its typing box: the one box not inside the page's main pane, and the window is the nearest box around it that is a dialog or that holds many lines");
    let mark = await page.evaluate(
      "(function(){var m=document.querySelector('[role=main]');var t=Array.from(document.querySelectorAll('[contenteditable=true],[role=textbox]')).filter(function(e){return !(m&&m.contains(e))});if(!t.length)return null;var e=t[t.length-1];var w=e.closest('[role=dialog]');if(!w){w=e;for(var i=0;i<12&&w.parentElement;i++){w=w.parentElement;if(w.innerText.split('\\n').length>20)break}}w.setAttribute('data-love-chat','1');var q=w.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+q.height/3}})()",
    );
    if (mark === null) {
      return none;
    }
    let read =
      "(function(){var w=document.querySelector('[data-love-chat]');return w?w.innerText:''})()";
    let text = await page.evaluate(read);
    let messages = facebook_messenger_messages(text);
    let same = 0;
    let top = false;
    for (let step = 0; step < 80; step++) {
      if (facebook_messenger_languages_last(messages) !== null) {
        break;
      }
      await page.mouse.move(mark.x, mark.y);
      await page.mouse.wheel({
        deltaY: -(500 + Math.floor(Math.random() * 400)),
      });
      await sleep_human_pace();
      let before = messages.length;
      let text2 = await page.evaluate(read);
      messages = facebook_messenger_messages(text2);
      if (messages.length === before) {
        same++;
      } else {
        same = 0;
      }
      if (same >= 3) {
        ("★ THE TOP IS WHERE SCROLLING STOPS ADDING MESSAGES, three times running - the same end the chat-list reader uses.");
        top = true;
        break;
      }
    }
    let link = facebook_messenger_next_link(messages);
    let languages = facebook_messenger_languages_last(messages);
    if (languages !== null) {
      await facebook_messenger_profile_languages_set(thread_id, languages);
    }
    let r = {
      thread_id,
      found: true,
      top,
      link,
      languages,
    };
    return r;
  } finally {
    await o.browser.close();
  }
}
