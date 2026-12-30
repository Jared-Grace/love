import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { functions_auto_pending_changed_repair } from "./functions_auto_pending_changed_repair.mjs";
import { git_folder_files_changed_since } from "./git_folder_files_changed_since.mjs";
import { git_folder_love } from "./git_folder_love.mjs";
import { ai_finish_commit } from "./ai_finish_commit.mjs";
import { text_empty_not_is } from "./text_empty_not_is.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { property_get } from "./property_get.mjs";
import { not } from "./not.mjs";
export async function ai_finish_baseline_command_args(
  baseline,
  f_name,
  args_comma,
) {
  "The end of a piece of work, asked for once: settle the files being edited, say what landed underneath you, and commit. Name the commit you started from, or give nothing for that; name the command that made the change, or give nothing and it is filed as hand-made.";
  "These steps are what everybody does after every task, in this order, every time. Asked separately each is a turn of a conversation, and a turn does not cost what it prints - it costs sending everything said so far all over again.";
  ("The whole-repo question is deliberately not asked here. It used to be, and with several of us finishing small pieces of work each one stood in line for a run of half an hour or more, mostly to be told about gates that were red already. One shared run answers for everybody: ",
    fn_name("qa_commit_named_auto"),
    " judges the newest commit whenever the machine has room, and ",
    fn_name("qa_commit_named_red_report"),
    " reads back what it found. Whoever finishes runs only the gates near what they changed.");
  "What landed underneath you is read before the commit and only reported, never judged. Whether a neighbour's change breaks yours is a question about what you read to make your decision, and nothing here knows that - so it hands over the files and stops. It is read before rather than after so that it is about the span you actually worked in.";
  "The pass that settles files being edited is the one thing that does stop everything. A file it could not settle is one it found half written, and committing it would put a broken file under somebody's name.";
  arguments_assert(arguments, 3);
  let repair = await functions_auto_pending_changed_repair();
  let repaired = property_get(repair, "repaired");
  let remaining = property_get(repair, "remaining");
  let settled = list_empty_is(remaining);
  if (not(settled)) {
    let unsettled = {
      ok: false,
      stopped_at: functions_auto_pending_changed_repair.name,
      repaired,
      remaining,
      peers: null,
      committed: null,
    };
    return unsettled;
  }
  let peers = null;
  let noted = text_empty_not_is(baseline);
  if (noted) {
    let folder = await git_folder_love();
    peers = await git_folder_files_changed_since(folder, baseline);
  }
  let committed = await ai_finish_commit(f_name, args_comma);
  let r = {
    ok: true,
    stopped_at: "",
    repaired,
    remaining,
    peers,
    committed,
  };
  return r;
}
