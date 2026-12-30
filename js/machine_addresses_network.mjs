import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import os from "os";
export function machine_addresses_network() {
  "The number addresses another device on the same network can reach this machine at, as the machine has them right now.";
  "A phone needs these where the machine's name does not answer: on a phone's own hotspot, the name service that turns the name into a number is not there, so only the number opens the page.";
  "They are read every time rather than written down, because the network hands out a new one at each connection.";
  arguments_assert(arguments, 0);
  let found = [];
  let interfaces = os.networkInterfaces();
  for (let name in interfaces) {
    for (let entry of interfaces[name]) {
      if (entry.internal) {
        continue;
      }
      if (not_equal(entry.family, "IPv4")) {
        continue;
      }
      found.push(entry.address);
    }
  }
  return found;
}
