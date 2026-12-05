import { app_learn_js_lessons_names_unworded } from "./app_learn_js_lessons_names_unworded.mjs";
import { app_learn_js_names_unworded_baseline_path } from "./app_learn_js_names_unworded_baseline_path.mjs";
import { baseline_names_gate_generic } from "./baseline_names_gate_generic.mjs";
import { fn_name } from "./fn_name.mjs";
export async function app_learn_js_names_unworded_gate_run() {
  "QA gate: what offends now must be what the baseline already held.";
  "Measured against the baseline rather than against nought, because the repo already carried some of these when this was written. What it holds is the thing worth holding - today's change is not allowed to add one more.";
  let offenders = await app_learn_js_lessons_names_unworded();
  let path = app_learn_js_names_unworded_baseline_path();
  let r = await baseline_names_gate_generic(
    offenders,
    path,
    "a name a code lesson teaches has a piece between its underscores that is not a whole word or a whole number - write average_3 not average3 and times_4 not four_times",
    fn_name("app_learn_js_names_unworded_baseline_write"),
  );
  return r;
}
