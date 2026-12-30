import { arguments_assert } from "./arguments_assert.mjs";
import { command_line_code_ignore_stdout } from "./command_line_code_ignore_stdout.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { text_includes } from "./text_includes.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
export async function network_reach_report() {
  arguments_assert(arguments, 0);
  ("Whether this machine can reach the internet at all, and the storage the apps send their files to: two pings each, and the line each ends with saying how many came back.");
  ("2026-12-30, after two pings in two days asked the human - one to a public address, one to the storage host - while a session worked out why an upload stalled. The addresses are fixed and nothing is handed in, so one approval covers every time the question comes up.");
  ("A ping that gets nothing back exits nonzero, and that is the answer being asked for, not a failure, so the exit is ignored and the summary line is read instead.");
  let hosts = ["8.8.8.8", "firebasestorage.googleapis.com"];
  let r = {};
  for (let host of hosts) {
    let out = await command_line_code_ignore_stdout(`ping -c 2 -W 2 ${host}`);
    let lines = text_split_newline(out);
    function summary_is(line) {
      let is = text_includes(line, "packets transmitted");
      return is;
    }
    let summary = list_filter(lines, summary_is);
    r[host] = list_join_newline(summary);
  }
  return r;
}
