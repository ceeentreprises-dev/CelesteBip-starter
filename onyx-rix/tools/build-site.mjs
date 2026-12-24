// Fabrique les pages du site : node tools/build-site.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { T, L, PRIV } from "./textes.mjs";
import { G, UI } from "./guides.mjs";
const R = fileURLToPath(new URL("..", import.meta.url)), C = JSON.parse(readFileSync(R + "tools/site.config.json", "utf8")), BASE = process.env.BASE || C.base;
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), nb = s => e(s).replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (h|Uhr|pm|am)\b/g, "$1\u00a0$2").replace(/(\bà|\bniveau|\blevel|\bStufe|\blivello) (\d)/g, "$1\u00a0$2");
const alt = L.map(l => `<link rel="alternate" hreflang="${l}" href="${BASE}${T[l].dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${BASE}en/">`;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17L21 12z"/></svg>';
const pan = (t, k, img, { o = "", c = "", ono = "", ph = "", alt = "", more = "" } = {}) => { const [a, h, p] = t.p[k]; return `<article class="pan${ph ? " ph" : ""}"><div class="cut"><div class="im">${img ? `<img src="${img}" alt="${e(alt)}" loading="lazy" decoding="async"${o ? ` style="--o:${o}"` : ""}>` : ""}</div></div>${ph ? `<div class="phone"><img src="${ph}" alt="" loading="lazy" decoding="async"></div>` : ""}${a ? `<b class="ono ${ono}" style="--n:${a.length}" aria-hidden="true">${nb(a)}</b>` : ""}<div class="txt ${c}"><h3>${nb(h)}</h3><p>${nb(p)}</p>${more}</div></article>`; };
const lang = (l, rel, page) => `<ul class="lang" aria-label="Langue / Language">${L.map(k => `<li><a href="${rel}${page ? page + "#" + k : T[k].dir || "./"}" hreflang="${k}" lang="${k}"${k === l ? ' aria-current="true"' : ""} title="${T[k].name}">${k.toUpperCase()}</a></li>`).join("")}</ul>`;
const gu = (id, l) => { const g = G.find(x => x.id === id); return `${T[l].dir}${g[l].slug}/`; }, see = (id, l) => { const g = G.find(x => x.id === id); return `<a class="see" href="./${g[l].slug}/" aria-label="${e(g[l].h1)}">${e(UI[l].see)}</a>`; };
for (const l of L) {
  const t = T[l], rel = t.dir ? "../" : "./", I = rel + "img/", url = BASE + t.dir, yt = C.film[l] || C.film.en || C.film.fr, vl = l === "fr" ? "fr" : "en", mp4 = !yt && C.film.files?.length ? `film/onyx-rix-${vl}.mp4` : "";
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: "Onyx Rix", url: BASE + "app/", description: t.desc, applicationCategory: "LifestyleApplication", operatingSystem: "iOS, Android, Windows, macOS, Linux", browserRequirements: "Requires JavaScript", inLanguage: L, isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" }, image: BASE + "img/og.jpg", publisher: { "@type": "Organization", name: "Céleste BIP" } }, { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: l, mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  if (yt) ld.push({ "@context": "https://schema.org", "@type": "VideoObject", name: "Onyx Rix", description: t.filmP, thumbnailUrl: [BASE + "img/film.jpg"], uploadDate: C.film.date, duration: C.film.duration, embedUrl: "https://www.youtube-nocookie.com/embed/" + yt, contentUrl: "https://www.youtube.com/watch?v=" + yt });
  if (mp4) ld.push({ "@context": "https://schema.org", "@type": "VideoObject", name: "Onyx Rix", description: t.filmP, inLanguage: vl, thumbnailUrl: [BASE + "img/film.jpg"], uploadDate: C.film.date, duration: C.film.duration, contentUrl: BASE + mp4 });
  const html = `<!doctype html>
<html lang="${l}" data-base="${rel}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(t.title)}</title>
<meta name="description" content="${e(t.desc)}">
<link rel="canonical" href="${url}">
${alt}
<meta name="theme-color" content="#16264f">
<meta property="og:type" content="website"><meta property="og:site_name" content="Onyx Rix"><meta property="og:locale" content="${t.loc}"><meta property="og:url" content="${url}">
<meta property="og:title" content="${e(t.title)}"><meta property="og:description" content="${e(t.desc)}"><meta property="og:image" content="${BASE}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}app/icon-192.png" type="image/png"><link rel="apple-touch-icon" href="${rel}app/icon-180.png">
<link rel="preload" href="${rel}fonts/dela-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel}fonts/fonts.css"><link rel="stylesheet" href="${rel}site.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">${e(t.skip)}</a>
<header class="hero" data-toc="${e(l === "en" ? "KNOCK!" : l === "de" ? "KLOPF!" : l === "it" ? "TOC!" : "TOC !")}">
<picture><source media="(min-width:860px)" srcset="${I}vallee.webp"><img class="sky" src="${rel}app/img/b_night.webp" alt="" fetchpriority="high"></picture>
<div class="top"><b>Onyx Rix</b>${lang(l, rel)}</div>
<h1 style="--n:${Math.max(...t.h1.map(x => x.length))}"><span>${e(t.h1[0])}</span> <span>${e(t.h1[1])}</span></h1>
<div class="cat"><img src="${rel}app/img/form_onyx.webp" alt="Onyx"></div>
<div class="say"><p>${nb(t.lead)}</p><div><a class="btn" href="${rel}app/">${e(t.cta)}</a><a class="btn k" href="#film">${PLAY}${e(t.film)}</a></div><small>${nb(t.free)}</small></div>
</header>
<main id="main">
<section class="sheet"><h2>${nb(t.does)}</h2>
<div class="row a">${pan(t, "toc", I + "toc.webp", { alt: "Onyx", o: "37% 40%" })}${pan(t, "call", I + "aube.webp", { ph: I + `app-call-${l}.webp`, c: "r", ono: "g", more: see("call", l) })}</div>
<div class="row b">${pan(t, "day", I + "jour.webp", { ph: I + `app-home-${l}.webp` })}${pan(t, "alarm", I + "dong.webp", { alt: "Carillon", c: "r", ono: "v", more: see("alarm", l) })}</div>
<div class="row c">${pan(t, "money", rel + "app/img/k_pactole.webp", { alt: "Pactole", more: see("money", l) })}${pan(t, "tv", rel + "app/img/k_lucarne.webp", { alt: "Lucarne" })}${pan(t, "spa", rel + "app/img/k_goupil.webp", { alt: "Goupil", c: "r", more: see("relax", l) })}</div>
<div class="row d">${pan(t, "all", I + `bureau-${l}.webp`, { o: "72% 50%", c: "td", alt: t.p.all[3] })}</div>
<article class="flake"><canvas id="flocon" width="640" height="640" aria-hidden="true"></canvas><div><h3>${nb(t.p.flake[1])}</h3><p>${nb(t.p.flake[2])}</p></div></article>
</section>
<section class="film" id="film"><div class="in"><h2>${e(t.filmH)}</h2><p>${nb(t.filmP)}</p>
${yt ? `<button class="player" type="button" data-yt="${yt}" data-title="Onyx Rix" aria-label="${e(t.play)}"><img src="${I}film.jpg" alt="" loading="lazy"><span>${PLAY}</span></button>` : mp4 ? `<div class="player"><video controls playsinline preload="none" poster="${I}film.jpg" aria-label="Onyx Rix"><source src="${rel}${mp4}" type="video/mp4"><track kind="${l === vl ? "captions" : "subtitles"}" src="${rel}film/onyx-rix-${l}.vtt" srclang="${l}" label="${e(t.name)}"${l === vl ? "" : " default"}></video></div>` : `<div class="player"><img src="${I}film.jpg" alt="Onyx Rix" loading="lazy"></div>`}
</div></section>
<section class="cast"><h2>${nb(t.castH)}</h2><div class="strips">${[["onyx", "50% 88%"], ["carillon", "50% 14%"], ["oubli", "50% 40%"], ["brume", "50% 90%"]].map(([k, o]) => `<article class="strip"><div class="cut"><div class="im"><img src="${I}p-${k}.webp" alt="" loading="lazy" decoding="async" style="--o:${o}"></div></div><div class="w"><h3>${nb(t.cast[k][0])}</h3><p>${nb(t.cast[k][1])}</p></div></article>`).join("")}</div></section>
<div class="two"><section class="truth"><h2>${nb(t.truthH)}</h2><ul>${t.truth.map(x => `<li>${nb(x)}</li>`).join("")}</ul></section>
<section class="faq"><h2>${nb(t.faqH)}</h2>${t.faq.map(([q, a]) => `<details><summary>${nb(q)}</summary><p>${nb(a)}</p></details>`).join("")}</section></div>
</main>
<section class="end"><img src="${I}fin.webp" alt="" loading="lazy" decoding="async"><h2>${nb(t.end)}</h2><a class="btn" href="${rel}app/">${e(t.app)}</a>
<footer><span>${nb(t.foot)}</span><a href="${rel}confidentialite.html#${l}">${e(t.priv)}</a><a href="${C.source}" rel="noopener">${e(t.src)}</a>${lang(l, rel)}</footer></section>
<script type="module" src="${rel}site.js"></script>
</body>
</html>
`;
  mkdirSync(R + "site/" + t.dir, { recursive: true }); writeFileSync(R + "site/" + t.dir + "index.html", html); console.log(t.dir + "index.html", (html.length / 1024).toFixed(1) + " Ko");
}
// pages pratiques : /rappel-qui-appelle/, /en/reminder-that-calls-you/…
for (const g of G) for (const l of L) {
  const t = T[l], x = g[l], u = UI[l], rel = t.dir ? "../../" : "../", url = BASE + gu(g.id, l), img = g.img.startsWith("app:") ? rel + "app/img/" + g.img.slice(4) : rel + "img/" + g.img, go = `${rel}app/${g.app}&amp;lang=${l}`;
  const ld = [{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: l, url, mainEntity: x.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Onyx Rix", item: BASE + t.dir }, { "@type": "ListItem", position: 2, name: x.h1, item: url }] }];
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(x.title)}</title>
<meta name="description" content="${e(x.desc)}">
<link rel="canonical" href="${url}">
${L.map(k => `<link rel="alternate" hreflang="${k}" href="${BASE}${gu(g.id, k)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${BASE}${gu(g.id, "en")}">
<meta name="theme-color" content="#16264f">
<meta property="og:type" content="article"><meta property="og:site_name" content="Onyx Rix"><meta property="og:locale" content="${t.loc}"><meta property="og:url" content="${url}">
<meta property="og:title" content="${e(x.h1)}"><meta property="og:description" content="${e(x.desc)}"><meta property="og:image" content="${BASE}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}app/icon-192.png" type="image/png"><link rel="apple-touch-icon" href="${rel}app/icon-180.png">
<link rel="preload" href="${rel}fonts/dela-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel}fonts/fonts.css"><link rel="stylesheet" href="${rel}site.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">${e(t.skip)}</a>
<header class="gtop"><a class="brand" href="${rel}${t.dir}">Onyx Rix</a><ul class="lang" aria-label="Langue / Language">${L.map(k => `<li><a href="${rel}${gu(g.id, k)}" hreflang="${k}" lang="${k}"${k === l ? ' aria-current="true"' : ""} title="${T[k].name}">${k.toUpperCase()}</a></li>`).join("")}</ul></header>
<main id="main" class="guide">
<div class="ghead"><div class="gtxt"><h1>${nb(x.h1)}</h1><p>${nb(x.lead)}</p><a class="btn" href="${go}">${e(x.cta)}</a><small>${nb(u.free)}</small></div>
<div class="pan ph gpan"><div class="cut"><div class="im"><img src="${img}" alt="" decoding="async"></div></div><div class="phone"><img src="${rel}img/app-${g.shot}-${l}.webp" alt="${e(x.h1)}" width="414" height="796" decoding="async" fetchpriority="high"></div></div></div>
<section class="gsteps"><h2>${nb(u.how)}</h2><ol>${x.steps.map(s => `<li>${nb(s)}</li>`).join("")}</ol></section>
<div class="gmore">${x.more.map(([h, p]) => `<section><h2>${nb(h)}</h2><p>${nb(p)}</p></section>`).join("")}</div>
<section class="faq"><h2>${nb(u.q)}</h2>${x.faq.map(([q, a]) => `<details><summary>${nb(q)}</summary><p>${nb(a)}</p></details>`).join("")}</section>
<nav class="gnav" aria-label="${e(u.more)}"><h2>${nb(u.more)}</h2><ul>${G.filter(o => o !== g).map(o => `<li><a href="${rel}${gu(o.id, l)}">${nb(o[l].nav)}</a></li>`).join("")}</ul></nav>
</main>
<footer class="gfoot"><span>${nb(t.foot)}</span><a href="${rel}${t.dir}">${e(u.home)}</a><a href="${rel}confidentialite.html#${l}">${e(t.priv)}</a></footer>
</body>
</html>
`;
  mkdirSync(R + "site/" + gu(g.id, l), { recursive: true }); writeFileSync(R + "site/" + gu(g.id, l) + "index.html", html);
}
console.log(G.length * L.length, "pages pratiques");
const P = PRIV; writeFileSync(R + "site/confidentialite.html", `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Confidentialité, Privacy, Datenschutz | Onyx Rix</title><meta name="description" content="Onyx Rix : pas de compte, pas de serveur, pas de publicité, pas de mesure d'audience."><link rel="canonical" href="${BASE}confidentialite.html"><link rel="icon" href="app/icon-192.png" type="image/png"><link rel="stylesheet" href="fonts/fonts.css"><link rel="stylesheet" href="site.css"></head>
<body><main class="page"><nav><a href="./">Onyx Rix</a>${L.map(l => `<a href="#${l}" lang="${l}">${T[l].name}</a>`).join("")}</nav>
${L.map(l => { const [h, a, h2, li, h3, p] = P[l]; return `<section id="${l}" lang="${l}"><h1>${e(h)}</h1>${a.map(x => `<p>${nb(x)}</p>`).join("")}<h2>${e(h2)}</h2><ul>${li.map(x => `<li>${nb(x)}</li>`).join("")}</ul><h2>${e(h3)}</h2><p>${nb(p)}</p></section>`; }).join("\n")}
</main></body></html>
`);
writeFileSync(R + "site/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
// le film est annoncé aux moteurs sur les pages française et anglaise
const x = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), vid = l => { const f = (C.film.files || []).find(n => n.endsWith(`-${l}.mp4`)); return f ? `<video:video><video:thumbnail_loc>${BASE}img/film.jpg</video:thumbnail_loc><video:title>Onyx Rix</video:title><video:description>${x(T[l].filmP)}</video:description><video:content_loc>${BASE}film/${f}</video:content_loc><video:duration>${C.film.duration.match(/\d+/g).reduce((a, b) => a * 60 + +b, 0)}</video:duration><video:publication_date>${C.film.date}</video:publication_date></video:video>` : ""; };
if (C.indexnow) writeFileSync(`${R}site/${C.indexnow}.txt`, C.indexnow); // clé publique IndexNow (Bing, Yandex, Seznam)
writeFileSync(R + "site/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${L.map(l => `<url><loc>${BASE}${T[l].dir}</loc>${L.map(k => `<xhtml:link rel="alternate" hreflang="${k}" href="${BASE}${T[k].dir}"/>`).join("")}${vid(l)}</url>`).join("\n")}\n${G.flatMap(g => L.map(l => `<url><loc>${BASE}${gu(g.id, l)}</loc>${L.map(k => `<xhtml:link rel="alternate" hreflang="${k}" href="${BASE}${gu(g.id, k)}"/>`).join("")}</url>`)).join("\n")}\n<url><loc>${BASE}app/</loc></url>\n</urlset>\n`);
writeFileSync(R + "site/llms.txt", `# Onyx Rix\n\n> ${T.en.desc}\n\n- App (free, no account): ${BASE}app/\n- Overview: ${BASE}en/ (also fr, de, it)\n- Privacy: ${BASE}confidentialite.html#en\n${G.map(g => `- ${g.en.h1}: ${BASE}${gu(g.id, "en")}\n`).join("")}\n## What it does\n${Object.values(T.en.p).map(x => `- ${x[1]}: ${x[2]}`).join("\n")}\n\n## What it does not do\n${T.en.truth.map(x => "- " + x).join("\n")}\n`);
// page introuvable
writeFileSync(R + "site/404.html", `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Onyx Rix</title><meta name="robots" content="noindex"><link rel="icon" href="/app/icon-192.png"><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/site.css"><style>body{background:#16264f;color:#fff;min-height:100svh;display:grid;place-items:center;text-align:center;padding:24px}img{width:min(70vw,300px);margin:auto}h1{font-size:clamp(40px,11vw,84px);margin:8px 0 18px}p{font-weight:700;margin-bottom:22px;line-height:1.5}</style></head>
<body><main><img src="/app/img/on_sad.webp" alt=""><h1>404</h1><p>Personne ici, même pas le chat.<br>Nobody here, not even the cat.<br>Niemand da, nicht mal die Katze.<br>Qui non c'è nessuno, nemmeno il gatto.</p><a class="btn" href="/">Onyx Rix</a></main></body></html>
`);
const miss = ["vallee.webp", "toc.webp", "aube.webp", "jour.webp", "dong.webp", ...L.flatMap(l => [`app-call-${l}.webp`, `app-home-${l}.webp`, `bureau-${l}.webp`, ...G.map(g => `app-${g.shot}-${l}.webp`)]), "film.jpg", "fin.webp", "p-onyx.webp", "p-carillon.webp", "p-oubli.webp", "p-brume.webp", "og.jpg"].filter(f => !existsSync(R + "site/img/" + f)); console.log("images manquantes :", miss.join(" ") || "aucune");
