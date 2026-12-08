import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_proof_form_problem(via, via_area) {
  arguments_assert(arguments, 2);
  ("What stops the code form being sent, as {field, words}, or null when nothing does: only an app not yet picked.");
  if (equal(via, null)) {
    let r = {
      field: via_area,
      words: "Pick WhatsApp or Messenger first.",
    };
    return r;
  }
  return null;
}
