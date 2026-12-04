import { arguments_assert } from "./arguments_assert.mjs";
import { html_button_biblehub_interlinear_kind } from "./html_button_biblehub_interlinear_kind.mjs";
import { html_button_biblehub_parallel_kind } from "./html_button_biblehub_parallel_kind.mjs";
import { html_button_biblehub_commentary_kind } from "./html_button_biblehub_commentary_kind.mjs";
export function html_button_biblehub_kinds() {
  "the three ways out to biblehub, in the order their buttons stand: the original languages, the other English translations, what the commentators said. Each is {button_text, folder, ending}.";
  arguments_assert(arguments, 0);
  let v = html_button_biblehub_interlinear_kind();
  let v2 = html_button_biblehub_parallel_kind();
  let v3 = html_button_biblehub_commentary_kind();
  let kinds = [v, v2, v3];
  return kinds;
}
