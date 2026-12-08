import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export async function app_calendar_guest_unproven_show(
  p,
  v,
  form_show,
  waiting_show,
) {
  arguments_assert(arguments, 4);
  ("For a guest not yet proven on app v, draws what comes first and answers true: the code form when no code was asked for on it, else the wait for the code already asked for. A proven guest draws nothing here and answers false.");
  if (equal(p, null)) {
    await form_show(v);
    return true;
  }
  if (not(p.proven)) {
    waiting_show(p);
    return true;
  }
  return false;
}
