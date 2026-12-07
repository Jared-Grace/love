import { user_repo_path_combine } from "./user_repo_path_combine.mjs";
import { command_line_folder } from "./command_line_folder.mjs";
export async function android_record_compile() {
  "Compiles the recorder app's Kotlin (android/record, debug) without building or serving anything, so an edit can be checked quickly. A compile error throws with the compiler's whole output; a clean compile answers what it printed, warnings included. The alarms app's build tool builds it, as it does the recorder's other builds.";
  let folder = await user_repo_path_combine("android/alarms");
  let r = await command_line_folder(
    "./gradlew -q -p ../record compileDebugKotlin",
    folder,
  );
  return r;
}
