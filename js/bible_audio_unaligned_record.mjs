import { arguments_assert } from "./arguments_assert.mjs";
import { bible_audio_unaligned_chapters } from "./bible_audio_unaligned_chapters.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_join_comma } from "./list_join_comma.mjs";
import { ebible_text_to_speech_chapters } from "./ebible_text_to_speech_chapters.mjs";
export async function bible_audio_unaligned_record(bible_folder) {
  "$plain bible_folder";
  "Records again every chapter of a bible whose sound is not cut by verse, so each of its pieces then says which verses it holds and any passage of it can be cut out whole.";
  "★ IT ASKS WHICH CHAPTERS RIGHT BEFORE IT SPEAKS THEM, so a run stopped part way is finished by running it again, and a run after the work is done speaks nothing.";
  "★ AN EMPTY ANSWER DOES NOT WAKE THE ENGINE, which costs a third of a gigabyte read off disk to say nothing.";
  arguments_assert(arguments, 1);
  let chapters = await bible_audio_unaligned_chapters(bible_folder);
  let none = list_empty_is(chapters);
  if (none) {
    let nothing = {
      chapters,
      recorded: false,
      spoken: null,
    };
    return nothing;
  }
  let codes = list_join_comma(chapters);
  let spoken = await ebible_text_to_speech_chapters(bible_folder, codes);
  let done = {
    chapters,
    recorded: true,
    spoken,
  };
  return done;
}
