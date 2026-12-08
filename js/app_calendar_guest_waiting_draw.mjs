import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest_proof_waiting } from "./app_calendar_guest_proof_waiting.mjs";
export function app_calendar_guest_waiting_draw(step, slug, key, p, on_back) {
  arguments_assert(arguments, 5);
  ("Clears the step and draws the wait for the code already asked for on p's app.");
  html_clear(step);
  app_calendar_guest_proof_waiting(step, slug, key, p, on_back);
}
