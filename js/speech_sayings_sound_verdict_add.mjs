import { arguments_assert } from "./arguments_assert.mjs";
import { notes_add } from "./notes_add.mjs";
import { fn_name } from "./fn_name.mjs";
export async function speech_sayings_sound_verdict_add(
  folder_name,
  file,
  verdict,
) {
  "$plain folder_name";
  "$plain file";
  "$plain verdict";
  "Put one listener's verdict on one clip of a sayings sound page - whether the voice said the word whole - keeping every verdict already given; the page's Correct and Incorrect buttons call this through the dev server.";
  "★ THE EAR IS THE ONLY JUDGE, AND IT WAS BEING COPIED BY HAND. Measured 2026-12-08: the scavenge verdicts came back as pasted lists of clip names with 'these were scaven' typed under them. A press beside each clip files the same thing without the paste, and the next step reads it from here.";
  "It appends and never replaces: pressing again on the same clip is a second listen, and the reader takes the latest.";
  arguments_assert(arguments, 3);
  let path = await notes_add(
    fn_name("speech_sayings_sound_verdict_add"),
    folder_name,
    {
      file,
      verdict,
    },
  );
  return path;
}
