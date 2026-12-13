import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { list_any } from "./list_any.mjs";
import { not } from "./not.mjs";
export function js_statement_completes_never(statement) {
  arguments_assert(arguments, 1);
  ("Whether control can never run on past one statement to the statement after it: a return or a throw, a block holding one, or an if whose branches both end so");
  ("It answers false whenever it cannot tell - a loop, a try, a switch, a break - and false is the answer that changes nothing for a caller deciding whether to look past the statement, so a shape it does not know costs a missed shortcut and never a wrong one");
  let type = statement.type;
  let ends_is = equal(type, "ReturnStatement") || equal(type, "ThrowStatement");
  if (ends_is) {
    return true;
  }
  let block_is = equal(type, "BlockStatement");
  if (block_is) {
    ("a statement in a block that never runs on stops the block there, wherever it stands in it");
    let r = list_any(statement.body, js_statement_completes_never);
    return r;
  }
  let if_is = equal(type, "IfStatement");
  if (not(if_is)) {
    return false;
  }
  let alternate = statement.alternate;
  if (equal(alternate, null)) {
    return false;
  }
  let both =
    js_statement_completes_never(statement.consequent) &&
    js_statement_completes_never(alternate);
  return both;
}
