import { arguments_assert } from "./arguments_assert.mjs";
import { qa_commit_beside_heads } from "./qa_commit_beside_heads.mjs";
import { property_get } from "./property_get.mjs";
import { json_equal } from "./json_equal.mjs";
import { property_set } from "./property_set.mjs";
import { qa_record_entry_write } from "./qa_record_entry_write.mjs";
import { qa_gate_said_log_add } from "./qa_gate_said_log_add.mjs";
import { not } from "./not.mjs";
export async function qa_commit_kept_file(named, kept, path, before) {
  "$plain named";
  "$plain kept";
  "$plain path";
  "$plain before";
  arguments_assert(arguments, 4);
  ("Writes a judged answer into the record under the commit it is about, together with which commit every neighbouring repo was standing on while it was worked out - and declines to write it at all when a neighbour could not say, or moved while the gates were being asked.");
  ("Two different runs arrive here with an answer in hand. One was asked to judge a commit; the other is the whole-repo run somebody types before committing, which freezes a copy and asks it the very same questions and until now threw the answer away. What must not be written twice is this - stamping the neighbours onto the answer and deciding whether it may be filed - because an answer filed without them is filed under a name that does not identify what was looked at, and a second copy of this reading is a second place for that to come back.");
  ("A neighbour that cannot say which contents it holds - one with work nobody has committed, or one that is not a repository at all - leaves the run unfileable, and it is not filed. The answer is still handed back to whoever asked for it; what does not happen is it being written down for everybody else under a name that is only part of its own question. Having no answer in the record costs the next asker one run; a wrongly named one costs every asker after that a wrong answer, silently.");
  ("Where the neighbours stood is asked twice, once before the gates and once here, and the two must agree. Judging takes about a quarter of an hour and ten of us are committing throughout it, so a neighbour read only at the end names contents that were not there when the sweeps walked it - which is the same wrong answer as naming no neighbour at all, wearing a name that looks right.");
  let beside = await qa_commit_beside_heads();
  let heads = property_get(beside, "heads");
  let keyable = property_get(beside, "keyable");
  let silent = property_get(beside, "silent");
  let still = json_equal(before, heads);
  let fileable = keyable && still;
  ("Only this run's own commit is written, as its own file, so nothing else in the record is ever this run's to write - and two runs finishing together can no longer overwrite each other.");
  if (fileable) {
    property_set(kept, "beside", heads);
    await qa_record_entry_write(path, named, kept);
    await qa_gate_said_log_add(named, kept);
  }
  let r = {
    filed: fileable,
    moved: not(still),
    silent,
  };
  return r;
}
