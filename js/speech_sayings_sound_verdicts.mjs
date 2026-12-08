import { arguments_assert } from "./arguments_assert.mjs";
import { notes_read } from "./notes_read.mjs";
import { fn_name } from "./fn_name.mjs";
import { each } from "./each.mjs";
export async function speech_sayings_sound_verdicts(folder_name) {
  "$plain folder_name";
  "The latest verdict on each clip of one sayings sound page, keyed by clip file - what the listener last pressed, Correct or Incorrect.";
  "THE LATEST WINS because a second press on one clip is a second listen, and the second listen is the one the listener meant to leave standing.";
  arguments_assert(arguments, 1);
  let notes = await notes_read(
    fn_name("speech_sayings_sound_verdict_add"),
    folder_name,
  );
  let latest = {};
  function take(note) {
    latest[note.file] = note.verdict;
  }
  each(notes, take);
  return latest;
}
