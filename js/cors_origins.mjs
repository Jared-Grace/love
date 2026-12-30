import { server_url } from "./server_url.mjs";
import { cors_origins_addresses } from "./cors_origins_addresses.mjs";
import { server_url_local } from "./server_url_local.mjs";
import { firebase_project_url_jg } from "./firebase_project_url_jg.mjs";
import { cloudflare_site_url } from "./cloudflare_site_url.mjs";
import { server_url_local_https } from "./server_url_local_https.mjs";
import { server_url_local_https_port_plain } from "./server_url_local_https_port_plain.mjs";
export function cors_origins() {
  "Every address a page of this repo's is really opened at, which is the list the file store is told may read from it.";
  "A browser will fetch a file from another place quite happily and then refuse to let the page read what came back, unless the store names the address the page came from. So a page opened at an address missing from here does not fail loudly - the fetch answers, the reading is refused, and the page paints nothing. That is what it looked like: the bible app showed a blank screen on a phone and the whole chapter on the machine it was built on.";
  "All three are worked out rather than written down, and the middle one is why. The name a phone reaches this machine by is different on every machine, so a list written by hand is a list that is right here and wrong on the next computer somebody runs this on - and because it is a personal machine's name, writing it down would also put it in a public record where it does not belong.";
  let here = server_url();
  let network = server_url_local();
  let published = firebase_project_url_jg();
  let site = cloudflare_site_url();
  ("the same server reached over https as well, because a page that records has to be opened there - a browser gives the camera only to an https page - and a page opened at an address missing from here reads nothing from the store");
  let network_https = server_url_local_https();
  ("and over https on the plain port, which answers both, for a page opened at an address a browser rewrote to https");
  let network_https_plain = server_url_local_https_port_plain();
  let named = [
    here,
    network,
    network_https,
    network_https_plain,
    published,
    site,
  ];
  ("and the machine's number addresses as it has them now, for a network where the name does not answer");
  let numbered = cors_origins_addresses();
  let r = named.concat(numbered);
  return r;
}
