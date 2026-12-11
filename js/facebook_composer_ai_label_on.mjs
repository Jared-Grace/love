import { facebook_composer_ai_label_state } from "./facebook_composer_ai_label_state.mjs";
import { sleep } from "./sleep.mjs";
import { facebook_dialog_click } from "./facebook_dialog_click.mjs";
import { facebook_composer_ai_label_add } from "./facebook_composer_ai_label_add.mjs";
export async function facebook_composer_ai_label_on(page) {
  "$plain page";
  "Turns the AI label of the open box for a new post on, when it reads off. Whichever shape facebook shows: the switch in the box is pressed (since 2026-12-09), or the old 'AI label off' button opens its page and the switch there is turned on.";
  "★ IT ONLY PRESSES WHAT READS OFF, so it never turns an AI label that is already on back off. It does not check the result: the caller reads the state again afterwards and stops when it is not 'on'.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let state = await facebook_composer_ai_label_state(page);
  if (state !== "off") {
    return;
  }
  let pressed = await page.evaluate(
    "(function(){var ds=[].slice.call(document.querySelectorAll('[role=dialog]'));for(var k=ds.length-1;k>=0;k--){var s=[].slice.call(ds[k].querySelectorAll('[role=switch]')).find(function(x){return (x.innerText||'').trim().indexOf('Add AI label')===0&&x.getAttribute('aria-checked')==='false'});if(s){s.click();return true}}return false})()",
  );
  if (pressed) {
    await sleep(2000);
    return;
  }
  await facebook_dialog_click(page, "AI label off");
  await facebook_composer_ai_label_add(page);
}
