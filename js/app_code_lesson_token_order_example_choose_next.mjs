import { arguments_assert } from "./arguments_assert.mjs";
import { app_code_lesson_token_order_example_choose_generic } from "./app_code_lesson_token_order_example_choose_generic.mjs";
import { app_code_token_any } from "./app_code_token_any.mjs";
export function app_code_lesson_token_order_example_choose_next(
  component,
  code,
  container,
) {
  arguments_assert(arguments, 3);
  ("a worked example whose tokens are chosen in order on the page itself, with nothing showing which comes next");
  ("Takes the example's outer box as well because that is how every worked example is drawn; the choosing needs only the box it is drawn in.");
  app_code_lesson_token_order_example_choose_generic(
    component,
    code,
    false,
    app_code_token_any,
    "Tokens chosen:",
    false,
  );
}
