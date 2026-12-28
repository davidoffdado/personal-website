const C = window.COMUNI, perId = new Map(C.map(c => [c[0], c])), K = I.campi, ix = k => K.indexOf(k), CM = '#008c7a', CR = '#b4671e', CI = '#7c8784';
const INDICI = [['p50', 'Reddito mediano', euro], ['media', 'Reddito medio', euro], ['p25', 'Soglia del 25% più povero', euro], ['p90', 'Soglia per il 10% più ricco', euro], ['p99', 'Soglia per l\'1% più ricco', euro],
  ['gini', 'Indice di Gini', v => num(v, 3)], ['quota50', 'Quota della metà più povera', v => perc(v)], ['quota10', 'Quota del 10% più ricco', v => perc(v)], ['quota1', 'Quota dell\'1% più ricco', v => perc(v)]];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, ' ').trim();
const regioni = [...new Set(Object.values(I.province).map(p => p.regione))].sort(), nomeP = s => 'Provincia di ' + breve(I.province[s].nome);
const VOCI = [...regioni.map(r => ({ t: 'r', id: r, n: breve(r), s: 'regione' })), ...Object.keys(I.province).map(p => ({ t: 'p', id: p, n: breve(I.province[p].nome), s: 'provincia' })), ...C.map(c => ({ t: 'c', id: c[0], n: c[1], s: 'comune, ' + c[2] }))].map(v => ({ ...v, k: norm(v.n) }));
let sel = null, indice = 'p50';
const valori = o => o.t === 'c' ? perId.get(o.id)[3] : K.map((_, j) => ult(I.serie[o.id][j]));
const nomeDi = o => o.t === 'c' ? perId.get(o.id)[1] : o.t === 'p' ? nomeP(o.id) : o.t === 'r' ? breve(o.id) : 'Italia';
const padri = o => { const l = [o]; if (o.t === 'c') l.push({ t: 'p', id: perId.get(o.id)[2] }); const p = l.find(x => x.t === 'p'); if (p) l.push({ t: 'r', id: I.province[p.id].regione }); if (o.t !== 'i') l.push({ t: 'i', id: 'IT' }); return l; };
const caricaSerie = s => new Promise(ok => { if ((window.SERIE || {})[s]) return ok(); const e = document.createElement('script'); e.src = `dati/serie/${s}.js`; e.onload = e.onerror = ok; document.head.append(e); });

