import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep } from "./sleep.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
export async function facebook_composer_layout_look() {
  "Opens the box for a new post on the page up to five times, and each time reads how the box was shown: the address, every dialog's label, every text box with the labelled parents around it, and what holds the words 'Create post' - leaving a picture each time. It never types and never presses Post: the browser is closed with the box still open, so nothing is posted.";
  "★ IT EXISTS BECAUSE FACEBOOK SOMETIMES SHOWS A FULL-PAGE 'Create post' INSTEAD OF THE POP-UP (2026-12-17 and 2026-12-22), and the posters wait for the pop-up alone; what the full page is made of can only be learned by asking it.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let read =
    "(function(){function up(e){var out=[];var x=e;var n=0;while(x&&n<40){var r=x.getAttribute&&x.getAttribute('role');var l=x.getAttribute&&x.getAttribute('aria-label');if(r||l){out.push((x.tagName||'')+(r?'[role='+r+']':'')+(l?'[aria-label='+l+']':''))}x=x.parentElement;n=n+1}return out}function shown(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}var dialogs=[].slice.call(document.querySelectorAll('[role=dialog]')).filter(shown).map(function(e){return e.getAttribute('aria-label')||''});var boxes=[].slice.call(document.querySelectorAll('[role=textbox],[contenteditable=true]')).filter(shown).map(function(e){return {role:e.getAttribute('role'),label:e.getAttribute('aria-label')||'',placeholder:e.getAttribute('aria-placeholder')||'',parents:up(e)}});var heads=[].slice.call(document.querySelectorAll('h1,h2,h3,[role=heading],span')).filter(function(e){return shown(e)&&(e.innerText||'').trim()==='Create post'}).slice(0,3).map(function(e){return {tag:e.tagName,parents:up(e)}});var posts=[].slice.call(document.querySelectorAll('[role=button],button')).filter(function(e){return shown(e)&&((e.innerText||'').trim()==='Post'||(e.getAttribute('aria-label')||'')==='Post')}).map(function(e){return {label:e.getAttribute('aria-label')||'',disabled:e.getAttribute('aria-disabled')||'',parents:up(e)}});return {url:location.href,dialogs:dialogs,boxes:boxes,heads:heads,posts:posts}})()";
  let reads = [];
  let attempt = 0;
  while (attempt < 5) {
    let o = await facebook_page_open(
      "https://www.facebook.com/CHRISTrosetolife/",
    );
    let page = o.page;
    try {
      let opened = await page.evaluate(
        "(function(){var es=[].slice.call(document.querySelectorAll('[role=button]'));var e=es.find(function(x){return (x.innerText||'').indexOf(\"What's on your mind\")>=0});if(!e)return false;e.click();return true})()",
      );
      await sleep(8000);
      let picture = folder_gitignore_join(
        "facebook_composer_layout_look_" + attempt + ".png",
      );
      await page.screenshot({
        path: picture,
      });
      let seen = await page.evaluate(read);
      reads.push({
        attempt,
        opened,
        picture,
        seen,
      });
      let full = seen.dialogs.indexOf("Create post") < 0;
      if (full) {
        return reads;
      }
    } finally {
      await o.browser.close();
    }
    attempt = attempt + 1;
  }
  return reads;
}
