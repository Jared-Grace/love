import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
export async function facebook_failure_picture_take(page, name) {
  "$plain name";
  "Saves a picture of the page as it stood when a facebook run stopped, under a name that holds the moment it was taken, and answers where it went.";
  "★ A FAILURE'S PICTURE MUST OUTLIVE THE NEXT RUN. The step pictures are numbered from zero each run, so a later run writes over them; on 2026-12-17 the 12:38 PM psalm run failed opening the post box, the 5 PM run replaced its picture, and the cause could not be seen.";
  let stamp = new Date().toISOString().replace(/[:.]/g, "-");
  let picture = folder_gitignore_join(name + "_failed_" + stamp + ".png");
  await page.screenshot({
    path: picture,
  });
  return picture;
}
