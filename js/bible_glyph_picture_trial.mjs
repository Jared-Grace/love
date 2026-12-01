export function bible_glyph_picture_trial() {
  "Trial pictures for a picture Bible: one freely drawn picture for a word the emoji Bible draws with two, keyed by the two glyph names joined with a plus, each answered as its plain word and its drawing.";
  "THESE ARE A TRIAL AND NOTHING READERS SEE DRAWS THEM. They exist so a person can judge, on a phone and at the size of text, whether rows of drawn pictures read like words before hundreds more are drawn. The sandbox preview picture_trial is their only reader.";
  "THEY ARE DRAWN IN THE STYLE OF THE ARTWORK AROUND THEM - flat shapes on a 32 unit square in the same few colours - because a row mixing two styles is judged on the clash rather than on whether each picture reads.";
  "THE KEY IS THE GROUP WITH ITS MARKS LEFT OFF, so one picture answers every verse that draws the same two pictures, whatever mark rides beside them.";
  let o = function lambda(body) {
    let r = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="none">${body}</svg>`;
    return r;
  };
  let heart =
    "M16 28C9 23 3 18 3 11.5 3 7.4 6 4.5 9.6 4.5c2.6 0 4.9 1.5 6.4 3.6 1.5-2.1 3.8-3.6 6.4-3.6 3.6 0 6.6 2.9 6.6 7 0 6.5-6 11.5-13 16.5z";
  let v = o(
    `<path d="M14 26V12c0-5 3.5-9 8.5-9S31 7 31 12c0 3.5-1.6 5.6-3.2 8.2l-2.6 4.7C24.3 26.5 22.8 30 19 30c-2.9 0-5-1.8-5-4z" fill="#FFC83D"/><path d="M18 12c0-2.3 2-4.5 4.5-4.5S27 9.7 27 12c0 1.6-1.5 2.6-2.8 3.6-1 .8-1.2 2-1.2 3.4" stroke="#D67D00" stroke-width="2" stroke-linecap="round"/><path d="M9.5 11c-1.3 1.4-2 3.1-2 5s.7 3.6 2 5M5 7.5C2.8 9.8 1.5 12.8 1.5 16s1.3 6.2 3.5 8.5" stroke="#00A6ED" stroke-width="2.4" stroke-linecap="round"/>`,
  );
  let v2 = o(
    `<path d="M2 30v-6h7v-6h7v-6h7V6h7v24z" fill="#9B9B9B"/><path d="M2 24h7M9 18h7M16 12h7M23 6h7" stroke="#D3D3D3" stroke-width="1.5"/><path d="M8.5 1.5l5.5 6.5h-3.5v7h-4V8H3z" fill="#00D26A"/>`,
  );
  let v3 = o(
    `<path d="M30 30v-6h-7v-6h-7v-6H9V6H2v24z" fill="#9B9B9B"/><path d="M30 24h-7M23 18h-7M16 12H9M9 6H2" stroke="#D3D3D3" stroke-width="1.5"/><path d="M23.5 15.5l5.5-6.5h-3.5V2h-4v7H18z" fill="#00A6ED"/>`,
  );
  let v4 = o(
    `<rect x="2" y="3" width="15" height="27" rx="1" fill="#6D4534"/><rect x="4.5" y="5.5" width="10" height="24.5" fill="#321B41"/><path d="M4.5 5.5l6 2.5v22h-6z" fill="#A56953"/><path d="M31 18l-7-6.5V15h-9v6h9v3.5z" fill="#00D26A"/>`,
  );
  let v5 = o(
    `<path d="M0 26c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 2 2 2 2v6H0z" fill="#00A6ED"/><path d="M11 27v-8" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/><path d="M27 2l-9 9" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/><rect x="8" y="10" width="6.5" height="10" rx="2.2" fill="#FFC83D"/><rect x="4" y="15.5" width="6" height="3.6" rx="1.8" fill="#FFC83D" stroke="#D67D00" stroke-width="1"/><rect x="7" y="12" width="11.5" height="6.5" rx="2.6" fill="#FFB02E" stroke="#D67D00" stroke-width="1"/><path d="M9.9 12.5v3.5M12.75 12.5v3.5M15.6 12.5v3.5" stroke="#D67D00" stroke-width="1.1" stroke-linecap="round"/><rect x="16" y="13.5" width="3.8" height="7" rx="1.9" fill="#FFB02E" stroke="#D67D00" stroke-width="1"/>`,
  );
  let v6 = o(
    `<circle cx="16" cy="16" r="13" fill="#F8312F"/><path d="M8 10.5l5.5 2.5M24 10.5l-5.5 2.5" stroke="#402A32" stroke-width="2.2" stroke-linecap="round"/><circle cx="11.5" cy="15.5" r="1.9" fill="#402A32"/><circle cx="20.5" cy="15.5" r="1.9" fill="#402A32"/><path d="M11 24c2-2.5 8-2.5 10 0" stroke="#402A32" stroke-width="2.2" stroke-linecap="round"/><circle cx="4" cy="26" r="3.2" fill="#E6E6E6"/><circle cx="1.8" cy="29" r="1.8" fill="#E6E6E6"/><circle cx="28" cy="26" r="3.2" fill="#E6E6E6"/><circle cx="30.2" cy="29" r="1.8" fill="#E6E6E6"/>`,
  );
  let v7 = o(
    `<path d="${heart}" fill="#9B9B9B" transform="translate(16 16) scale(.68) translate(-16 -16)"/><circle cx="16" cy="16" r="13.5" stroke="#F8312F" stroke-width="3"/><path d="M6.5 6.5l19 19" stroke="#F8312F" stroke-width="3"/>`,
  );
  let v8 = o(
    `<circle cx="15" cy="14.5" r="4.5" fill="#9B9B9B"/><circle cx="19.5" cy="10" r="5" fill="#B4ACBC"/><circle cx="12.5" cy="6" r="4" fill="#9B9B9B"/><circle cx="20" cy="3.5" r="3" fill="#B4ACBC"/><path d="M16 30c-3 0-5-2-5-4.5s2.5-4.5 5-7.5c2.5 3 5 5 5 7.5S19 30 16 30z" fill="#FF6723"/><path d="M16 30c-1.5 0-2.5-1-2.5-2.3s1.2-2.3 2.5-3.8c1.3 1.5 2.5 2.5 2.5 3.8S17.5 30 16 30z" fill="#FFB02E"/>`,
  );
  let v9 = o(
    `<ellipse cx="16" cy="28" rx="15" ry="3" fill="#FF6723" opacity=".55"/><circle cx="8.5" cy="23" r="6" fill="#533566"/><circle cx="23.5" cy="23" r="6" fill="#533566"/><circle cx="16" cy="16" r="6.5" fill="#321B41"/><path d="M6 21l3 2-2 3M14 13l2 3 3 0M21 21l3 2 1 3M16 18l-1 3" stroke="#FF6723" stroke-width="1.6" stroke-linecap="round"/><path d="M13 9c0-2 1.5-3 1.5-5M18 9.5c0-2 1.5-3 1-5" stroke="#FFB02E" stroke-width="1.5" stroke-linecap="round"/>`,
  );
  let v10 = o(
    `<path d="M3 30c2-6 6-8 13-8s11 2 13 8z" fill="#FFB02E"/><ellipse cx="13" cy="17" rx="1.2" ry="1.8" fill="#D3883E"/><ellipse cx="17" cy="13" rx="1.2" ry="1.8" fill="#D3883E"/><ellipse cx="14" cy="9" rx="1.2" ry="1.8" fill="#D3883E"/><path d="M2 6h9c3 0 3-4 0-4M2 11h5" stroke="#9B9B9B" stroke-width="2" stroke-linecap="round"/><path d="M20 8l3-1M24 11l4-1.5M21 15l5 0M27 5l3-1" stroke="#E6C79C" stroke-width="2" stroke-linecap="round"/>`,
  );
  let v11 = o(
    `<circle cx="15" cy="15" r="11.5" stroke="#A56953" stroke-width="4"/><circle cx="15" cy="15" r="11.5" stroke="#6D4534" stroke-width="4" stroke-dasharray="1 2.6" opacity=".6"/><circle cx="15" cy="15" r="6" stroke="#D3883E" stroke-width="4"/><circle cx="15" cy="15" r="6" stroke="#A56953" stroke-width="4" stroke-dasharray="1 2.6" opacity=".6"/><path d="M25 21c2.5 3 4 6 4 9" stroke="#D3883E" stroke-width="4" stroke-linecap="round"/>`,
  );
  let v12 = o(
    `<path d="M1 18h30v12H1z" fill="#A56953"/><path d="M1 18h30v2.5H1z" fill="#00D26A"/><path d="M15 18l3 4-2.5 3 3 5h-3l-2.5-5 2-3-2.5-4z" fill="#321B41"/><g transform="rotate(-14 9 18)"><path d="M4.5 18v-6l4.5-4.5 4.5 4.5v6z" fill="#F8312F"/><rect x="7.5" y="13.5" width="3" height="4.5" fill="#6D4534"/></g><path d="M21 13l2-5M25 14l3-6M29 15l2-3" stroke="#9B9B9B" stroke-width="2" stroke-linecap="round"/>`,
  );
  let v13 = o(
    `<path d="M8 17a6 6 0 0 1 .7-12A8 8 0 0 1 24 7a5 5 0 0 1 0 10z" fill="#636363"/><path d="M17 14l-5 9h4l-2 8 7-11h-4l2-6z" fill="#FFB02E"/><path d="M25 21c1.5 1.5 1.5 4 0 5.5M28.5 19c3 3 3 8.5 0 11.5" stroke="#00A6ED" stroke-width="2.2" stroke-linecap="round"/>`,
  );
  let v14 = o(
    `<path d="M16 1L18.3 10.5L26.6 5.4L21.5 13.7L31 16L21.5 18.3L26.6 26.6L18.3 21.5L16 31L13.7 21.5L5.4 26.6L10.5 18.3L1 16L10.5 13.7L5.4 5.4L13.7 10.5Z" fill="#FFB02E"/><circle cx="16" cy="16" r="5.5" fill="#FFE36E"/>`,
  );
  let v15 = o(
    `<path d="M6 30V14M26 30V14" stroke="#6D4534" stroke-width="2.5"/><path d="M1 30h30" stroke="#A56953" stroke-width="2"/><path d="M1.5 16c2-7 6-10 14.5-10s12.5 3 14.5 10z" fill="#00D26A"/><ellipse cx="9" cy="10" rx="4.5" ry="2" transform="rotate(-25 9 10)" fill="#008463"/><ellipse cx="16" cy="7.5" rx="4.5" ry="2" fill="#00A86B"/><ellipse cx="23" cy="10" rx="4.5" ry="2" transform="rotate(25 23 10)" fill="#008463"/><ellipse cx="16" cy="13" rx="5" ry="2" fill="#008463"/>`,
  );
  let v16 = o(
    `<circle cx="7.5" cy="11" r="5" stroke="#9B9B9B" stroke-width="3"/><circle cx="24.5" cy="11" r="5" stroke="#9B9B9B" stroke-width="3"/><path d="M12.5 11h7" stroke="#636363" stroke-width="2.5" stroke-dasharray="2 1"/><path d="M2 26h21" stroke="#A56953" stroke-width="3" stroke-dasharray="3.5 2"/><path d="M30.5 26l-7-5v10z" fill="#A56953"/>`,
  );
  let v17 = o(
    `<path d="M9 3c10.5 4 10.5 22 0 26" stroke="#A56953" stroke-width="3" stroke-linecap="round"/><path d="M9 3v26" stroke="#9B9B9B" stroke-width="1"/><path d="M5 16h21" stroke="#636363" stroke-width="2"/><path d="M30.5 16l-5-3.5v7z" fill="#636363"/><path d="M5 16l-2.5-3M5 16l-2.5 3M7.5 16L5 13M7.5 16L5 19" stroke="#F8312F" stroke-width="1.5" stroke-linecap="round"/>`,
  );
  let v18 = o(
    `<path d="M4 29l8-11" stroke="#00A6ED" stroke-width="8" stroke-linecap="round"/><path d="M12 18l7-8" stroke="#FFC83D" stroke-width="6" stroke-linecap="round"/><rect x="18" y="2" width="11" height="9.5" rx="2.6" fill="#FFC83D" stroke="#D67D00" stroke-width="1"/><path d="M20.75 2.6v4.6M23.5 2.6v4.6M26.25 2.6v4.6" stroke="#D67D00" stroke-width="1.1" stroke-linecap="round"/><rect x="16.5" y="7.5" width="9" height="4" rx="2" fill="#FFC83D" stroke="#D67D00" stroke-width="1"/>`,
  );
  let v19 = o(
    `<rect x="1.5" y="1.5" width="29" height="29" rx="5" fill="#1C1C1C"/><path d="M8 23a5.5 5.5 0 0 1 0-11 8.5 8.5 0 0 1 16-1 6 6 0 0 1 0 12z" fill="#533566"/><path d="M10 13.5a6 6 0 0 1 10-3" stroke="#6B438B" stroke-width="2" stroke-linecap="round"/>`,
  );
  let v20 = o(
    `<path d="M1 11h30v19H1z" fill="#A56953"/><path d="M1 11h30v2H1z" fill="#00D26A"/><path d="M6 12h20v18H6z" fill="#1C1C1C"/><circle cx="16" cy="20" r="5.2" fill="#E6E6E6"/><rect x="13" y="23" width="6" height="4" rx="1" fill="#E6E6E6"/><circle cx="14" cy="20" r="1.5" fill="#1C1C1C"/><circle cx="18" cy="20" r="1.5" fill="#1C1C1C"/><path d="M16 10l-4-4.5h2.5V1h3v4.5H20z" fill="#9B9B9B"/>`,
  );
  let v21 = o(
    `<path d="${heart}" fill="#F8312F"/><circle cx="16" cy="10" r="1.9" stroke="#fff" stroke-width="1.6"/><path d="M16 12v10M12.5 14.5h7M10 17.5c0 3 3 4.5 6 4.5s6-1.5 6-4.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  );
  let trial = {
    "ear+loudspeaker": ["hear", v],
    "walking+pointing_up": ["go up", v2],
    "walking+pointing_down": ["go down", v3],
    "walking+tray_out": ["go out", v4],
    "hand+rescue": ["deliver", v5],
    "nose+fire": ["anger", v6],
    "heart_red+thumbs_down": ["hate", v7],
    "fire+cloud": ["smoke", v8],
    "fire+black_circle": ["coals", v9],
    "wheat+wind": ["winnow", v10],
    "knot+thread": ["rope", v11],
    "earth+vibration_mode": ["shake", v12],
    "loudspeaker+cloud_with_lightning": ["thunder", v13],
    "sun+sparkles": ["shine", v14],
    "hut+leaf": ["booth", v15],
    "luggage+chains": ["exile", v16],
    "bow+wood": ["bow", v17],
    "hand+might": ["arm", v18],
    "cloud+black_circle": ["thick darkness", v19],
    "pointing_down+skull": ["Sheol", v20],
    "heart_red+gift": ["steadfast love", v21],
  };
  return trial;
}
