import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { messenger_since_mine_file } from "./messenger_since_mine_file.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { reply_rules_whole_remembered } from "./reply_rules_whole_remembered.mjs";
import { reply_attempt_with_codes } from "./reply_attempt_with_codes.mjs";
import { property_get } from "./property_get.mjs";
import { list_includes } from "./list_includes.mjs";
import { messenger_calendar_link_code } from "./messenger_calendar_link_code.mjs";
import { messenger_calendar_link_or_null } from "./messenger_calendar_link_or_null.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { reply_outputs_calendar_link_filled } from "./reply_outputs_calendar_link_filled.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { object_property_names } from "./object_property_names.mjs";
export async function messenger_since_mine_draft(id) {
  "$plain id";
  "Drafts a reply to what conversation number id said since your last message, with the same reply rules the message app answers by, and keeps it in that conversation's private file as reply_draft. It sends nothing and never writes the reply that gets sent - that one is yours to finalize.";
  "★ THE MESSAGES ARE READ AS ONE: a person who sent three lines in a row is answered once, the way the message app reads one message.";
  let file = messenger_since_mine_file(id);
  let saved = await file_read_json(file);
  function lambda(m) {
    let r2 = m.text;
    return r2;
  }
  let message = saved.messages.map(lambda).join("\n");
  ('★ EVERY PART HANDLED, OR NO DRAFT (human, 2026-12-05: "each part of his message needs to have handling - the reply generator should reject if unrecognized part"). The rules here never skip a part they do not know, so a message with one answers nothing; the attempt is still kept, so an older draft cannot stand in for it, and the answer says it was refused.');
  let rules = await reply_rules_whole_remembered();
  let start = property_get(rules, "start");
  let coded = await reply_attempt_with_codes(message, start);
  ("★ A REPLY THAT ASKS FOR THEIR BOOKING LINK IS DRAFTED WITH IT, OR NOT AT ALL. The link is read, never made here: making one writes to the live calendar, which is ",
    fn_name("calendar_invite_messenger_chat"),
    "'s job. The same link is used every time, so asking for a call again gets the link they already have.");
  let codes = property_get(coded, "codes");
  let item = messenger_calendar_link_code();
  let link_wanted = list_includes(codes, item);
  let link = await messenger_calendar_link_or_null(id);
  let link_missing = link_wanted && equal(link, null);
  let outputs2 = property_get(coded, "outputs");
  let outputs =
    link_wanted && not(link_missing)
      ? reply_outputs_calendar_link_filled(outputs2, codes, link)
      : property_get(coded, "outputs");
  let answered = property_get(coded, "answered") && not(link_missing);
  let broke = property_get(coded, "broke");
  let attempt = {
    answered,
    broke,
    outputs: answered ? outputs : [],
  };
  saved.reply_draft = attempt;
  await file_overwrite_json(file, saved);
  let reason = broke
    ? "the reply rules broke reading it"
    : link_missing
      ? text_combine_multiple([
          "the reply gives their booking link and none is made yet - run ",
          fn_name("calendar_invite_messenger_chat"),
          " first",
        ])
      : answered
        ? null
        : "a part of the message matches no reply rule";
  let r = {
    ok: answered,
    reason,
    file,
    count: saved.messages.length,
    keys: object_property_names(attempt),
  };
  return r;
}
