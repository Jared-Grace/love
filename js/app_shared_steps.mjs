import { app_shared_steps_draw } from "./app_shared_steps_draw.mjs";
import { app_shared_steps_home_next } from "./app_shared_steps_home_next.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export async function app_shared_steps(
  parent,
  steps,
  fallback_key,
  refresh,
  home_draw,
) {
  arguments_assert(arguments, 5);
  ("A page cut into screens, one per step, with a home screen listing them all. Each step is {key, title, done, locked, summary, draw}: done() answers true, false, or null for a step that is never unfinished (optional, or nothing to finish); locked() answers true while home's button for it is switched off; summary() is the one line home shows under it; draw(area) fills the screen. refresh() is awaited before every move, so done and summary answer about what was just saved. home_draw(area) draws whatever else home shows below the list.");
  ('ASKED FOR (human, 2026-11-22: "each section is a button/screen", "a next button that goes to the next unfinished screen (possibly backwards such as the first screen)", "you can go home and see everything?", "and jump to any screen?"). Home lists every step as a button, so any screen is one press away; Next goes to the first step in order whose done() is false, even one before the screen it is pressed on.');
  ("WHEN NOTHING IS UNFINISHED, Next on a step goes to the step after it in order, and after the last, home; Next on home goes to the step named fallback_key, since from home the first step in order is already finished.");
  ('2026-11-22: in order, not straight to fallback_key, because a step that can never be unfinished was skipped and so never seen on a first setup (human: "using next skipped rules and went to share"). Rejected: counting such a step unfinished until visited, which needs a memory of visits the page does not keep.');
  ('Not yet is a red ring rather than an empty box, which read as a shape rather than a mark (human: "just has a squareish shape - is that right?", "what about using some other emoji?").');
  ("ON A STILL-UNFINISHED SCREEN, Next pressed where the first unfinished step is that same screen says so instead of redrawing it, since the press would otherwise look like nothing happened.");
  let draw = app_shared_steps_draw(
    parent,
    steps,
    go,
    home_next,
    home_draw,
    home_go,
    refresh,
  );
  async function home_next() {
    let r = await app_shared_steps_home_next(
      refresh,
      steps,
      fallback_key,
      draw,
    );
    return r;
  }
  async function go(step) {
    await refresh();
    await draw(step);
  }
  async function home_go() {
    await go(null);
  }
  await draw(null);
}
