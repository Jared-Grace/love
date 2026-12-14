import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_page_host_key_keep } from "./calendar_e2e_page_host_key_keep.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_host_hours_walk_page(host) {
  arguments_assert(arguments, 1);
  ("The page half of ",
    fn_name("calendar_e2e_host_hours_walk"),
    ": opens Free hours on the dev page as the walk host in a headless browser, reads what the list shows, then moves the first set still to come one day later the way the host does. Answers what it saw: {errors, now_shown, change_dates, warned, moved_from, moved_to, moved_said}.");
  let seen = {
    errors: [],
  };
  async function walk(page) {
    function lambda(e) {
      let r = seen.errors.push(String(e.message).split("\n")[0]);
      return r;
    }
    page.on("pageerror", lambda);
    await calendar_e2e_page_host_key_keep(page, host.host_key);
    let url = app_shared_url_dev_local_named("calendar");
    await page.goto(url);
    await page
      .getByRole("button", {
        name: "Free hours",
      })
      .first()
      .click({
        timeout: 30000,
      });
    await page.getByText("Now (since").first().waitFor({
      timeout: 30000,
    });
    await page.getByText("These meetings still happen").first().waitFor({
      timeout: 30000,
    });
    seen.now_shown = await page.getByText("Now (since").count();
    seen.change_dates = await page
      .getByRole("button", {
        name: "Change date",
      })
      .count();
    let warning_rows = page
      .locator("div", {
        hasText: "These meetings still happen",
      })
      .filter({
        hasText: "Booked by",
      });
    seen.warned = await warning_rows.count();
    await page
      .getByRole("button", {
        name: "Change date",
      })
      .first()
      .click();
    let input = page.locator("input[type=date]").first();
    seen.moved_from = await input.inputValue();
    seen.moved_to = new Date(
      Date.parse(seen.moved_from + "T00:00:00Z") + 86400000,
    )
      .toISOString()
      .slice(0, 10);
    await input.fill(seen.moved_to);
    await page
      .getByRole("button", {
        name: "Move",
      })
      .first()
      .click();
    await page.getByText("Moved.").first().waitFor({
      timeout: 30000,
    });
    seen.moved_said = "Moved.";
  }
  try {
    await playwright_test_blank(walk);
  } catch (e) {
    seen.errors.push(String(e.message).split("\n")[0]);
  }
  return seen;
}
