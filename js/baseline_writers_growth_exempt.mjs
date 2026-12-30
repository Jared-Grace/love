import { fn_name } from "./fn_name.mjs";
export function baseline_writers_growth_exempt() {
  "the ratchet writers that are allowed to put a record on disk without first refusing to grow it, each with the reason it is allowed";
  "written down rather than worked out, because every one of these is a judgment somebody made and wrote into the function's own prose. a rule that tried to spot them by shape would have to guess at that judgment, and would go wrong in the direction that matters: quietly excusing the next writer that forgot";
  "an entry here is a claim that growth is honest for this one. it is the sort of claim worth making somebody argue for out loud, which is what a named list with a reason beside it costs";
  let exempt = [
    {
      f_name: fn_name("memory_symbols_baseline_write"),
      why: "growth is deliberate and its own prose says so at length: a call-shaped name in a note is a fault only sometimes, since prose quotes callbacks, records old names, and names things written in other languages. refusing to write those down would leave a gate red with no honest way to clear it, and a gate nobody can clear is one people learn to skip",
    },
    {
      f_name: fn_name("permission_grants_baseline_file_write"),
      why: "the shared writer both of its callers end at, so the refusal belongs one level up where the two ways of changing the record are told apart. one rewrites wholesale from what fails now and does refuse growth; the other grows by one deliberately named grant, which is the whole point of it",
    },
    {
      f_name: fn_name("pages_published_baseline_write"),
      why: "a new page is a new address, and there is nothing wrong with a new address. what its record is for is the opposite direction: that an address already typed into somebody's bar, kept in a bookmark, or sent to another person goes on answering. refusing growth here would make adding a page a fight with a gate, and would teach people to clear the record wholesale, which is exactly how a name that went missing gets written away",
    },
    {
      f_name: fn_name("app_learn_js_lesson_ids_baseline_write"),
      why: "a new lesson is a new id, and there is nothing wrong with a new id. what its record is for is the opposite direction: that an id a learner's finished-lessons record is already keyed by goes on naming a lesson. refusing growth here would make adding a lesson a fight with a gate, and would teach people to clear the record wholesale - which is exactly how an id somebody's progress hangs on gets written away",
    },
    {
      f_name: fn_name("ebible_readaloud_heading_only_baseline_write"),
      why: "a chapter arriving in it is not a fault anybody in this repo can put right - the words do not exist upstream and no amount of fetching will bring them, so a list that refused to grow would go red and stay red on a chapter that is already as complete as it can ever be. That is how this list came to be needed, and building the same trap again would only rebuild it. What its own prose asks for instead is a proof before each new name: delete the cached reading-aloud text for that bible, fetch it again, and record the name only if the same two lines come back",
    },
    {
      f_name: fn_name("bundle_sizes_baseline_write"),
      why: "it is the only one here whose record is of sizes rather than of names, and a size is meant to move. What the gate beside it measures is a single step - how much one bundle grew since it was last written down - against a ceiling, so an ordinary day's growth under that ceiling is not an offense and has to be written down, or the next day's step would be measured from a number nobody has been at for a month and every bundle would go red at once for growing slowly. A bundle nobody has a size for yet is explicitly not a step either, so a page arriving must be recorded rather than refused. Refusing growth here would not tighten the ratchet, it would break the measurement the ratchet is made of",
    },
    {
      f_name: fn_name("commits_message_alias_baseline_write"),
      why: "its record is of commit messages already in the history, and a message cannot be edited without writing every commit after it again under a new name - so a name arriving here names a fault nobody can put right, and a list that refused it would go red and stay red. What stands in place of the refusal is narrower than a refusal and stronger: before anything is written, every offender made after the door was shut is asserted away, so growth is only ever possible for a commit worded before there was a door to go round",
    },
    {
      f_name: fn_name("app_learn_js_lesson_chip_color_baseline_write"),
      why: "its record is of readings and not of offences, so growth there is not a fault being written away. A fifth chip colour honestly produces more readings - three for itself and four more for every pair it makes - and refusing those would refuse the very case the gate was built to notice. The teeth are not in the writer but in who runs it and when: running it makes the gate green whatever the palette now says, and what that buys is only that the change cannot happen quietly, since the readings land in a commit as a plain diff of before and after",
    },
    {
      f_name: fn_name("app_learn_js_highlight_color_baseline_write"),
      why: "the same reason as its twin over the chip palette, and for the same record shape: readings rather than offences, where a fourth pointing colour honestly makes more of them. The one in this family that does hold faults refuses growth instead, so the three of them together are the argument rather than an inconsistency - what a record holds decides which way its ratchet turns",
    },
    {
      f_name: fn_name("baseline_known_write"),
      why: "the one writer every ratchet ends at, and the one the refusal itself would have to call. putting the check here would put it inside the thing it checks",
    },
    {
      f_name: fn_name("object_baseline_grow_write"),
      why: "the shared writer the entry after this one ends at, and the place its refusal lives: before writing anything it refuses whenever an entry the record holds has moved or gone. only a new entry gets in, and each caller has to say for itself why a new entry is honest there",
    },
    {
      f_name: fn_name("ebible_language_codes_iso_639_3_renamed_baseline_write"),
      why: "its record is of language codes already handed out in links, and a new code is not a fault. what it is for is the opposite direction: that a code somebody kept goes on opening the same language. so the shared writer it ends at refuses, before writing anything, whenever an entry the record holds has moved or gone, and lets only a new one in",
    },
  ];
  return exempt;
}
