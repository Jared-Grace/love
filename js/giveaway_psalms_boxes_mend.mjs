import { error_text_with_causes } from "./error_text_with_causes.mjs";
import { giveaway_psalms_boxes_whole_known } from "./giveaway_psalms_boxes_whole_known.mjs";
import { giveaway_psalms_boxes_whole_report_skip } from "./giveaway_psalms_boxes_whole_report_skip.mjs";
import { giveaway_psalms_boxes_whole_known_add } from "./giveaway_psalms_boxes_whole_known_add.mjs";
import { giveaway_archive_file_put_parts } from "./giveaway_archive_file_put_parts.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { giveaway_psalms_chapter_upload_plan } from "./giveaway_psalms_chapter_upload_plan.mjs";
import { list_includes } from "./list_includes.mjs";
import { null_is } from "./null_is.mjs";
import { file_read_buffer } from "./file_read_buffer.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { list_size } from "./list_size.mjs";
import { giveaway_psalms_chapter_page_refresh } from "./giveaway_psalms_chapter_page_refresh.mjs";
export async function giveaway_psalms_boxes_mend(folder_media) {
  arguments_assert(arguments, 1);
  ("$plain folder_media");
  ("Finds every psalm's box that the place holding it says is short a file, sends exactly the files it is short, brings its page back in step, and then asks again to show what that changed.");
  ("★ THIS SENDS ONLY WHAT IS MISSING, WHICH IS THE WHOLE REASON IT EXISTS RATHER THAN A SECOND RUN OF THE SENDER. The whole-box sender stops dead on the first file that will not go, so a box can be left holding thirty-five of its files with the rest never sent. Running that sender again would send all thirty-five a second time, and sending a file that is already public again is not free: the host puts the box in a queue for a person to look at, and every later send to that same box waits behind it. So the box is asked what it already holds, and only the gap is sent. Nothing public is written over, so nothing waits for anybody.");
  ("★ IT FINDS ITS OWN WORK AND IS HANDED NO LIST OF CHAPTERS, BECAUSE A LIST TYPED BY A CALLER CAN ONLY EVER BE OUT OF DATE. The report next door already asks every box that this disk has written down as gone out what it really holds, and already tells a box that is short apart from a box that is merely still being filed. Asking it is the one way this and that report cannot disagree about which boxes are broken. It also means the command can simply be run again after a bad night with no argument changed and no reading done first.");
  ("★ A BOX STILL BEING FILED IS LEFT ALONE, NOT MENDED. The host takes files at once and writes them into the box afterwards, so a box that was sent ten minutes ago is honestly short and will mend itself. Sending its files again would turn a few minutes of waiting into a queue behind a person's review. Only the boxes the report calls short - which is to say, short and no longer filing - are touched.");
  ("★ ONE BOX GOING WRONG MUST NOT COST THE REST, SO EACH ONE IS CAUGHT ON ITS OWN. The whole point of this command is being run on the morning after a run that broke, and the fault that breaks it is usually a reach that comes and goes - which means the box it stops on is rarely the last one. A walk that gave up on the first failure would mend one box out of four and look exactly like a walk that mended everything. What went wrong travels out per box instead, with the count of files that did get in, so a second run has somewhere to start.");
  ("★ THE PAGE IS BROUGHT BACK IN STEP AFTER THE FILES, AND THAT IS NOT OPTIONAL TIDYING. A box whose very first file never went has no page at all - no title, no description, no licence - because those words travel with the first file the sender gets in. Mending only the files would leave a public box full of recordings and nameless. The page mender is asked rather than the words being written here, so a word added in one place reaches a mended box and a new box alike. It is safe to ask for a box whose page is already right, since it writes every word in one ask and says the same thing twice at worst.");
  ("★ THE SECOND ASKING IS THE PROOF, AND IT IS EXPECTED TO SAY FILING RATHER THAN WHOLE. A command that mends and then claims success on its own say-so has no way of being wrong. Asking the place again is the only honest answer. A box mended a moment ago is still being written into, so it comes back counted as filing - that is the right answer and not a half-failure, and a box that comes back short after this ran is a real one to look at.");
  ("★ A BOX HOLDING NOTHING AT ALL IS NAMED AND LEFT, BECAUSE SENDING THE WHOLE OF ONE IS NOT MENDING A GAP. The place answers about a box that was never made exactly as it answers about a box with no files in it, so a box whose very first file never went arrives here reported short of every file it was meant to hold. Treating that as a gap would make this command quietly send a whole box - forty-odd files and hundreds of megabytes - which is a new giving-away rather than the finishing of one, and is the sender's job and nobody else's. The difference matters most where the two answers could come apart: if the place ever said nothing about a box that does in fact hold files, mending the gap would send every public file in it again and put the box behind a person's review. Naming it and leaving it cannot be wrong in either case.");
  ("A box left this way is handed back under its own heading rather than counted among the failures, because nothing failed - the work is simply the sender's, run for that one chapter, and the page it writes comes with its first file.");
  ("★ A BOX ALREADY SEEN WHOLE IS NOT ASKED ABOUT AGAIN. Asking every box costs an hour or two on a weak connection, and almost all of them are whole and stay whole, so the ones seen whole are written down and skipped. Deleting the written list makes the next run ask about every box again.");
  let known_whole = await giveaway_psalms_boxes_whole_known();
  let before = await giveaway_psalms_boxes_whole_report_skip(
    folder_media,
    known_whole,
  );
  await giveaway_psalms_boxes_whole_known_add(before.whole);
  let mended = [];
  let failed = [];
  let whole_box = [];
  let gappy = [];
  for (let row of before.short) {
    let empty_is = equal(row.held, 0);
    if (empty_is) {
      list_add(whole_box, {
        chapter: row.chapter,
        identifier: row.identifier,
        wanted: row.wanted,
        why: "the place says this box holds nothing, so the whole of it has still to go out - that is the sender's work and not a gap to mend",
      });
    } else {
      list_add(gappy, row);
    }
  }
  for (let row of gappy) {
    let names = list_map_property(row.sizes_off, "path_in_item");
    for (let name of row.missing) {
      list_add(names, name);
    }
    let sent = [];
    let threw_why = null;
    try {
      let plan = await giveaway_psalms_chapter_upload_plan(
        row.chapter,
        folder_media,
      );
      for (let file of plan.files) {
        let wanted_is = list_includes(names, file.path_in_item);
        if (wanted_is) {
          let made_is = null_is(file.path_on_disk);
          let body = made_is
            ? file.text
            : await file_read_buffer(file.path_on_disk);
          let r = await giveaway_archive_file_put_parts(
            plan.identifier,
            file.path_in_item,
            body,
            {},
          );
          true_is_assert_json(r.ok, {
            identifier: plan.identifier,
            path_in_item: file.path_in_item,
            status: r.status,
            tried: r.tried,
            threw_why: r.threw_why,
            sent_already: list_size(sent),
            hint: "this file did not go in, so the rest of this box was left for a later run - a number says the host refused it, and a reason says the host was never reached",
          });
          list_add(sent, file.path_in_item);
        }
      }
      await giveaway_psalms_chapter_page_refresh(row.chapter, folder_media);
    } catch (e) {
      threw_why = error_text_with_causes(e) + " @ " + (e.stack ?? "");
    }
    let well_is = null_is(threw_why);
    let row_done = {
      chapter: row.chapter,
      identifier: row.identifier,
      wanted: list_size(names),
      sent: list_size(sent),
    };
    if (well_is) {
      list_add(mended, row_done);
    } else {
      list_add(failed, {
        chapter: row.chapter,
        identifier: row.identifier,
        wanted: list_size(names),
        sent: list_size(sent),
        why: threw_why,
      });
    }
  }
  let known_whole_after = await giveaway_psalms_boxes_whole_known();
  let after = await giveaway_psalms_boxes_whole_report_skip(
    folder_media,
    known_whole_after,
  );
  let known_whole_now = await giveaway_psalms_boxes_whole_known_add(
    after.whole,
  );
  let done = {
    short_before: before.short_count,
    mended_count: list_size(mended),
    failed_count: list_size(failed),
    whole_box_count: list_size(whole_box),
    whole_box: whole_box,
    short_after: after.short_count,
    filing_after: after.filing_count,
    unanswered_after: after.unanswered_count,
    mended: mended,
    failed: failed,
    short: after.short,
    whole_known_count: list_size(known_whole_now),
  };
  return done;
}
