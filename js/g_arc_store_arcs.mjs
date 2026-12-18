import { file_exists } from "./file_exists.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { property_get } from "./property_get.mjs";
import { not } from "./not.mjs";
export async function g_arc_store_arcs(path) {
  "The per-person entries of one chapter's file in any of the arc stores, or none at all when that store has never been written for the chapter.";
  "$plain path";
  "EVERY ARC STORE IS ONE SHAPE - a chapter code and a list of entries, each holding a person's number - so reading one is one question asked of many paths, and each store only says where its file is.";
  let exists = await file_exists(path);
  let none = not(exists);
  if (none) {
    let empty = [];
    return empty;
  }
  let chapter = await file_read_json(path);
  let arcs = property_get(chapter, "arcs");
  return arcs;
}
