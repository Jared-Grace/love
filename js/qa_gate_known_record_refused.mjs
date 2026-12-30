import { fn_name } from "./fn_name.mjs";
export function qa_gate_known_record_refused() {
  "The gates whose complaints are never written down as already known by the command that does that for the others.";
  "Each of these is about what a command may do without anybody being asked. Recording one of its names is the same act as approving it, so it is a person's to say one name at a time, and a command that takes a whole complaint at once must not be able to say it for them.";
  let refused = [
    fn_name("permission_grants_gate_run"),
    fn_name("permission_settings_local_gate_run"),
    fn_name("functions_selects_unsafe_gate_run"),
  ];
  return refused;
}
