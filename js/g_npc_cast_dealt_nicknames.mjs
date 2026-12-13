import { floor } from "./floor.mjs";
import { divide } from "./divide.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { g_npc_nickname_lists } from "./g_npc_nickname_lists.mjs";
import { list_get } from "./list_get.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { add_1 } from "./add_1.mjs";
import { multiply } from "./multiply.mjs";
import { list_get_wrap } from "./list_get_wrap.mjs";
import { list_size } from "./list_size.mjs";
import { list_add } from "./list_add.mjs";
export function g_npc_cast_dealt_nicknames(dealt) {
  "What every person of an already-dealt cast is called, in pool order - one name each, worked out from the deal and nothing else.";
  "IT TAKES THE DEAL RATHER THAN ASKING FOR ONE, and that is the whole reason it stands apart from the door above it. Dealing the cast counts every written sermon, so a screen that wants both what somebody is called and who they are was paying for that count twice - once here and once for itself - and the second one bought an answer it already had. Handed the deal, the naming is arithmetic over a list.";
  "A NAME IS HANDED OUT AGAIN, WITH A NUMBER, once its list runs out. The cast is sized from every sermon written and grows past any list of names the Bible holds, so refusing a second use would stop the game rather than keep two people apart. The number keeps the two apart: the second person named from a word is that word with 2 on the end, and the step of sixty-one walks the list in the same order every round, so nobody named in an earlier round is ever renamed.";
  "THE NAMING ITSELF IS UNCHANGED AND IS DESCRIBED WHERE THE DOOR IS. What was decided about which list a name comes from, why the whole pool is named at once, and why the step is sixty-one, all belong to the naming rather than to how the deal arrived.";
  arguments_assert(arguments, 1);
  let lists = g_npc_nickname_lists();
  let women = list_get(lists, 0);
  let men = list_get(lists, 1);
  let taken = [0, 0];
  let nicknames = [];
  for (let profile of dealt) {
    let gender = property_get(profile, "gender");
    let woman = equal(gender, "female");
    let side = 1;
    let names = men;
    if (woman) {
      side = 0;
      names = women;
    }
    let within = list_get(taken, side);
    taken[side] = add_1(within);
    let stepped = multiply(within, 61);
    let nickname = list_get_wrap(names, stepped);
    let size = list_size(names);
    let p = divide(within, size);
    let round_index = floor(p);
    if (greater_than(round_index, 0)) {
      nickname = nickname + (round_index + 1);
    }
    list_add(nicknames, nickname);
  }
  return nicknames;
}
