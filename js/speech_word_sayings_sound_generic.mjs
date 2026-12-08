import { arguments_assert } from "./arguments_assert.mjs";
import { path_join } from "./path_join.mjs";
import { folder_web_dev } from "./folder_web_dev.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { py_script_speech_json_report } from "./py_script_speech_json_report.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_map } from "./list_map.mjs";
import { list_join } from "./list_join.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
export async function speech_word_sayings_sound_generic(
  word,
  sentence,
  sayings,
  citation,
  voices,
  speeds,
) {
  "$plain word";
  "$plain sentence";
  "$plain sayings";
  "$plain citation";
  "$plain voices";
  "$plain speeds";
  "Speaks one sentence once per candidate phoneme spelling of one word in it - per voice and per speed asked for - into the dev sound folder, and writes a page with a play button on each, so the spelling the voice really says can be picked by ear from a phone.";
  "★ THE PHONEMES BEING RIGHT DOES NOT MEAN THE SOUND IS. The voice can swallow part of a correct phoneme string - an unstressed last consonant most of all, and most of all when the word stands alone with nothing after it - so the candidates are told apart by ear, never by their strings.";
  "★ A LONE WORD AND A WORD IN A VERSE ARE DIFFERENT RECORDINGS AND CAN FAIL APART. Measured 2026-12-08: verse 15 of Psalm 59 said 'scavenge' whole, while the word button said 'scaven'. citation true speaks the sentence the way a word button is spoken; null voices or speeds mean the chapter reader's own.";
  "The word is the spelling the sentence writes it with, because that is the only spelling the reader looks it up under. The sayings are comma-joined phoneme strings; the first is usually what the reading says now, so the page shows the fault beside its candidate fixes.";
  arguments_assert(arguments, 6);
  let folder_name = citation ? word + "_alone" : word;
  let r3 = folder_web_dev();
  let folder = path_join([r3, "sound_test", folder_name]);
  let args = {
    folder,
    word,
    sentence,
    citation,
    voices,
    speeds,
    threads: 4,
    sayings: text_split_comma(sayings),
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
  let joined = list_join(rows, "\n");
  let page = list_join(
    [
      "<!doctype html>",
      '<html lang="en"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<title>" + word + "</title>",
      "<style>body{font:18px/1.5 system-ui,sans-serif;padding:16px}button{font:inherit;padding:8px 18px;margin-right:8px}</style>",
      "</head><body>",
      "<h1>" + word + "</h1>",
      "<p>&ldquo;" + sentence + "&rdquo;</p>",
      joined,
      "<script>var s=null;document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(s)s.pause();s=new Audio(b.getAttribute('data-src'));s.play();});</script>",
      "</body></html>",
    ],
    "\n",
  );
  let path = path_join([folder, "index.html"]);
  await file_overwrite(path, page);
  let r2 = {
    path,
    written: reported.written,
  };
  return r2;
}
