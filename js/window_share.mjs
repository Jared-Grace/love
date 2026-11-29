import { browser_is } from "./browser_is.mjs";
import { equal } from "./equal.mjs";
export async function window_share(url) {
  "Hands url to the device's share sheet and says what came of it: shared, cancelled, or refused - refused also where there is no share sheet at all. Copies nothing, so the caller decides what a refusal leads to.";
  "2026-11-26, at the human's report that a second share in the bible app did nothing: a refusal was being swallowed, which made the press look dead. Not picked: retrying the share, which would be refused the same way.";
  "2026-11-29: the reason shown on the human's phone was InvalidStateError - the first sheet in a page never reports back, so the page thinks one is still open until a refresh, and nothing a page can do closes it. So a refusal no longer copies the link here; the caller opens something of its own instead.";
  let b = browser_is();
  let can_share = b && navigator.share;
  if (can_share) {
    try {
      await navigator.share({
        url,
      });
      let r = "shared";
      return r;
    } catch (e) {
      if (e && equal(e.name, "AbortError")) {
        let r2 = "cancelled";
        return r2;
      }
    }
  }
  let r3 = "refused";
  return r3;
}
