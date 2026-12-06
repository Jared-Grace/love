import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
export async function facebook_messenger_profile_reply_newest_report(id) {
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
      "(function(){var w=document.querySelector('[data-love-chat]');var t=document.querySelector('[data-love-newest]').getBoundingClientRect();var b=Array.from(w.querySelectorAll('[aria-label=\"Reply to this message\"]')).filter(function(x){var q=x.getBoundingClientRect();return q.width>0&&q.bottom>=t.top-40&&q.top<=t.bottom+40});if(b.length!==1)return b.length;b[0].click();return true})()",
    );
    await sleep_human_pace();
    ("★ THE BAR MUST QUOTE THE NEWEST MESSAGE: on 2026-12-06 pressing the last Reply button in the window quoted the message before the newest, so the bar is checked against the newest message's opening words, and only yes or no is returned.");
    let bar = await page.evaluate(
      "(function(){var w=document.querySelector('[data-love-chat]').innerText.replace(/\\s+/g,' ');if(!/Replying to/.test(w))return 'no bar';var l=document.querySelector('[data-love-newest]').getAttribute('aria-label');var words=l.split(': ').slice(1).join(': ').replace(/\\s+/g,' ').slice(0,30);var after=w.slice(w.lastIndexOf('Replying to'));return after.indexOf(words)>=0?'quotes newest':'quotes another'})()",
    );
    let name = text_combine_multiple([
      fn_name("facebook_messenger_profile_reply_newest_report"),
      ".png",
    ]);
    let picture = folder_gitignore_join(name);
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
