// Day and night by the sky: light theme from sunrise to half an hour after sunset, dark at night, for
// wherever the visitor is. Their place is guessed from the browser's time zone (each zone
// stands for its main city), so nothing is asked and nothing leaves the browser. A choice
// made with the toggle holds until the next sunrise or sunset, then the sky decides again.
// Loaded in the <head>, before the page paints, by every page and by /statistiche/.
(function () {
  // Time zone -> approximate latitude and longitude of its city, from the IANA tz database
  // (zone.tab), rounded to the degree: about four minutes on the hour of sunrise.
  var ZONES = "Africa/Abidjan:5:-4,Accra:6:0,Addis_Ababa:9:39,Algiers:37:3,Asmara:15:39,Bamako:13:-8,Bangui:4:19,Banjul:13:-17,Bissau:12:-16,Blantyre:-16:35,Brazzaville:-4:15,Bujumbura:-3:29,Cairo:30:31,Casablanca:34:-8,Ceuta:36:-5,Conakry:10:-14,Dakar:15:-17,Dar_es_Salaam:-7:39,Djibouti:12:43,Douala:4:10,El_Aaiun:27:-13,Freetown:8:-13,Gaborone:-25:26,Harare:-18:31,Johannesburg:-26:28,Juba:5:32,Kampala:0:32,Khartoum:16:33,Kigali:-2:30,Kinshasa:-4:15,Lagos:6:3,Libreville:0:9,Lome:6:1,Luanda:-9:13,Lubumbashi:-12:27,Lusaka:-15:28,Malabo:4:9,Maputo:-26:33,Maseru:-29:28,Mbabane:-26:31,Mogadishu:2:45,Monrovia:6:-11,Nairobi:-1:37,Ndjamena:12:15,Niamey:14:2,Nouakchott:18:-16,Ouagadougou:12:-2,Porto-Novo:6:3,Sao_Tome:0:7,Tripoli:33:13,Tunis:37:10,Windhoek:-23:17|America/Adak:52:-177,Anchorage:61:-150,Anguilla:18:-63,Antigua:17:-62,Araguaina:-7:-48,Argentina/Buenos_Aires:-35:-58,Argentina/Catamarca:-28:-66,Argentina/Cordoba:-31:-64,Argentina/Jujuy:-24:-65,Argentina/La_Rioja:-29:-67,Argentina/Mendoza:-33:-69,Argentina/Rio_Gallegos:-52:-69,Argentina/Salta:-25:-65,Argentina/San_Juan:-32:-69,Argentina/San_Luis:-33:-66,Argentina/Tucuman:-27:-65,Argentina/Ushuaia:-55:-68,Aruba:12:-70,Asuncion:-25:-58,Atikokan:49:-92,Bahia:-13:-39,Bahia_Banderas:21:-105,Barbados:13:-60,Belem:-1:-48,Belize:18:-88,Blanc-Sablon:51:-57,Boa_Vista:3:-61,Bogota:5:-74,Boise:44:-116,Buenos_Aires:-35:-58,Cambridge_Bay:69:-105,Campo_Grande:-20:-55,Cancun:21:-87,Caracas:10:-67,Cayenne:5:-52,Cayman:19:-81,Chicago:42:-88,Chihuahua:29:-106,Ciudad_Juarez:32:-106,Costa_Rica:10:-84,Coyhaique:-46:-72,Creston:49:-117,Cuiaba:-16:-56,Curacao:12:-69,Danmarkshavn:77:-19,Dawson:64:-139,Dawson_Creek:56:-120,Denver:40:-105,Detroit:42:-83,Dominica:15:-61,Edmonton:54:-113,Eirunepe:-7:-70,El_Salvador:14:-89,Fort_Nelson:59:-123,Fortaleza:-4:-38,Glace_Bay:46:-60,Goose_Bay:53:-60,Grand_Turk:21:-71,Grenada:12:-62,Guadeloupe:16:-62,Guatemala:15:-91,Guayaquil:-2:-80,Guyana:7:-58,Halifax:45:-64,Havana:23:-82,Hermosillo:29:-111,Indiana/Indianapolis:40:-86,Indiana/Knox:41:-87,Indiana/Marengo:38:-86,Indiana/Petersburg:38:-87,Indiana/Tell_City:38:-87,Indiana/Vevay:39:-85,Indiana/Vincennes:39:-88,Indiana/Winamac:41:-87,Indianapolis:40:-86,Inuvik:68:-134,Iqaluit:64:-68,Jamaica:18:-77,Juneau:58:-134,Kentucky/Louisville:38:-86,Kentucky/Monticello:37:-85,Kralendijk:12:-68,La_Paz:-16:-68,Lima:-12:-77,Los_Angeles:34:-118,Lower_Princes:18:-63,Maceio:-10:-36,Managua:12:-86,Manaus:-3:-60,Marigot:18:-63,Martinique:15:-61,Matamoros:26:-98,Mazatlan:23:-106,Menominee:45:-88,Merida:21:-90,Metlakatla:55:-132,Mexico_City:19:-99,Miquelon:47:-56,Moncton:46:-65,Monterrey:26:-100,Montevideo:-35:-56,Montserrat:17:-62,Nassau:25:-77,New_York:41:-74,Nome:65:-165,Noronha:-4:-32,North_Dakota/Beulah:47:-102,North_Dakota/Center:47:-101,North_Dakota/New_Salem:47:-101,Nuuk:64:-52,Ojinaga:30:-104,Panama:9:-80,Paramaribo:6:-55,Phoenix:33:-112,Port-au-Prince:19:-72,Port_of_Spain:11:-62,Porto_Velho:-9:-64,Puerto_Rico:18:-66,Punta_Arenas:-53:-71,Rankin_Inlet:63:-92,Recife:-8:-35,Regina:50:-105,Resolute:75:-95,Rio_Branco:-10:-68,Santarem:-2:-55,Santiago:-33:-71,Santo_Domingo:18:-70,Sao_Paulo:-24:-47,Scoresbysund:70:-22,Sitka:57:-135,St_Barthelemy:18:-63,St_Johns:48:-53,St_Kitts:17:-63,St_Lucia:14:-61,St_Thomas:18:-65,St_Vincent:13:-61,Swift_Current:50:-108,Tegucigalpa:14:-87,Thule:77:-69,Tijuana:33:-117,Toronto:44:-79,Tortola:18:-65,Vancouver:49:-123,Whitehorse:61:-135,Winnipeg:50:-97,Yakutat:60:-140|Antarctica/Casey:-66:111,Davis:-69:78,DumontDUrville:-67:140,Macquarie:-54:159,Mawson:-68:63,McMurdo:-78:167,Palmer:-65:-64,Rothera:-68:-68,Syowa:-69:40,Troll:-72:3,Vostok:-78:107|Arctic/Longyearbyen:78:16|Asia/Aden:13:45,Almaty:43:77,Amman:32:36,Anadyr:65:177,Aqtau:45:50,Aqtobe:50:57,Ashgabat:38:58,Atyrau:47:52,Baghdad:33:44,Bahrain:26:51,Baku:40:50,Bangkok:14:101,Barnaul:53:84,Beirut:34:36,Bishkek:43:75,Brunei:5:115,Calcutta:23:88,Chita:52:113,Chongqing:31:121,Colombo:7:80,Dacca:24:90,Damascus:34:36,Dhaka:24:90,Dili:-9:126,Dubai:25:55,Dushanbe:39:69,Famagusta:35:34,Gaza:32:34,Harbin:31:121,Hebron:32:35,Ho_Chi_Minh:11:107,Hong_Kong:22:114,Hovd:48:92,Irkutsk:52:104,Istanbul:41:29,Jakarta:-6:107,Jayapura:-3:141,Jerusalem:32:35,Kabul:35:69,Kamchatka:53:159,Karachi:25:67,Kathmandu:28:85,Katmandu:28:85,Khandyga:63:136,Kolkata:23:88,Krasnoyarsk:56:93,Kuala_Lumpur:3:102,Kuching:2:110,Kuwait:29:48,Macau:22:114,Magadan:60:151,Makassar:-5:119,Manila:15:121,Muscat:24:59,Nicosia:35:33,Novokuznetsk:54:87,Novosibirsk:55:83,Omsk:55:73,Oral:51:51,Phnom_Penh:12:105,Pontianak:0:109,Pyongyang:39:126,Qatar:25:52,Qostanay:53:64,Qyzylorda:45:65,Rangoon:17:96,Riyadh:25:47,Saigon:11:107,Sakhalin:47:143,Samarkand:40:67,Seoul:38:127,Shanghai:31:121,Singapore:1:104,Srednekolymsk:67:154,Taipei:25:122,Tashkent:41:69,Tbilisi:42:45,Tehran:36:51,Thimphu:27:90,Tokyo:36:140,Tomsk:56:85,Ulaanbaatar:48:107,Urumqi:44:88,Ust-Nera:65:143,Vientiane:18:103,Vladivostok:43:132,Yakutsk:62:130,Yangon:17:96,Yekaterinburg:57:61,Yerevan:40:44|Atlantic/Azores:38:-26,Bermuda:32:-65,Canary:28:-15,Cape_Verde:15:-24,Faeroe:62:-7,Faroe:62:-7,Madeira:33:-17,Reykjavik:64:-22,South_Georgia:-54:-37,St_Helena:-16:-6,Stanley:-52:-58|Australia/ACT:-34:151,Adelaide:-35:139,Brisbane:-27:153,Broken_Hill:-32:141,Darwin:-12:131,Eucla:-32:129,Hobart:-43:147,Lindeman:-20:149,Lord_Howe:-32:159,Melbourne:-38:145,Perth:-32:116,Sydney:-34:151|Europe/Amsterdam:52:5,Andorra:42:2,Astrakhan:46:48,Athens:38:24,Belgrade:45:20,Berlin:52:13,Bratislava:48:17,Brussels:51:4,Bucharest:44:26,Budapest:48:19,Busingen:48:9,Chisinau:47:29,Copenhagen:56:13,Dublin:53:-6,Gibraltar:36:-5,Guernsey:49:-3,Helsinki:60:25,Isle_of_Man:54:-4,Istanbul:41:29,Jersey:49:-2,Kaliningrad:55:20,Kiev:50:31,Kirov:59:50,Kyiv:50:31,Lisbon:39:-9,Ljubljana:46:15,London:52:0,Luxembourg:50:6,Madrid:40:-4,Malta:36:15,Mariehamn:60:20,Minsk:54:28,Monaco:44:7,Moscow:56:38,Oslo:60:11,Paris:49:2,Podgorica:42:19,Prague:50:14,Riga:57:24,Rome:42:12,Samara:53:50,San_Marino:44:12,Sarajevo:44:18,Saratov:52:46,Simferopol:45:34,Skopje:42:21,Sofia:43:23,Stockholm:59:18,Tallinn:59:25,Tirane:41:20,Ulyanovsk:54:48,Vaduz:47:10,Vatican:42:12,Vienna:48:16,Vilnius:55:25,Volgograd:49:44,Warsaw:52:21,Zagreb:46:16,Zurich:47:9|Indian/Antananarivo:-19:48,Chagos:-7:72,Christmas:-10:106,Cocos:-12:97,Comoro:-12:43,Kerguelen:-49:70,Mahe:-5:55,Maldives:4:74,Mauritius:-20:58,Mayotte:-13:45,Reunion:-21:55|Pacific/Apia:-14:-172,Auckland:-37:175,Bougainville:-6:156,Chatham:-44:-177,Chuuk:7:152,Easter:-27:-109,Efate:-18:168,Fakaofo:-9:-171,Fiji:-18:178,Funafuti:-9:179,Galapagos:-1:-90,Gambier:-23:-135,Guadalcanal:-10:160,Guam:13:145,Honolulu:21:-158,Kanton:-3:-172,Kiritimati:2:-157,Kosrae:5:163,Kwajalein:9:167,Majuro:7:171,Marquesas:-9:-140,Midway:28:-177,Nauru:-1:167,Niue:-19:-170,Norfolk:-29:168,Noumea:-22:166,Pago_Pago:-14:-171,Palau:7:134,Pitcairn:-25:-130,Pohnpei:7:158,Port_Moresby:-10:147,Rarotonga:-21:-160,Saipan:15:146,Tahiti:-18:-150,Tarawa:1:173,Tongatapu:-21:-175,Truk:7:152,Wake:19:167,Wallis:-13:-176|US/Central:42:-88,Eastern:41:-74,Mountain:40:-105,Pacific:34:-118";
  var RAD = Math.PI / 180, DAY = 864e5;
  // Dark comes half an hour after sunset, when it is really dark outside.
  var DUSK = 30 * 6e4;

  function place() {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    var i = tz.indexOf("/");
    if (i > 0) {
      var area = tz.slice(0, i) + "/", rest = tz.slice(i + 1);
      var a = ZONES.indexOf(area);
      while (a >= 0 && a > 0 && ZONES.charAt(a - 1) !== "|") a = ZONES.indexOf(area, a + 1);
      if (a >= 0) {
        var end = ZONES.indexOf("|", a); if (end < 0) end = ZONES.length;
        var list = ZONES.slice(a + area.length, end).split(",");
        for (var k = 0; k < list.length; k++) {
          var p = list[k].split(":");
          if (p[0] === rest) return { lat: +p[1], lon: +p[2] };
        }
      }
    }
    // Unknown zone: the longitude follows the clock, the latitude is a mid one.
    return { lat: 45, lon: -new Date().getTimezoneOffset() / 4 };
  }

  // Sunrise and sunset (UTC milliseconds) on the day that contains t, with the NOAA
  // formulas (sun 0.833 degrees below the horizon, for refraction and the solar disc).
  // Returns {rise, set}, or {polar: "day"|"night"} when the sun does not cross it.
  function sun(t, lat, lon) {
    var n = Math.round((t - Date.UTC(2000, 0, 1, 12)) / DAY + lon / 360); // the local noon nearest t, in days since J2000
    var M = (357.5291 + 0.98560028 * n) % 360;
    var C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
    var L = (M + C + 180 + 102.9372) % 360;
    var noon = n - lon / 360 + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD);
    var dec = Math.asin(Math.sin(L * RAD) * Math.sin(23.4397 * RAD));
    var cosH = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(dec)) / (Math.cos(lat * RAD) * Math.cos(dec));
    if (cosH > 1) return { polar: "night" };
    if (cosH < -1) return { polar: "day" };
    var H = Math.acos(cosH) / (2 * Math.PI);
    var base = Date.UTC(2000, 0, 1, 12);
    return { rise: base + (noon - H) * DAY, set: base + (noon + H) * DAY };
  }

  // Is it night at time t, and when does that change next?
  function sky(t) {
    var p = place(), s = sun(t, p.lat, p.lon);
    if (s.polar) {
      // Polar day or night: look again tomorrow (the toggle may hold until then).
      return { dark: s.polar === "night", next: t + DAY };
    }
    if (t < s.rise) return { dark: true, next: s.rise };
    if (t < s.set + DUSK) return { dark: false, next: s.set + DUSK };
    var tomorrow = sun(t + DAY, p.lat, p.lon);
    return { dark: true, next: tomorrow.rise || t + DAY };
  }

  // The visitor's choice: {dark, until}. Values saved before the sky decided (no "until")
  // are ignored, so everyone starts from the sky.
  function choice(t) {
    try {
      var v = localStorage.getItem("theme"), until = +localStorage.getItem("themeUntil");
      if ((v === "dark" || v === "light") && until > t) return { dark: v === "dark", until: until };
    } catch (e) {}
    return null;
  }

  function state(t) {
    t = t || Date.now();
    var s = sky(t), c = choice(t);
    return c ? { dark: c.dark, chosen: true, next: Math.min(c.until, s.next) }
             : { dark: s.dark, chosen: false, next: s.next };
  }

  // Remember a choice until the sky next changes; choosing what the sky shows forgets it.
  function choose(dark) {
    var t = Date.now(), s = sky(t);
    try {
      if (dark === s.dark) { localStorage.removeItem("theme"); localStorage.removeItem("themeUntil"); }
      else { localStorage.setItem("theme", dark ? "dark" : "light"); localStorage.setItem("themeUntil", String(Math.round(s.next))); }
    } catch (e) {}
  }

  function paint(dark) {
    var root = document.documentElement;
    if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
  }

  window.sunTheme = { state: state, choose: choose, paint: paint, sun: sun, place: place };
  paint(state().dark);
})();
