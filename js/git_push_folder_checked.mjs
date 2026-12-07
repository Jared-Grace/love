import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { git_folder_love } from "./git_folder_love.mjs";
import { git_push_folder_now } from "./git_push_folder_now.mjs";
import { user_data_path_folder } from "./user_data_path_folder.mjs";
import { data_property_get_generic } from "./data_property_get_generic.mjs";
import { git_folder_run } from "./git_folder_run.mjs";
import { git_diff_private_names_found } from "./git_diff_private_names_found.mjs";
import { log } from "./log.mjs";
import { data_set } from "./data_set.mjs";
import { lambda_get } from "./lambda_get.mjs";
export async function git_push_folder_checked(folder) {
  "$plain folder";
  "Pushes a folder, except that the public repository is first read for the names of people this machine talks to on Messenger in every line added since its last push, and is not pushed while any is there. Answers whether it pushed, and what was found when it did not.";
  "★ THE PUSH IS WHERE A NAME BECOMES PUBLIC, SO THE CHECK SITS THERE (human, 2026-12-06: \"what can be done so that personal information isn't committed to public again?\"). A commit stays on this machine and is mended by the next commit; a push reaches the internet within minutes, where only a history rewrite mends it. The full gate runs every half hour or more, too late for a push every five minutes.";
  "★ ONLY THE PUBLIC REPOSITORY IS HELD: the others are private on purpose and hold names they are meant to (the memory notes, the private data), so holding them would stop every one of their pushes for nothing.";
  "★ A HELD PUSH SAYS SO IN THE LOG EVERY TIME IT TRIES, so a block cannot sit unnoticed: the folder stays unpushed, which is safe, and the log names the file and the person's place on the private list - never the name.";
  "Where the last check stopped is kept beside the push time, as the commit that was pushed; the first run, with none kept, starts from the newest commit the remote is known to hold.";
  arguments_assert(arguments, 1);
  let love = await git_folder_love();
  if (not_equal(folder, love)) {
    await git_push_folder_now(folder);
    let r2 = {
      pushed: true,
    };
    return r2;
  }
  let joined = user_data_path_folder(folder);
  let property_name = "git_push_names_checked";
  let kept = await data_property_get_generic(joined, property_name);
  let since = kept || "origin/main";
  let v = await git_folder_run(folder, ["rev-parse", "HEAD"]);
  let head = String(v).trim();
  let checked = await git_diff_private_names_found(folder, since);
  ("★ ONE RARE WORD OF A NAME IS LOGGED, NOT HELD (2026-12-06): over six weeks it fired 560 times, on dictionaries, Bible chapters and lists of names, so holding on it would stop nearly every push. A conversation number or a rare whole name holds; a single word is written to the log for a person to read.");
  function holds(f) {
    let r = not_equal(f.kind, "rare name word");
    return r;
  }
  let holding = checked.found.filter(holds);
  function word_only(f) {
    let r = equal(f.kind, "rare name word");
    return r;
  }
  let words_only = checked.found.filter(word_only);
  if (greater_than(words_only.length, 0)) {
    log(git_push_folder_checked.name, {
      noted:
        "a rare word of a name on the private Messenger list is in lines added since the last push; not held",
      found: words_only,
    });
  }
  if (greater_than(holding.length, 0)) {
    log(git_push_folder_checked.name, {
      held: "a name of somebody on the private Messenger list is in lines added since the last push",
      found: holding,
    });
    let r3 = {
      pushed: false,
      found: holding,
    };
    return r3;
  }
  await git_push_folder_now(folder);
  let lambda$previous = lambda_get(head);
  await data_set(lambda$previous, property_name, joined);
  let r4 = {
    pushed: true,
  };
  return r4;
}
