import { arguments_assert } from "./arguments_assert.mjs";
import { qa_gate_running_folder } from "./qa_gate_running_folder.mjs";
import { process_id } from "./process_id.mjs";
import { path_join } from "./path_join.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
export async function qa_gate_running_note(name) {
  "Writes down, as one gate is about to be asked, which gate this process is on and when it started - so a gate that never answers can be named while it hangs.";
  "2026-12-01, at the human's asking: a share of the gates hung for over two hours holding the machine's one gate lock, and nothing anywhere said which gate it was on. A share asks its gates with printing turned off and says how long each took only once every one has answered, so the share that hangs is exactly the one that says nothing. This note is written before each gate rather than after, which is the whole point of it.";
  "One file per process, overwritten at each gate, so the folder holds where every live run is now and never grows with the number of gates asked.";
  "A note that cannot be written is let go: what a gate says about the code must never turn on whether this one bookkeeping write landed.";
  arguments_assert(arguments, 1);
  let folder = qa_gate_running_folder();
  let pid = process_id();
  let file_path = path_join([folder, pid + ".json"]);
  let record = {
    gate: name,
    started: date_now_milliseconds(),
    pid: pid,
  };
  async function write() {
    await file_overwrite_json(file_path, record);
  }
  await catch_null_async(write);
}
