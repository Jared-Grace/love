import { arguments_assert } from "./arguments_assert.mjs";
export async function catch_value_async(lambda, value) {
  "What an asking answers, or a ready-made answer of your own when it fails - for a screen that paints either way. Offered for reading only: a step that writes must not pass a failure off as an answer.";
  arguments_assert(arguments, 2);
  try {
    let r = await lambda();
    return r;
  } catch (e) {
    return value;
  }
}
