import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_screens_manifest_lessons_write } from "./app_learn_js_screens_manifest_lessons_write.mjs";
export async function app_learn_js_screens_manifest_dev_lessons_write(ids) {
  arguments_assert(arguments, 1);
  ("$plain ids");
  ("The named lessons' screens' text, crawled from the local dev build and written to one fixed file in gitignore, so their wording can be read before release. ids is one comma-joined word.");
  ("2026-12-07: the address and the file are fixed rather than handed in, so the only thing a caller chooses is which lessons - which is what lets it be allowed without asking. Not picked: allowing the neighbour that takes the address, which could be pointed at any site.");
  let url_prefix = "http://localhost:8080/dev/learn_js.html";
  let path = "/home/j/a/repos/love/gitignore/learn_js_manifest_lessons.json";
  await app_learn_js_screens_manifest_lessons_write(url_prefix, ids, path);
  return path;
}
