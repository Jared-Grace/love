import { facebook_page_open } from "./facebook_page_open.mjs";
import { sleep_human_pace } from "./sleep_human_pace.mjs";
import { sleep } from "./sleep.mjs";
export async function facebook_messenger_row_find_wheel_report(id) {
  "$plain id";
  "Walks the chat lists the way the row opener does - Unread, then All - looking for the row of conversation number id, and clicks nothing. Answers, for each list, whether its button showed as chosen, how many steps were taken, how many rows were showing at the end, whether the row was there, and why the walk stopped. It reads no message.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "★ BUILT TO SAY WHY A ROW WAS NOT FOUND: on 2026-12-06 the languages reader answered found:false for a conversation the human could open, and the row opener answers only yes or no.";
  let o = await facebook_page_open("https://www.facebook.com/messages/");
  let page = o.page;
  let lists = [];
  try {
    await sleep_human_pace();
    for (let list_name of ["Unread", "All"]) {
      let chosen = await page.evaluate(
        "(function(n){var u=Array.from(document.querySelectorAll('span')).find(function(x){return x.textContent==='Unread'});if(!u)return 'no Unread button';var box=u;while(box){var s=Array.from(box.querySelectorAll('span')).find(function(x){return x.textContent===n});if(s){s.click();return 'clicked'}box=box.parentElement}return 'no '+n+' button'})(" +
          JSON.stringify(list_name) +
          ")",
      );
      await sleep_human_pace();
      let pressed = await page.evaluate(
        "(function(n){var s=Array.from(document.querySelectorAll('span')).filter(function(x){return x.textContent===n});return s.map(function(x){var e=x;while(e&&!e.getAttribute('aria-selected')&&!e.getAttribute('aria-pressed')&&!e.getAttribute('aria-current'))e=e.parentElement;return e?(e.getAttribute('aria-selected')||e.getAttribute('aria-pressed')||e.getAttribute('aria-current')):null})})(" +
          JSON.stringify(list_name) +
          ")",
      );
      let find =
        'document.querySelector(\'[role=grid][aria-label="Chats"] a[href*="/t/' +
        id +
        "\"]')";
      let rows =
        'document.querySelectorAll(\'[role=grid][aria-label="Chats"] a[href*="/t/"]\').length';
      let last = -1;
      let stuck = 0;
      let steps = 0;
      let ended = "600 steps";
      let found = false;
      let tops = [];
      for (let step = 0; step < 600; step++) {
        steps = step;
        found = await page.evaluate("!!" + find);
        if (found) {
          ended = "row showing";
          break;
        }
        ("★ A REAL WHEEL, NOT A SET SCROLL POSITION: on 2026-12-06 setting the list's scroll position from code stopped at 14 chats in both lists, every time - the list loads more only for a scroll a person makes.");
        let box = await page.evaluate(
          "(function(){var g=document.querySelector('[role=grid][aria-label=\"Chats\"]');if(!g)return null;var q=g.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+q.height/2}})()",
        );
        if (box === null) {
          ended = "no chat list";
          break;
        }
        await page.mouse.move(box.x, box.y);
        await page.mouse.wheel({
          deltaY: 500 + Math.floor(Math.random() * 400),
        });
        let top = await page.evaluate(
          "(function(){var a=document.querySelectorAll('[role=grid][aria-label=\"Chats\"] a[href*=\"/t/\"]');return a.length+' '+(a.length?a[a.length-1].getAttribute('href'):'')})()",
        );
        ("only the count is kept: the last row's address names another person's conversation");
        let v = Number(top.split(" ")[0]);
        tops.push(v);
        await sleep_human_pace();
        if (top === last) {
          stuck = stuck + 1;
          if (stuck > 8) {
            ended = "end of list";
            break;
          }
          await sleep(5000);
          await page.mouse.wheel({
            deltaY: -1500,
          });
          await sleep_human_pace();
          await page.mouse.wheel({
            deltaY: 3000,
          });
          await sleep_human_pace();
        } else {
          stuck = 0;
        }
        last = top;
      }
      let showing = await page.evaluate(rows);
      lists.push({
        list_name,
        chosen,
        pressed,
        steps,
        showing,
        found,
        ended,
        tops,
        last,
      });
      if (found) {
        break;
      }
    }
  } finally {
    await o.browser.close();
  }
  let r = {
    id,
    lists,
  };
  return r;
}
