import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { reply_messages_inner } from "./reply_messages_inner.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { reply_property_codes } from "./reply_property_codes.mjs";
export async function reply_attempt_with_codes(message, start) {
  arguments_assert(arguments, 2);
  ("What the reply rules make of one message, as ",
    fn_name("reply_attempt"),
    " tells it, together with the code words the rules kept for whoever sends the reply - such as the note that a person's own booking link belongs after it.");
  ("★ THE CODE WORDS ARE NOT WORDS TO SAY. They stand for things only the sender can make, so a caller that only shows or compares the words asks ",
    fn_name("reply_attempt"),
    ", which leaves them out.");
  async function lambda() {
    let inner = await reply_messages_inner(message, start);
    return inner;
  }
  let result = await catch_null_async(lambda);
  let broke = null_is(result);
  if (broke) {
    let thrown = {
      answered: false,
      broke: true,
      outputs: [],
      codes: [],
    };
    return thrown;
  }
  let answered = property_get(result, "matches");
  let outputs = answered ? property_get(result, "outputs") : [];
  let property_name = reply_property_codes();
  let codes = answered ? property_get(result, property_name) : [];
  let attempt = {
    answered: answered,
    broke: false,
    outputs: outputs,
    codes: codes,
  };
  return attempt;
}
