import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_proof_waiting_send_show } from "./app_calendar_guest_proof_waiting_send_show.mjs";
export async function app_calendar_guest_proof_waiting_copy_then_send({
  code_copy,
  top_draw,
  copy_show,
  confirm_first,
  screen,
  app_name,
  proof,
  sent_key,
  waiting_show,
  code_draw,
  messenger,
}) {
  arguments_assert(arguments, 1);
  function copy_failed() {
    return null;
  }
  await code_copy().catch(copy_failed);
  app_calendar_guest_proof_waiting_send_show({
    top_draw,
    copy_show,
    confirm_first,
    screen,
    app_name,
    proof,
    sent_key,
    waiting_show,
    code_draw,
    code_copy,
    messenger,
  });
}
