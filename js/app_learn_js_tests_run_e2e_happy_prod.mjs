import { app_learn_js_happy_url_pieces_walked_every } from "./app_learn_js_happy_url_pieces_walked_every.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { cloudflare_site_page_url } from "./cloudflare_site_page_url.mjs";
import { app_learn_js_happy_pieces_public } from "./app_learn_js_happy_pieces_public.mjs";
export async function app_learn_js_tests_run_e2e_happy_prod() {
  arguments_assert(arguments, 0);
  ("Clicks through the code course on christarose.org as somebody who gets every question right, at the bare address a visitor opens, a lesson at a time in several browsers at once - the walk before a send, taken again on what was sent.");
  ("2026-12-16, at the human's asking: shared out the way the walk before a send is. Walked whole in one browser, the course took its whole allowance of presses in nineteen hours and stopped at lesson 438 of 674. The lessons are read off this folder and the course off the site, so it is for right after a sending, before the folder's list of lessons has moved on; a piece that cannot find its lesson says so.");
  ("A browser driving the site raises the flag that tells the site a program is in control, and the site does not count an open from one, so walking it leaves the count of who used the course as it was.");
  let url = cloudflare_site_page_url("code");
  let pieces = app_learn_js_happy_pieces_public();
  async function page_prepare(page) {}
  ("2026-12-18: every lesson is walked even after one fails, so one run names everything that is broken.");
  let walked = await app_learn_js_happy_url_pieces_walked_every(
    url,
    page_prepare,
    pieces,
  );
  return walked;
}
