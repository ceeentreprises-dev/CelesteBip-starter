// Pages pratiques : un besoin, quatre langues.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { G } from "../tools/guides.mjs";
import { T, L } from "../tools/textes.mjs";

const read = p => readFileSync(new URL("../site/" + p, import.meta.url), "utf8");
const base = "https://onyx-rix.vercel.app/";
const path = (g, l) => T[l].dir + g[l].slug + "/";

test("quatre besoins, chacun en quatre langues", () => {
  assert.equal(G.length, 4);
  for (const g of G) for (const l of L) assert.ok(existsSync(new URL("../site/" + path(g, l) + "index.html", import.meta.url)), path(g, l));
});

test("titres uniques, titres et résumés à la bonne longueur", () => {
  const titles = G.flatMap(g => L.map(l => g[l].title));
  assert.equal(new Set(titles).size, titles.length);
  for (const g of G) for (const l of L) {
    assert.ok(g[l].title.length <= 62, `${path(g, l)} titre : ${g[l].title.length}`);
    assert.ok(g[l].desc.length >= 110 && g[l].desc.length <= 160, `${path(g, l)} résumé : ${g[l].desc.length}`);
  }
});

test("chaque page a une adresse officielle, ses quatre langues et un lien depuis l'accueil", () => {
  const plan = read("sitemap.xml");
  for (const g of G) for (const l of L) {
    const h = read(path(g, l) + "index.html"), home = read(T[l].dir + "index.html");
    assert.equal(h.split("<h1").length, 2, path(g, l));
    assert.ok(h.includes(`rel="canonical" href="${base}${path(g, l)}"`));
    for (const k of L) assert.ok(h.includes(`hreflang="${k}" href="${base}${path(g, k)}"`), path(g, l) + " vers " + k);
    assert.ok(plan.includes(`<loc>${base}${path(g, l)}</loc>`));
    assert.ok(home.includes(`href="./${g[l].slug}/"`), "accueil " + l);
  }
});

test("les liens directs existent dans l'application et les images existent", () => {
  const app = read("app/app.js"), names = app.slice(app.indexOf("const DIRECT = {"), app.indexOf("};", app.indexOf("const DIRECT = {")));
  for (const g of G) {
    assert.ok(names.includes(g.app.replace("?do=", "")), g.app);
    for (const l of L) assert.ok(existsSync(new URL(`../site/img/app-${g.shot}-${l}.webp`, import.meta.url)), g.shot + " " + l);
  }
});
