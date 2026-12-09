import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { error } from "./error.mjs";
import { file_read } from "./file_read.mjs";
import { ardour_session_tick_seconds } from "./ardour_session_tick_seconds.mjs";
import { multiply } from "./multiply.mjs";
export async function lyric_video_song_quarter_seconds(document, name) {
  "$plain name";
  "How long one quarter note lasts in a song, in seconds, read off the tempo of the Ardour session its timing document names - the length every move or hold of a word by hand is measured in.";
  "A document that names no Ardour session has no tempo to measure a note by, and is refused rather than guessed at. The name is only for saying which song that was.";
  arguments_assert(arguments, 2);
  let ardour = document.ardour;
  if (equal(ardour, undefined)) {
    error(
      "this song's document names no Ardour session, so there is no tempo to measure a note by: " +
        name,
    );
  }
  let text = await file_read(ardour.session);
  let tick_seconds = ardour_session_tick_seconds(text);
  let quarter_seconds = multiply(tick_seconds, 1920);
  return quarter_seconds;
}
