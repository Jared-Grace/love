import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
let fonts_google_answers = new Map();
export async function page_route_fonts_google_cached(page) {
  "from now on, whatever this page asks Google's font servers for is fetched once for the whole run of this program and answered from that copy every time after, in this browser and in every other one this program opens";
  "2026-12-26, at the human's asking. A walk of the code course opens every lesson in an empty browser, so each one asked Google for the fonts again - hundreds of times within the hour, eight browsers at once. Three walks stopped after about four hundred and thirty lessons, the last of them on this machine's own server, each with a run of lessons whose page never finished opening. A page is not counted open until its fonts arrive, so a font server that holds back a busy asker holds back every lesson.";
  "Kept for the run of the program rather than for one browser, because each lesson is its own browser - a copy kept by one would be thrown away with it.";
  "What is kept is the answer in flight, not only the answer once it has come, so browsers asking at the same moment wait on one fetch. One that fails is forgotten, so the next asker fetches again.";
  "Laid down AFTER any route of the page's own, so it is asked first; everything else it hands on to the route laid down before it, as though it were not there.";
  arguments_assert(arguments, 1);
  let hosts = ["https://fonts.googleapis.com/", "https://fonts.gstatic.com/"];
  async function answer(route) {
    let url = route.request().url();
    function lambda(host) {
      let r = url.startsWith(host);
      return r;
    }
    let font = hosts.some(lambda);
    if (not(font)) {
      await route.fallback();
      return;
    }
    let held = fonts_google_answers.get(url);
    if (equal(held, undefined)) {
      async function fetched() {
        let response = await route.fetch();
        let body = await response.body();
        let kept = {
          status: response.status(),
          headers: response.headers(),
          body,
        };
        return kept;
      }
      held = fetched();
      fonts_google_answers.set(url, held);
    }
    let kept = null;
    try {
      kept = await held;
    } catch (e) {
      fonts_google_answers.delete(url);
      await route.abort();
      return;
    }
    await route.fulfill(kept);
  }
  await page.route("**/*", answer);
}
