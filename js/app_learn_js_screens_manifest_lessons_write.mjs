import { app_learn_js_screens_seed_script } from "./app_learn_js_screens_seed_script.mjs";
import { app_learn_js_screens_crawl_lesson } from "./app_learn_js_screens_crawl_lesson.mjs";
import { each_async } from "./each_async.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
import { app_learn_js_screens_manifest_records_write } from "./app_learn_js_screens_manifest_records_write.mjs";
import { list_size } from "./list_size.mjs";
export async function app_learn_js_screens_manifest_lessons_write(
  url_prefix,
  ids,
  path,
) {
  "$plain url_prefix";
  "$plain ids";
  "$plain path";
  "Crawl only the named lessons - ids is one comma-joined word - and write their screens' text manifest to path, the same entries the whole crawl writes. For reading a batch of new lessons before release without waiting on every lesson there is.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let records = [];
  async function on_page(page) {
    let seed_script = app_learn_js_screens_seed_script();
    await page.addInitScript(seed_script);
    await page.goto(url_prefix);
    async function crawl_one(id) {
      await app_learn_js_screens_crawl_lesson(page, url_prefix, id, records);
    }
    let list = text_split_comma(ids);
    await each_async(list, crawl_one);
  }
  await playwright_test_blank(on_page);
  await app_learn_js_screens_manifest_records_write(records, path);
  let screens = list_size(records);
  let result = {
    screens,
    path,
  };
  return result;
}
