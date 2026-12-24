import test from "node:test"; import assert from "node:assert/strict"; import { parse } from "../site/app/packs.js";
const ok = "data:image/webp;base64,UklGRg==", files = Object.fromEntries(["body", "tail", "mask", "card", "closed", "happy", "pop", "talk", "sad"].map(n => [n, ok]));
const pack = o => JSON.stringify({ onyx: "pack", v: 1, id: "essai", name: "Essai", forms: [{ id: "neige", name: "Onyx Neige", iris: [[0, .5, 1], [1, 1, 1]], files, ...o }] });
test("un pack correct est accepté et ses formes sont préfixées", () => { const p = parse(pack()); assert.equal(p.forms[0].id, "p-neige"); assert.equal(p.name, "Essai"); });
test("une adresse internet dans un pack est refusée", () => assert.throws(() => parse(pack({ files: { ...files, body: "https://exemple.ch/a.webp" } }))));
test("un svg ou un script déguisé est refusé", () => assert.throws(() => parse(pack({ files: { ...files, card: "data:image/svg+xml;base64,AAAA" } }))));
test("un dessin manquant est refusé", () => { const { sad, ...f } = files; assert.throws(() => parse(pack({ files: f }))); });
test("des yeux mal décrits sont refusés", () => assert.throws(() => parse(pack({ iris: [[0, 0, 2], [1, 1, 1]] }))));
test("un fichier quelconque est refusé", () => { for (const s of ["", "{}", "[]", "bonjour", '{"onyx":"pack"}']) assert.throws(() => parse(s)); });
