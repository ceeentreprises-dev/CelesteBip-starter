// Mise en ligne : copie le site puis ajoute les films, qui ne sont jamais dans git.
// Un film vient d'une adresse temporaire (FILM_SEEDS) la première fois, puis de la version déjà en ligne.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const out = process.argv[2], R = new URL("..", import.meta.url), C = JSON.parse(readFileSync(new URL("site.config.json", import.meta.url), "utf8"));
const seeds = JSON.parse(process.env.FILM_SEEDS || "{}"), need = !(C.film.fr && C.film.en); // une fois les deux films sur YouTube, plus besoin de les copier
cpSync(new URL("site/", R), out, { recursive: true }); mkdirSync(out + "/film", { recursive: true });
let miss = 0;
for (const f of need ? C.film.files || [] : []) {
  let ok = false;
  for (const u of [seeds[f], C.base + "film/" + f].filter(Boolean)) {
    try {
      const r = await fetch(u, { redirect: "follow" }); if (!r.ok) throw new Error("HTTP " + r.status);
      const b = Buffer.from(await r.arrayBuffer()); if (b.length < 1e6 || b.toString("latin1", 4, 8) !== "ftyp") throw new Error("ce n'est pas une vidéo MP4");
      writeFileSync(`${out}/film/${f}`, b); console.log(f, (b.length / 1e6).toFixed(1) + " Mo", u === seeds[f] ? "nouveau" : "repris du site en ligne"); ok = true; break;
    } catch (e) { console.warn(f, e.message); }
  }
  if (!ok) miss++;
}
if (miss) { console.error(miss, "film(s) manquant(s) : la version en ligne reste en place."); process.exit(1); }