function scheda(o) { sel = o; const v = valori(o), l = padri(o), lt = l.filter(p => !(o.t === 'c' && p.t === 'p')), nome = nomeDi(o), n = v[0], dist = distribuzione(o.t === 'c' ? perId.get(o.id)[4] : I.classi[o.id], I.forma, I.tagli);
  history.replaceState(null, '', o.t === 'i' ? location.pathname : `#${o.t}=${encodeURIComponent(o.id)}`); document.title = nome + ' - Ricchezza Italia';
  const g = v[ix('gini')], q1 = v[ix('quota1')], q10 = v[ix('quota10')];
  let pos = ''; if (o.t === 'c') { const r = k => 1 + C.filter(c => c[3][ix(k)] > v[ix(k)]).length; pos = `Per reddito medio è ${mig(r('media'))}° su ${mig(C.length)} comuni${g != null ? `, per disuguaglianza (Gini) è ${mig(r('gini'))}° su ${mig(C.filter(c => c[3][ix('gini')] != null).length)}` : ''}.`; }
  $('#scheda').innerHTML = `<p class="briciole">${l.slice(1).reverse().map(p => `<a href="#" data-t="${p.t}" data-id="${esc(p.id)}">${esc(nomeDi(p))}</a>`).join(' / ')}</p><h2>${esc(nome)}</h2>
  <p class="risposta">Metà dei contribuenti dichiara meno di <b>${euro(v[ix('p50')])}</b> lordi l'anno.${q1 != null ? ` L'1% più ricco dichiara più di ${euro(v[ix('p99')])} e ha ${art('il', perc(q1), gr)} di tutti i redditi.` : q10 != null ? ` Il 10% più ricco ha ${art('il', perc(q10), gr)} di tutti i redditi.` : ''}</p>
  <p class="nota">Anno d'imposta ${I.anno}, ${mig(n)} contribuenti. ${pos}${n < 2000 ? ' I contribuenti sono pochi: alcuni indici non si pubblicano perché dipenderebbero da una manciata di persone.' : ''}</p>
  <div class="scorri"><table><thead><tr><th></th>${lt.map(p => `<th>${esc(nomeDi(p))}</th>`).join('')}</tr></thead><tbody>${INDICI.map(([k, t, f]) => `<tr><td>${t}</td>${lt.map(p => `<td>${f(valori(p)[ix(k)])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p class="nota">Reddito medio e contribuenti vengono dai dati del MEF. Gli altri indici sono <a href="guida.html#metodo">stime ricavate dalle fasce di reddito</a>.</p>
`;
  $('#extra').innerHTML = `<h2>${esc(nome)} dal ${I.anni[0]} al ${I.anno}</h2><h3 id="ts"></h3><div class="graf" id="gs"></div><p class="nota fig">I valori in euro sono ai prezzi del ${I.anno}: l'inflazione è già tolta. L'asse verticale non parte da zero. Comuni nei confini attuali: quelli nati da una fusione sono ricostruiti sommando i vecchi comuni.</p>
  <div class="griglia" style="margin-top:3rem"><div><h3>Dove ti collochi qui?</h3><p class="dove">Con <input type="text" id="mio" inputmode="numeric" value="25.000" aria-label="Il tuo reddito lordo annuo, in euro"> euro lordi l'anno <span id="rm" aria-live="polite"></span></p></div>${patr(o)}</div>`;
  const io = () => { const x = leggiEuro($('#mio').value); if (x == null) return $('#rm').textContent = ''; const a = dist.rango(x), b = distribuzione(I.classi.IT, I.forma, I.tagli).rango(x), f = r => Math.min(Math.max(Math.round(r * 100), 0), 99);
    $('#rm').innerHTML = `dichiari più di <b>${f(a)} contribuenti su 100</b> in questo territorio${o.t === 'i' ? '' : `, e più di ${f(b)} su 100 in Italia`}.`; };
  $('#mio').oninput = io; io(); storia();
  document.querySelectorAll('.briciole a').forEach(a => a.onclick = e => { e.preventDefault(); scheda({ t: a.dataset.t, id: a.dataset.id }); });
  bottoneZoom(); classifica(); disegna(); }
async function storia() { const o = sel, serieInd = indice, j = ix(serieInd), [, ti, f] = INDICI.find(z => z[0] === serieInd), soldi = ['media', 'p50', 'p25', 'p90', 'p99'].includes(serieInd), l = padri(o);
  if (o.t === 'c') await caricaSerie(perId.get(o.id)[2]); if (sel !== o || serieInd !== indice) return; $('#ts').textContent = ti + (soldi ? ', euro ' + I.anno : '');
  const mostra = l.filter(p => p === o || p.t === 'r' || p.t === 'i'), col = p => p === o ? CM : p.t === 'r' ? CR : CI;
  const s = mostra.map(p => { const a = p.t === 'c' ? window.SERIE[perId.get(p.id)[2]][p.id] : I.serie[p.id]; return { nome: p.t === 'p' ? breve(I.province[p.id].nome).slice(0, 12) + ' (prov.)' : nomeDi(p).slice(0, 19), col: col(p), punti: I.anni.map((y, i) => [y, soldi ? reale(a[j][i], y) : a[j][i]]) }; });
  linee($('#gs'), { serie: s, fy: f, fa: soldi ? milaE : f, min0: false, h: 320, titolo: 'Andamento dal 2000' }); }
function patr(o) { const r = o.t === 'i' ? null : o.t === 'r' ? o.id : I.province[o.t === 'c' ? perId.get(o.id)[2] : o.id].regione, rb = r && breve(r).replace(' - ', '-'), x = r ? I.shiw.regioni[rb] : null, t = I.istat, an = Math.max(...t.anno), luogo = r ? rb : 'Italia', i = t.luogo.findIndex((q, k) => q === luogo && t.anno[k] === an);
  const ic = (k, f) => `${f(x[k].v)}<small>fra ${f(x[k].b)} e ${f(x[k].a)}</small>`, e = v => euro(arr(v));
  const h = `<h3>E il patrimonio?${r ? ` La stima per la regione (${esc(breve(r))})` : ''}</h3>`;
  const re = i >= 0 ? `<h3>Il reddito delle famiglie${r ? ` in regione` : ''}</h3><p class="testo">Le dichiarazioni contano le persone una per una. L'Istat invece intervista le famiglie e guarda il reddito <b>netto</b>, comprese pensioni e sussidi: nel ${an}${t.mediana[i] != null ? ` metà delle famiglie aveva meno di <b>${euro(t.mediana[i])}</b>, e` : ''} l'indice di Gini era <b>${num(t.gini[i], 3)}</b>${r ? ` (Italia: ${num(t.gini[t.luogo.findIndex((q, k) => q === 'Italia' && t.anno[k] === an)], 3)})` : ''}.</p>` : '';
  const sotto = o.t === 'c' || o.t === 'p' ? `<p class="testo">Per comuni e province <b>nessuna fonte statistica ufficiale</b> pubblica dati su come è distribuito il patrimonio. Il livello più basso è la regione.</p>` : '';
  if (!r) return due(re, h + `<p class="testo">A livello nazionale trovi tutto nella pagina <a href="calcola.html#patrimonio">dove ti collochi</a>.</p>`);
  if (!x) return due(re, h + sotto + `<p class="testo">In questa regione le famiglie intervistate dalla Banca d'Italia sono troppo poche per una stima.</p>`);
  return due(re, h + sotto + `<div class="scorri"><table><thead><tr><th>Famiglie, 2020-2022</th><th>Stima</th></tr></thead><tbody><tr><td>Patrimonio mediano</td><td>${ic('mediana', e)}</td></tr><tr><td>Patrimonio medio</td><td>${ic('media', e)}</td></tr><tr><td>Indice di Gini</td><td>${ic('gini', v => num(v, 2))}</td></tr><tr><td>Quota del 10% più ricco</td><td>${ic('quota10', v => perc(100 * v, 0))}</td></tr></tbody></table></div><p class="nota">Indagine della Banca d'Italia, ${mig(x.n)} famiglie intervistate nelle due edizioni, euro 2022. Gli intervalli dicono quanto può ballare la stima per effetto del campione (90 volte su 100). I più ricchi raramente partecipano: la disuguaglianza vera è più alta.</p>`); }

const due = (a, b) => `<div>${a}</div><div class="largo">${b}</div>`;
// ricerca
const q = $('#q'), el = $('#el'); let att = -1, tro = [];
const chiudi = () => { el.hidden = true; q.setAttribute('aria-expanded', 'false'); };
q.oninput = () => { const k = norm(q.value); if (!k) return chiudi(); tro = VOCI.filter(v => v.k.startsWith(k)); if (tro.length < 12) tro = tro.concat(VOCI.filter(v => !v.k.startsWith(k) && v.k.includes(k))); tro = tro.sort((a, b) => (b.k === k) - (a.k === k)).slice(0, 12); att = 0;
  el.innerHTML = tro.map((v, i) => `<li role="option" data-i="${i}" aria-selected="${i === 0}">${esc(v.n)} <small>${v.s}</small></li>`).join('') || '<li>Nessun risultato</li>'; el.hidden = false; q.setAttribute('aria-expanded', 'true'); };
const scegli = i => { if (!tro[i]) return; q.value = ''; chiudi(); scheda(tro[i]); };
q.onkeydown = e => { if (e.key === 'Escape') chiudi(); if (e.key === 'Enter') { e.preventDefault(); scegli(att); } if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); att = Math.max(0, Math.min(tro.length - 1, att + (e.key === 'ArrowDown' ? 1 : -1))); [...el.children].forEach((c, i) => c.setAttribute('aria-selected', i === att)); el.children[att]?.scrollIntoView({ block: 'nearest' }); } };
el.onpointerdown = e => { const l = e.target.closest('[data-i]'); if (l) { e.preventDefault(); scegli(+l.dataset.i); } }; q.onblur = chiudi;

// mappa
const RAMPA = ['#e0ece9', '#b3d6ce', '#7fb8ae', '#46988c', '#1f6f66', '#0b413c'], cv = $('#mappa'); let forme = null, zoom = null, T = null, tagliM = [];
$('#ind').innerHTML = [['Livelli di reddito', 0, 5], ['Disuguaglianza', 5, 9]].map(([t, a, b]) => `<h3>${t}</h3>` + INDICI.slice(a, b).map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === indice}">${n}</button>`).join('')).join('');
const regDi = c => I.province[c[2]].regione;
const regSel = () => !sel || sel.t === 'i' ? null : sel.t === 'r' ? sel.id : I.province[sel.t === 'p' ? sel.id : perId.get(sel.id)[2]].regione;
function mappaPronta() { const p = window.MAPPA; forme = new Map(Object.entries(p.comuni).map(([id, an]) => { const f = new Path2D(); let b = [1e9, 1e9, -1e9, -1e9]; an.forEach(a => { for (let i = 0; i < a.length; i += 2) { f[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); b = [Math.min(b[0], a[i]), Math.min(b[1], a[i + 1]), Math.max(b[2], a[i]), Math.max(b[3], a[i + 1])]; } f.closePath(); }); return [+id, { f, b }]; }));
  forme.reg = new Path2D(); p.regioni.forEach(a => { for (let i = 0; i < a.length; i += 2) forme.reg[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); }); disegna(); }
function disegna() { if (!forme) return; const j = ix(indice), dentro = zoom ? C.filter(c => regDi(c) === zoom) : C, W = cv.clientWidth, p = window.MAPPA;
  let b = [0, 0, p.w, p.h]; if (zoom) b = dentro.map(c => forme.get(c[0])?.b).filter(Boolean).reduce((a, z) => [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.max(a[2], z[2]), Math.max(a[3], z[3])], [1e9, 1e9, -1e9, -1e9]);
  const w = b[2] - b[0], h = b[3] - b[1], H = Math.min(W * h / w, 620), k = Math.min(W / w, H / h) * .98, dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
  T = { k, x: (W - w * k) / 2 - b[0] * k, y: (H - h * k) / 2 - b[1] * k }; const v = dentro.map(c => c[3][j]).filter(z => z != null).sort((a, z) => a - z); tagliM = [1, 2, 3, 4, 5].map(i => v[Math.floor(v.length * i / 6)]);
  const g = cv.getContext('2d'); g.setTransform(k * dpr, 0, 0, k * dpr, T.x * dpr, T.y * dpr); g.lineWidth = .4 / k;
  C.forEach(c => { const f = forme.get(c[0]); if (!f || (zoom && regDi(c) !== zoom)) return; const z = c[3][j]; g.fillStyle = z == null ? '#ececec' : RAMPA[tagliM.filter(t => z >= t).length]; g.strokeStyle = zoom ? '#fff' : g.fillStyle; g.fill(f.f); g.stroke(f.f); });
  if (!zoom) { g.strokeStyle = '#fff'; g.lineWidth = 1.2 / k; g.stroke(forme.reg); }
  if (sel?.t === 'c' && forme.get(sel.id)) { g.strokeStyle = '#b4671e'; g.lineWidth = 3 / k; g.stroke(forme.get(sel.id).f); }
  const f = INDICI.find(z => z[0] === indice)[2]; $('#scala').innerHTML = RAMPA.map((c, i) => `<span><i style="background:${c}"></i>${i ? 'da ' + f(tagliM[i - 1]) : 'meno'}</span>`).join('');
  $('#tmap').textContent = INDICI.find(z => z[0] === indice)[1] + ' per comune, ' + I.anno; $('#nm').textContent = `Ogni colore contiene un sesto dei comuni${zoom ? ' della regione' : ''}. In grigio i comuni con troppo pochi contribuenti. Elaborazione su dati MEF.`; }
const sotto = e => { if (!T) return null; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - T.x) / T.k, y = (e.clientY - r.top - T.y) / T.k, g = cv.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const c = C.find(c => { const f = forme.get(c[0]); return f && (!zoom || regDi(c) === zoom) && x >= f.b[0] && x <= f.b[2] && y >= f.b[1] && y <= f.b[3] && g.isPointInPath(f.f, x, y); }); g.restore(); return c; };
cv.onpointermove = e => { const c = sotto(e), t = $('#tm'); cv.style.cursor = c ? 'pointer' : 'default'; if (!c) return t.style.display = 'none'; const r = cv.getBoundingClientRect(); t.innerHTML = `<b>${esc(c[1])}</b> (${c[2]})<br>${INDICI.find(z => z[0] === indice)[2](c[3][ix(indice)])}`; t.style.display = 'block';
  t.style.left = Math.min(e.clientX - r.left + 12, r.width - t.offsetWidth) + 'px'; t.style.top = e.clientY - r.top + 14 + 'px'; };
