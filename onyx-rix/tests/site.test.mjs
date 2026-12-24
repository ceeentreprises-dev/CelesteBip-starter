import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync, existsSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { dirname, resolve } from "node:path";
const S = fileURLToPath(new URL("../site/", import.meta.url)), C = JSON.parse(readFileSync(new URL("../tools/site.config.json", import.meta.url), "utf8"));
const pages = { fr: "index.html", en: "en/index.html", de: "de/index.html", it: "it/index.html" };
for (const [l, p] of Object.entries(pages)) test(`page ${l} : tous les fichiers cités existent et les données sont lisibles`, () => {
  const h = readFileSync(S + p, "utf8"), d = dirname(S + p); assert.match(h, new RegExp(`<html lang="${l}"`));
  for (const [, u] of h.matchAll(/(?:src|href|poster|srcset)="([^"#]+)"/g)) { if (/^(https?:|data:|mailto:)/.test(u)) continue; const f = resolve(d, u.split(/[?#]/)[0]); if (f.endsWith(".mp4")) { assert.ok(C.film.files.includes(f.split("/").pop()), u); continue; } assert.ok(existsSync(f) || existsSync(f + "/index.html"), `${p} → ${u}`); }
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) assert.ok(JSON.parse(j));
});
test("sous-titres : quatre langues, dans l'ordre, sans chevauchement", () => {
  const n = new Set(); for (const l of ["fr", "en", "de", "it"]) { const v = readFileSync(`${S}film/onyx-rix-${l}.vtt`, "utf8"); assert.ok(v.startsWith("WEBVTT")); let last = -1, k = 0;
    for (const [, a, b, c, e, f, g] of v.matchAll(/00:(\d\d):(\d\d\.\d{3}) --> 00:(\d\d):(\d\d\.\d{3})/g)) { const x = a * 60 + +b, y = c * 60 + +e; assert.ok(x >= last && y > x, `${l} ${a}:${b}`); last = y; k++; } n.add(k); }
  assert.equal(n.size, 1);
});

test("le plan du site annonce le film et la clé IndexNow est à la racine", () => {
  const C = JSON.parse(readFileSync(new URL("../tools/site.config.json", import.meta.url), "utf8")), s = readFileSync(new URL("../site/sitemap.xml", import.meta.url), "utf8");
  assert.equal((s.match(/<video:video>/g) || []).length, 2); assert.match(s, /<video:duration>187<\/video:duration>/);
  for (const f of C.film.files) assert.ok(s.includes(`${C.base}film/${f}`), f);
  assert.equal(readFileSync(new URL(`../site/${C.indexnow}.txt`, import.meta.url), "utf8"), C.indexnow);
});
