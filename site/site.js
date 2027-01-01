// Onyx, vivant dès la première page. Le même moteur que l'application.
const B = document.documentElement.dataset.base || "./", $ = s => document.querySelector(s), hero = $(".hero"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const at = (c, x, y, t) => { const e = document.createElement(c === "ring" ? "i" : "b"); e.className = c; if (t) { e.textContent = t; e.style.rotate = Math.random() * 24 - 12 + "deg"; } e.style.left = x + "px"; e.style.top = y + "px"; hero.append(e); setTimeout(() => e.remove(), 850); };
(async () => {
  const box = $(".cat"), im = box?.querySelector("img"); if (!box) return;
  // Le dessin fixe suffit au premier affichage : le moteur attend la fin du chargement ou le premier geste.
  await new Promise(go => { const soon = () => setTimeout(go, 1200), now = () => go(); document.readyState === "complete" ? soon() : addEventListener("load", soon, { once: true }); ["pointerdown", "keydown"].forEach(t => addEventListener(t, now, { once: true, passive: true })); });
  try {
    const { Living } = await import("./app/onyx.js"); const c = document.createElement("canvas"); c.setAttribute("role", "img"); c.setAttribute("aria-label", "Onyx"); c.width = 600; c.height = 714; box.append(c);
    const o = new Living(c, B + "app/img/"); o.ttint = o.tint = [.84, .91, 1.08]; await o.form("onyx"); o.express("closed"); o.s.sleep = 1; o.gemBase = .08; o.start(); im?.remove();
    const wake = () => { if (!o.s.sleep) return; o.s.sleep = 0; o.gemBase = .35; o.express("pop"); o.hop?.(1); o.pulse?.(1.3); setTimeout(() => o.express("neutral"), 900); }; setTimeout(wake, calm ? 0 : 1500);
    addEventListener("pointermove", e => { if (o.s.sleep) return; const r = c.getBoundingClientRect(); o.look((e.clientX - r.left - r.width * .47) / (r.width * .6), (e.clientY - r.top - r.height * .27) / (r.height * .5)); }, { passive: true });
    let n = 0; hero.addEventListener("pointerdown", e => { if (e.target.closest("a")) return; const r = hero.getBoundingClientRect(); at("ring", e.clientX - r.left, e.clientY - r.top); wake(); o.hop?.(.7); o.pulse?.(1); if (++n === 3) { o.express("happy"); setTimeout(() => o.express("neutral"), 1600); } });
    new IntersectionObserver(([x]) => x.isIntersecting ? o.start() : o.stop()).observe(hero);
  } catch (e) { console.warn("dessin fixe", e); }
})();
const f = $("#flocon"); if (f) new IntersectionObserver(async ([x], ob) => { if (!x.isIntersecting) return; ob.disconnect(); const { draw } = await import("./app/flake.js"); const h = crypto.getRandomValues(new Uint8Array(32)); draw(f, h); }, { rootMargin: "300px" }).observe(f);
const p = $(".player[data-yt]"); p?.addEventListener("click", () => { if (!p.dataset.yt) return; const i = document.createElement("iframe"); i.src = `https://www.youtube-nocookie.com/embed/${p.dataset.yt}?autoplay=1&rel=0&playsinline=1`; i.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; i.allowFullscreen = true; i.title = p.dataset.title; const d = document.createElement("div"); d.className = "player"; d.append(i); p.replaceWith(d); i.focus(); });
