import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { g_profile_audience_is } from "./g_profile_audience_is.mjs";
import { g_arc_turns } from "./g_arc_turns.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
export function g_arc_passages_speaker_missing(judged, written, cast) {
  "Which judged passages no written person has yet been answered from while being in the group the passage speaks to.";
  "USED IS NOT ENOUGH. A command to older women answered five times to young women and men is used and still has no speaker of its own, and that is the gap this exists to show.";
  "A PASSAGE TO EVERYONE IS MISSING ONLY WHEN NOBODY USES IT, because everybody is in that group.";
  let missing = [];
  for (let entry of judged) {
    let reference = property_get(entry, "reference");
    let audience = property_get(entry, "audience");
    let spoken = false;
    for (let person of written) {
      let index = property_get(person, "index");
      let profile = cast[index];
      let fits = g_profile_audience_is(profile, audience);
      if (not(fits)) {
        continue;
      }
      let arc = property_get(person, "arc");
      let turns = g_arc_turns(arc);
      for (let turn of turns) {
        let answered = property_get(turn, "reference");
        if (equal(answered, reference)) {
          spoken = true;
        }
      }
    }
    if (not(spoken)) {
      list_add(missing, entry);
    }
  }
  return missing;
}
