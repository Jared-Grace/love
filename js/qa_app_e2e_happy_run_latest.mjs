import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_name_search } from "./app_shared_name_search.mjs";
import { app_shared_name_latest_text } from "./app_shared_name_latest_text.mjs";
import { qa_app_e2e_happy_run } from "./qa_app_e2e_happy_run.mjs";
export async function qa_app_e2e_happy_run_latest(search) {
  arguments_assert(arguments, 1);
  ("$plain search");
  ("Walks the app named by search the whole way through as somebody who gets every question right, at the latest stage on this machine - the folder just built and about to be copied into the one people are sent - if the app has such a walk, and answers with nothing if it has not. Throws if the walk fails.");
  let app_name = await app_shared_name_search(search);
  let stage_name = app_shared_name_latest_text();
  let walked = await qa_app_e2e_happy_run(app_name, stage_name);
  return walked;
}
