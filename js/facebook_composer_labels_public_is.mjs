import { fn_name } from "./fn_name.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
export function facebook_composer_labels_public_is(labels) {
  "$plain labels";
  ("Whether the buttons of the open box for a new post, as ",
    fn_name("facebook_dialog_labels"),
    " writes them, say the post goes to the public.");
  ("★ TWO WORDINGS, BECAUSE FACEBOOK HAS SHOWN BOTH: 'Sharing with Public' until 2026-12-09, then a button reading 'Post audience' over 'Public'. Only those exact words count, so an audience reading anything else - friends, only me, a custom list - is not public.");
  function lambda(l) {
    let a = l.indexOf("Sharing with Public");
    let r2 =
      greater_than_equal(a, 0) ||
      greater_than_equal(l.indexOf("Post audience\nPublic"), 0);
    return r2;
  }
  let r = labels.some(lambda);
  return r;
}
