import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { html_hash_set_object } from "./html_hash_set_object.mjs";
export function app_calendar_hash_key_drop(hash, slug) {
  arguments_assert(arguments, 2);
  ("Takes a guest key out of the address, keeping the host it names, or a reload of a #key= link would bring back a key the server no longer knows.");
  if (not(hash.key)) {
    return;
  }
  html_hash_set_object(
    slug
      ? {
          host: slug,
        }
      : {},
  );
}
