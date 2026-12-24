import test from "node:test"; import assert from "node:assert/strict";
import { parse, nextOccurrence, toICS } from "../site/app/parse.js";
const NOW = new Date(2026, 11, 24, 15, 0, 0); // jeudi 24 décembre 2026, 15 h
const f = d => d && `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)} ${String(d.getHours()).padStart(2, 0)}:${String(d.getMinutes()).padStart(2, 0)}`;
const R = [ // phrase, titre, date, répétition, mode
  ["appeler maman demain à 18h", "Appeler maman", "2026-12-25 18:00", "none", "toc"],
  ["dans 20 minutes sortir le gâteau", "Sortir le gâteau", "2026-12-24 15:20", "none", "toc"],
  ["Rappelle-moi de payer le loyer le 31 décembre à 9h30", "Payer le loyer", "2026-12-31 09:30", "none", "toc"],
  ["chaque lundi à 7h30 sortir les poubelles", "Sortir les poubelles", "2026-12-28 07:30", "weekly", "toc"],
  ["tous les jours à 8h prendre mes vitamines", "Prendre mes vitamines", "2026-12-25 08:00", "daily", "toc"],
  ["réveille-moi demain à 6h45", "", "2026-12-25 06:45", "none", "alarm"],
  ["réveil 7h", "", "2026-12-25 07:00", "none", "alarm"],
  ["appelle-moi dans une heure pour le dentiste", "Le dentiste", "2026-12-24 16:00", "none", "call"],
  ["pizza ce soir", "Pizza", "2026-12-24 20:00", "none", "toc"],
  ["rendez-vous dentiste mardi 14h15", "Rendez-vous dentiste", "2026-12-29 14:15", "none", "toc"],
  ["anniversaire de Léa le 3 mars", "Anniversaire de Léa", "2027-03-03 09:00", "none", "toc"],
  ["garage 12.01 à 10:30", "Garage", "2027-01-12 10:30", "none", "toc"],
  ["après-demain midi restaurant", "Restaurant", "2026-12-26 12:00", "none", "toc"],
  ["en semaine 6h30 sport", "Sport", "2026-12-25 06:30", "weekdays", "toc"],
  ["dans une demi-heure éteindre le four", "Éteindre le four", "2026-12-24 15:30", "none", "toc"],
  ["remind me to call the bank tomorrow at 9am", "Call the bank", "2026-12-25 09:00", "none", "toc"],
  ["wake me up at 6:30 am", "", "2026-12-25 06:30", "none", "alarm"],
  ["in 45 minutes laundry", "Laundry", "2026-12-24 15:45", "none", "toc"],
  ["every monday at 8pm yoga", "Yoga", "2026-12-28 20:00", "weekly", "toc"],
  ["Mama anrufen morgen um 18 Uhr", "Mama anrufen", "2026-12-25 18:00", "none", "toc"],
  ["in 10 Minuten Tee", "Tee", "2026-12-24 15:10", "none", "toc"],
  ["weck mich morgen um 7 Uhr", "", "2026-12-25 07:00", "none", "alarm"],
  ["jeden Montag um 19:30 Uhr Training", "Training", "2026-12-28 19:30", "weekly", "toc"],
  ["chiamare la mamma domani alle 18:30", "Chiamare la mamma", "2026-12-25 18:30", "none", "toc"],
  ["tra 20 minuti pasta", "Pasta", "2026-12-24 15:20", "none", "toc"],
  ["svegliami alle 7", "", "2026-12-25 07:00", "none", "alarm"],
  ["ogni giorno alle 21 medicina", "Medicina", "2026-12-24 21:00", "daily", "toc"],
];
for (const [p, title, at, rep, mode] of R) test(p, () => { const r = parse(p, NOW); assert.equal(r.type, "reminder"); assert.equal(f(r.at), at); assert.equal(r.repeat, rep); assert.equal(r.mode, mode); assert.equal(r.title, title); });
test("sans date : Onyx demande", () => { const r = parse("acheter du lait", NOW); assert.equal(r.type, "reminder"); assert.equal(r.at, null); assert.equal(r.title, "Acheter du lait"); });
const E = [["café 4.50", 4.5, "CHF", "Café"], ["23,90 courses", 23.9, "CHF", "Courses"], ["dépense 12 fr essence", 12, "CHF", "Essence"], ["15€ cinéma", 15, "EUR", "Cinéma"], ["j'ai payé 1'250.- de loyer", 1250, "CHF", "Loyer"], ["spent $9.99 on lunch", 9.99, "USD", "Lunch"], ["ausgegeben 8.40 Brot", 8.4, "CHF", "Brot"], ["ho speso 6 euro per il pane", 6, "EUR", "Il pane"]];
for (const [p, a, c, l] of E) test("dépense : " + p, () => { const r = parse(p, NOW); assert.deepEqual([r.type, r.amount, r.currency, r.label], ["expense", a, c, l]); });
test("commandes", () => { assert.equal(parse("quelle heure est-il ?", NOW).type, "time"); assert.equal(parse("météo", NOW).type, "weather"); assert.equal(parse("bitcoin", NOW).coin, "bitcoin"); assert.equal(parse("ma journée", NOW).type, "brief"); });
test("récurrences", () => {
  const d = +new Date(2026, 0, 31, 9, 0); const n = new Date(nextOccurrence(d, "monthly", d)); assert.equal(f(n), "2026-02-28 09:00");
  const v = +new Date(2026, 11, 25, 8, 0); assert.equal(new Date(nextOccurrence(v, "weekdays", v)).getDay(), 1);
  assert.equal(nextOccurrence(v, "none", v), null);
});
test("calendrier .ics avec alarme", () => {
  const t = toICS([{ id: "x1", title: "Appeler, maman; vite", at: +new Date(2026, 11, 25, 18, 0), repeat: "weekly" }], NOW);
  assert.match(t, /DTSTART:20261225T180000\r\n/); assert.match(t, /RRULE:FREQ=WEEKLY/); assert.match(t, /BEGIN:VALARM[\s\S]*TRIGGER:PT0M/); assert.match(t, /SUMMARY:Appeler\\, maman\\; vite/); assert.ok(t.split("\r\n").every(l => new TextEncoder().encode(l).length <= 75));
});
