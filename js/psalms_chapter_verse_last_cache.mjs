import { arguments_assert } from "./arguments_assert.mjs";
import { invoke_cache_file } from "./invoke_cache_file.mjs";
import { psalms_chapter_verse_last } from "./psalms_chapter_verse_last.mjs";
export async function psalms_chapter_verse_last_cache(chapter_number) {
  "The number of the last verse one chapter of the Psalms has, read once and then kept on this disk.";
  "2026-11-30, at the human's asking: the gate on the giveaway record failed now and then for no fault in the record. In node there is no browser store, so the reading behind this fetched every chapter over the network on every run, and one slow or failed fetch out of a hundred and fifty failed the whole gate - which names no function, so it blocked every app from shipping. A chapter's verse count does not change, so keeping it costs a change in the text being seen one clearing late. Not picked: counting from the bible pages already on this disk, since the text in storage passed through more checks on its way up and the two were not proven to agree";
  arguments_assert(arguments, 1);
  let v = await invoke_cache_file(psalms_chapter_verse_last, [chapter_number]);
  return v;
}
