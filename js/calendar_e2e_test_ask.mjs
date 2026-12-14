import { arguments_assert } from "./arguments_assert.mjs";
import { assert } from "./assert.mjs";
import { equal } from "./equal.mjs";
import { json_from } from "./json_from.mjs";
import { http_generic } from "./http_generic.mjs";
import { buffer_text_to } from "./buffer_text_to.mjs";
import { less_than } from "./less_than.mjs";
export async function calendar_e2e_test_ask(method, route, body, key) {
  arguments_assert(arguments, 4);
  ("Asks the calendar test server one question the way a page does and answers {status, body}. The site is fixed to the test server's workers.dev address and the route must be one the server answers, so nothing passed in can steer it anywhere else (human, 2026-11-29: \"calendar needs to have a lot of testing to make sure it works so that any future deploys won't break existing users\"). The repo's request answers bytes for a 2xx and throws for anything else, the throw carrying {statusCode, said} as JSON; both are turned back into {status, body}, because a refusal (401, 403, 409) is an answer a test checks, not a failure of the request.");
  let routes = [
    "alarms",
    "book",
    "cancel",
    "confirm",
    "delete_me",
    "free",
    "invite",
    "prove",
    "settings",
    "upcoming",
    "host_rules_save",
    "dated_save",
    "dated_delete",
    "schedule_save",
    "schedule_delete",
    "person_save",
  ];
  let b = routes.includes(route);
  assert(b);
  assert(equal(method, "GET") || equal(method, "POST"));
  let url = "https://calendar.christarose.workers.dev/calendar/api/" + route;
  let headers = {};
  if (key) {
    headers.authorization = "Bearer " + key;
  }
  let options = {
    method,
    headers,
    sleep: false,
  };
  if (equal(method, "GET")) {
    if (body.host) {
      let v = String(body.host);
      url = url + "?host=" + encodeURIComponent(v);
    }
  } else {
    options.body = body;
  }
  ("An answer that is not JSON, or a throw that carries no status, is kept whole as raw text rather than thrown again, so a test that fails says what came back.");
  function read(text) {
    try {
      let r3 = json_from(text);
      return r3;
    } catch (unread) {
      let r4 = {
        raw: String(text).slice(0, 2000),
      };
      return r4;
    }
  }
  async function once() {
    try {
      let bytes = await http_generic(url, options);
      let s = buffer_text_to(bytes);
      let r = {
        status: 200,
        body: read(s),
      };
      return r;
    } catch (e) {
      let message = String(e.message);
      let v2 = message.indexOf("{");
      let v3 = message.slice(v2);
      let refused = read(v3);
      if (equal(refused.statusCode, undefined)) {
        let r5 = {
          status: 0,
          body: {
            raw: (String(e) + " " + String(e.code)).slice(0, 2000),
          },
        };
        return r5;
      }
      let r2 = {
        status: refused.statusCode,
        body: read(refused.said),
      };
      return r2;
    }
  }
  ("A request that dies before any status comes back (status 0) is tried again, up to three times in all: it was seen dying on a different step each run, which is the connection, not the server's answer. A 4xx or 5xx is never retried, because that is the answer.");
  let answer = await once();
  let tries = 1;
  while (equal(answer.status, 0) && less_than(tries, 3)) {
    answer = await once();
    tries = tries + 1;
  }
  return answer;
}
