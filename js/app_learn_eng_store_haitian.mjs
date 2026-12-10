import { ebible_language_haitian } from "./ebible_language_haitian.mjs";
import { app_learn_eng_gloss_haitian_generate_download } from "./app_learn_eng_gloss_haitian_generate_download.mjs";
import { app_learn_eng_gloss_haitian_chapters_uploaded } from "./app_learn_eng_gloss_haitian_chapters_uploaded.mjs";
export function app_learn_eng_store_haitian() {
  "Everything this app knows about explaining English in Haitian Creole, in one place - the language, its name and its question as Haitian readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_haitian(),
    name_own: "Kreyòl ayisyen",
    language_choose: "Chwazi lang ou pale a",
    title: "Aprann angle",
    download: app_learn_eng_gloss_haitian_generate_download,
    chapters_uploaded: app_learn_eng_gloss_haitian_chapters_uploaded,
    description:
      "Li vèsè Bib la an kreyòl anvan, apre sa an angle. Chak mo angle esplike an kreyòl.",
  };
  return r;
}
