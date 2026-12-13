import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { js_statement_completes_never } from "./js_statement_completes_never.mjs";
export function js_statement_flowing_on(statement) {
  arguments_assert(arguments, 1);
  ("The part of one statement whose doing reaches the statement after it. That is the whole statement, except an if with no else whose branch never runs on: whatever that branch does ends there, so only its test reaches past it");
  let if_is = equal(statement.type, "IfStatement");
  let alone_is = if_is && equal(statement.alternate, null);
  let ends_is = alone_is && js_statement_completes_never(statement.consequent);
  if (ends_is) {
    let test = statement.test;
    return test;
  }
  return statement;
}
