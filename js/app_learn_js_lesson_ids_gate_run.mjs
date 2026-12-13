import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_ids } from "./app_learn_js_lesson_ids.mjs";
import { app_learn_js_lesson_ids_baseline_path } from "./app_learn_js_lesson_ids_baseline_path.mjs";
import { baseline_names_gate_app_generic } from "./baseline_names_gate_app_generic.mjs";
import { fn_name } from "./fn_name.mjs";
export async function app_learn_js_lesson_ids_gate_run() {
  arguments_assert(arguments, 0);
  ("Fail if the set of lesson ids the code app teaches is not the set it last recorded. Read-only.");
  ("The half that matters is the one for an id that has gone. What a learner has finished is written down on their own device under the lesson's id and nothing else - the record is an object keyed by it - so an id is a value that has already left here and cannot be moved from here. When one changes, every learner who finished that lesson is holding a key that now names nothing, the lesson reads as never started, and their place in it is asked for again. Nothing tells them why, and nothing here goes red.");
  ("★ AN ID IS NOW WRITTEN DOWN, AND THAT IS WHAT THIS GATE WON. It used to be built out of the lesson's category and the words handed to its title maker, so it was spelled the way it was only as a consequence of two other decisions: recategorising a lesson moved it, and rewording those title words moved it. Neither edit looks like it touches a stored key. They are all written down now, one per lesson, under the lesson's own function name - so the only way to move one is to open the table and move it, which is an edit that looks like exactly what it is.");
  ("What that leaves this gate watching is the table against the course: a lesson added and not given an id, or an id changed on purpose. Both should still be said out loud, which is why the gate stays.");
  ("The other half fails on an id that is new. That is not a fault and is not meant to read as one; it asks for the writer to be run once, so that a new id is something somebody said yes to rather than something that appeared.");
  ("The shared ratchet says the same sentence about every name it finds left in a record, and here that sentence is the mild one - it invites the record to be shrunk. Shrinking is right only once somebody has decided what happens to the learners holding the old key: carry their record over to the new id, or accept that those lessons come back unfinished. This prose is where that decision is asked for, so read it before running the writer.");
  let ids = app_learn_js_lesson_ids();
  let path = app_learn_js_lesson_ids_baseline_path();
  let hint =
    "these lesson ids are being taught and the record does not hold them - if they are meant to be what learners' progress is stored under, record them";
  ("2026-12-13, at the human's asking - a gate so a wrong id is not released: until then this gate went red and held nothing back. A deployment holds an app back only for a gate whose complaint names something that app ships, and ids are not functions, so every red here was sorted as being about somewhere else. Each id that moved is now written down beside the app at fault, so a red here holds learn_js back and no other app. Not picked: naming the lesson function an id belongs to - an id that is gone has no function left to name, and that is the half that costs learners their progress.");
  let r = await baseline_names_gate_app_generic(
    ids,
    path,
    hint,
    fn_name("app_learn_js_lesson_ids_baseline_write"),
    fn_name("app_learn_js"),
  );
  return r;
}
