/* In sintesi */
const C = window.COMUNI, perId = new Map(C.map(c => [c[0], c])), K = I.campi, ix = k => K.indexOf(k), IT = K.map((_, j) => ult(I.serie.IT[j])), RD = distribuzione(I.classi.IT, I.forma, I.tagli), PT = patrimonio(I.bce);
const regDi = c => I.province[c[2]].regione, regioni = [...new Set(Object.values(I.province).map(p => p.regione))].sort(), vr = r => K.map((_, j) => ult(I.serie[r][j]));
const decR = [...Array(10)].map((_, i) => 100 * (RD.L((i + 1) / 10) - RD.L(i / 10))), decP = I.bce.decimi;
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, " ").trim();
document.querySelectorAll("[data-v]").forEach(e => { e.innerHTML = Function("return " + e.dataset.v)(); });
const j = ix('p50'), TG = [15000, 18000, IT[j], 24000, 27000], CO = ['#8f4a12', '#c27a2c', '#dcb36a', '#7fb8ae', '#2f8a80', '#0c524c'], clv = v => v == null ? '#9aa5a2' : CO[TG.filter(t => v >= t).length];
const legenda = ['sotto ' + euro(TG[0]), ...TG.slice(1).map((t, i) => mig(Math.round(TG[i])) + ' - ' + mig(Math.round(t))), 'oltre ' + euro(TG[4])].map((t, i) => `<span><i style="background:${CO[i]}"></i>${t}</span>`).join('');
$('#lg2').innerHTML = legenda;
/* fasce larghe quanto la quota */
const fascia = (el, d, col) => { el.innerHTML = d.map((v, i) => `<i style="flex:0 1 ${Math.max(v, 0)}%;background:${col[i]}${v < 5 ? ';padding:0' : ''}" title="${i + 1}° decimo: ${num(v, 1)}%">${v >= 5 ? num(v, 0) + (i === 9 ? '%' : '') : ''}</i>`).join(''); };
fascia($('#r1'), decR, ['#dbe9e6', '#c6ddd8', '#acd0c8', '#5f9f95', '#4f9288', '#40857b', '#32786e', '#246b62', '#175e56', '#0c524c']); fascia($('#r2'), decP, ['#f3e4c8', '#ecd5ab', '#e2c086', '#b98440', '#ad7734', '#a26a29', '#985f20', '#8f5519', '#834a12', '#6d390a']);
/* quadrati */
const md = ult(I.bce.media), som = (a, b) => decP.slice(a, b).reduce((s, v) => s + v, 0) / 100 * md * 10 / (b - a), GR = [['metà più povera', som(0, 5), '#dcb36a'], ['fascia di mezzo, dal 50 al 90%', som(5, 9), '#dcb36a'], ['10% più ricco', som(9, 10), '#dcb36a']];
function quadrati() { const S = Math.min($('#qd').clientWidth * (innerWidth < 820 ? .42 : .5), 540); $('#qd').innerHTML = GR.map(([n, v, c]) => { const l = S * Math.sqrt(v / GR[2][1]); return `<div style="width:${Math.max(l, innerWidth < 820 ? 78 : 170)}px"><i style="width:${l}px;height:${l}px;margin-top:${S - l}px;background:${c}"></i><b>${euroT(v)}</b><span>${n}</span></div>`; }).join(''); }
/* cento contribuenti */
const Q = [...Array(100)].map((_, i) => i < 99 ? RD.q((i + .5) / 100) : 100 * RD.media * (1 - RD.L(.99))); let mio = 60, B = {};
function cento() { const cv = $('#cento'), tel = cv.clientWidth < 820, H = tel ? 340 : 520, [g, W] = tela(cv, H), m = tel ? 12 : 30, l = (W - 2 * m) / 100, b = H - 30, Y = v => (b - 40) * v / Q[99]; B = { m, l };
  Q.forEach((v, i) => { g.fillStyle = i === mio ? '#b4671e' : i === 99 ? '#0c524c' : '#7fa9a2'; g.fillRect(m + i * l, b - Math.max(Y(v), 1), Math.max(l - (tel ? 1 : 3), 1), Math.max(Y(v), 1)); });
  g.fillStyle = '#16211f'; g.fillRect(m, b, W - 2 * m, 1); scrivi(g, 'il più povero', m, H - 9, 400, 15); scrivi(g, 'il più ricco', W - m, H - 9, 400, 15, 'right');
  scrivi(g, euro(arr(Q[99])), W - m - l - 8, b - Y(Q[99]) + 16, 600, tel ? 16 : 22, 'right'); scrivi(g, "in media nell'1% più ricco", W - m - l - 8, b - Y(Q[99]) + 38, 400, 15, 'right');
  const x = m + (mio + .5) * l, y = b - Y(Q[mio]) - 8; if (mio < 96) { scrivi(g, 'tu', x, y, 600, 18, 'center', '#8a4a0f'); } if (Math.abs(mio - 49) > 5) { const xm = m + 50 * l; g.fillStyle = '#16211f'; g.fillRect(xm, b - Y(Q[49]) - 46, 1, 42); scrivi(g, 'a metà: ' + euro(IT[j]), xm - 6, b - Y(Q[49]) - 34, 400, 15, 'right'); } }
