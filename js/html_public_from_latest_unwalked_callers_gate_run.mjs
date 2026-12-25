import { arguments_assert } from "./arguments_assert.mjs";
import { html_public_from_latest_unwalked_callers } from "./html_public_from_latest_unwalked_callers.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { error_json } from "./error_json.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_size } from "./list_size.mjs";
export async function html_public_from_latest_unwalked_callers_gate_run() {
  "QA gate: every way of copying an app into the folder people are sent walks the app first, if it has a walk.";
  "A new way of sending is written beside the old ones, and nothing about it looks wrong from where it is written. Two of them walked nothing for weeks, and the code course went out unwalked through one.";
  arguments_assert(arguments, 0);
  let unwalked = await html_public_from_latest_unwalked_callers();
  let has = list_empty_not_is(unwalked);
  if (has) {
    error_json({
      unwalked,
      hint: text_combine_multiple([
        "these copy an app into the folder people are sent with no walk - call ",
        fn_name("qa_app_e2e_happy_run_latest"),
        " after building and before copying",
      ]),
    });
  }
  let r = {
    unwalked: list_size(unwalked),
  };
  return r;
}
