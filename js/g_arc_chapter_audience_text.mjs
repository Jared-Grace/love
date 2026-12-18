import { equal } from "./equal.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { error_json } from "./error_json.mjs";
export function g_arc_chapter_audience_text(audience) {
  "The section of a convert's arc prompt that says who the chapter is written to and so who this person is in it - empty for a chapter written to everyone.";
  "$plain audience";
  "EMPTY MEANS THE SECTION IS LEFT OUT, the same way the already-written section is: a heading saying the chapter is for everyone would be a paragraph telling the writer nothing and asking to be weighed anyway.";
  "THE PERSON IS PICKED TO FIT BEFORE THIS IS READ, so it can say who they are without asking the writer to change a settled fact. Only men who are not teenagers are picked for a leader chapter, and that is the sieve the plant's own elder is picked by.";
  "AN UNKNOWN WORD THROWS, because a word misspelled in the stored judgements would otherwise read as everyone and quietly give the chapter back the cast it was judged not to have.";
  if (equal(audience, "everyone")) {
    let r2 = "";
    return r2;
  }
  if (equal(audience, "leaders")) {
    let r = list_join_newline([
      "WHO THIS CHAPTER IS FOR",
      "This chapter is written about church leaders - what an elder or overseer must be, and the false teachers he must answer. So this person's story is about leading: after he believes, he wants to become an elder, or is being weighed for it, or is growing into what an elder must be, and he meets people who teach what is false.",
      "The passages that say what an elder must be answer what he says about himself as somebody who wants to lead, or about whether he is fit to. Before he believes, answer him from the passages written to everyone.",
    ]);
    return r;
  }
  error_json({
    audience,
    hint: "not a word the stored chapter judgements use - everyone or leaders",
  });
}
