import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export async function calendar_e2e_walk_page_secret(page, walk_secret) {
  arguments_assert(arguments, 2);
  ('Readies a Playwright page to walk the LIVE calendar page, whose real spam check a headless browser cannot pass (human, 2026-11-30: "a file that has a secret guid ... and the server reads from the file so the guid is only known to that file"). Does nothing when walk_secret is null. Call it before the page opens.');
  ("Two things. Every request to the calendar server (/calendar/api/) gets the secret added as X-Calendar-Walk, which the server takes in place of a spam check proof - only those requests, never one to another site, so the secret goes nowhere else. And the spam check box itself is swapped for a stand-in that passes at once, so the page lets its buttons be pressed; the stand-in's proof is the word walk, which the real check would refuse, so it is worth nothing without the secret beside it.");
  if (equal(walk_secret, null)) {
    return;
  }
  async function api_route(route) {
    let headers = {
      ...route.request().headers(),
      "x-calendar-walk": walk_secret,
    };
    await route.continue({
      headers,
    });
  }
  let stand_in =
    "window.turnstile = { done: {}, count: 0," +
    " render: function (element, options) { window.turnstile.count = window.turnstile.count + 1; var id = 'walk' + window.turnstile.count; window.turnstile.done[id] = options.callback; setTimeout(function () { options.callback('walk'); }, 0); return id; }," +
    " reset: function (id) { var done = window.turnstile.done[id]; if (done) { setTimeout(function () { done('walk'); }, 0); } }," +
    " remove: function () {}, getResponse: function () { return 'walk'; } };";
  async function check_route(route) {
    await route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: stand_in,
    });
  }
  await page.route("**/calendar/api/**", api_route);
  await page.route("**/turnstile/v0/api.js*", check_route);
}
