import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
export async function facebook_keyboard_type_lines(page, text) {
  "$plain page";
  "$plain text";
  "Types text into whatever box on page has the focus, keeping its line breaks: each break is Shift+Enter.";
  "★ A PLAIN ENTER SENDS. In a facebook comment box Enter posts what is typed so far, so a comment of several lines typed as it stands would go out as its first line alone; Shift+Enter is a line break in both the comment box and the post composer.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let lines = text.split("\n");
  let i = 0;
  while (less_than(i, lines.length)) {
    if (greater_than(i, 0)) {
      ("★ AN OPEN SUGGESTION LIST TAKES THE LINE BREAK. Typing 'gospel' made facebook offer a page called Gospel Hub, and Shift+Enter picked it: the box held 'Gospel Hub30' where the text had 'gospel', a break, '30'. So a list still showing is closed with Escape first, and only when one shows, because Escape with nothing to close may close the post box itself.");
      let open = await page.evaluate(
        "(function(){var a=document.activeElement;if(a&&a.getAttribute('aria-expanded')==='true')return true;var l=document.querySelectorAll('[role=listbox]');for(var k=0;k<l.length;k++){var r=l[k].getBoundingClientRect();if(r.width>0&&r.height>0)return true}return false})()",
      );
      if (open) {
        await page.keyboard.press("Escape");
        await new Promise(function lambda(resolve) {
          setTimeout(resolve, 500);
        });
      }
      await page.keyboard.down("Shift");
      await page.keyboard.press("Enter");
      await page.keyboard.up("Shift");
    }
    await page.keyboard.type(lines[i]);
    i = i + 1;
  }
}
