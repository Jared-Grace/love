import { list_map } from "./list_map.mjs";
import { console_log_value_snapshot } from "./console_log_value_snapshot.mjs";
import { eval_console_log_confined } from "./eval_console_log_confined.mjs";
import { list_adder } from "./list_adder.mjs";
export function eval_console_log_to_list(code) {
  function lambda3(la) {
    function console_log_replacement(...args) {
      let snapshots = list_map(args, console_log_value_snapshot);
      let r = la(snapshots);
      return r;
    }
    let r3 = eval_console_log_confined(code, console_log_replacement);
    return r3;
  }
  let logs = list_adder(lambda3);
  return logs;
}
