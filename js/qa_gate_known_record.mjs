import { arguments_assert } from "./arguments_assert.mjs";
import { qa_gate_known_record_refused } from "./qa_gate_known_record_refused.mjs";
import { list_includes } from "./list_includes.mjs";
import { not_assert_json } from "./not_assert_json.mjs";
import { function_imports } from "./function_imports.mjs";
import { list_filter_ends_with } from "./list_filter_ends_with.mjs";
import { list_single_message } from "./list_single_message.mjs";
import { function_run } from "./function_run.mjs";
import { qa_gate_named_result } from "./qa_gate_named_result.mjs";
import { qa_gate_said_record_or_null } from "./qa_gate_said_record_or_null.mjs";
import { null_not_is_assert_json } from "./null_not_is_assert_json.mjs";
import { property_get } from "./property_get.mjs";
import { baseline_known_read } from "./baseline_known_read.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_difference } from "./list_difference.mjs";
import { list_all_assert } from "./list_all_assert.mjs";
import { text_is } from "./text_is.mjs";
import { list_sort_text_to } from "./list_sort_text_to.mjs";
import { baseline_known_write } from "./baseline_known_write.mjs";
import { list_size } from "./list_size.mjs";
export async function qa_gate_known_record(gate_name) {
  arguments_assert(arguments, 1);
  ("$plain gate_name");
  ("the name of one gate that is red right now and keeps a record of plain names.");
  ("Run one red gate and write what it complains of into its own record as already known, so that from here on it fails only for something new.");
  ("THIS IS THE DELIBERATE WAY PAST A RATCHET, AND IT IS A PERSON'S TO ASK FOR. Every writer beside a record refuses to let it grow, and that refusal is right for one new name on an ordinary day. It is wrong for a gate that has been red for so long that nobody reads it, because a gate that is always red catches nothing: the new fault arrives under the old ones and changes no colour. Asked for by the human on 2026-12-30, about gates red in every one of two hundred and twenty judged commits.");
  ("READ WHAT THE GATE NAMES BEFORE RUNNING THIS. It takes the whole complaint at once, so a name that somebody could simply mend is recorded beside the ones nobody is going to.");
  ("What is written is what the gate itself said, rather than a second reading of the repo: the names it called new go in, the names it said no longer offend come out, and every other line stays as it was. So the record and the gate cannot disagree about what counts.");
  ("Nothing hides here. The record is a data file, so every name let in stands spelled out in the commit for somebody to disagree with.");
  let refused_names = qa_gate_known_record_refused();
  let refused = list_includes(refused_names, gate_name);
  not_assert_json(refused, {
    hint: "what this gate complains of is what may run without anybody being asked, so each name is a person's to approve and none is recorded from here",
    gate_name,
  });
  let imports = await function_imports(gate_name);
  let path_names = list_filter_ends_with(imports, "_baseline_path");
  let path_name = list_single_message(path_names, {
    hint: "this gate does not read exactly one record, so there is no telling which file its complaint would belong in",
    gate_name,
    path_names,
  });
  let path = await function_run(path_name, []);
  let result = await qa_gate_named_result(gate_name);
  let said = property_get(result, "error_message");
  let record = qa_gate_said_record_or_null(said);
  null_not_is_assert_json(record, {
    hint: "this gate said nothing that names an offender - either it is green and there is nothing to record, or it broke before it reached an answer",
    said,
  });
  let detail = property_get(record, "json");
  let added = property_get(detail, "added");
  let stale = property_get(detail, "stale");
  let known = await baseline_known_read(path);
  let kept = list_difference(known, stale);
  let next = list_concat(kept, added);
  ("A record holding more than a name on each line is somebody else's shape, and writing bare names into it would leave a file its own gate cannot read.");
  list_all_assert(next, text_is);
  list_sort_text_to(next);
  let written = await baseline_known_write(next, path);
  let r = {
    gate_name,
    added: list_size(added),
    dropped: list_size(stale),
    known: written,
  };
  return r;
}
