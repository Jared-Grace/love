import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_host_steps_open() {
  arguments_assert(arguments, 0);
  ("Opens each step on the host's home on the dev page, as a fresh test host in a headless browser, and keeps every error the page throws while opening it (human, 2026-12-09: \"Sorry - didn't finish loading when opening free hours\"). Answers {ok, steps:[{title, errors, notice}]}; notice is true when the could-not-start notice is on the page.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let page_url = app_shared_url_dev_local_named("calendar");
  let host_key_name = text_combine_multiple([
    fn_name("app_calendar"),
    " host_key",
  ]);
  let titles = ["About you", "Free hours", "Busy times", "Rules", "Share"];
  let steps = [];
  function host_key_keep(kept) {
    let v = JSON.stringify({
      value: kept.key,
    });
    localStorage.setItem(kept.name, v);
  }
  async function walk(page) {
    let errors = [];
    function errored(e) {
      errors.push(String(e.message).split("\n")[0]);
    }
    function logged(m) {
      if (m.type() === "error") {
        errors.push(m.text().split("\n")[0]);
      }
    }
    page.on("pageerror", errored);
    page.on("console", logged);
    await page.addInitScript(host_key_keep, {
      name: host_key_name,
      key: host.host_key,
    });
    for (let title of titles) {
      errors.length = 0;
      let notice = false;
      let locked = false;
      try {
        await page.goto(page_url);
        let button = page
          .getByRole("button", {
            name: title,
          })
          .first();
        await button.waitFor({
          timeout: 30000,
        });
        ("A step a fresh host cannot open yet (Share waits for the steps before it) is drawn disabled; it is noted as locked and not clicked.");
        locked = await button.isDisabled();
        if (!locked) {
          await button.click({
            timeout: 30000,
          });
        }
        await page.waitForTimeout(3000);
        ("The notice is always on the page, hidden; only a shown one means the step broke.");
        notice = await page
          .getByText("didn't finish loading")
          .first()
          .isVisible();
      } catch (e) {
        errored(e);
      }
      steps.push({
        title,
        errors: errors.slice(),
        notice,
        locked,
      });
    }
  }
  await playwright_test_blank(walk);
  await calendar_e2e_test_hosts_remove();
  function clean(s) {
    let r = s.errors.length === 0 && !s.notice;
    return r;
  }
  let r = {
    ok: steps.every(clean),
    steps,
  };
  return r;
}
