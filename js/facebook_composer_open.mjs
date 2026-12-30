import { sleep } from "./sleep.mjs";
export async function facebook_composer_open(page) {
  "$plain page";
  "Opens the box for writing a new post on an already open facebook profile page, and waits until it shows.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ A BOX WITHOUT ITS FRAME IS CLOSED AND OPENED AGAIN, UP TO THREE TIMES. On 2026-12-28 /post/create came as a plain form labelled 'Posts' with no 'Create post' dialog around it, and every later step looks inside that dialog - while other tries the same days gave the dialog - so a try that never shows it goes back to the profile and presses the box again.";
  let tries = 3;
  let i = 0;
  let e2 = null;
  while (i < tries) {
    if (i > 0) {
      function lambda2() {}
      await page.goBack().catch(lambda2);
      await sleep(5000);
    }
    let opened = await page.evaluate(
      "(function(){var es=[].slice.call(document.querySelectorAll('[role=button]'));var e=es.find(function(x){return (x.innerText||'').indexOf(\"What's on your mind\")>=0});if(!e)return false;e.click();return true})()",
    );
    if (!opened) {
      throw new Error("no 'What's on your mind' box");
    }
    ("★ THE BOX NOW OPENS AS A PAGE OF ITS OWN, AND THE WAIT IS TRIED AGAIN ONCE. Since 2026-12 pressing the box loads /post/create, a whole page whose body is still a dialog labelled 'Create post' (all five looks on 2026-12-22 found it). A wait begun on the old page can fail while the new one loads - twice a post stopped here with the finished box on screen - so a failed wait waits once more on the new page before giving up.");
    try {
      await page.waitForSelector('[role=dialog][aria-label="Create post"]');
      await sleep(3000);
      return;
    } catch (e) {
      await sleep(5000);
      try {
        await page.waitForSelector('[role=dialog][aria-label="Create post"]', {
          timeout: 30000,
        });
        await sleep(3000);
        return;
      } catch (e4) {
        e2 = e4;
      }
    }
    i = i + 1;
  }
  {
    {
      ("★ A BOX NOT FOUND SAYS WHAT THE PAGE HELD. On 2026-12-25 and 2026-12-27 both waits failed with the finished box on screen, and the error stopped at the word 'failed' - so the cause behind the wait, the address, every dialog's label, and the labelled parents of each text box are kept in the error, which outlives the picture.");
      let causes = [];
      let x = e2;
      while (x && causes.length < 4) {
        let v = String(x.message || x);
        causes.push(v);
        x = x.cause;
      }
      function lambda(e3) {
        let r = "the page could not be read: " + e3.message;
        return r;
      }
      let held = await page
        .evaluate(
          "(function(){function up(e){var out=[];var x=e;var n=0;while(x&&n<40){var r=x.getAttribute&&x.getAttribute('role');var l=x.getAttribute&&x.getAttribute('aria-label');if(r||l){out.push((r?'[role='+r+']':'')+(l?'[aria-label='+l+']':''))}x=x.parentElement;n=n+1}return out.join(' < ')}var dialogs=[].slice.call(document.querySelectorAll('[role=dialog]')).map(function(e){return e.getAttribute('aria-label')||''});var boxes=[].slice.call(document.querySelectorAll('[role=textbox]')).map(up);return JSON.stringify({url:location.href,frames:window.frames.length,dialogs:dialogs,boxes:boxes})})()",
        )
        .catch(lambda);
      throw new Error(
        "the post box did not show: " +
          causes.join(" / because ") +
          "; page: " +
          held,
      );
    }
  }
}
