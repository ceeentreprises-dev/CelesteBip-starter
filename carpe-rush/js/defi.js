// Carpe Rush – défis. Un lien contient le score à battre, la graine des chutes et les améliorations :
// l'ami joue exactement la même partie. Aucun nom, aucun compte, aucun serveur.
(function (root) {
  const CR = root.CR || (root.CR = {});
  const CLES = ['magnet', 'shield', 'slow', 'life', 'treasure'];

  CR.Defi = {
    // Générateur reproductible : même graine, mêmes chutes.
    hasard(graine) {
      let a = graine >>> 0;
      return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    nouvelleGraine() { return 1 + Math.floor(Math.random() * 999999998); },
    jour(date = new Date()) { return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate(); },

    // Lien → { but, graine, ameliorations }, ou null si le lien est incomplet ou faux.
    lire(recherche) {
      const p = new URLSearchParams(recherche);
      const but = p.get('defi'), graine = p.get('g'), a = p.get('a') || '00000';
      if (!/^[1-9]\d{0,5}$/.test(but || '') || !/^[1-9]\d{0,8}$/.test(graine || '') || !/^\d{5}$/.test(a)) return null;
      const ameliorations = {};
      CLES.forEach((k, i) => { ameliorations[k] = Math.min(Number(a[i]), CR.CONFIG.upgrades[k].costs.length); });
      return { but: Number(but), graine: Number(graine), ameliorations };
    },
    lien(base, score, graine, ameliorations) {
      return `${base}?defi=${score}&g=${graine}&a=${CLES.map(k => (ameliorations && ameliorations[k]) || 0).join('')}`;
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
