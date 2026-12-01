import { arguments_assert } from "./arguments_assert.mjs";
import { qa_gate_running_folder } from "./qa_gate_running_folder.mjs";
import { folder_exists } from "./folder_exists.mjs";
import { not } from "./not.mjs";
import { qa_gate_timings_read } from "./qa_gate_timings_read.mjs";
import { folder_read } from "./folder_read.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { path_join } from "./path_join.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_is } from "./null_is.mjs";
import { process_alive_seconds_or_null } from "./process_alive_seconds_or_null.mjs";
import { subtract } from "./subtract.mjs";
import { divide } from "./divide.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { greater_than } from "./greater_than.mjs";
import { round } from "./round.mjs";
export async function qa_gate_running_report() {
  "Which gate every live gate run is asking right now, how long it has been at it, and how that compares with what the gate usually costs - the slowest first, so a hung gate is at the top with its name on it.";
  "2026-12-01, at the human's asking, after a share hung for over two hours unnamed. Read only: it reads the notes the runs leave and the record of usual costs, and writes and removes nothing.";
  "A note whose process is gone is left out rather than reported, because it says where a run WAS. It is left in place too, since clearing it is a write and this only reads; the next run in that process number overwrites it.";
  "times_usual is against the cost measured with the gate alone on a quiet machine, while a share runs beside others, so a healthy gate shows somewhat over one. Many times over is the signal; null means the gate has never been measured.";
  arguments_assert(arguments, 0);
  let folder = qa_gate_running_folder();
  let exists = await folder_exists(folder);
  if (not(exists)) {
    let r_none = {
      running: [],
    };
    return r_none;
  }
  let usual_by_gate = await qa_gate_timings_read();
  let names = await folder_read(folder);
  let now = date_now_milliseconds();
  let running = [];
  for (let file_name of names) {
    let file_path = path_join([folder, file_name]);
    async function read() {
      let v = await file_read_json(file_path);
      return v;
    }
    let record = await catch_null_async(read);
    if (null_is(record)) {
      continue;
    }
    let pid2 = String(record.pid);
    let alive = process_alive_seconds_or_null(pid2);
    if (null_is(alive)) {
      continue;
    }
    let top = subtract(now, record.started);
    let minutes = divide(top, 60000);
    let usual = property_get_or_null(usual_by_gate, record.gate);
    let times_usual = null;
    if (null_not_is(usual) && greater_than(usual, 0)) {
      let top2 = subtract(now, record.started);
      times_usual = divide(top2, usual);
    }
    let n = divide(usual, 1000);
    running.push({
      gate: record.gate,
      pid: record.pid,
      minutes: round(minutes),
      usual_seconds: null_is(usual) ? null : round(n),
      times_usual: null_is(times_usual) ? null : round(times_usual),
    });
  }
  function slowest_first(a, b) {
    let difference = subtract(b.minutes, a.minutes);
    return difference;
  }
  running.sort(slowest_first);
  let r = {
    running,
  };
  return r;
}
