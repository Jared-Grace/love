import { arguments_assert } from "./arguments_assert.mjs";
import { cloudflare_site_url } from "./cloudflare_site_url.mjs";
export function app_shared_privacy_policy_paragraphs() {
  "What the privacy policy page says, in the order a person reads it.";
  "Every sentence here is a claim about what the code does, so the words are kept apart from the painting of them - somebody checking whether the policy is still true has one short file to read, and does not have to walk past the styling to find the promises.";
  "It is written for a stranger rather than for a lawyer. Somebody deciding whether to type a message on a contact screen wants to know what happens to it, and that answer should be the first thing they can find rather than the thing under six headings of definitions.";
  "A paragraph is a list of pieces rather than one string, because two of the promises name an address a person is meant to be able to go to, and one of those addresses sits in the middle of its sentence rather than at the end. A piece that is plain text is written as text; a piece that is somewhere to go carries the words to show and the address to go to, and the drawing turns that one into a link.";
  arguments_assert(arguments, 0);
  let paragraphs = [
    [
      "Most of this website does not ask who you are. There is no account, no sign-up, no password, and no email address to give. The calendar is the one exception, and what it keeps is set out below.",
    ],
    [
      "What an app remembers - the passage you were reading, the settings you chose - is kept by your own browser on your own device. Clearing this website's storage in your browser erases it.",
    ],
    [
      "Record Bible uses your camera and microphone, only while you record, and only after you allow it. Each recording is kept on your own device. In the Record Bible phone app it never leaves the phone unless you press Download, which saves it to the phone's Downloads folder. On this website it stays on your device too: this website offers no way to make an account for Record Bible, and only someone signed in sees the Send and Back up buttons, which store a recording in Google storage.",
    ],
    [
      "Bible text and the other things an app needs are downloaded from Google storage as you read. Those files are the same for everybody, and they are only ever read.",
    ],
    [
      "Apart from the calendar, four things can leave your device. Each is filed under a random number your browser made up the first time it needed one. That number is not a name and is not connected to one.",
    ],
    [
      "Visits. At most once a day for each app you open, your browser sends the date and the app's name. Nothing else about you or your device is sent.",
    ],
    [
      "Errors. If an app goes wrong, your browser sends what went wrong: the error's own words, where in the app's code it happened, the address of the page, and the time.",
    ],
    [
      "Messages, only when you send one. If you write a message on a contact screen and press send, three things are stored: the message you wrote, the address of the page you wrote it on, and the time.",
    ],
    [
      "Device information, only when you press Upload device info in a Bible app's settings. It sends the size of your screen and window, the browser's name, the letter size you chose, the address of the page, the time, and the names of what this website has stored on your device with how long each is - never what is stored.",
    ],
    [
      "None of these can be read back. The place they are kept is closed to reading over the web, so no visitor to this website can read them, including their own. Only the person who runs this website can read them, with the website's own administrative credentials.",
    ],
    [
      "The calendar lets anyone book a time with a host. For now the only host is the person who runs this website.",
    ],
    [
      "A guest sends the host a code from WhatsApp or Messenger. The calendar then keeps the WhatsApp number or Facebook profile link that message came from, the guest's time zone, the code, and each meeting: its time, and when it was booked, confirmed or cancelled. A cancelled meeting is kept, marked cancelled. A guest gives no name.",
    ],
    [
      "Anyone with a host's link sees the host's name and free times, shown in their own time zone. A guest who asks for a code also gets the host's WhatsApp number or Facebook profile link, to send the code to. A host sees the number or profile link, and the meetings, of each guest who booked with them. Nobody else sees any of it.",
    ],
    [
      "Instead of a password, each person gets a long random key that their browser keeps. Only a scrambled form of the key is stored, so a copy of the stored details opens nobody's meetings.",
    ],
    [
      "Before a guest can get a code, Cloudflare checks that a person, not a program, is using the page. The address your connection comes from is used to limit how often it can ask, and is not kept.",
    ],
    [
      "A guest can delete everything the calendar keeps about them with the Delete your details button on the calendar page. It asks first, then deletes at once, and it cannot be undone. The same button also asks for everything else your device has sent to be deleted.",
    ],
    [
      "There is no advertising and no other tracking. This website sets no cookies.",
    ],
    [
      "Nothing is sold. Nothing is passed on to anybody, except that a calendar host sees the details of the guests who booked with them.",
    ],
    [
      "Cloudflare serves this website and stores the calendar's details. Google stores the other files and what is sent to it, and handles signing in. Like any web host, each keeps ordinary records of the requests made to it. Those records are theirs and are covered by their own privacy policies.",
    ],
    [
      "You do not have to take any of this on trust. The code this website is built from is public, at ",
      {
        text: "github.com/Jared-Grace/love",
        url: "https://github.com/Jared-Grace/love",
      },
      ".",
    ],
    [
      "To have everything your device has sent deleted, press Request data deletion in a Bible app's settings, or Delete your details on the calendar page.To ask anything about this, send a message from the ",
      {
        text: "message page",
        url: cloudflare_site_url() + "/message",
      },
      ". Do either from the same device that sent the data, because the random number is the only thing tying them together and it belongs to that browser.",
    ],
    [
      "This page changes when what this website does changes. The date below says when it last did.",
    ],
  ];
  return paragraphs;
}
