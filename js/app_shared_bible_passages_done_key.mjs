import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_passages_done_key() {
  "The word an app files on the context, beside the function that names which passages are finished in it - for the recorder, which passages have a recording. The shared choosers ask it to colour finished passages, chapters and books green; an app that files nothing has nothing finished.";
  arguments_assert(arguments, 0);
  let key = "passages_done";
  return key;
}
