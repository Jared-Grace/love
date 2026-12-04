import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { clipboard_copy } from "./clipboard_copy.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
export function app_shared_bible_share_card_extras(choices, extras) {
  "the share card's further copies, which the screen it was opened from puts there: each has the words on its button and a function answering the text it copies, asked when it is pressed. Most screens have none, which draws nothing.";
  arguments_assert(arguments, 2);
  for (let extra of extras) {
    let label = property_get(extra, "label");
    let copy_text_get = property_get(extra, "text_get");
    async function copy_extra() {
      let text = copy_text_get();
      await clipboard_copy(text);
      let check = emoji_check();
      app_shared_toast(check);
    }
    app_shared_button(choices, label, copy_extra);
  }
}
