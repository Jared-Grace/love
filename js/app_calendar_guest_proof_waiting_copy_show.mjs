import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { html_div } from "./html_div.mjs";
import { app_calendar_guest_proof_waiting_top_draw } from "./app_calendar_guest_proof_waiting_top_draw.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_shared_button_border_width } from "./app_shared_button_border_width.mjs";
import { clipboard_copy_browser } from "./clipboard_copy_browser.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_calendar_guest_proof_waiting_copy_then_send } from "./app_calendar_guest_proof_waiting_copy_then_send.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_guest_proof_waiting_copy_show(
  proof,
  card,
  on_back,
  sent_key,
  waiting_show,
) {
  "The screen where a guest waiting to prove their app copies the code they must send the host, then goes on to sending it.";
  arguments_assert(arguments, 5);
  let messenger = equal(proof.via, "messenger");
  let app_name = messenger ? "Messenger" : "WhatsApp";
  let confirmed = messenger ? "Facebook profile" : "WhatsApp phone number";
  let screen = html_div(card);
  function top_draw(go, first) {
    let r2 = app_calendar_guest_proof_waiting_top_draw(go, first, screen);
    return r2;
  }
  function code_draw(size) {
    let code_line = html_div_text_content(screen, proof.code);
    html_style_assign(code_line, {
      "font-size": size,
      "font-weight": "bold",
      "text-align": "center",
      "letter-spacing": app_shared_button_border_width(),
    });
  }
  async function code_copy() {
    await clipboard_copy_browser(proof.code);
    app_shared_toast("✅ Copied code");
  }
  let confirm_first = "First confirm your " + confirmed;
  function copy_show() {
    top_draw(on_back, confirm_first);
    html_div_text(screen, "Copy this code:");
    code_draw("1.6em");
    async function copy_then_send() {
      let r = await app_calendar_guest_proof_waiting_copy_then_send({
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
      });
      return r;
    }
    app_shared_button_green(screen, "Copy code", copy_then_send);
  }
  let r3 = {
    app_name,
    screen,
    copy_show,
  };
  return r3;
}