suggerisci($('#cento'), x => { const i = Math.floor((x - B.m) / B.l); return i >= 0 && i < 100 ? { i } : null; }, o => `${o.i + 1}° su 100<br><b>${euro(arr(Q[o.i]))}</b>`);
const io = () => { const x = leggiEuro($('#x').value); if (x == null) return $('#rx').textContent = ''; mio = Math.min(99, Math.max(0, Math.floor(100 * RD.rango(x)))); const n = Math.min(99, Math.round(100 * RD.rango(x))); $('#rx').innerHTML = `ne superi <b>${n}</b>.`; cento(); }; $('#x').oninput = io;
/* comuni per regione */
const VM = C.filter(c => c[3][j] != null && c[3][0] >= 300).map(c => c[3][j]).sort((p, q) => p - q);
let PU = []; const rs = regioni.slice().sort((a, b) => vr(b)[j] - vr(a)[j]);
function sciame() { const cv = $('#sc'), tel = cv.clientWidth < 700, rh = tel ? 30 : 38, H = 20 * rh + 40, [g, W] = tela(cv, H), l = tel ? 112 : 190, a = VM[0] * .97, b = ult(VM) * 1.01, X = v => l + (Math.min(Math.max(v, a), b) - a) / (b - a) * (W - l - 14); PU = [];
  for (let v = 10000; v <= 30000; v += 5000) { g.fillStyle = '#d9dfdd'; g.fillRect(X(v), 24, 1, H - 40); if (!tel || v % 10000 === 0) scrivi(g, mig(v) + ' €', X(v), 15, 400, 14, 'center', '#53625e'); }
  rs.forEach((r, i) => { const y = 24 + rh * (i + .5); scrivi(g, breve(r).replace(tel ? 'Friuli-Venezia Giulia' : '~', 'Friuli-V. G.').replace(tel ? 'Trentino-Alto Adige' : '~', 'Trentino-A. A.'), l - 14, y + 5, 600, tel ? 13 : 16, 'right');
    C.filter(c => regDi(c) === r && c[3][j] != null && c[3][0] >= 300).sort((p, q) => q[3][0] - p[3][0]).forEach(c => { const ra = Math.min(1.2 + Math.sqrt(c[3][0]) / (tel ? 90 : 62), rh * .62), s = ((c[0] * 7919) % 97) / 97 - .5, p = { c, x: X(c[3][j]), y: y + s * Math.max(rh * .72 - 2 * ra, 0), r: ra }; PU.push(p); g.globalAlpha = .62; g.fillStyle = clv(c[3][j]); g.beginPath(); g.arc(p.x, p.y, ra, 0, 7); g.fill(); }); g.globalAlpha = 1; g.fillStyle = '#16211f'; g.fillRect(X(vr(r)[j]) - 1.5, y - rh * .42, 3, rh * .84); }); }
suggerisci($('#sc'), (x, y) => { let m = null, d = 4; for (const p of PU) { const e = Math.hypot(p.x - x, p.y - y) - p.r; if (e < d || (e < 0 && p.r < m?.r)) { d = Math.min(d, Math.max(e, 0)); m = p; } } return m; }, p => `<b>${esc(p.c[1])}</b> (${p.c[2]})<br>${euro(p.c[3][j])}`, p => location.href = 'territori.html#c=' + p.c[0]);
const tutto = () => { quadrati(); io(); sciame(); puntiPov($('#pv')); }; ricarica(tutto);
