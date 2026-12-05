import { app_shared_container_blue } from "./app_shared_container_blue.mjs";
import { each } from "./each.mjs";
import { app_shared_text_body } from "./app_shared_text_body.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function app_supper_prayers_render(root) {
  let prayer_card = app_shared_container_blue(root);
  function lambda(item) {
    let text = text_combine_multiple([
      "Heavenly Father, in the name of the Father, and of the Son, and of the Holy Spirit: Have mercy on us sinners. Thanks. Help. Bless this ",
      item,
      ". Amen.",
    ]);
    app_shared_text_body(prayer_card, text);
  }
  each(["bread", "fruit of the vine"], lambda);
  app_shared_text_body(prayer_card, "Sing hymn");
}
