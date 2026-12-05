import { arguments_assert } from "./arguments_assert.mjs";
import { functions_closure_source_hash } from "./functions_closure_source_hash.mjs";
import { fn_name } from "./fn_name.mjs";
import { messenger_reply_choices_whole } from "./messenger_reply_choices_whole.mjs";
export async function reply_rules_whole_remembered() {
  arguments_assert(arguments, 0);
  ("The reply rules that refuse any message with a part they do not know, ready to read many messages, with the word for the code they were built by - so their answers are kept apart from the message app's, which skip such parts.");
  ("★ THE KEY NAMES THESE RULES, NOT THE MESSAGE APP'S. Kept under the same word, an answer that skipped a part would be handed back here as if every part were read.");
  ("Old answers are not taken away here: the message app's rules take away every folder but their own, these included, so nothing piles up.");
  let code_hash = await functions_closure_source_hash([
    fn_name("reply_attempt"),
    fn_name("messenger_reply_choices_whole"),
  ]);
  let start = messenger_reply_choices_whole();
  let rules = {
    code_hash,
    start,
  };
  return rules;
}
