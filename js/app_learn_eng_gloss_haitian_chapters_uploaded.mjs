import { arguments_assert } from "./arguments_assert.mjs";
import { gloss_upload_namespace_en_learn_bible_haitian } from "./gloss_upload_namespace_en_learn_bible_haitian.mjs";
import { app_shared_gloss_chapters_uploaded_generic } from "./app_shared_gloss_chapters_uploaded_generic.mjs";
export async function app_learn_eng_gloss_haitian_chapters_uploaded() {
  arguments_assert(arguments, 0);
  let cache_fn = app_learn_eng_gloss_haitian_chapters_uploaded;
  let namespace_fn = gloss_upload_namespace_en_learn_bible_haitian;
  let value = await app_shared_gloss_chapters_uploaded_generic(
    cache_fn,
    namespace_fn,
  );
  return value;
}
