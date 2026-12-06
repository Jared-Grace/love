import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { facebook_messenger_messages } from "./facebook_messenger_messages.mjs";
import { facebook_messenger_languages_last } from "./facebook_messenger_languages_last.mjs";
export async function facebook_messenger_profile_message_report(id) {
  "$plain id";
  "Opens the profile of person number id, presses its Message button, and reports whether a small chat window opened, how many messages it showed at first and after scrolling it up, and the languages the newest passage of yours in it names. It types nothing and sends nothing; it answers no message's words. A picture is kept in gitignore.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ BUILT TO TEST A WAY IN THAT NEEDS NO CHAT LIST: on 2026-12-06 the chat list loaded only about 16 chats in this browser, so an older conversation could not be found there; the human suggested the profile's Message button, which opens the conversation in a small window.";
  let o = await facebook_page_open(
    "https://www.facebook.com/profile.php?id=" + id,
  );
  let page = o.page;
  try {
    await sleep_human_pace();
    await sleep_human_pace();
    let pressed = await page.evaluate(
      "(function(){var b=Array.from(document.querySelectorAll('[role=button],a')).filter(function(e){var l=(e.getAttribute('aria-label')||e.innerText||'').trim();return l==='Message'});if(!b.length)return 0;b[0].click();return b.length})()",
    );
    await sleep_human_pace();
    await sleep_human_pace();
    await sleep_human_pace();
    let picture = folder_gitignore_join(
      text_combine_multiple([
        fn_name("facebook_messenger_profile_message_report"),
        ".png",
      ]),
    );
    await page.screenshot({
      path: picture,
    });
    ("the small window is found from its typing box: the one box not inside the page's main pane, and the window is the nearest box around it that is a dialog or that holds many lines");
    let mark = await page.evaluate(
      "(function(){var m=document.querySelector('[role=main]');var t=Array.from(document.querySelectorAll('[contenteditable=true],[role=textbox]')).filter(function(e){return !(m&&m.contains(e))});if(!t.length)return {boxes:0};var e=t[t.length-1];var w=e.closest('[role=dialog]');var kind='dialog';if(!w){kind='ancestor';w=e;for(var i=0;i<12&&w.parentElement;i++){w=w.parentElement;if(w.innerText.split('\\n').length>20)break}}w.setAttribute('data-love-chat','1');var q=w.getBoundingClientRect();return {boxes:t.length,label:e.getAttribute('aria-label'),kind:kind,x:q.x+q.width/2,y:q.y+q.height/3}})()",
    );
    if (!mark.boxes) {
      let r0 = {
        id,
        pressed,
        opened: false,
        picture,
      };
      return r0;
    }
    let read =
      "(function(){var w=document.querySelector('[data-love-chat]');return w?w.innerText:''})()";
    let text = await page.evaluate(read);
    let first = facebook_messenger_messages(text);
    let messages = first;
    let same = 0;
    let steps = 0;
    for (let step = 0; step < 60; step++) {
      steps = step;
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
        break;
      }
    }
    function lambda(m) {
      let r2 = m.from === "You";
      return r2;
    }
    let r = {
      id,
      pressed,
      opened: true,
      label: mark.label,
      kind: mark.kind,
      first: first.length,
      after: messages.length,
      mine: messages.filter(lambda).length,
      steps,
      languages: facebook_messenger_languages_last(messages),
      picture,
    };
    return r;
  } finally {
    await o.browser.close();
  }
}
