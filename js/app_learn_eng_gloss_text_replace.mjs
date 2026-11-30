import { app_learn_eng_gloss_text_replace_search } from "./app_learn_eng_gloss_text_replace_search.mjs";
export async function app_learn_eng_gloss_text_replace(
  language_code,
  before,
  after,
) {
  "Change one spelling to another in every stored chapter of English words explained in this language, and publish each chapter that changed.";
  "For a name or word the writers spelled differently from the reader's own Bible: it finds its own chapters, so the caller names the spelling and never a list.";
  "$plain language_code";
  "the code is a language's short name, like tgl or vie. It picks an entry from a fixed list and nothing that runs.";
  "$plain before";
  "the spelling being replaced - a few words of explanation text, compared as text and never run.";
  "$plain after";
  "the spelling put in its place - a few words of explanation text, written into a chapter and never run.";
  let changed = await app_learn_eng_gloss_text_replace_search(
    language_code,
    "",
    before,
    after,
  );
  return changed;
}
