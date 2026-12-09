import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_eng_gloss_chinese_generate_upload_path } from "./app_learn_eng_gloss_chinese_generate_upload_path.mjs";
import { firebase_storage_download_json_decompress_project_jg } from "./firebase_storage_download_json_decompress_project_jg.mjs";
export async function app_learn_eng_gloss_chinese_generate_download(
  chapter_code,
) {
  arguments_assert(arguments, 1);
  let destination_get = app_learn_eng_gloss_chinese_generate_upload_path;
  let fn = app_learn_eng_gloss_chinese_generate_download;
  let value = await firebase_storage_download_json_decompress_project_jg(
    fn,
    destination_get,
    chapter_code,
  );
  return value;
}
