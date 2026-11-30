export function youtube_oauth_scope() {
  "The one permission asked of Google: to manage this account's YouTube channel.";
  "It is the narrowest word that still allows a video's title to be written, which is the whole errand. The read-only permission cannot write and the partner permissions reach accounts this is not, so anything else asked for would be permission held and never used.";
  "★ FORCE-SSL, BECAUSE A COMMENT NEEDS IT. Leaving a comment was refused on 2026-11-30 with 'insufficient authentication scopes' under the plain youtube permission; google's own list names youtube.force-ssl for writing comments, and it allows everything the plain one did. A sign-in made before the change keeps the old permission until it is made again.";
  let scope = "https://www.googleapis.com/auth/youtube.force-ssl";
  return scope;
}
