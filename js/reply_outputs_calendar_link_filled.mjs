import { arguments_assert } from "./arguments_assert.mjs";
import { messenger_calendar_link_code } from "./messenger_calendar_link_code.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { messenger_calendar_link_paragraph } from "./messenger_calendar_link_paragraph.mjs";
import { prayer_start } from "./prayer_start.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { list_concat } from "./list_concat.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { list_insert } from "./list_insert.mjs";
export function reply_outputs_calendar_link_filled(outputs, codes, link) {
  arguments_assert(arguments, 3);
  ("A reply's paragraphs, with the paragraph handing over link added last when the rules kept the code word for a booking link. Other code words are left as they were.");
  ("★ ONE FILLING FOR BOTH THE REVIEW PAGE AND THE MESSENGER DRAFT. The page fills it with a stand-in and the draft with the person's real link, so what is approved is the reply that is sent.");
  let code = messenger_calendar_link_code();
  let wanted = list_includes(codes, code);
  if (not(wanted)) {
    return outputs;
  }
  let paragraph = messenger_calendar_link_paragraph(link);
  ("★ THE LINK GOES BEFORE THE CLOSING PRAYER, NOT AFTER IT (human, 2026-12-06, choosing the link straight after the call line). The prayer ends a reply, and the link belongs with the line that offers the call; with no prayer it goes last.");
  let start = prayer_start();
  function prayer_is(output) {
    let r = text_starts_with(output, start);
    return r;
  }
  let at = outputs.findIndex(prayer_is);
  let filled = list_concat(outputs, []);
  if (equal(at, -1)) {
    list_add(filled, paragraph);
    return filled;
  }
  list_insert(filled, at, paragraph);
  return filled;
}
