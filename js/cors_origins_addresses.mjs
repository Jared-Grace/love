import { arguments_assert } from "./arguments_assert.mjs";
import { machine_addresses_network } from "./machine_addresses_network.mjs";
import { server_port_https } from "./server_port_https.mjs";
import { server_port } from "./server_port.mjs";
import { https_prefix } from "./https_prefix.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function cors_origins_addresses() {
  "The addresses a phone opens this machine's pages at when it has to use the machine's number instead of its name - on both ports, over https, which is all a page from another device is ever served over here.";
  "Asked for on 2026-12-30: the sermon review opened by number on a phone hotspot and said no verses were written, because the store refused to let a page at that number read the sermons.";
  arguments_assert(arguments, 0);
  let p = https_prefix();
  let ports = [server_port_https(), server_port()];
  let r = [];
  for (let address of machine_addresses_network()) {
    for (let port of ports) {
      r.push(text_combine_multiple([p, address, ":", port]));
    }
  }
  return r;
}
