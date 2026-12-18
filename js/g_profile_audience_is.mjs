import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { g_profile_leader_valid_is } from "./g_profile_leader_valid_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { property_get } from "./property_get.mjs";
import { error_json } from "./error_json.mjs";
export function g_profile_audience_is(profile, audience) {
  "Whether somebody with this profile is in the group a passage speaks to.";
  "$plain audience";
  "LEADERS ASKS THE SAME SIEVE THE PLANT'S ELDER IS DEALT THROUGH, so there is one answer to who could lead.";
  "AN OLDER WIDOW IS ONE THE DECK CALLS OLDER OR ELDERLY, and a younger widow is every other one. 1 Timothy 5 draws its line at sixty and the deck holds no number, so middle-aged falls on the younger side.";
  "AN UNKNOWN WORD THROWS, because a misspelled group would otherwise be one nobody is in, and its passage would ask for a speaker for ever.";
  let gender = property_get(profile, "gender");
  let age = property_get(profile, "age");
  let marital_status = property_get(profile, "marital_status");
  let servitude = property_get(profile, "servitude");
  let female = equal(gender, "female");
  let male = equal(gender, "male");
  let old = list_includes(["older", "elderly"], age);
  let young = list_includes(["teenager", "young adult"], age);
  let widow = female && equal(marital_status, "widowed");
  if (equal(audience, "everyone")) {
    return true;
  }
  if (equal(audience, "leaders")) {
    let leads = g_profile_leader_valid_is(profile);
    return leads;
  }
  if (equal(audience, "women")) {
    return female;
  }
  if (equal(audience, "older_women")) {
    let r = female && old;
    return r;
  }
  if (equal(audience, "younger_wives")) {
    let r2 = female && young && equal(marital_status, "married");
    return r2;
  }
  if (equal(audience, "older_men")) {
    let r3 = male && old;
    return r3;
  }
  if (equal(audience, "younger_men")) {
    let r4 = male && young;
    return r4;
  }
  if (equal(audience, "widows")) {
    return widow;
  }
  if (equal(audience, "older_widows")) {
    let r5 = widow && old;
    return r5;
  }
  if (equal(audience, "younger_widows")) {
    let r6 = widow && not(old);
    return r6;
  }
  if (equal(audience, "bondservants")) {
    let eq = equal(servitude, "is a bondservant");
    return eq;
  }
  error_json({
    audience,
    hint: "not a group a passage can speak to",
  });
}
