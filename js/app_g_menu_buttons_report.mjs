import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_dev_local } from "./app_shared_url_dev_local.mjs";
import { app_g } from "./app_g.mjs";
import { app_g_dev_tools_open_verify_player_click } from "./app_g_dev_tools_open_verify_player_click.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { playwright_test_url } from "./playwright_test_url.mjs";
import { text_combine } from "./text_combine.mjs";
export async function app_g_menu_buttons_report() {
  arguments_assert(arguments, 0);
  ("The size of every button in the menu that opens when the player taps their own character, as a real browser drew it, with a picture of that menu and one of the dev directory.");
  ("Read from the browser because the sizes asked for were already the same when one button came out taller: the picture at the front of its words was drawn by another font, and only the drawn button shows that.");
  ("The measuring is handed over as a STRING, because it runs where none of this repo's names exist.");
  let url = await app_shared_url_dev_local(app_g);
  let report = {};
  async function walk(page) {
    await page.locator('img[style*="pulseGlow"]').first().waitFor();
    ("the map goes on settling after the player is first drawn, and a tap landing before it has settled opens nothing");
    await page.waitForTimeout(8000);
    await app_g_dev_tools_open_verify_player_click(page);
    await page.getByText("Dev Tools").waitFor({
      timeout: 8000,
    });
    report.buttons = await page.evaluate(
      "[...document.querySelectorAll('button')].map(b => ({ text: b.textContent, height: b.getBoundingClientRect().height, font_size: getComputedStyle(b).fontSize }))",
    );
    let menu = folder_gitignore_join("app_g_menu_buttons_report_menu.png");
    await page.screenshot({
      path: menu,
    });
    await page.goto("about:blank");
    let combined = text_combine(url, "index");
    await page.goto(combined);
    await page.getByText("Dev routes").first().waitFor();
    report.directory = await page.innerText("body");
    let directory = folder_gitignore_join(
      "app_g_menu_buttons_report_directory.png",
    );
    await page.screenshot({
      path: directory,
    });
    report.pictures = [menu, directory];
  }
  await playwright_test_url(url, walk);
  return report;
}
