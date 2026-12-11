import { facebook_page_open } from "./facebook_page_open.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { facebook_composer_open } from "./facebook_composer_open.mjs";
import { sleep } from "./sleep.mjs";
export async function facebook_composer_ai_label_look() {
  "Opens the box for a new post on the page, reads every button, presses the AI label row, reads again, turns any 'Add AI label' switch it finds on and presses 'Got it', and reads a third time - leaving a picture at each read. It never presses Post: the browser is closed with the box still open, so nothing is posted.";
  "★ IT EXISTS BECAUSE FACEBOOK RENAMED THE COMPOSER'S BUTTONS ON 2026-12-09 ('Sharing with Public' became 'Post audience / Public', 'AI label off' became 'Add AI label'), and what the label reads once it is on can only be learned by asking the page.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let read =
    "(function(){return [].slice.call(document.querySelectorAll('[role=dialog] [role=button],[role=dialog] button,[role=dialog] [role=switch],[role=dialog] [role=checkbox],[role=dialog] input[type=checkbox]')).filter(function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}).map(function(e){return [e.getAttribute('role')||e.tagName,e.getAttribute('aria-label')||'',(e.innerText||'').trim().slice(0,60),e.getAttribute('aria-checked')||'',e.checked===undefined?'':String(e.checked)].join(' | ')})})()";
  let o = await facebook_page_open(
    "https://www.facebook.com/CHRISTrosetolife/",
  );
  let page = o.page;
  let reads = [];
  async function look(name) {
    let picture = folder_gitignore_join(
      "facebook_composer_ai_label_look_" + reads.length + ".png",
    );
    await page.screenshot({
      path: picture,
    });
    let labels = await page.evaluate(read);
    reads.push({
      name,
      picture,
      labels,
    });
  }
  try {
    await facebook_composer_open(page);
    await look("composer open");
    let row = await page.evaluate(
      "(function(){var ds=[].slice.call(document.querySelectorAll('[role=dialog]'));for(var k=ds.length-1;k>=0;k--){var es=[].slice.call(ds[k].querySelectorAll('[role=button],button'));var e=es.find(function(x){return (x.innerText||'').trim().indexOf('Add AI label')===0||(x.getAttribute('aria-label')||'').indexOf('AI label')>=0});if(e){e.click();return (e.getAttribute('aria-label')||'')+' | '+(e.innerText||'').trim().slice(0,60)}}return null})()",
    );
    await sleep(4000);
    await look("after pressing the AI label row: " + row);
    let switched = await page.evaluate(
      "(function(){var ds=[].slice.call(document.querySelectorAll('[role=dialog]'));for(var k=ds.length-1;k>=0;k--){var es=[].slice.call(ds[k].querySelectorAll('[role=switch],[role=checkbox],input[type=checkbox]'));var e=es.find(function(x){var p=x.closest('label')||x.parentElement;return ((x.getAttribute('aria-label')||'')+' '+((p&&p.innerText)||'')).indexOf('AI label')>=0});if(e){e.click();return (e.getAttribute('aria-label')||'')+' | was '+(e.getAttribute('aria-checked')||String(e.checked))}}return null})()",
    );
    await sleep(2000);
    await look("after the switch: " + switched);
    let done = await page.evaluate(
      "(function(){var ds=[].slice.call(document.querySelectorAll('[role=dialog]'));for(var k=ds.length-1;k>=0;k--){var es=[].slice.call(ds[k].querySelectorAll('[role=button],button'));var e=es.find(function(x){var t=(x.innerText||'').trim();return t==='Got it'||t==='Done'||t==='Save'});if(e){var t=(e.innerText||'').trim();e.click();return t}}return null})()",
    );
    await sleep(3000);
    await look("after closing the label page: " + done);
    return reads;
  } finally {
    await o.browser.close();
  }
}
