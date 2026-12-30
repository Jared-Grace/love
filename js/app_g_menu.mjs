import { fn_name } from "./fn_name.mjs";
import { app_g_view_set } from "./app_g_view_set.mjs";
import { html_remove } from "./html_remove.mjs";
import { app_g_menu_frame } from "./app_g_menu_frame.mjs";
import { emoji_pray } from "./emoji_pray.mjs";
import { text_combine } from "./text_combine.mjs";
import { app_g_menu_container } from "./app_g_menu_container.mjs";
import { app_g_button_back } from "./app_g_button_back.mjs";
import { app_g_container_text } from "./app_g_container_text.mjs";
import { property_get } from "./property_get.mjs";
import { g_conversation_key } from "./g_conversation_key.mjs";
import { property_set } from "./property_set.mjs";
import { app_g_player_save } from "./app_g_player_save.mjs";
import { g_prayer_conversation } from "./g_prayer_conversation.mjs";
import { app_shared_game_button_green } from "./app_shared_game_button_green.mjs";
import { app_g_day_discern_wanted_is } from "./app_g_day_discern_wanted_is.mjs";
import { app_g_day_discern } from "./app_g_day_discern.mjs";
import { app_g_day_discern_words } from "./app_g_day_discern_words.mjs";
import { app_g_button_uncolored } from "./app_g_button_uncolored.mjs";
import { app_g_study } from "./app_g_study.mjs";
import { app_g_new_game } from "./app_g_new_game.mjs";
import { app_g_page_reload } from "./app_g_page_reload.mjs";
import { app_g_menu_delete_request } from "./app_g_menu_delete_request.mjs";
import { app_shared_dev_shown_is } from "./app_shared_dev_shown_is.mjs";
import { app_g_dev_tools_open } from "./app_g_dev_tools_open.mjs";
export function app_g_menu(overlay, player) {
  ("the tap-yourself menu (Pray / Study / New Game / Dev Tools): a heading card over bare buttons, top-anchored in the frame ",
    fn_name("app_g_menu_container"),
    " gives it, spaced only by the margin every control already carries. every screen you can reach FROM here wears this same look, including the pray sub-screen, rather than the menu borrowing the prayer TURN's speaker card.");
  async function close() {
    await app_g_view_set(null);
    html_remove(overlay);
  }
  let container = app_g_menu_frame(overlay, close);
  let left = emoji_pray();
  let text = text_combine(left, " Pray");
  function lambda7() {
    ("the pray sub-screen wears the SAME menu frame as the top menu — a back-to-menu button, the heading card, then the prayer button. it is reached from the menu, so it is still the menu talking, not a person taking a conversation turn.\n\nit asks 'What would you like to pray?' with no 'else': nothing has been prayed yet on this screen. 'what else' names a REMAINDER, so it belongs only to a multi-part prayer once a first part is behind you — see ",
      fn_name("g_prayer_prompt_more"),
      ".");
    let sub = app_g_menu_container(overlay);
    function to_menu() {
      app_g_menu(overlay, player);
    }
    app_g_button_back(sub, to_menu);
    app_g_container_text(sub, "What would you like to pray?");
    async function lambda22() {
      let prayer = property_get(player, "prayer");
      let property_name = g_conversation_key();
      property_set(prayer, property_name, true);
      await app_g_player_save(player);
      close();
    }
    let words = g_prayer_conversation();
    app_shared_game_button_green(sub, words, lambda22);
    ("on a day walk (#day_unbelievers) this screen offers a SECOND prayer under the first: one for discernment about WHO to go to next, which on answering picks the person and lays the gold guide to them. it belongs here rather than on a bar of its own across the bottom of the map, because it is a prayer, and every other prayer in the game is prayed from this screen. a bar at the bottom also read as the primary action of the whole map, which put the walking second to a button.");
    ("it is ADDED, never swapped for the conversation prayer. the two ask for different things - one for who to go to, one for the conversation once you are there - so a walk needs BOTH, and hiding the older one behind the newer took away the prayer the player prays most. the always-present one also stays FIRST, so learning where it is survives a day starting.");
    ("it is offered for the whole of a day walk (",
      fn_name("app_g_day_discern_wanted_is"),
      "), gathering the believers for baptism included. there it is a help for whoever cannot find them, so its words change (",
      fn_name("app_g_day_discern_words"),
      ") and nothing waits for it to be prayed");
    if (app_g_day_discern_wanted_is()) {
      async function on_discern() {
        await app_g_day_discern();
        close();
      }
      let words_discern = app_g_day_discern_words();
      app_shared_game_button_green(sub, words_discern, on_discern);
    }
  }
  app_g_button_uncolored(container, text, lambda7);
  app_g_study(player, container, close);
  app_g_new_game(container, player);
  app_g_button_uncolored(container, "🔄 Refresh", app_g_page_reload);
  ('asking for what this phone has sent to be deleted comes after every choice about playing, as it does at the bottom of the bible apps\' settings (human 2026-12-05: "for g: add to menu (tapping player)").');
  app_g_menu_delete_request(container);
  ("dev tools only where they are offered at all, so a player of the deployed game is not shown a button into somebody else's test screens - and never a button that opens a directory the screens behind it would refuse");
  let dev_shown = app_shared_dev_shown_is();
  if (dev_shown) {
    app_g_button_uncolored(container, "🛠️ Dev Tools", app_g_dev_tools_open);
  }
}
