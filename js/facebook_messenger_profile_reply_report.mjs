import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
export async function facebook_messenger_profile_reply_report(id) {
  "$plain id";
  "Opens the profile of person number id, presses Message, and in the small chat window that opens finds the newest message, says whether it is yours, hovers it, and reports whether a button to reply to it shows and whether pressing it opens a reply above the typing box. It types nothing and sends nothing; the reply it may open is left unsent when the browser closes. Message words are never returned. A picture is kept in gitignore.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ BUILT TO TEST SENDING FROM THE SMALL WINDOW (2026-12-06): the send commands answer a message by its Reply button in Messenger's main pane, and a conversation the chat list does not show is reachable only through the profile's small window.";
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
    let newest = await page.evaluate(
      "(function(){var m=document.querySelector('[role=main]');var t=Array.from(document.querySelectorAll('[contenteditable=true],[role=textbox]')).filter(function(e){return !(m&&m.contains(e))});if(!t.length)return null;var w=t[t.length-1];for(var i=0;i<14&&w.parentElement;i++){w=w.parentElement}w.setAttribute('data-love-chat','1');var rows=Array.from(w.querySelectorAll('[aria-label^=\"Enter, Message\"],[role=row],[role=gridcell]'));var lab=Array.from(w.querySelectorAll('[aria-label^=\"Enter, Message\"]'));if(!lab.length)return {rows:rows.length,labelled:0};var e=lab[lab.length-1];e.setAttribute('data-love-newest','1');var l=e.getAttribute('aria-label');return {rows:rows.length,labelled:lab.length,mine:/ by You: /.test(l),from_shape:l.replace(/:.*$/s,'').replace(/by .*/,'by <who>')}})()",
    );
    if (newest === null || newest.labelled === 0) {
      let r0 = {
        id,
        pressed,
        newest,
      };
      return r0;
    }
    let target = await page.$("[data-love-newest]");
    await target.hover();
    await sleep_human_pace();
    let buttons = await page.evaluate(
      "(function(){var w=document.querySelector('[data-love-chat]');return Array.from(w.querySelectorAll('[aria-label]')).map(function(e){return e.getAttribute('aria-label')}).filter(function(l){return /reply|react|more/i.test(l)&&!/^Enter, Message/.test(l)})})()",
    );
    let reply_pressed = await page.evaluate(
      "(function(){var w=document.querySelector('[data-love-chat]');var b=Array.from(w.querySelectorAll('[aria-label]')).filter(function(e){return /^reply/i.test(e.getAttribute('aria-label'))});if(!b.length)return false;b[b.length-1].click();return true})()",
    );
    await sleep_human_pace();
    let bar = await page.evaluate(
      "/Replying to/.test(document.querySelector('[data-love-chat]').innerText)",
    );
    let picture = folder_gitignore_join(
      text_combine_multiple([
        fn_name("facebook_messenger_profile_reply_report"),
        ".png",
      ]),
    );
    await page.screenshot({
      path: picture,
    });
    let r = {
      id,
      pressed,
      newest,
      buttons,
      reply_pressed,
      bar,
      picture,
    };
    return r;
  } finally {
    await o.browser.close();
  }
}
