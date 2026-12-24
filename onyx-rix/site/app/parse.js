// Onyx Rix — comprend une phrase simple (FR, EN, DE, IT) sans serveur.
// parse("appeler maman demain à 18h", now) -> {type:"reminder", title, at, repeat, mode}
const pad = n => String(n).padStart(2, "0");
export const norm = s => s.toLowerCase().replace(/[’`´]/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/\s+/g, " ").trim();

const DAYS = [
  ["dimanche", "sunday", "sonntag", "domenica"], ["lundi", "monday", "montag", "lunedi"], ["mardi", "tuesday", "dienstag", "martedi"],
  ["mercredi", "wednesday", "mittwoch", "mercoledi"], ["jeudi", "thursday", "donnerstag", "giovedi"], ["vendredi", "friday", "freitag", "venerdi"],
  ["samedi", "saturday", "samstag", "sabato"]];
const MONTHS = [
  ["janvier", "january", "januar", "gennaio", "jan"], ["fevrier", "february", "februar", "febbraio", "feb"], ["mars", "march", "marz", "marzo", "mar"],
  ["avril", "april", "aprile", "apr"], ["mai", "may", "maggio"], ["juin", "june", "juni", "giugno", "jun"], ["juillet", "july", "juli", "luglio", "jul"],
  ["aout", "august", "agosto", "aug"], ["septembre", "september", "settembre", "sept", "sep"], ["octobre", "october", "oktober", "ottobre", "oct", "okt"],
  ["novembre", "november", "novembre", "nov"], ["decembre", "december", "dezember", "dicembre", "dec", "dez"]];
const dayRe = DAYS.map(d => d.join("|")).join("|"), monRe = MONTHS.map(m => [...m].sort((a, b) => b.length - a.length).join("|")).join("|");
const dayIdx = w => DAYS.findIndex(d => d.includes(w)), monIdx = w => MONTHS.findIndex(m => m.includes(w));
const WORDNUM = { un: 1, une: 1, a: 1, an: 1, one: 1, ein: 1, eine: 1, einem: 1, einer: 1, uno: 1, una: 1, deux: 2, two: 2, zwei: 2, due: 2, trois: 3, three: 3, drei: 3, tre: 3, quatre: 4, four: 4, vier: 4, quattro: 4, cinq: 5, five: 5, funf: 5, cinque: 5, six: 6, sechs: 6, sei: 6, sept: 7, seven: 7, sieben: 7, sette: 7, huit: 8, eight: 8, acht: 8, otto: 8, neuf: 9, nine: 9, neun: 9, nove: 9, dix: 10, ten: 10, zehn: 10, dieci: 10, quinze: 15, fifteen: 15, funfzehn: 15, quindici: 15, vingt: 20, twenty: 20, zwanzig: 20, venti: 20, trente: 30, thirty: 30, dreissig: 30, trenta: 30 };
const NUM = "\\d+|" + Object.keys(WORDNUM).sort((a, b) => b.length - a.length).join("|");
const toN = w => /^\d+$/.test(w) ? +w : WORDNUM[w];

// Mode : comment Onyx prévient (toc = il toque, call = il appelle, alarm = réveil)
const MODE = [
  [/^\s*(?:onyx\s*[,:]?\s*)?(?:reveille[- ]moi|mets? (?:un|le) reveil|reveil|wake me(?: up)?|set an alarm|alarm|weck(?:e)? mich|wecker|svegliami|sveglia)\b/, "alarm"],
  [/^\s*(?:onyx\s*[,:]?\s*)?(?:appelle[- ]moi|telephone[- ]moi|call me|ruf mich an|chiamami)\b/, "call"],
  [/^\s*(?:onyx\s*[,:]?\s*)?(?:rappelle[- ]moi(?: de| d')?|n'oublie pas(?: de| d')?|toque(?:[- ]moi)?|remind me(?: to)?|don't forget(?: to)?|erinnere mich(?: an| daran)?|ricordami(?: di)?)\b/, null]];

export function parse(raw, now = new Date(), money = "CHF") {
  let s = " " + norm(raw) + " ";
  // carte des positions : on travaille sur le texte normalisé, on découpe le texte d'origine à l'identique quand c'est possible
  const orig = raw.replace(/[’`´]/g, "'").replace(/\s+/g, " ").trim();
  const same = norm(orig).length === orig.length; // accents simples : longueurs égales en NFC
  let keep = new Array(s.length).fill(true);
  const eat = m => { for (let i = m.index; i < m.index + m[0].length; i++) keep[i] = false; s = s.slice(0, m.index) + " ".repeat(m[0].length).replace(/ /g, "\u0001") + s.slice(m.index + m[0].length); };
  const find = re => { const m = re.exec(s); if (m) eat(m); return m; };

  // --- commandes directes
  const q = s.trim();
  if (/^(?:onyx\s*[,:]?\s*)?(quelle heure( est[- ]il)?|il est quelle heure|what time is it|what's the time|wie spat ist es|wie viel uhr ist es|che ore sono|che ora e)\s*\??$/.test(q)) return { type: "time" };
  if (/^(?:onyx\s*[,:]?\s*)?(meteo|quel temps( fait[- ]il)?|weather|what's the weather|wetter|wie ist das wetter|che tempo fa)\b.{0,16}\??$/.test(q)) return { type: "weather" };
  if (/^(?:onyx\s*[,:]?\s*)?(briefing|ma journee|raconte ma journee|my day|mein tag|la mia giornata|il mio giorno)\s*\??$/.test(q)) return { type: "brief" };
  const cr = /^(?:onyx\s*[,:]?\s*)?(?:cours (?:du |de l'|de )?|prix (?:du |de l'|de )?|price of |prezzo (?:di |del )?|kurs (?:von )?)?(bitcoin|btc|ethereum|eth|solana|sol|ripple|xrp|cardano|ada|dogecoin|doge|bnb|litecoin|ltc|polkadot|dot)\s*(?:price|kurs|preis)?\s*\??$/.exec(q);
  if (cr) return { type: "crypto", coin: cr[1] };

  // --- dépense : « café 4.50 », « 23,90 courses », « dépense 12 fr essence »
  const verb = /^\s*(?:onyx\s*[,:]?\s*)?(depense|j'ai depense|j'ai paye|paye|achat|spent|i spent|paid|expense|ausgegeben|bezahlt|ausgabe|ho speso|speso|spesa|pagato)\b/.exec(s);
  const cur = "chf|frs?\\.?|francs?|sfr|€|euros?|eur|\\$|usd|dollars?|£|gbp|pounds?";
  const amt = new RegExp(`(?:^|\\s)(?:(${cur})\\s*)?(\\d{1,3}(?:[' ]\\d{3})+|\\d+)(?:[.,](\\d{1,2}|-))?\\s*(${cur})?(?=\\s|$)`).exec(s);
  const timey = /\b\d{1,2}\s*(h|heures?|uhr|am|pm|:)\s*\d{0,2}\b|\b(alle|um|at)\s+\d/.test(s) || new RegExp(`\\b(demain|tomorrow|morgen|domani|dans|in|tra|fra|chaque|every|jeden|ogni|${dayRe})\\b`).test(s);
  if (amt && (verb || amt[1] || amt[4] || amt[3]) && !(timey && !verb && !amt[1] && !amt[4])) {
    const value = +(amt[2].replace(/[' ]/g, "") + "." + ((amt[3] || "0").replace("-", "0")));
    const c = (amt[1] || amt[4] || "").replace(".", "");
    const currency = /€|eur/.test(c) ? "EUR" : /\$|usd|dollar/.test(c) ? "USD" : /£|gbp|pound/.test(c) ? "GBP" : /chf|fr|sfr/.test(c) ? "CHF" : money;
    if (verb) eat(verb); const m2 = new RegExp(amt[0].trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).exec(s); if (m2) eat(m2);
    let label = rest().replace(/^(?:de|d'|en|pour|a|au|aux|on|for|at|fur|per|di|in)\s+/i, "").replace(/\s+(?:de|pour|for|fur|per)$/i, "").trim();
    return { type: "expense", amount: value, currency, label: cap(label) };
  }

  // --- rappel
  let mode = null; for (const [re, m] of MODE) { const x = re.exec(s); if (x) { eat(x); mode = m || mode; break; } }
  const at = new Date(now); at.setSeconds(0, 0);
  let gotDay = false, gotTime = false, repeat = "none", m, days = null;

  // durée relative
  if (m = find(/\b(?:dans|in|tra|fra)\s+(?:une? )?(?:demi[- ]heure|half an hour|einer halben stunde|mezz'?ora)\b/)) { at.setTime(now.getTime() + 18e5); gotDay = gotTime = true; }
  else if (m = find(/\b(?:dans|in|tra|fra)\s+(\d+)\s*h\s*(\d{2})\b/)) { at.setTime(now.getTime() + (+m[1] * 60 + +m[2]) * 6e4); gotDay = gotTime = true; }
  else if (m = find(new RegExp(`\\b(?:dans|in|tra|fra)\\s+(?:un')?(${NUM})?\\s*(minutes?|mins?|minuten|minuti|minuto|heures?|h|hours?|stunden?|or[ae]|jours?|days?|tage?n?|giorn[oi]|semaines?|weeks?|wochen?|settiman[ae]|mois|months?|monate?n?|mes[ei])\\b(\\s*(?:et demie|and a half|und eine halbe|e mezza))?`))) {
    const n = m[1] ? toN(m[1]) : 1, u = m[2], half = m[3] ? .5 : 0;
    if (/^min/.test(u)) at.setTime(now.getTime() + (n + half) * 6e4), gotTime = true;
    else if (/^(h|heure|hour|stunde|or)/.test(u)) at.setTime(now.getTime() + (n + half) * 36e5), gotTime = true;
    else if (/^(j|d|tag|gior)/.test(u)) at.setDate(at.getDate() + n);
    else if (/^(sem|week|woch|sett)/.test(u)) at.setDate(at.getDate() + 7 * n);
    else at.setMonth(at.getMonth() + n);
    gotDay = true;
  }
  // répétitions
  if (m = find(new RegExp(`\\b(?:chaque|tous les|toutes les|every|each|jeden|jede|ogni|tutti i)\\s+(${dayRe})s?\\b`))) { repeat = "weekly"; days = dayIdx(m[1]); }
  else if (m = find(/\b(?:en semaine|chaque jour ouvrable|du lundi au vendredi|on weekdays|every weekday|weekdays|werktags|unter der woche|nei giorni feriali|dal lunedi al venerdi)\b/)) repeat = "weekdays";
  else if (m = find(/\b(?:chaque|tous les|every|jeden|ogni)\s+(matins?|soirs?|midis?|morning|evening|night|noon|abend|mittag|mattina|sera)\b/)) { repeat = "daily"; if (!gotTime) { setT(/mat|mor/.test(m[1]) ? 7 : /mid|noon|mitt/.test(m[1]) ? 12 : 20, 0); } }
  else if (m = find(/\b(?:chaque jour|tous les jours|quotidien(?:nement)?|every ?day|daily|jeden tag|taglich|ogni giorno|tutti i giorni)\b/)) repeat = "daily";
  else if (m = find(/\b(?:chaque semaine|toutes les semaines|every week|weekly|jede woche|wochentlich|ogni settimana)\b/)) repeat = "weekly";
  else if (m = find(/\b(?:chaque mois|tous les mois|mensuel|every month|monthly|jeden monat|monatlich|ogni mese)\b/)) repeat = "monthly";
  else if (m = find(/\b(?:chaque annee|tous les ans|annuel|every year|yearly|jedes jahr|jahrlich|ogni anno|tutti gli anni)\b/)) repeat = "yearly";

  // date
  let part = null;
  if (m = find(/\b(?:apres[- ]demain|day after tomorrow|ubermorgen|dopodomani)\b/)) { at.setDate(now.getDate() + 2); gotDay = true; }
  else if (m = find(/\b(?:demain|tomorrow|morgen(?! um \d+ uhr morgen)|domani)\b(?:\s+(matin|midi|apres[- ]midi|soir|morning|noon|afternoon|evening|night|fruh|mittag|nachmittag|abend|mattina|pomeriggio|sera))?/)) { at.setDate(now.getDate() + 1); gotDay = true; part = m[1]; }
  else if (m = find(/\b(?:aujourd'hui|today|heute(?! abend| nacht| morgen| nachmittag)|oggi)\b/)) gotDay = true;
  else if (m = find(new RegExp(`\\b(?:le |the |am |den |il )?(\\d{1,2})(?:er|st|nd|rd|th|\\.)?\\s+(?:of )?(${monRe})\\b\\.?(?:\\s+(\\d{4}))?`))) { setD(+m[1], monIdx(m[2]), m[3]); }
  else if (m = find(new RegExp(`\\b(${monRe})\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s+(\\d{4}))?`))) { setD(+m[2], monIdx(m[1]), m[3]); }
  else if (m = find(/\b(?:le |am |il )?(\d{1,2})[./](\d{1,2})(?:[./](\d{4}|\d{2}))?(?!\d|\s*(?:h|uhr|chf|fr|€))\b\.?/)) { if (+m[2] >= 1 && +m[2] <= 12) setD(+m[1], +m[2] - 1, m[3]); }
  else if (m = find(new RegExp(`\\b(?:ce |this |next |on |am |diesen |nachsten |questo )?(${dayRe})(?: (?:prochain|qui vient|prossimo))?\\b(?:\\s+(matin|midi|apres[- ]midi|soir|morning|noon|afternoon|evening|night|fruh|mittag|nachmittag|abend|mattina|pomeriggio|sera))?`))) { days = dayIdx(m[1]); part = m[2]; }
  if (days != null) { let d = (days - at.getDay() + 7) % 7; at.setDate(at.getDate() + d); gotDay = true; at._wd = d === 0; }

  // moment de la journée
  if (m = find(/\b(?:ce soir|tonight|this evening|heute abend|heute nacht|stasera|questa sera)\b/)) { part = "soir"; gotDay = true; }
  else if (m = find(/\b(?:ce matin|this morning|heute morgen|stamattina)\b/)) { part = "matin"; gotDay = true; }
  else if (m = find(/\b(?:cet apres[- ]midi|this afternoon|heute nachmittag|questo pomeriggio)\b/)) { part = "aprem"; gotDay = true; }

  // heure
  const pre = "(?:\\b(?:a|at|vers|around|um|gegen|alle|alle ore|ore|per le|des|pour|by|for)\\s+)";
  if (gotTime) { }
  else if (m = find(new RegExp(`${pre}?\\b(\\d{1,2})[:.](\\d{2})\\s*(am|pm|uhr)?\\b`))) time(+m[1], +m[2], m[3] === "am" || m[3] === "pm" ? m[3] : null);
  else if (m = find(new RegExp(`${pre}?\\b(\\d{1,2})\\s*(?:h|heures?|uhr)\\s*(?:et |und )?(demie|quart|\\d{2})?\\b(?:\\s*(du matin|du soir|de l'apres-midi|morgens|abends|nachmittags))?`))) time(+m[1], m[2] === "demie" ? 30 : m[2] === "quart" ? 15 : +(m[2] || 0), /soir|abends/.test(m[3] || "") ? "pm" : /apres|nachm/.test(m[3] || "") ? "pm" : /matin|morgens/.test(m[3] || "") ? "am" : null);
  else if (m = find(new RegExp(`${pre}?\\b(\\d{1,2})\\s*(am|pm)\\b`))) time(+m[1], 0, m[2]);
  else if (m = find(/\bum halb (\w+)\b/)) { const n = toN(m[1]); if (n) time(n - 1 || 12, 30, null); }
  else if (m = find(/\b(?:alle|ore) (\d{1,2})(?: e (mezza|un quarto|\d{2}))?\b/)) time(+m[1], m[2] === "mezza" ? 30 : m[2] === "un quarto" ? 15 : +(m[2] || 0), null);
  else if (m = find(new RegExp(`\\b(?:at|um) (${NUM})(?: o'clock)?\\b`))) time(toN(m[1]), 0, null);
  else if (m = find(/\b(?:a )?(?:midi|noon|mezzogiorno)\b|\b(?:um )?12 uhr mittags\b|\bmittags\b/)) setT(12, 0);
  else if (m = find(/\b(?:a )?(?:minuit|midnight|mitternacht|mezzanotte)\b/)) { setT(0, 0); if (!gotDay || +at <= +now) at.setDate(at.getDate() + 1); }
  else if (part) setT(/mat|mor|fruh|mattina/.test(part) ? 8 : /mid|noon|mitt/.test(part) && !/apres|nachm/.test(part) ? 12 : /apr|after|nachm|pome/.test(part) ? 14 : 20, 0);

  function setT(h, mi) { at.setHours(h, mi, 0, 0); gotTime = true; }
  function time(h, mi, ap) {
    if (h > 24 || mi > 59) return; if (ap === "pm" && h < 12) h += 12; if (ap === "am" && h === 12) h = 0;
    if (!ap && h < 12 && part && /soir|evening|night|abend|sera|apr|after|nachm|pome/.test(part)) h += 12;
    if (!ap && h === 24) { h = 0; at.setDate(at.getDate() + 1); }
    setT(h, mi);
  }
  function setD(d, mo, y) { const yr = y ? (+y < 100 ? 2000 + +y : +y) : now.getFullYear(); at.setFullYear(yr, mo, d); gotDay = true; if (!y && at < new Date(now.getFullYear(), now.getMonth(), now.getDate())) at.setFullYear(yr + 1); }

  if (!gotDay && !gotTime && repeat === "none" && mode !== "alarm" && mode !== "call") {
    return { type: "reminder", title: cap(rest()) || cap(orig), at: null, repeat, mode: "toc", guessed: true };
  }
  if (!gotTime) setT(9, 0), at._dflt = true;
  // si le moment est passé, on prend le prochain
  if (+at <= +now) {
    if (repeat === "weekly" || at._wd) at.setDate(at.getDate() + 7);
    else if (repeat === "monthly") at.setMonth(at.getMonth() + 1);
    else if (repeat === "yearly") at.setFullYear(at.getFullYear() + 1);
    else if (repeat !== "none" || !gotDay) at.setDate(at.getDate() + 1);
    else if (gotDay && at._dflt) at.setTime(now.getTime() + 36e5);
  }
  if (repeat === "weekdays") while ([0, 6].includes(at.getDay())) at.setDate(at.getDate() + 1);
  let title = rest().replace(/^(?:de |d'|que |qu'|to |that |daran |an |di |che |pour |a )+/i, "").replace(/\s+(?:a|le|la|les|de|du|pour|at|on|um|am|alle|il|the|für|per)$/i, "").trim();
  return { type: "reminder", title: cap(title), at: new Date(at.getTime()), repeat, mode: mode || "toc", guessed: !gotTime || !!at._dflt };

  function rest() {
    if (same) { let o = " " + orig + " ", r = ""; for (let i = 0; i < o.length; i++) r += keep[i] ? o[i] : " "; return tidy(r); }
    return tidy(s.replace(/\u0001/g, " "));
  }
}
const tidy = t => t.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/^[\s,.;:!-]+|[\s,;:-]+$/g, "").trim();
export const cap = t => t ? t[0].toUpperCase() + t.slice(1) : "";

export function nextOccurrence(ts, repeat, after = Date.now()) {
  const d = new Date(ts), day = d.getDate(); let guard = 0;
  do {
    if (repeat === "daily") d.setDate(d.getDate() + 1);
    else if (repeat === "weekdays") do d.setDate(d.getDate() + 1); while ([0, 6].includes(d.getDay()));
    else if (repeat === "weekly") d.setDate(d.getDate() + 7);
    else if (repeat === "monthly") { d.setDate(1); d.setMonth(d.getMonth() + 1); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); }
    else if (repeat === "yearly") d.setFullYear(d.getFullYear() + 1);
    else return null;
  } while (+d <= after && ++guard < 4000);
  return +d;
}

const icsDate = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const esc = t => String(t || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const fold = l => { const out = []; let b = ""; for (const ch of l) { if (new TextEncoder().encode(b + ch).length > 73) { out.push(b); b = " " + ch; } else b += ch; } out.push(b); return out.join("\r\n"); };
export function toICS(list, stamp = new Date()) {
  const R = { daily: "FREQ=DAILY", weekdays: "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR", weekly: "FREQ=WEEKLY", monthly: "FREQ=MONTHLY", yearly: "FREQ=YEARLY" };
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Celeste BIP//Onyx Rix//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const r of list) {
    const d = new Date(r.at), e = new Date(+d + 9e5);
    L.push("BEGIN:VEVENT", `UID:${r.id}@onyx-rix`, `DTSTAMP:${stamp.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART:${icsDate(d)}`, `DTEND:${icsDate(e)}`, `SUMMARY:${esc(r.title)}`);
    if (r.note) L.push(`DESCRIPTION:${esc(r.note)}`);
    if (R[r.repeat]) L.push(`RRULE:${R[r.repeat]}`);
    L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(r.title)}`, "TRIGGER:PT0M", "END:VALARM", "BEGIN:VALARM", "ACTION:AUDIO", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
  }
  L.push("END:VCALENDAR"); return L.map(fold).join("\r\n") + "\r\n";
}
