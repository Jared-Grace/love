import { arguments_assert } from "./arguments_assert.mjs";
import { text_split } from "./text_split.mjs";
import { list_size } from "./list_size.mjs";
import { list_all } from "./list_all.mjs";
import { list_get } from "./list_get.mjs";
import { integer_to } from "./integer_to.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { not } from "./not.mjs";
export function host_private_address_is(hostname) {
  arguments_assert(arguments, 1);
  ("Whether a host is written as a number address that only a home or office network hands out: 10.x.x.x, 192.168.x.x, or 172.16.x.x to 172.31.x.x. No machine on the internet is reached by one of these, so a page served from one was served from this same network.");
  ("2026-12-27: a phone opened the dev message page at https://10.39.33.241:8080, and because only localhost and names ending in .local were counted as this network, the message went to the real inbox beside messages from real people.");
  let parts = text_split(hostname, ".");
  let count = list_size(parts);
  if (not_equal(count, 4)) {
    return false;
  }
  function digits_is(part) {
    let d = /^[0-9]{1,3}$/.test(part);
    return d;
  }
  let all_digits = list_all(parts, digits_is);
  if (not(all_digits)) {
    return false;
  }
  let integer_text = list_get(parts, 0);
  let first = integer_to(integer_text);
  let integer_text2 = list_get(parts, 1);
  let second = integer_to(integer_text2);
  if (equal(first, 10)) {
    return true;
  }
  if (equal(first, 192) && equal(second, 168)) {
    return true;
  }
  let in_ =
    equal(first, 172) &&
    greater_than_equal(second, 16) &&
    less_than_equal(second, 31);
  return in_;
}
