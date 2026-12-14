import { app_shared_bible_home_generic } from "./app_shared_bible_home_generic.mjs";
import { noop } from "./noop.mjs";
import { app_bible } from "./app_bible.mjs";
import { app_shared_bible_title_verse_set } from "./app_shared_bible_title_verse_set.mjs";
export async function app_bible_home(context) {
  "verse mode: single verse with the sub-screen navigation framework; the first noop is the g-only passage hook and the second is the bar decorator, which this app asks for nothing extra in";
  "the true at the end says this app has a whole-chapter reader, so the verse view offers the way into it. it is the only one of the four bible apps that does";
  "no way into the picture Bible stands under the verse: the human asked that this app not offer one as a button";
  let v = await app_shared_bible_home_generic(
    context,
    noop,
    noop,
    app_bible,
    true,
  );
  await app_shared_bible_title_verse_set(v);
}
