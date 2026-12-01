import { arguments_assert } from "./arguments_assert.mjs";
export function process_id() {
  "The number the machine knows this running process by.";
  arguments_assert(arguments, 0);
  let v = process.pid;
  return v;
}
