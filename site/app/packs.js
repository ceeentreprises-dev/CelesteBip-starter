// Packs d'apparences : un fichier .rix (JSON) ajouté par la personne, gardé dans l'appareil. Aucune adresse internet n'est acceptée dedans.
const DB = "onyxpacks", ST = "packs", OK = /^data:image\/webp;base64,[A-Za-z0-9+/=]+$/, NEED = ["body", "tail", "mask", "card", "closed", "happy", "pop", "talk", "sad"];
const open = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (m, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction(ST, m), q = f(t.objectStore(ST)); t.oncomplete = () => { d.close(); ok(q?.result); }; t.onerror = t.onabort = () => no(t.error); }); };
const rgb = a => Array.isArray(a) && a.length === 3 && a.every(v => typeof v === "number" && v >= 0 && v <= 1);
export function parse(text) {
  let j; try { j = JSON.parse(text); } catch { throw new Error("pack"); }
  if (j?.onyx !== "pack" || j.v !== 1 || !/^[a-z0-9-]{1,40}$/.test(j.id) || !Array.isArray(j.forms) || !j.forms.length || j.forms.length > 12) throw new Error("pack");
  const forms = j.forms.map(f => { if (!/^[a-z0-9-]{1,24}$/.test(f.id) || !Array.isArray(f.iris) || f.iris.length !== 2 || !f.iris.every(rgb) || !NEED.every(n => OK.test(f.files?.[n] || ""))) throw new Error("pack"); return { id: "p-" + f.id, name: String(f.name || f.id).slice(0, 30), iris: f.iris, ...(rgb(f.lid) ? { lid: f.lid } : {}), files: Object.fromEntries(NEED.map(n => [n, f.files[n]])) }; });
  return { id: j.id, name: String(j.name || j.id).slice(0, 40), forms };
}
export async function add(file) { if (file.size > 12e6) throw new Error("pack"); const p = parse(await file.text()); await tx("readwrite", s => s.put(p, p.id)); return p; }
export const all = async () => { try { return (await tx("readonly", s => s.getAll())) || []; } catch { return []; } };
export const forget = () => tx("readwrite", s => s.clear()).catch(() => { });
// transforme une apparence en forme animée : mêmes mesures que le dessin de base, autres matières
export const toForm = (f, base) => ({ ...base, dir: f.id, iris: f.iris, lid: f.lid, src: f.files, tails: base.tails.map(t => ({ ...t, file: "tail" })) });
