import { arguments_assert } from "./arguments_assert.mjs";
import { path_join } from "./path_join.mjs";
import { folder_web_dev } from "./folder_web_dev.mjs";
import { py_script_speech_json_report } from "./py_script_speech_json_report.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_map } from "./list_map.mjs";
import { list_join } from "./list_join.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
export async function speech_sayings_sound_items(
  items,
  folder_name,
  citation,
  voices,
  speeds,
) {
  "$plain items";
  "$plain folder_name";
  "$plain citation";
  "$plain voices";
  "$plain speeds";
  "Speaks, for each item - a word, the sentence it is said in, and its candidate phoneme spellings - the sentence once per spelling, voice and speed, into one dev sound folder, and writes one page with a play button on each, so the spellings the voice really says can be picked by ear from a phone.";
  "★ ONE PAGE FOR MANY WORDS, BECAUSE THE QUESTION IS OFTEN A RULE AND NOT A WORD. Whether every word ending in a j sound loses it on a button is answered by listening to several of them side by side, and a page per word would turn one listen into six.";
  "citation true speaks the sentence the way a word button is spoken; null voices or speeds mean the chapter reader's own.";
  arguments_assert(arguments, 5);
  let r4 = folder_web_dev();
  let folder = path_join([r4, "sound_test", folder_name]);
  let args = {
    folder,
    items,
    citation,
    voices,
    speeds,
    threads: 4,
  };
  let reported = await py_script_speech_json_report(
    fn_name("speech_word_sayings_sound"),
    args,
  );
  function row(w) {
    let r =
      '<p><button data-src="' +
      w.file +
      '">Play</button> ' +
      w.file +
      " &middot; " +
      w.phonemes +
      "</p>";
    return r;
  }
  let rows = list_map(reported.written, row);
  function sentence_of(item) {
    let r2 = "<p>&ldquo;" + item.sentence + "&rdquo;</p>";
    return r2;
  }
  let sentences = list_map(items, sentence_of);
  let joined = list_join(sentences, "\n");
  let joined2 = list_join(rows, "\n");
  let page = list_join(
    [
      "<!doctype html>",
      '<html lang="en"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<title>" + folder_name + "</title>",
      "<style>body{font:18px/1.5 system-ui,sans-serif;padding:16px}button{font:inherit;padding:8px 18px;margin-right:8px}</style>",
      "</head><body>",
      "<h1>" + folder_name + "</h1>",
      joined,
      joined2,
      "<script>var s=null;document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(s)s.pause();s=new Audio(b.getAttribute('data-src'));s.play();});</script>",
      "</body></html>",
    ],
    "\n",
  );
  let path = path_join([folder, "index.html"]);
  await file_overwrite(path, page);
  let r3 = {
    path,
    written: reported.written,
  };
  return r3;
}
