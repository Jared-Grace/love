import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { qa_gate_known_record } from "./qa_gate_known_record.mjs";
import { list_add } from "./list_add.mjs";
import { catch_error_text_collect_async } from "./catch_error_text_collect_async.mjs";
export async function qa_gates_known_record(gate_names_comma) {
  arguments_assert(arguments, 1);
  ("$plain gate_names_comma");
  ("the names of red gates to record, joined by commas.");
  ("Write what each of several red gates complains of into that gate's own record as already known.");
  ("One gate that has nothing to record, or that breaks on the way, does not cost the ones behind it. It is handed back beside the ones that were recorded, with what it said, so that a gate left red is seen here rather than found later.");
  let gate_names = text_split_comma(gate_names_comma);
  let recorded = [];
  let failed = [];
  for (let gate_name of gate_names) {
    async function lambda() {
      let one = await qa_gate_known_record(gate_name);
      list_add(recorded, one);
    }
    await catch_error_text_collect_async(
      failed,
      {
        gate_name,
      },
      lambda,
    );
  }
  let r = {
    recorded,
    failed,
  };
  return r;
}
