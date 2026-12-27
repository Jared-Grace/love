import { ebible_chapter_code_pad } from "./ebible_chapter_code_pad.mjs";
import { giveaway_chapter_identifier } from "./giveaway_chapter_identifier.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_psalms_chapter_upload_plan } from "./giveaway_psalms_chapter_upload_plan.mjs";
import { giveaway_archive_item_read_or_null } from "./giveaway_archive_item_read_or_null.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_words_missing } from "./list_words_missing.mjs";
import { file_read_buffer } from "./file_read_buffer.mjs";
import { giveaway_archive_file_put_parts } from "./giveaway_archive_file_put_parts.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
export async function giveaway_psalms_chapter_file_missing_send_parts(
  chapter,
  folder_media,
) {
  arguments_assert(arguments, 2);
  ("$plain chapter");
  ("$plain folder_media");
  ("Sends ONE file that a psalm's box on archive.org is missing, in pieces, and answers what happened - the test that sending in pieces works before anything bigger leans on it.");
  ("It picks the biggest missing file, because a file of one piece would not test the joining at all. It sends only a file the box does not hold, so nothing public is written over.");
  let chapter_code = ebible_chapter_code_pad("PSA", chapter);
  let identifier = giveaway_chapter_identifier(chapter_code);
  let live = await giveaway_archive_item_read_or_null(identifier);
  let plan = await giveaway_psalms_chapter_upload_plan(chapter, folder_media);
  let enabled = not_equal(live, null);
  true_is_assert_json(enabled, {
    identifier: plan.identifier,
    hint: "archive.org would not say what this box holds, so nothing was sent",
  });
  let held = live.files ?? [];
  let names_held = list_map_property(held, "name");
  let names_wanted = list_map_property(plan.files, "path_in_item");
  let missing = list_words_missing(names_wanted, names_held);
  let chosen = null;
  for (let file of plan.files) {
    if (
      missing.includes(file.path_in_item) &&
      not_equal(file.path_on_disk, null) &&
      not_equal(file.size, null)
    ) {
      if (equal(chosen, null) || greater_than(file.size, chosen.size)) {
        chosen = file;
      }
    }
  }
  let enabled2 = not_equal(chosen, null);
  true_is_assert_json(enabled2, {
    identifier: plan.identifier,
    missing: missing,
    hint: "this box is missing no file that sits on disk",
  });
  let body = await file_read_buffer(chosen.path_on_disk);
  let r = await giveaway_archive_file_put_parts(
    plan.identifier,
    chosen.path_in_item,
    body,
    {},
  );
  let done = {
    identifier: plan.identifier,
    size: chosen.size,
    missing_before: missing.length,
    sent: r,
  };
  return done;
}
