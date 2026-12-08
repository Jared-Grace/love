import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest_proof_form } from "./app_calendar_guest_proof_form.mjs";
export async function app_calendar_guest_form_show({
  v,
  step,
  redraw_on,
  back_button,
  slug,
  host,
  key,
  key_keep,
}) {
  arguments_assert(arguments, 1);
  html_clear(step);
  async function started() {
    await redraw_on(v);
  }
  ('A guest can leave the form unchanged (human, 2026-11-25: "if change wa# should be able to go back or cancel").');
  back_button(step);
  await app_calendar_guest_proof_form(
    step,
    slug,
    host,
    key,
    {
      on_key: key_keep,
      on_started: started,
    },
    v,
  );
}
