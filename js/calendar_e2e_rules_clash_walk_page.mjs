import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_page_host_key_keep } from "./calendar_e2e_page_host_key_keep.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_rules_clash_walk_page(host) {
  arguments_assert(arguments, 1);
  ("The page half of ",
    fn_name("calendar_e2e_rules_clash_walk"),
    ": opens Rules on the dev page as the walk host in a headless browser and reads the overlap warning. Answers {errors, warned, cards}: warned is how many times the warning shows, cards how many meeting cards the screen shows.");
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
        name: "Rules",
      })
      .first()
      .click({
        timeout: 30000,
      });
    await page.getByText("These meetings now overlap").first().waitFor({
      timeout: 30000,
    });
    seen.warned = await page.getByText("These meetings now overlap").count();
    seen.cards = await page.getByText("Booked by").count();
  }
  try {
    await playwright_test_blank(walk);
  } catch (e) {
    seen.errors.push(String(e.message).split("\n")[0]);
  }
  return seen;
}
