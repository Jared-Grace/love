import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
export async function facebook_messenger_profile_expand_report(id) {
  "$plain id";
  "Opens the profile of person number id, presses Message, and reports the names of the buttons in the small chat window that opens; then presses the one that opens the whole conversation in Messenger and reports the address reached and how many messages its main pane labels, and whether the newest is yours. It types nothing, sends nothing, and answers no message's words. A picture is kept in gitignore.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ BUILT TO TEST WHETHER THE SMALL WINDOW CAN HAND OVER TO THE FULL CONVERSATION (2026-12-06): the send commands read and type only in Messenger's main pane, and a conversation's address loaded cold showed only 'Facebook user'; reached by a press from the small window it may load whole.";
  let o = await facebook_page_open(
    "https://www.facebook.com/profile.php?id=" + id,
  );
  let page = o.page;
  try {
    await sleep_human_pace();
    await sleep_human_pace();
    let pressed = await page.evaluate(
      "(function(){var b=Array.from(document.querySelectorAll('[role=button],a')).filter(function(e){var l=(e.getAttribute('aria-label')||e.innerText||'').trim();return l==='Message'});if(!b.length)return false;b[0].click();return true})()",
    );
    await sleep_human_pace();
    await sleep_human_pace();
    await sleep_human_pace();
    let labels = await page.evaluate(
      "(function(){var m=document.querySelector('[role=main]');var t=Array.from(document.querySelectorAll('[contenteditable=true],[role=textbox]')).filter(function(e){return !(m&&m.contains(e))});if(!t.length)return null;var w=t[t.length-1];for(var i=0;i<14&&w.parentElement;i++){w=w.parentElement}w.setAttribute('data-love-chat','1');return Array.from(w.querySelectorAll('[role=button][aria-label],a[aria-label]')).map(function(e){return e.getAttribute('aria-label')}).filter(function(l){return !/^At |***REMOVED***|Philips/.test(l)}).slice(0,40)})()",
    );
    if (labels === null) {
      let r0 = {
        id,
        pressed,
        opened: false,
      };
      return r0;
    }
    let expand = await page.evaluate(
      "(function(){var w=document.querySelector('[data-love-chat]');var b=Array.from(w.querySelectorAll('[role=button][aria-label],a[aria-label]')).find(function(e){return /open in messenger|expand|messenger/i.test(e.getAttribute('aria-label'))});if(!b)return null;var l=b.getAttribute('aria-label');b.click();return l})()",
    );
    await sleep_human_pace();
    await sleep_human_pace();
    await sleep_human_pace();
    await sleep_human_pace();
    let picture = folder_gitignore_join(
      text_combine_multiple([
        fn_name("facebook_messenger_profile_expand_report"),
        ".png",
      ]),
    );
    await page.screenshot({
      path: picture,
    });
    let pages = await o.browser.pages();
    let reached = [];
    for (let p of pages) {
      let state = await p.evaluate(
        "(function(){var a=Array.from(document.querySelectorAll('[role=main] [aria-label^=\"At \"]'));var last=a.length?a[a.length-1].getAttribute('aria-label'):'';return {labelled:a.length,last_mine:last.indexOf(', You: ')>=0,box:!!document.querySelector('[role=main] [contenteditable=true]')}})()",
      );
      reached.push({
        path: p
          .url()
          .replace(/^https?:\/\/[^/]+/, "")
          .replace(/\?.*$/, "")
          .replace(/\d{6,}/g, "<n>"),
        ...state,
      });
    }
    let r = {
      id,
      pressed,
      opened: true,
      labels,
      expand,
      reached,
      picture,
    };
    return r;
  } finally {
    await o.browser.close();
  }
}
