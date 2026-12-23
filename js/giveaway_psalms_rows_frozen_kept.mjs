import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_psalms_chapters_uploaded } from "./giveaway_psalms_chapters_uploaded.mjs";
import { giveaway_psalms_record_path } from "./giveaway_psalms_record_path.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { giveaway_passage_code_chapter_code } from "./giveaway_passage_code_chapter_code.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_map_property } from "./list_map_property.mjs";
export async function giveaway_psalms_rows_frozen_kept(rows) {
  arguments_assert(arguments, 1);
  ("$plain rows");
  ("The rows a record rewrite should write: every row of a box already given away kept exactly as it was, plus whatever the rewrite found that is new.");
  ("★ A BOX THAT HAS GONE OUT IS ANSWERED FROM THE RECORD, NOT FROM THE DISK, BECAUSE THE DISK GOES ON CHANGING AFTER THE NAMES IN IT ARE FROZEN. A picture taken out of a video's document, or a newer render of the same song sitting beside the old one, makes a fresh reading of the disk disagree with what archive.org already serves. Before this, that disagreement stopped the whole rewrite - so a change to one psalm that went out in October blocked every psalm that had not gone out yet. Kept from the record, a frozen name can neither move nor vanish, which is exactly what the freeze asks; the check after this still runs and still refuses anything that would.");
  ("A new name inside a box that has gone out is still added, because a box stays open for additions for as long as it exists. Only a name already in the record is answered from the record.");
  let chapters_uploaded = await giveaway_psalms_chapters_uploaded();
  let path = giveaway_psalms_record_path();
  let rows_before = await file_read_json(path);
  function frozen_is(row) {
    let chapter_code = giveaway_passage_code_chapter_code(row.passage_code);
    let frozen = list_includes(chapters_uploaded, chapter_code);
    return frozen;
  }
  let kept = [];
  for (let row of rows_before) {
    if (frozen_is(row)) {
      list_add(kept, row);
    }
  }
  let names_kept = list_map_property(kept, "name_published");
  let result = [];
  for (let row of kept) {
    list_add(result, row);
  }
  for (let row of rows) {
    let taken_is = list_includes(names_kept, row.name_published);
    if (not(taken_is)) {
      list_add(result, row);
    }
  }
  return result;
}
