import puppeteer from "puppeteer";
import { youtube_studio_chrome_path } from "./youtube_studio_chrome_path.mjs";
import { youtube_studio_user_data_path } from "./youtube_studio_user_data_path.mjs";
import { sleep } from "./sleep.mjs";
export async function youtube_studio_switcher_html() {
  "Opens the uploader's browser profile with no window and answers each entry of youtube's channel switcher as its text and the start of its markup, so how an entry names its channel can be read.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let browser = await puppeteer.launch({
    headless: true,
    executablePath: youtube_studio_chrome_path(),
    ignoreDefaultArgs: ["--enable-automation"],
    userDataDir: youtube_studio_user_data_path(),
  });
  try {
    let pages = await browser.pages();
    let page = pages[0];
    let agent = await browser.userAgent();
    let v = agent.replace("HeadlessChrome", "Chrome");
    await page.setUserAgent(v);
    await page.goto("https://www.youtube.com/channel_switcher");
    await sleep(5000);
    let r = await page.evaluate(
      "Array.from(document.querySelectorAll('ytd-account-item-renderer')).map(e => ({text: (e.innerText || '').replace(/\\s+/g, ' ').trim(), data: JSON.stringify(e.data || e.__data && e.__data.data || null).slice(0, 1500)}))",
    );
    let r2 = {
      url: page.url(),
      r,
    };
    return r2;
  } finally {
    await browser.close();
  }
}
