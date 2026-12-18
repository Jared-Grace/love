import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { g_arc_audience_labels } from "./g_arc_audience_labels.mjs";
import { g_profile_audience_is } from "./g_profile_audience_is.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_join_empty } from "./list_join_empty.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
export function g_arc_passages_audience_text(judged, profile) {
  "The section of a convert's arc prompt that says which passages speak to this very person and which speak to somebody else - empty when every passage speaks to everyone.";
  "EMPTY MEANS THE SECTION IS LEFT OUT, the same way the chapter's own audience section is.";
  "PASSAGES TO EVERYONE ARE NOT LISTED, because the writer may use them freely already and a list naming every passage would hide the few that matter.";
  let labels = g_arc_audience_labels();
  let own = [];
  let others = [];
  for (let entry of judged) {
    let audience = property_get(entry, "audience");
    if (equal(audience, "everyone")) {
      continue;
    }
    let reference = property_get(entry, "reference");
    let label = property_get(labels, audience);
    let line = list_join_empty(["  ", reference, " - ", label]);
    let fits = g_profile_audience_is(profile, audience);
    if (fits) {
      list_add(own, line);
    } else {
      list_add(others, line);
    }
  }
  let lines = [];
  let b = list_empty_is(own);
  if (not(b)) {
    list_add_multiple(lines, [
      "PASSAGES THAT SPEAK TO THIS PERSON",
      "These passages speak to a group this person is in. Give each of them at least one turn, where this person says something about their own life that the passage plainly answers.",
    ]);
    list_add_multiple(lines, own);
  }
  let b2 = list_empty_is(others);
  if (not(b2)) {
    let b3 = list_empty_is(own);
    if (not(b3)) {
      list_add(lines, "");
    }
    list_add_multiple(lines, [
      "PASSAGES THAT SPEAK TO SOMEBODY ELSE",
      "These passages speak to a group this person is not in. Use one only when this person is talking about somebody who is in that group, and never as a command to this person. None of them has to be used.",
    ]);
    list_add_multiple(lines, others);
  }
  let r = list_join_newline(lines);
  return r;
}
