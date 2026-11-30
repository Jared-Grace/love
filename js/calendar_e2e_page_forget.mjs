import { greater_than } from "./greater_than.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_page_forget(guest_key) {
  arguments_assert(arguments, 1);
  ('Opens the calendar\'s dev page in a headless browser as the guest holding guest_key, presses "Delete your details", answers the box over the page with "Yes, delete your details", and waits for the page to say "Your details are deleted." (human, 2026-11-30, chose a delete button "but safe"). Answers {ok, failures}; the caller then asks the server whether the key still answers, since the page saying so is not the server doing so.');
  let page_url = app_shared_url_dev_local_named("calendar");
  let failures = [];
  let reached = "start";
  async function as_guest(page) {
    try {
      await page.goto(page_url + "#key=" + guest_key);
      let ask = page.getByRole("button", {
        name: "Delete your details",
        exact: true,
      });
      await ask.waitFor({
        timeout: 30000,
      });
      reached = "button";
      await ask.click();
      let yes = page.getByRole("button", {
        name: "Yes, delete your details",
        exact: true,
      });
      await yes.waitFor({
        timeout: 10000,
      });
      reached = "box";
      await yes.click();
      await page.getByText("Your details are deleted.").waitFor({
        timeout: 30000,
      });
      reached = "deleted";
      let left = await page
        .getByRole("button", {
          name: "Delete your details",
          exact: true,
        })
        .count();
      if (greater_than(left, 0)) {
        failures.push("the delete button still shows after deleting");
      }
    } catch (e) {
      failures.push(
        "stopped at " + reached + " - " + String(e.message).split("\n")[0],
      );
    }
  }
  await playwright_test_blank(as_guest);
  let r = {
    ok: equal(failures.length, 0),
    failures,
  };
  return r;
}
