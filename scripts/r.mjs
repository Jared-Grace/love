import { function_run_from_process_argv } from '../js/function_run_from_process_argv.mjs';
import { log_keep } from '../js/log_keep.mjs';
Error.stackTraceLimit = Infinity;
(async () => {
 let result=await function_run_from_process_argv()
  log_keep('r.mjs result:', result)
})();