import { not_equal } from "./not_equal.mjs";
import { facebook_dialog_labels } from "./facebook_dialog_labels.mjs";
import { facebook_composer_labels_public_is } from "./facebook_composer_labels_public_is.mjs";
import { not } from "./not.mjs";
import { json_to } from "./json_to.mjs";
import { facebook_composer_ai_label_state } from "./facebook_composer_ai_label_state.mjs";
export async function facebook_composer_public_ai_off_assert(page) {
  "$plain page";
  "Throws unless the open box for a new post reads public and its AI label reads off, naming the buttons it did find.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let labels = await facebook_dialog_labels(page);
  let b = facebook_composer_labels_public_is(labels);
  if (not(b)) {
    throw new Error(
      "privacy does not read public; buttons: " + json_to(labels),
    );
  }
  let state = await facebook_composer_ai_label_state(page);
  if (not_equal(state, "off")) {
    throw new Error(
      "AI label does not read off but " +
        state +
        "; buttons: " +
        json_to(labels),
    );
  }
}
