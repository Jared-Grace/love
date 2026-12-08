import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_page_url } from "./calendar_page_url.mjs";
export function app_calendar_host_share_summary(
  share_locked,
  settings,
  no_link_name,
) {
  arguments_assert(arguments, 3);
  if (share_locked()) {
    let r2 = "Finish the screens above first";
    return r2;
  }
  let host = settings.host;
  let r = host ? calendar_page_url() + "#host=" + host.slug : no_link_name();
  return r;
}
