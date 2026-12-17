import { arguments_assert } from "./arguments_assert.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { text_split } from "./text_split.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { equal } from "./equal.mjs";
import { list_includes_not } from "./list_includes_not.mjs";
import { list_add } from "./list_add.mjs";
import { property_equals } from "./property_equals.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_line_address } from "./g_arc_line_address.mjs";
export function g_arc_revise_allowed(arc, faulted) {
  "Every address a reviser may write to in one arc, given the addresses that carry a note: the noted address itself, and every line of a turn that carries one - what the person says before and after, the passage that answers them, and the catch-up when the turn opens a conversation.";
  "$plain faulted";
  "the faulted addresses are the number and the field joined by a full stop, as the reviser is shown them - 6.before, 0.summary.";
  "A PERSON'S OWN FIELD OPENS ONLY ITSELF. Turn zero is not a turn, so there is nothing around it to open.";
  "THE CATCH-UP OPENS ONLY WITH THE TURN BENEATH IT. Every turn of a conversation can reach the conversation's catch-up, so opening it from any of them would let a note on the fifth turn rewrite a line standing above the first.";
  arguments_assert(arguments, 2);
  let allowed = [];
  function allow(address) {
    let fresh = list_includes_not(allowed, address);
    if (fresh) {
      list_add(allowed, address);
    }
  }
  let numbered = g_arc_turns_numbered(arc);
  for (let address of faulted) {
    allow(address);
    let parts = text_split(address, ".");
    let number = number_from_text(parts[0]);
    let person_field = equal(number, 0);
    if (person_field) {
      continue;
    }
    for (let field of ["before", "after", "reference"]) {
      let address2 = g_arc_line_address(number, field);
      allow(address2);
    }
    for (let entry of numbered) {
      let same = property_equals(entry, "number", number);
      if (same) {
        let opening = property_get(entry, "conversation_first");
        if (opening) {
          let address3 = g_arc_line_address(number, "catch_up");
          allow(address3);
        }
      }
    }
  }
  return allowed;
}
