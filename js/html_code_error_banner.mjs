import { fn_name } from "./fn_name.mjs";
import { html_error_banner_copy_button_style } from "./html_error_banner_copy_button_style.mjs";
import { html_code_style_text } from "./html_code_style_text.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_set } from "./property_set.mjs";
import { app_shared_close_texts } from "./app_shared_close_texts.mjs";
import { app_shared_text_in_language_code } from "./app_shared_text_in_language_code.mjs";
import { html_button_copy_text } from "./html_button_copy_text.mjs";
import { html_error_banner_copied_text } from "./html_error_banner_copied_text.mjs";
import { html_error_banner_copy_manual_text } from "./html_error_banner_copy_manual_text.mjs";
import { server_url_api } from "./server_url_api.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { html_code_element } from "./html_code_element.mjs";
export function html_code_error_banner() {
  "A page cannot be asked what went wrong when the page is a phone. On any /dev/ path only, an uncaught error and a rejected promise nobody caught are painted into a band along the bottom of the screen, so a boot that dies shows its message where the person testing can read it instead of leaving a white page and nothing else. Deliberately /dev/ only, the same test the service worker snippet makes: a person playing the real site is not helped by a stack trace, and showing them one would be a change to what the site is rather than a way of finding out what it does.";
  "It is written as page text rather than as one of this repo's functions because it has to be standing BEFORE the app's own script runs - a handler installed by code that never got to run catches nothing, which is the exact case it exists for.";
  "A message nobody can carry away is half an answer. Reading a stack trace off a phone and typing it back out by hand is the slowest part of testing there, so the band carries a copy control - wearing the same words as every other copy control in these apps, asked for rather than written out here.";
  "The clipboard is asked for in two ways because on a phone the modern way is not there at all: these pages are reached over plain http, where a browser hands out no clipboard, so the older way is the ordinary path here rather than a rare one. If both are refused the message is selected instead, which leaves a person one press and hold from the same result.";
  ("The same message is also sent to the dev server, which writes it down. Showing it was only half the answer: it still needed a person to read a stack trace off a phone and type it back out, and the one time that mattered - a quiz that threw at the learner on every correct press - that person was the learner. Now the error arrives without anybody carrying it, and whoever comes to fix it asks ",
    fn_name("dev_error_log_recent"),
    " instead of asking them.");
  ("The address of the page goes with it, because these apps put what is on the screen into the address, so it names the lesson and the quiz that were showing.");
  ("The send is deliberately deaf to its own outcome: it is running inside the handler for uncaught errors, so a failed send that was allowed to reject would be caught here and sent again, and again. It is also only ever reached on a /dev/ path, where the server that answers is this machine's own.");
  let attributes_none = {};
  let style =
    "position:fixed;left:0;right:0;bottom:0;max-height:60vh;overflow:auto;margin:0;padding:1rem;z-index:2147483647;background:#ffdddd;color:#900;font:0.9rem monospace;white-space:pre-wrap;border-top:0.25rem solid #900";
  let button_style = html_error_banner_copy_button_style();
  let button_style_text = html_code_style_text(button_style);
  ("A WAY TO PUT IT AWAY (human 2026-12-01: it went red at the bottom, there was copy, but no way to dismiss). The band sits over the bottom of the app, which is where the buttons often are, so a band that cannot be closed shuts the person testing out of the app they were testing. Once closed it stays closed for that page, the same rule the could-not-start notice keeps: an error thrown on every frame would otherwise raise it again the instant it was put away. Each error is still sent to the dev server first, so closing it loses nothing.");
  let close_style = object_copy(button_style);
  property_set(close_style, "display", "inline-block");
  property_set(close_style, "float", "right");
  let close_style_text = html_code_style_text(close_style);
  let close_texts = app_shared_close_texts();
  let close_text = app_shared_text_in_language_code(close_texts, "eng");
  let copy_text = html_button_copy_text();
  let copied_text = html_error_banner_copied_text();
  let manual_text = html_error_banner_copy_manual_text();
  let api_url = server_url_api();
  let code = text_combine_multiple([
    "if (location.pathname.indexOf('/dev/') !== -1) { ",
    "var dev_error_words = null; var dev_error_button = null; var dev_error_closed = false; ",
    "var dev_error_said = function (words) { dev_error_button.textContent = words; }; ",
    "var dev_error_select = function () { ",
    "var range = document.createRange(); range.selectNodeContents(dev_error_words); ",
    "var selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); }; ",
    "var dev_error_copy_older = function () { ",
    "var area = document.createElement('textarea'); area.value = dev_error_words.textContent; ",
    "area.setAttribute('style', 'position:fixed;top:0;left:0;opacity:0'); ",
    "document.body.appendChild(area); area.select(); ",
    "var done = false; try { done = document.execCommand('copy'); } catch (e) { done = false; } ",
    "area.parentNode.removeChild(area); ",
    "if (done) { dev_error_said('",
    copied_text,
    "'); return; } ",
    "dev_error_select(); dev_error_said('",
    manual_text,
    "'); }; ",
    "var dev_error_copy = function () { ",
    "var said_copied = function () { dev_error_said('",
    copied_text,
    "'); }; ",
    "if (navigator.clipboard && navigator.clipboard.writeText) { ",
    "navigator.clipboard.writeText(dev_error_words.textContent).then(said_copied, dev_error_copy_older); return; } ",
    "dev_error_copy_older(); }; ",
    "var dev_error_start = function () { ",
    "var box = document.createElement('pre'); box.id = 'dev-error-banner'; ",
    "box.setAttribute('style', '",
    style,
    "'); ",
    "dev_error_button = document.createElement('button'); ",
    "dev_error_button.setAttribute('style', '",
    button_style_text,
    "'); ",
    "dev_error_button.onclick = dev_error_copy; ",
    "var close = document.createElement('button'); ",
    "close.setAttribute('style', '",
    close_style_text,
    "'); ",
    "close.textContent = '",
    close_text,
    "'; ",
    "close.onclick = function () { box.style.display = 'none'; dev_error_closed = true; }; ",
    "dev_error_words = document.createElement('span'); ",
    "box.appendChild(close); box.appendChild(dev_error_button); box.appendChild(dev_error_words); ",
    "document.body.appendChild(box); }; ",
    "var dev_error_nothing = function () {}; ",
    "var dev_error_send = function (kind, message) { ",
    "var body = JSON.stringify({ f_name: '",
    fn_name("dev_error_log_add"),
    "', args: [kind, String(message), location.href] }); ",
    "var asked = fetch('",
    api_url,
    "', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body }); ",
    "asked.then(dev_error_nothing, dev_error_nothing); }; ",
    "var dev_error_show = function (kind, message) { ",
    "dev_error_send(kind, message); ",
    "if (dev_error_closed) { return; } ",
    "if (!dev_error_words) { dev_error_start(); } ",
    "dev_error_words.textContent = dev_error_words.textContent + kind + ': ' + message + '\\n'; ",
    "dev_error_said('",
    copy_text,
    "'); }; ",
    "window.addEventListener('error', function (e) { ",
    "dev_error_show('error', (e.message || e.error) + ' @ ' + e.filename + ':' + e.lineno); }); ",
    "window.addEventListener('unhandledrejection', function (e) { ",
    "var reason = e.reason; ",
    "dev_error_show('unhandled', (reason && reason.stack) || reason); }); }",
  ]);
  let r = html_code_element("script", attributes_none, code);
  return r;
}
