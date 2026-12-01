import { arguments_assert } from "./arguments_assert.mjs";
import { lock_folder_path } from "./lock_folder_path.mjs";
export function qa_gate_running_folder() {
  "Where each gate run says which gate it is asking right now, one file per process.";
  "It sits with the machine's locks rather than in the folder being judged, because a gate run stands in a frozen copy of that folder and has promised to write nothing where it reads. The locks folder is outside every copy and is already where runs say what they hold.";
  arguments_assert(arguments, 0);
  let v = lock_folder_path("qa_gate_running");
  return v;
}
