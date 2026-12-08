import { reply_choice_optional } from "./reply_choice_optional.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { reply_sequence } from "./reply_sequence.mjs";
export function reply_phrase_lord() {
  arguments_assert(arguments, 0);
  ("Saying Lord as people write it in a message: Lord, the Lord, or our Lord, each standing for the others.");
  ("★ ONLY THE WAYS REAL MESSAGES HAVE USED. 'From Lord' and 'our Lord Jesus Christ' were both written by real people; 'the Lord' is the same words with the article people most often put there. God is not one of them, because nobody has written it in this place yet.");
  let before = reply_choice_optional(["the", "our"]);
  let lord = reply_sequence([before, "lord"]);
  return lord;
}
