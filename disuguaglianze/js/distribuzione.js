/* Distribuzione dei redditi di un territorio, ricostruita da 7 fasce. Stesse formule di script/distribuzione.R.
   c = [zeri, persone per fascia x7, reddito per fascia x7 (migliaia)]; forma = tratti nazionali {fascia, lo, hi, s} */
function distribuzione(c, forma, tagli) {
  const K = tagli.length, F = c.slice(1, K + 1), Y = c.slice(K + 1).map(v => v * 1000), N = c[0] + F.reduce((a, b) => a + b, 0);
  const lo = [0], hi = [0], w = [c[0] / N];
  for (let k = 0; k < K - 1; k++) {
    const j = forma.fascia.map((f, i) => f === k + 1 ? i : -1).filter(i => i >= 0);
    const x = j.map(i => (forma.lo[i] + forma.hi[i]) / 2), s = j.map(i => forma.s[i]);
    const p = inclina(F[k] > 0 ? Y[k] / F[k] : x.reduce((a, v, i) => a + v * s[i], 0), x, s);
    j.forEach((i, n) => { lo.push(forma.lo[i]); hi.push(forma.hi[i]); w.push(F[k] * p[n] / N); });
  }
  const xm = tagli[K - 1], ft = F[K - 1] / N, mt = Math.max(ft > 0 ? Y[K - 1] / F[K - 1] : 0, xm * 1.0001), al = mt / (mt - xm);
  const cw = [0], cy = [0]; let area = 0;
  w.forEach((v, i) => { area += cy[i] * v + v * v * (lo[i] / 2 + (hi[i] - lo[i]) / 6); cw.push(cw[i] + v); cy.push(cy[i] + v * (lo[i] + hi[i]) / 2); });
  const S = w.length, A = cw[S], media = cy[S] + ft * mt;
  area += cy[S] * ft + ft * ft * mt * (1 - 1 / (2 - 1 / al));
  const tratto = p => { let i = 0; while (i < S - 1 && cw[i + 1] < p) i++; return i; };
  const q = p => { if (p > A && ft > 0) return xm * Math.pow(1 - Math.min((p - A) / ft, 1 - 1e-9), -1 / al);
    const i = tratto(p); return lo[i] + (w[i] > 0 ? Math.min((p - cw[i]) / w[i], 1) : 0) * (hi[i] - lo[i]); };
  // L(p): quota di reddito dei p più poveri; rango(x): quota di persone con reddito non superiore a x
  const L = p => { if (p > A && ft > 0) return (cy[S] + ft * mt * (1 - Math.pow(1 - Math.min((p - A) / ft, 1), 1 - 1 / al))) / media;
    const i = tratto(p); return (cy[i] + (p - cw[i]) * (lo[i] + q(p)) / 2) / media; };
  const rango = x => { if (x <= 0) return 0; if (x >= xm) return A + ft * (1 - Math.pow(x / xm, -al));
    let r = 0; for (let i = 0; i < S; i++) r += x >= hi[i] ? w[i] : x > lo[i] ? w[i] * (x - lo[i]) / (hi[i] - lo[i]) : 0; return r; };
  return { n: N, media, gini: 1 - 2 * area / media, q, L, rango };
}
function inclina(m, x, s) {
  const mn = Math.min(...x), mx = Math.max(...x); m = Math.min(Math.max(m, mn * 1.001 + 1e-9), mx * .999);
  const z = x.map(v => (v - mn) / (mx - mn)), mz = (m - mn) / (mx - mn); let a = -200, b = 200, W;
  for (let i = 0; i < 50; i++) { const l = (a + b) / 2; W = z.map((v, k) => s[k] * Math.exp(l * v - Math.max(l, 0)));
    const t = W.reduce((p, c) => p + c, 0); if (W.reduce((p, c, k) => p + c * z[k], 0) / t > mz) b = l; else a = l; }
  const t = W.reduce((p, c) => p + c, 0); return W.map(v => v / t);
}
/* Patrimonio netto delle famiglie (BCE): soglie e quote dei decimi; fra una soglia e l'altra interpolazione lineare,
   nel 10% più ricco Pareto ricavata dalle quote del 10% e del 5%. */
function patrimonio(b) {
  const ult = a => a[a.length - 1], s = b.soglie, P = [.2, .4, .5, .6, .7, .8, .9], T = [s.p20, s.p40, s.D6, s.D7, s.D8, s.D9, s.D10].map(v => v * 1000);
  const t10 = ult(b.top10) / 100, t5 = ult(b.top5) / 100, e = Math.log(t5 / t10) / Math.log(.5), al = 1 / (1 - e), x9 = T[6];
  const cum = [0]; b.decimi.forEach((d, i) => cum.push(cum[i] + d / 100));
  return { media: ult(b.media), gini: ult(b.gini) / 100, al,
    q: p => { if (p >= .9) return x9 * Math.pow((1 - p) / .1, -1 / al); if (p <= .2) return p / .2 * T[0];
      const i = P.findIndex(v => v >= p); return T[i - 1] + (p - P[i - 1]) / (P[i] - P[i - 1]) * (T[i] - T[i - 1]); },
    rango: x => { if (x >= x9) return 1 - .1 * Math.pow(x / x9, -al); if (x <= T[0]) return Math.max(x, 0) / T[0] * .2;
      const i = T.findIndex(v => v > x); return P[i - 1] + (x - T[i - 1]) / (T[i] - T[i - 1]) * (P[i] - P[i - 1]); },
    L: p => { if (p >= .9) return 1 - t10 * Math.pow((1 - p) / .1, e); const i = Math.floor(p * 10 + 1e-9); return cum[i] + (p * 10 - i) * (cum[i + 1] - cum[i]); } };
}
if (typeof module !== 'undefined') module.exports = { distribuzione, patrimonio };
