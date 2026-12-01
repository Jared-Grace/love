import { arguments_assert } from "./arguments_assert.mjs";
import { text_combine } from "./text_combine.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { list_any } from "./list_any.mjs";
export function app_shared_bible_chapter_started_is(chapter_code, names) {
  "$plain chapter_code";
  "Whether any finished passage is named in this chapter - asked without a download, from the names alone, so a chapter nobody has started is known to be unfinished for free.";
  arguments_assert(arguments, 2);
  let prefix = text_combine(chapter_code, "/");
  function started(name) {
    let s = text_starts_with(name, prefix);
    return s;
  }
  let any = list_any(names, started);
  return any;
}
