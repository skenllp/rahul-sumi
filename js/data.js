/* ============================================================
   രാഹുൽ & സുമി — വിവാഹ വിവരങ്ങൾ (Single source of truth)
   ============================================================ */
(function () {
  'use strict';

  var weddingData = {
    groom: 'രാഹുൽ',
    bride: 'സുമി',
    groomStar: 'നക്ഷത്രം: ഭരണി',
    brideStar: 'നക്ഷത്രം: പുണർതം',

    weddingDate: '2027 മാർച്ച് 20',
    weddingDay: 'ശനിയാഴ്ച',
    weddingDateLong: '2027 മാർച്ച് 20, ശനിയാഴ്ച',
    weddingDateShort: '2027 മാർച്ച് 20',
    malayalamDate: 'കൊല്ലവർഷം 1202 മീനം 6 — മകം നക്ഷത്രവും ത്രയോദശി തിഥിയും',
    dateNumeric: '20 \u2022 03 \u2022 2027',
    /* Countdown target — Muhurtham start, India Standard Time */
    countdownTarget: '2027-03-20T12:08:00+05:30',

    muhurtham: 'പകൽ 12:08 മുതൽ 12:30 വരെ (അഭിജിത്ത് മുഹൂർത്തം)',
    muhurthamShort: 'പകൽ 12:08 \u2013 12:30 (അഭിജിത്ത് മുഹൂർത്തം)',
    muhurthamTime: 'പകൽ 12:08 \u2013 12:30',
    yathraTime: 'ഉച്ചയ്ക്ക് 2:35 മുതൽ 2:50 വരെ',
    grihapraveshamTime: 'ഉച്ചയ്ക്ക് 3:10 മുതൽ 3:30 വരെ',

    weddingVenue: 'പുതുപ്പറമ്പ് ശ്രീ ഭഗവതി ക്ഷേത്രം',
    weddingAddress: 'തലവടി, കുട്ടനാട് താലൂക്ക്, കേരളം',
    weddingAddressLines: ['തലവടി, കുട്ടനാട് താലൂക്ക്', 'കേരളം'],

    groomFather: 'റെജി',
    groomMother: 'ഷീബ',
    groomParents: 'റെജി & ഷീബ',
    groomAddress: 'പത്തിൽ വീട്ടിൽ, എടത്വാ വില്ലേജ്, കുട്ടനാട് താലൂക്ക്, ആലപ്പുഴ ജില്ല',
    groomAddressLines: ['പത്തിൽ വീട്ടിൽ, എടത്വാ വില്ലേജ്', 'കുട്ടനാട് താലൂക്ക്, ആലപ്പുഴ ജില്ല'],

    brideFather: 'പ്രസന്നൻ',
    brideMother: 'നിർമ്മല',
    brideParents: 'പ്രസന്നൻ & നിർമ്മല',
    brideAddress: 'നാലാംവേലിൽ വീട്ടിൽ, തലവടി വില്ലേജ്, കുട്ടനാട് താലൂക്ക്, ആലപ്പുഴ ജില്ല',
    brideAddressLines: ['നാലാംവേലിൽ വീട്ടിൽ, തലവടി വില്ലേജ്', 'കുട്ടനാട് താലൂക്ക്, ആലപ്പുഴ ജില്ല'],

    receptionDate: '2027 മാർച്ച് 21, ഞായറാഴ്ച',
    receptionTime: 'വൈകുന്നേരം 4:00 മണി',
    receptionVenue: 'വരന്റെ ഭവനം (പത്തിൽ വീട്ടിൽ)',
    receptionAddress: 'എടത്വാ, കുട്ടനാട്, ആലപ്പുഴ',
    receptionAddressLines: ['പത്തിൽ വീട്ടിൽ, എടത്വാ', 'കുട്ടനാട്, ആലപ്പുഴ'],

    compliments: 'വർഷ, സുധി, ധ്യാൻ, നിവേദ്',

    /* Paste exact Google Maps share links here when available.
       Empty → a Google Maps search link is generated automatically. */
    weddingMap: '',
    receptionMap: ''
  };

  function mapsSearch(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }
  weddingData.weddingMapUrl = weddingData.weddingMap ||
    mapsSearch('Puthuparamb Sree Bhagavathy Temple, Thalavady, Kuttanad Taluk, Kerala, India');
  weddingData.receptionMapUrl = weddingData.receptionMap ||
    mapsSearch('Edathua, Kuttanad, Alappuzha');

  window.weddingData = weddingData;

  function bind() {
    var i, el, val, n;
    var text = document.querySelectorAll('[data-bind]');
    for (i = 0; i < text.length; i++) {
      el = text[i]; val = weddingData[el.getAttribute('data-bind')];
      if (typeof val === 'string') el.textContent = val;
    }
    var lines = document.querySelectorAll('[data-bind-lines]');
    for (i = 0; i < lines.length; i++) {
      el = lines[i]; val = weddingData[el.getAttribute('data-bind-lines')];
      if (!val || !val.length) continue;
      el.textContent = '';
      for (n = 0; n < val.length; n++) {
        if (n) el.appendChild(document.createElement('br'));
        el.appendChild(document.createTextNode(val[n]));
      }
    }
    var links = document.querySelectorAll('[data-href]');
    for (i = 0; i < links.length; i++) {
      el = links[i]; val = weddingData[el.getAttribute('data-href')];
      if (val) el.setAttribute('href', val);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
