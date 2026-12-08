import { arguments_assert } from "./arguments_assert.mjs";
export function app_calendar_host_step({
  step_key,
  title,
  done,
  locked,
  summary,
  screen,
  key,
  settings_get,
}) {
  arguments_assert(arguments, 1);
  ("One of the host page's setup steps: its draw hands screen the area, the host's session key and the settings as they stand when the step is opened - asked for then, since the page fetches them again after each save.");
  function draw(area) {
    let v = settings_get();
    let r = screen(area, key, v);
    return r;
  }
  let step = {
    key: step_key,
    title,
    done,
    locked,
    summary,
    draw,
  };
  return step;
}