cv.onpointerleave = () => $('#tm').style.display = 'none'; cv.onclick = e => { const c = sotto(e); if (c) { scheda({ t: 'c', id: c[0] }); $('#scheda').scrollIntoView(); } };
$('#ind').onclick = e => { const b = e.target.closest('button'); if (!b) return; indice = b.dataset.k; document.querySelectorAll('#ind button').forEach(x => x.setAttribute('aria-pressed', x === b)); disegna(); classifica(); storia(); };
function bottoneZoom() { const r = regSel(); if (zoom && zoom !== r) zoom = r; $('#zoom').hidden = !r && !zoom; $('#zoom').textContent = zoom ? 'Mostra tutta Italia' : `Mostra solo ${r ? breve(r) : ''}`; }
$('#zoom').onclick = () => { zoom = zoom ? null : regSel(); bottoneZoom(); disegna(); };
// classifica
let alto = true; $('#dove').innerHTML = '<option value="">Tutta Italia</option>' + regioni.map(r => `<option value="${esc(r)}">${esc(breve(r))}</option>`).join('');
$('#dove').onchange = () => classifica(); $('#verso').onclick = () => { alto = !alto; classifica(); };
function classifica() { const j = ix(indice), [, t, f] = INDICI.find(z => z[0] === indice), r = $('#dove').value; const l = C.filter(c => c[3][0] >= 1000 && c[3][j] != null && (!r || regDi(c) === r)).sort((a, b) => (alto ? -1 : 1) * (a[3][j] - b[3][j])).slice(0, 20);
  $('#tcl').textContent = `${t}: i 20 comuni con il valore più ${alto ? 'alto' : 'basso'}`; $('#verso').textContent = alto ? 'Mostra i più bassi' : 'Mostra i più alti';
  const qc = ['n', 'p50', 'media', 'gini'], ff = { n: ['Contribuenti', mig], p50: ['Mediana', euro], media: ['Media', euro], gini: ['Gini', v => num(v, 3)] }, col = [indice, ...qc.filter(k => k !== indice)].map(k => [k, ...(ff[k] || [t, f])]), mxv = Math.max(...l.map(c => c[3][j]));
  $('#cl').innerHTML = `<thead><tr><th>Comune</th>${col.map(([, n], i) => `<th${i ? '' : ' style="text-align:left;width:34%"'}>${n}</th>`).join('')}</tr></thead><tbody>${l.map((c, i) => `<tr class="clic" data-id="${c[0]}"><td>${i + 1}. <a href="#c=${c[0]}">${esc(c[1])}</a> (${c[2]})</td>${col.map(([k, , g], n) => n ? `<td>${g(c[3][ix(k)])}</td>` : `<td style="text-align:left"><span class="ba" style="width:${62 * c[3][j] / mxv}%;height:16px"></span>${g(c[3][j])}</td>`).join('')}</tr>`).join('')}</tbody>`;
  document.querySelectorAll('#cl .clic').forEach(r => r.onclick = e => { e.preventDefault(); scheda({ t: 'c', id: +r.dataset.id }); $('#scheda').scrollIntoView(); }); }
// avvio
function daIndirizzo() { const m = location.hash.match(/^#([cpr])=(.+)$/); if (m) { const id = m[1] === 'c' ? +m[2] : decodeURIComponent(m[2]); if (m[1] === 'c' ? perId.has(id) : I.serie[id]) return { t: m[1], id }; } return { t: 'i', id: 'IT' }; }
document.fonts.load('600 14px "Source Sans"').then(() => storia()); scheda(daIndirizzo()); addEventListener('hashchange', () => scheda(daIndirizzo()));
let lw = innerWidth; addEventListener('resize', () => { if (lw !== innerWidth) { lw = innerWidth; disegna(); storia(); } });
