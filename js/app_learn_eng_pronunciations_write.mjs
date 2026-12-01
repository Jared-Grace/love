import { arguments_assert } from "./arguments_assert.mjs";
import { local_function_folder } from "./local_function_folder.mjs";
import { app_learn_eng_gloss_urdu_words_sound } from "./app_learn_eng_gloss_urdu_words_sound.mjs";
import { list_first } from "./list_first.mjs";
import { gloss_word_sound_voices } from "./gloss_word_sound_voices.mjs";
import { folder_read } from "./folder_read.mjs";
import { path_join } from "./path_join.mjs";
import { text_suffix_without } from "./text_suffix_without.mjs";
import { list_map } from "./list_map.mjs";
import { py_script_speech_json_report } from "./py_script_speech_json_report.mjs";
import { fn_name } from "./fn_name.mjs";
import { property_get } from "./property_get.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
import { web_assets_folder_join } from "./web_assets_folder_join.mjs";
import { web_assets_upload } from "./web_assets_upload.mjs";
import { web_assets_url } from "./web_assets_url.mjs";
export async function app_learn_eng_pronunciations_write() {
  "Writes, and sends up for anyone to fetch, how every English word learn_eng can play aloud is said and which source each sound came from.";
  "★ THE WORDS ARE THE RECORDINGS THAT EXIST, NOT A WORD LIST. A tapped word plays its recording, so the recorded files are the whole of what a reader can hear; one voice's folder names them all, because every word is recorded in every voice.";
  "★ THE OUTSIDE SOURCES' NOTICES GO IN THE FILE. misaki, BibleVox and CMUdict are each free to share on condition that their notice travels with copies, and a file fetched alone has nothing beside it to carry them.";
  "Re-run after changing how a word is said; the file is rebuilt whole from what the recorder reads now.";
  arguments_assert(arguments, 0);
  let folder = local_function_folder(app_learn_eng_gloss_urdu_words_sound);
  let list = gloss_word_sound_voices();
  let voice = list_first(list);
  let path_folder = path_join([folder, voice]);
  let names = await folder_read(path_folder);
  function key_of(name) {
    let key = text_suffix_without(name, ".mp3");
    return key;
  }
  let keys = list_map(names, key_of);
  let reported = await py_script_speech_json_report(
    fn_name("english_words_pronunciations"),
    {
      keys,
    },
  );
  let text = property_get(reported, "text");
  let path = "app/learn_eng/pronunciations.json";
  let file_path = web_assets_folder_join(path);
  await file_overwrite(file_path, text);
  await web_assets_upload(path);
  let r = {
    count: property_get(reported, "count"),
    by_source: property_get(reported, "by_source"),
    url: web_assets_url(path),
  };
  return r;
}
