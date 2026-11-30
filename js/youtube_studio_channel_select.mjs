import puppeteer from "puppeteer";
import { youtube_studio_chrome_path } from "./youtube_studio_chrome_path.mjs";
import { youtube_studio_user_data_path } from "./youtube_studio_user_data_path.mjs";
import { sleep } from "./sleep.mjs";
export async function youtube_studio_channel_select(channel_id) {
  "$plain channel_id";
  "Makes channel_id the channel the uploader's browser profile speaks as, so studio's pages for that channel open instead of saying there is no permission. Answers whether it had to switch, and how many channels it tried.";
  "★ ONE GOOGLE ACCOUNT, MANY CHANNELS, ONE SPOKEN AS AT A TIME. The human's channels all sit under one Google account; the profile speaks as one of them, and studio's address for any other answers 'you don't have permission to view this page' (seen 2026-11-30 for Jewish Bible Reading while the profile spoke as the lyric channel). Naming the channel in the address does not switch it.";
  "★ IT FINDS THE CHANNEL BY TRYING, NOT BY ITS NAME. youtube's channel switcher lists the channels by name and handle, never by id; so each entry is chosen in turn until studio, opened bare, lands on channel_id. Names change and ids do not, so nothing here has to be kept in step with a rename.";
  "The choice is kept in the profile, so the next upload starts on that channel; every uploader calls this first, so none relies on what the one before it left.";
  "★ THE ENTRY IS CLICKED AS A MOUSE CLICKS IT. A click sent from a script inside the page chose nothing - all eleven entries were tried that way on 2026-11-30 and studio stayed on the lyric channel - so the browser is told to move the pointer there and press.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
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
    let wanted = "/channel/" + channel_id;
    await page.goto("https://studio.youtube.com/");
    await sleep(4000);
    if (page.url().includes(wanted)) {
      let r = {
        switched: false,
        tried: 0,
      };
      return r;
    }
    await page.goto("https://www.youtube.com/channel_switcher");
    await sleep(4000);
    let count = await page.evaluate(
      "document.querySelectorAll('ytd-account-item-renderer').length",
    );
    for (let i = 0; i < count; i++) {
      if (i > 0) {
        await page.goto("https://www.youtube.com/channel_switcher");
        await sleep(4000);
      }
      let items = await page.$$("ytd-account-item-renderer");
      await items[i].scrollIntoView();
      await items[i].click();
      await sleep(6000);
      await page.goto("https://studio.youtube.com/");
      await sleep(4000);
      if (page.url().includes(wanted)) {
        let r2 = {
          switched: true,
          tried: i + 1,
        };
        return r2;
      }
    }
    throw new Error(
      "no channel in the switcher opens studio on " +
        channel_id +
        " - tried " +
        count +
        ", studio is on " +
        page.url(),
    );
  } finally {
    await browser.close();
  }
}
