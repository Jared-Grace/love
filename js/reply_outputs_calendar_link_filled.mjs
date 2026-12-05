import { arguments_assert } from "./arguments_assert.mjs";
import { messenger_calendar_link_code } from "./messenger_calendar_link_code.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { messenger_calendar_link_paragraph } from "./messenger_calendar_link_paragraph.mjs";
import { list_concat } from "./list_concat.mjs";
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
  let filled = list_concat(outputs, [paragraph]);
  return filled;
}
