import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { ternary } from "./ternary.mjs";
import { html_code_element } from "./html_code_element.mjs";
export function html_code_service_worker_register(registers) {
  "On any /dev/ path the service worker is UNREGISTERED, never registered — the dev bundle rebuilds constantly and network_first would serve a stale cached copy on the first failed fetch (the 'no verses written yet' bug). Its scope is '/', so unregistering from one dev page frees every dev page. Registration stays only for non-dev pages that asked for it, preserving prod offline.";
  "what this receives is whether the page registers, which is not the same question as whether it can be installed - the caller decides that, and the two answers differ for a page that wants the cache and no install banner";
  "2026-12-03: a live page that does NOT register asks the worker to UPDATE and no longer removes it. From 2026-09-03 it removed it, because the worker then answered for every app and handed readers old builds. The worker now answers only for the apps that opted in, so the removal protected nobody, and measured on christarose.org it cost the bible app its offline copy: two visits and it opened with no network, the home page after them and it did not. Updating still reaches a device that holds an old worker, because the new one replaces it.";
  "2026-12-03: the first visit keeps its own page too. The worker starts after the page and its scripts have already come, so nothing was kept until a second visit, and a reader who visited once, saved the bible and lost the network met a page that would not open. Once the worker takes the page over, the page asks again for itself and for what it loaded from this site, and the worker keeps those.";
  let attributes_none = {};
  let registrations_each_before =
    "navigator.serviceWorker.getRegistrations().then(function (registrations) { registrations.forEach(function (registration) { registration.";
  let registrations_each_after = "; }); });";
  let unregister = text_combine_multiple([
    registrations_each_before,
    "unregister()",
    registrations_each_after,
  ]);
  let update = text_combine_multiple([
    registrations_each_before,
    "update().catch(function () {})",
    registrations_each_after,
  ]);
  let keep = text_combine_multiple([
    "var worker_keep = function () { ",
    "var loaded = performance.getEntriesByType('resource').map(function (entry) { return entry.name; }); ",
    "loaded.concat([location.href]).forEach(function (address) { ",
    "if (address.indexOf(location.origin + '/') === 0 && address.indexOf('/cdn-cgi/') === -1) { fetch(address).catch(function () {}); } ",
    "}); }; ",
    "var worker_taken = function () { ",
    "if (document.readyState === 'complete') { worker_keep(); } else { window.addEventListener('load', worker_keep, { once: true }); } }; ",
    "if (!navigator.serviceWorker.controller) { navigator.serviceWorker.addEventListener('controllerchange', worker_taken, { once: true }); } ",
  ]);
  let registering = text_combine_multiple([
    keep,
    "navigator.serviceWorker.register('/service-worker.js');",
  ]);
  let live = ternary(registers, registering, update);
  let code = text_combine_multiple([
    "if ('serviceWorker' in navigator) { if (location.pathname.indexOf('/dev/') !== -1) { ",
    unregister,
    " } else { ",
    live,
    " } }",
  ]);
  let r = html_code_element("script", attributes_none, code);
  return r;
}
