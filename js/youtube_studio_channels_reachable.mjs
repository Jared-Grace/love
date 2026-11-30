import puppeteer from "puppeteer";
import { fn_name } from "./fn_name.mjs";
import { youtube_studio_chrome_path } from "./youtube_studio_chrome_path.mjs";
import { youtube_studio_user_data_path } from "./youtube_studio_user_data_path.mjs";
import { sleep } from "./sleep.mjs";
export async function youtube_studio_channels_reachable() {
  "Opens the uploader's browser profile with no window and answers which channel studio opens on by itself, and which channels youtube's channel switcher offers - each with its name and link - so a failed upload to a sibling channel can be told apart from a missing sign-in.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  ("What runs inside the page is written as text, for the reason $fn ",
    fn_name("youtube_studio_upload_private"),
    " gives.");
  let browser = await puppeteer.launch({
    headless: true,
    executablePath: youtube_studio_chrome_path(),
    ignoreDefaultArgs: ["--enable-automation"],
    userDataDir: youtube_studio_user_data_path(),
    defaultViewport: {
      width: 1400,
      height: 1000,
    },
  });
  try {
    let pages = await browser.pages();
    let page = pages[0];
    let agent = await browser.userAgent();
    let v = agent.replace("HeadlessChrome", "Chrome");
    await page.setUserAgent(v);
    page.setDefaultTimeout(60000);
    await page.goto("https://studio.youtube.com/");
    await sleep(5000);
    let studio_url = page.url();
    await page.goto("https://www.youtube.com/channel_switcher");
    await sleep(5000);
    let switcher = await page.evaluate(
      "Array.from(document.querySelectorAll('ytd-account-item-renderer, a[href*=\"/channel/\"], tp-yt-paper-item')).map(e => (e.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 120) + ' | ' + (e.href || (e.querySelector('a') || {}).href || '')).slice(0, 30)",
    );
    let r = {
      studio_url,
      switcher_url: page.url(),
      switcher,
    };
    return r;
  } finally {
    await browser.close();
  }
}
