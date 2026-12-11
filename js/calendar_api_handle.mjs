import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_db_waiting_expire } from "./calendar_db_waiting_expire.mjs";
import { calendar_db_session_uid } from "./calendar_db_session_uid.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { calendar_db_host_alarms } from "./calendar_db_host_alarms.mjs";
import { calendar_db_soon_minutes } from "./calendar_db_soon_minutes.mjs";
import { calendar_db_host_free } from "./calendar_db_host_free.mjs";
import { calendar_messenger_name_usable } from "./calendar_messenger_name_usable.mjs";
import { calendar_host_window } from "./calendar_host_window.mjs";
import { calendar_db_guest_limit_read } from "./calendar_db_guest_limit_read.mjs";
import { calendar_db_guest_proofs_read } from "./calendar_db_guest_proofs_read.mjs";
import { not } from "./not.mjs";
import { calendar_db_proof_start } from "./calendar_db_proof_start.mjs";
import { calendar_db_session_create } from "./calendar_db_session_create.mjs";
import { calendar_db_proven_book } from "./calendar_db_proven_book.mjs";
import { list_includes } from "./list_includes.mjs";
import { owner_email } from "./owner_email.mjs";
import { calendar_db_upcoming } from "./calendar_db_upcoming.mjs";
import { calendar_db_proofs_waiting } from "./calendar_db_proofs_waiting.mjs";
import { calendar_db_cancel } from "./calendar_db_cancel.mjs";
import { calendar_db_person_delete } from "./calendar_db_person_delete.mjs";
import { calendar_db_invite } from "./calendar_db_invite.mjs";
import { calendar_db_settings } from "./calendar_db_settings.mjs";
import { calendar_db_proof_confirm } from "./calendar_db_proof_confirm.mjs";
import { calendar_db_confirm_messenger } from "./calendar_db_confirm_messenger.mjs";
import { calendar_db_confirm } from "./calendar_db_confirm.mjs";
import { calendar_db_host_rules_save } from "./calendar_db_host_rules_save.mjs";
import { calendar_db_host_messenger_save } from "./calendar_db_host_messenger_save.mjs";
import { calendar_db_person_save } from "./calendar_db_person_save.mjs";
import { calendar_db_host_save } from "./calendar_db_host_save.mjs";
import { calendar_db_schedule_save } from "./calendar_db_schedule_save.mjs";
import { calendar_db_schedule_delete } from "./calendar_db_schedule_delete.mjs";
import { calendar_db_dated_save } from "./calendar_db_dated_save.mjs";
import { calendar_db_dated_delete } from "./calendar_db_dated_delete.mjs";
export async function calendar_api_handle(
  db,
  outside,
  method,
  route,
  body,
  key,
  now_iso,
) {
  arguments_assert(arguments, 7);
  ("Answers one calendar request as {status, body}, with no web objects in it, so the whole of what the Worker decides can be run and checked in node. route is the part after /calendar/api/; body is the query (GET) or the JSON sent (POST); key is the session key the page holds, or null.");
  ("outside holds what reaches past the database, so a test can stand in for it: rate_ok() (the Worker's rate limiter for this caller), turnstile_ok(token) (Cloudflare's are-you-a-person check), uid_new() (a fresh guest uid), firebase_claims(id_token) (a checked Firebase sign-in ticket's claims, or null), and soon_minutes (null, or on the test Worker how many minutes from now its one extra test time starts).");
  ("★ GUESTS NEVER SIGN IN. A first booking makes the guest and answers a session key, which the page keeps and offers as a private link; a later booking or cancel sends that key. HOSTS sign in with the site's Firebase account (login_firebase, owner only, for now), and the sign-in ends in a key the same way, so there is one kind of session. A Facebook sign-in was built for other hosts and removed unused (human, 2026-12-01); fb_ sessions remain only for the browser walks' throwaway hosts.");
  ("★ ONLY A SIGNED-IN HOST MAY HOST: a session whose uid starts fb_ or firebase_. A guest key never reaches the host routes. firebase_ sessions are made only for ",
    fn_name("owner_email"),
    ", so another Firebase account cannot host. To move off Firebase, replace login_firebase; nothing else here depends on it.");
  ("★ A GUEST IS PROVEN BEFORE THEY BOOK (human, 2026-11-20). prove takes who the guest is and answers a code and a link that opens WhatsApp to the host with it typed; the host, seeing it arrive, sends confirm with the code and the number it came from. Only then does book take a time, and the meeting it writes is confirmed at once - so no guest ever holds a booking that is only a request.");
  ("Meetings booked before proofs still wait for their own code: confirm falls back to them when no proof holds the code, and every request first cancels those left waiting 24 hours.");
  ("A host who has set a Messenger name also takes Messenger bookings (via messenger): the code is sent from Messenger, and confirm then takes the sender's profile link in place of a number.");
  let reply = function lambda(status, value) {
    let r = {
      status,
      body: value,
    };
    return r;
  };
  await calendar_db_waiting_expire(db, now_iso);
  let uid = key ? await calendar_db_session_uid(db, key) : null;
  let wanted_post = [
    "prove",
    "book",
    "confirm",
    "cancel",
    "delete_me",
    "person_save",
    "host_save",
    "host_rules_save",
    "host_messenger_save",
    "schedule_save",
    "schedule_delete",
    "dated_save",
    "dated_delete",
    "invite",
    "login_firebase",
  ];
  let wanted_get = ["free", "upcoming", "settings", "alarms"];
  let known = wanted_post.includes(route)
    ? "POST"
    : wanted_get.includes(route)
      ? "GET"
      : null;
  if (equal(known, null)) {
    let r2 = reply(404, {
      ok: false,
      reason: "route",
    });
    return r2;
  }
  if (not_equal(known, method)) {
    let r3 = reply(405, {
      ok: false,
      reason: "method",
    });
    return r3;
  }
  if (equal(route, "alarms")) {
    ("Public, like free: times only, for the host's phone to ring by. No key is asked, so no secret has to live on the phone.");
    let slug6 = String(body.host);
    let alarms = await calendar_db_host_alarms(db, slug6, now_iso);
    if (equal(alarms, null)) {
      let r_alarms_none = reply(404, {
        ok: false,
        reason: "no_host",
      });
      return r_alarms_none;
    }
    let r_alarms = reply(200, {
      ok: true,
      ...alarms,
    });
    return r_alarms;
  }
  if (equal(route, "free")) {
    let slug2 = String(body.host);
    let soon_shown = await calendar_db_soon_minutes(
      db,
      slug2,
      uid,
      outside.soon_minutes,
    );
    let free = await calendar_db_host_free(db, slug2, now_iso, 0, soon_shown);
    if (equal(free.host, null)) {
      let r4 = reply(404, {
        ok: false,
        reason: "no_host",
      });
      return r4;
    }
    let host = {
      name: free.host.name,
      timezone: free.host.timezone,
      meeting_minutes: free.host.meeting_minutes,
      messenger: calendar_messenger_name_usable(free.host.messenger),
      ...calendar_host_window(free.host),
    };
    ('A guest who sends their key is told how many meetings they hold with this host and the most allowed (guest), so a guest already at the limit sees their meetings rather than hours they cannot book (human: "so that you only see existing meeting, and you can cancel to schedule a new one"). Without a key, guest is null.');
    let me = equal(uid, null)
      ? null
      : await db
          .prepare("SELECT whatsapp FROM people WHERE uid = ?1")
          .bind(uid)
          .first();
    let guest = equal(uid, null)
      ? null
      : await calendar_db_guest_limit_read(
          db,
          slug2,
          uid,
          equal(me, null) ? "" : me.whatsapp,
          null,
          now_iso,
        );
    ("proof says where a guest who sends their key stands: null (never asked), waiting for their code, or proven.");
    ("guest_proofs is every app the guest has asked to be proven on, newest first, since they may be proven on both; proof is the newest of them, for a page loaded before guest_proofs existed.");
    let guest_proofs = equal(uid, null)
      ? []
      : await calendar_db_guest_proofs_read(db, slug2, uid);
    let proof = equal(guest_proofs.length, 0) ? null : guest_proofs[0];
    let r5 = reply(200, {
      ok: true,
      host,
      slots: free.slots,
      guest,
      proof,
      guest_proofs,
    });
    return r5;
  }
  if (equal(route, "prove") || equal(route, "book")) {
    let b = await outside.rate_ok();
    if (not(b)) {
      let r6 = reply(429, {
        ok: false,
        reason: "rate",
      });
      return r6;
    }
  }
  if (equal(route, "prove")) {
    ("A stranger's first request, so the are-you-a-person check guards it. A later book needs none: only a guest the host has proven can book, and the rate limit still holds.");
    let v = String(body.turnstile);
    let b2 = await outside.turnstile_ok(v);
    if (not(b2)) {
      let r7 = reply(403, {
        ok: false,
        reason: "turnstile",
      });
      return r7;
    }
    let guest_uid = equal(uid, null) ? outside.uid_new() : uid;
    let slug3 = String(body.host);
    ('A guest\'s name is never stored, even from a page built before the form stopped asking for one (human, 2026-11-24: "goal is collect less info to have less PIN or PII").');
    let name2 = "";
    let timezone2 = String(body.timezone);
    let via2 = String(body.via);
    let id2 = outside.uid_new();
    let started = await calendar_db_proof_start(
      db,
      guest_uid,
      slug3,
      name2,
      timezone2,
      via2,
      now_iso,
      id2,
    );
    if (not(started.ok)) {
      let r8 = reply(400, started);
      return r8;
    }
    let key_given = equal(uid, null)
      ? await calendar_db_session_create(db, guest_uid, now_iso)
      : null;
    let r9 = reply(200, {
      ...started,
      key: key_given,
    });
    return r9;
  }
  if (equal(route, "book")) {
    if (equal(uid, null)) {
      let r_unproven = reply(403, {
        ok: false,
        reason: "unproven",
        start_utc: null,
      });
      return r_unproven;
    }
    let slug5 = String(body.host);
    let timezone5 = String(body.timezone);
    let day2 = String(body.day);
    let start_minute2 = Number(body.start_minute);
    let weekly2 = equal(body.weekly, true);
    let id5 = outside.uid_new();
    let soon_bookable = await calendar_db_soon_minutes(
      db,
      slug5,
      uid,
      outside.soon_minutes,
    );
    let booked = await calendar_db_proven_book(
      db,
      uid,
      slug5,
      timezone5,
      day2,
      start_minute2,
      weekly2,
      now_iso,
      id5,
      soon_bookable,
      list_includes(["whatsapp", "messenger"], body.via) ? body.via : null,
    );
    let r_booked = reply(booked.ok ? 200 : 409, booked);
    return r_booked;
  }
  if (equal(route, "login_firebase")) {
    let v2 = String(body.id_token);
    let claims = await outside.firebase_claims(v2);
    if (equal(claims, null)) {
      let r17 = reply(401, {
        ok: false,
        reason: "token",
      });
      return r17;
    }
    let right = owner_email();
    if (not_equal(claims.email, right)) {
      let r18 = reply(403, {
        ok: false,
        reason: "host_only",
      });
      return r18;
    }
    let host_key = await calendar_db_session_create(
      db,
      "firebase_" + claims.sub,
      now_iso,
    );
    let r19 = reply(200, {
      ok: true,
      key: host_key,
    });
    return r19;
  }
  if (equal(uid, null)) {
    let r10 = reply(401, {
      ok: false,
      reason: "key",
    });
    return r10;
  }
  if (equal(route, "upcoming")) {
    let meetings = await calendar_db_upcoming(db, uid, now_iso);
    ("proofs are the guests waiting for this person, as a host, to see their code arrive; a guest hosts nobody, so theirs is empty.");
    let proofs = await calendar_db_proofs_waiting(db, uid, now_iso);
    let r11 = reply(200, {
      ok: true,
      meetings,
      proofs,
    });
    return r11;
  }
  if (equal(route, "cancel")) {
    let id3 = String(body.id);
    let cancelled = await calendar_db_cancel(db, uid, id3, now_iso);
    let r12 = reply(cancelled ? 200 : 404, {
      ok: cancelled,
    });
    return r12;
  }
  if (equal(route, "delete_me")) {
    await calendar_db_person_delete(db, uid);
    let r13 = reply(200, {
      ok: true,
    });
    return r13;
  }
  let b3 = uid.startsWith("fb_") || uid.startsWith("firebase_");
  if (not(b3)) {
    let r14 = reply(403, {
      ok: false,
      reason: "host_only",
    });
    return r14;
  }
  if (equal(route, "invite")) {
    ("The host makes a link for one chat, the person in it already proven (see ",
      fn_name("calendar_db_invite"),
      "); answers {ok, reason, slug, key}, the key going after the # of the link sent.");
    let guest_uid2 = outside.uid_new();
    let name4 = String(body.name);
    let via4 = String(body.via);
    let contact2 = String(body.contact);
    let invited = await calendar_db_invite(
      db,
      uid,
      guest_uid2,
      name4,
      via4,
      contact2,
      now_iso,
    );
    let key_invited = invited.ok
      ? await calendar_db_session_create(db, invited.uid, now_iso)
      : null;
    let r_invite = reply(invited.ok ? 200 : 400, {
      ...invited,
      key: key_invited,
    });
    return r_invite;
  }
  if (equal(route, "settings")) {
    let settings = await calendar_db_settings(db, uid);
    let r15 = reply(200, {
      ok: true,
      settings,
    });
    return r15;
  }
  let saved = null;
  if (equal(route, "confirm")) {
    let code2 = String(body.code);
    let via3 = equal(body.via, "messenger") ? "messenger" : "whatsapp";
    let sender = equal(via3, "messenger")
      ? String(body.profile)
      : String(body.whatsapp);
    saved = await calendar_db_proof_confirm(
      db,
      uid,
      via3,
      code2,
      sender,
      now_iso,
    );
  }
  if (equal(route, "confirm") && equal(saved.reason, "no_code")) {
    let code2 = String(body.code);
    if (equal(body.via, "messenger")) {
      let profile = String(body.profile);
      saved = await calendar_db_confirm_messenger(
        db,
        uid,
        code2,
        profile,
        now_iso,
      );
    } else {
      let whatsapp4 = String(body.whatsapp);
      saved = await calendar_db_confirm(db, uid, code2, whatsapp4, now_iso);
    }
  }
  if (equal(route, "confirm") && saved.ok && saved.guest_uid) {
    ('★ THE REPLY CARRIES THE GUEST\'S OWN LINK (human, 2026-11-28: "it say meeting here: but that link is the regular link, not the link that takes them to their page"): a session is started for the guest just proven, as a link for one person does (see ',
      fn_name("calendar_db_invite"),
      "), and its key goes back to the host to paste into that same chat. The guest's uid itself never leaves the server.");
    let host_row = await db
      .prepare("SELECT slug FROM hosts WHERE uid = ?1")
      .bind(uid)
      .first();
    let key_confirmed = await calendar_db_session_create(
      db,
      saved.guest_uid,
      now_iso,
    );
    saved = {
      ok: true,
      reason: null,
      confirmed: saved.confirmed,
      slug: host_row ? host_row.slug : null,
      key: key_confirmed,
    };
  }
  if (equal(route, "host_rules_save")) {
    let messenger_typed = String(body.messenger);
    let max_typed = String(body.max);
    ('A page from before max_guest sends none, and "undefined" is refused rather than read as blank, so an old page cannot silently lift the limit.');
    let max_guest_typed = String(body.max_guest);
    let notice_typed = String(body.notice);
    let days_ahead_typed = String(body.days_ahead);
    let meeting_typed = String(body.meeting_minutes);
    let block_typed = String(body.block_minutes);
    saved = await calendar_db_host_rules_save(
      db,
      uid,
      messenger_typed,
      max_typed,
      max_guest_typed,
      notice_typed,
      days_ahead_typed,
      meeting_typed,
      block_typed,
      now_iso,
    );
  }
  if (equal(route, "host_messenger_save")) {
    let messenger_alone = String(body.messenger);
    saved = await calendar_db_host_messenger_save(db, uid, messenger_alone);
  }
  if (equal(route, "person_save")) {
    let name3 = String(body.name);
    let whatsapp3 = String(body.whatsapp);
    let timezone3 = String(body.timezone);
    saved = await calendar_db_person_save(
      db,
      uid,
      name3,
      whatsapp3,
      timezone3,
      now_iso,
    );
  }
  if (equal(route, "host_save")) {
    let slug4 = String(body.slug);
    let block_minutes2 = Number(body.block_minutes);
    let meeting_minutes2 = Number(body.meeting_minutes);
    saved = await calendar_db_host_save(
      db,
      uid,
      slug4,
      block_minutes2,
      meeting_minutes2,
      now_iso,
    );
  }
  if (equal(route, "schedule_save")) {
    let from_day2 = String(body.from_day);
    saved = await calendar_db_schedule_save(db, uid, from_day2, body.openings);
  }
  if (equal(route, "schedule_delete")) {
    let from_day3 = String(body.from_day);
    let removed = await calendar_db_schedule_delete(db, uid, from_day3);
    saved = {
      ok: removed,
    };
  }
  if (equal(route, "dated_save")) {
    let day3 = String(body.day);
    let start_minute3 = Number(body.start_minute);
    let end_minute2 = Number(body.end_minute);
    let open2 = equal(body.open, true);
    saved = await calendar_db_dated_save(
      db,
      uid,
      day3,
      start_minute3,
      end_minute2,
      open2,
    );
  }
  if (equal(route, "dated_delete")) {
    let day4 = String(body.day);
    let start_minute4 = Number(body.start_minute);
    let deleted = await calendar_db_dated_delete(db, uid, day4, start_minute4);
    saved = {
      ok: deleted,
    };
  }
  let r16 = reply(saved.ok ? 200 : 400, saved);
  return r16;
}
