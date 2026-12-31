const R = distribuzione(I.classi.IT, I.forma, I.tagli), P = patrimonio(I.bce), wp = I.wid.patrimonio, w1 = ult(wp.top1.quota), ws = ult(wp.top1.soglia);
const M = {
  reddito: { D: R, chi: 'contribuenti', uno: 'contribuente', verbo: 'dichiara', dec: [...Array(10)].map((_, i) => 100 * (R.L((i + 1) / 10) - R.L(i / 10))),
    top1: 100 * (1 - R.L(.99)), pmin: .5, pmax: .999, x0: 25000, xmax: 300000, soglie: [.5, .75, .9, .95, .99, .999],
    n0: `Redditi lordi dichiarati ai fini Irpef nel ${I.anno}, individui (${num(R.n / 1e6, 1)} milioni di contribuenti). Mancano l'evasione, quasi tutte le rendite finanziarie e gli autonomi in regime forfettario.`,
    dove: "Scrivi il tuo reddito lordo annuo (nella dichiarazione si chiama reddito complessivo). Il calcolo avviene nel tuo browser: non viene inviato né salvato nulla.", lx: 'Reddito lordo annuo, in euro',
    nx: 'Il confronto è con gli altri contribuenti, uno per uno. Non tiene conto di quante persone vivono con il tuo reddito.', np: 'Stime a partire dalle classi di reddito pubblicate dal MEF. La soglia dello 0,1% è la più incerta.' },
  patrimonio: { D: P, chi: 'famiglie', uno: 'famiglia', verbo: 'possiede', dec: I.bce.decimi, top1: w1, pmin: .5, pmax: .95, x0: 180000, xmax: 2000000, soglie: [.5, .6, .7, .8, .9, .95],
    n0: `Patrimonio netto delle famiglie a ${trim}, conti distributivi della BCE e della Banca d'Italia. Il dato sull'1% viene da un'altra fonte: riguarda gli adulti (non le famiglie) e si ferma al 2016, l'ultimo anno misurato con i dati sulle successioni. Sulle quattro famiglie più povere la BCE dà solo il totale a coppie: qui è diviso a metà.`,
    dove: 'Somma quello che possiede la tua famiglia (casa, risparmi, investimenti, quote di aziende) e togli i debiti, mutuo compreso. Il calcolo avviene nel tuo browser: non viene inviato né salvato nulla.', lx: 'Patrimonio netto della famiglia, in euro',
    nx: 'Stima: la BCE pubblica le soglie di alcuni gruppi, i valori in mezzo sono interpolati. Sopra il 10% più ricco la stima è più incerta.',
    np: `La soglia del 5% è stimata, le altre sono pubblicate dalla BCE. Per l'1% la BCE non dà un numero: secondo i dati sulle successioni nel 2016 servivano circa ${euroT(ws)} per adulto (euro ${I.anno + 1}).` } };
let mod = location.hash === '#patrimonio' ? 'patrimonio' : 'reddito';
// cursore: scala più fitta in basso
const daCur = (t, mx) => Math.pow(t / 1000, 2.2) * mx, aCur = (x, mx) => 1000 * Math.pow(Math.min(x / mx, 1), 1 / 2.2);
const quota = q => perc(q * 100, q < .0095 ? 1 : q * 100 % 1 > .05 ? 1 : 0);
function dove(x) { const m = M[mod], r = Math.min(m.D.rango(x), .9999), su = 1 - r, n = Math.min(Math.max(Math.round(r * 100), 0), 99), md = m.D.q(.5);
  const cima = su < .1 ? ` Sei ${su < .01 ? 'nel gruppo più ricco, meno dell\'1%' : art('nel', quota(su)) + ' più ricco'}.` : '';
  $('#rx').innerHTML = `${mod === 'reddito' ? 'Dichiari' : 'La tua famiglia ha'} più di <b>${n} ${m.chi} su 100</b>.${cima} ${x >= md ? `È circa ${num(x / md, 1)} volte il valore di chi sta a metà (${euro(arr(md))}).` : `Chi sta esattamente a metà ha ${euro(arr(md))}.`}`; }
function soglia(p) { const m = M[mod]; $('#rp').innerHTML = `Per stare ${art('nel', quota(1 - p), t => `<b>${t} più ricco</b>`)} servono almeno <b>${euroT(m.D.q(p))}</b>${mod === 'reddito' ? " l'anno lordi" : ' di patrimonio netto'}. Questo gruppo ha ${art('il', perc(100 * (1 - m.D.L(p)), 0), gr)} ${mod === 'reddito' ? 'dei redditi' : 'del patrimonio'}.`; }
const alt = p => 1.75 * M[mod].D.q(p) / M[mod].D.media, P_MIN = [...Array(60)].map((_, i) => (i + .5) / 60).concat([.995, .999]);
const metri = h => h < 1 ? num(Math.round(h * 100)) + ' centimetri' : num(h, h < 10 ? 2 : 0) + ' metri';
function parata(i) { const m = M[mod], p = P_MIN[i], v = m.D.q(p), t = i < 60 ? `Al minuto ${i}` : i === 60 ? 'A 18 secondi dalla fine' : 'A meno di 4 secondi dalla fine';
  $('#rm').innerHTML = `${t} passa chi ${m.verbo} ${euroT(v)}: è alto <b>${metri(alt(p))}</b>.`;
  document.querySelectorAll('#par rect').forEach((r, k) => r.setAttribute('fill', k === i ? 'var(--tema)' : '#b9c5c1')); }
function disegnaParata() { const el = $('#par'), n = +$('#ms').max + 1, W = Math.max(el.clientWidth, 280), H = 260, mx = Math.max(...P_MIN.slice(0, n).map(alt)), b = H - 22, g = (W - 46) / n, Y = h => b - h / mx * (b - 12);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Altezze delle persone nella parata, dalla più povera alla più ricca">${P_MIN.slice(0, n).map((p, i) => { const h = alt(p); return `<rect x="${(46 + i * g).toFixed(1)}" y="${Y(h)}" width="${Math.max(g - 2, 1.5).toFixed(1)}" height="${Math.max(b - Y(h), 1)}" fill="#b9c5c1"/>`; }).join('')}
  <line x1="46" x2="${W}" y1="${Y(1.75)}" y2="${Y(1.75)}" stroke="#111" stroke-dasharray="3 3"/><text x="48" y="${Y(1.75) - 6}" class="et">altezza media: 1,75 m</text><text x="40" y="${Y(mx) + 10}" text-anchor="end">${num(mx, 0)} m</text>
  <text x="46" y="${H - 5}">inizio</text><text x="${46 + g * 30}" y="${H - 5}" text-anchor="middle">30 minuti</text><text x="${W}" y="${H - 5}" text-anchor="end">fine</text></svg>`;
  $('svg', el).onpointermove = $('svg', el).onpointerdown = e => { const r = $('svg', el).getBoundingClientRect(), i = Math.floor(((e.clientX - r.left) * W / r.width - 46) / g); if (i >= 0 && i < n) { $('#ms').value = i; parata(i); } };
  parata(+$('#ms').value); }
function tutto() { const m = M[mod], D = m.D, d = m.dec; document.body.className = mod;
  document.querySelectorAll('.interruttore button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mod));
  const cosa = mod === 'reddito' ? 'dei redditi' : 'del patrimonio';
  { const b5 = 100 * D.L(.5), t10 = 100 * (1 - D.L(.9)), pz = (v, n, q) => `<div${q ? ' class="q"' : ''} style="flex:0 1 ${v}%" title="${n}: ${perc(v, 0)}"><b>${perc(v, 0)}</b><span>${n}</span></div>`; $('#numeri').innerHTML = pz(b5, 'metà più povera', 1) + pz(100 - b5 - t10, 'dal 50 al 90%', 1) + pz(t10, '10% più ricco'); $('#uno').innerHTML = `L'1% più ricco da solo ha ${art('il', perc(m.top1, 0), gr)} ${cosa}${mod === 'patrimonio' ? ' (2016)' : ''}.`; }
  $('#nota0').textContent = m.n0;
  $('#t10').innerHTML = `Mettiamo in fila ${mod === 'reddito' ? 'i contribuenti dal più povero al più ricco, dividiamoli' : 'le famiglie dalla più povera alla più ricca, dividiamole'} in dieci gruppi uguali e facciamo finta che ogni gruppo sia una persona. In una società perfettamente uguale avrebbero 10 euro a testa. In Italia la più ricca ne ha <b>${Math.round(d[9])}</b>, le cinque più povere insieme <b>${Math.round(100 * D.L(.5))}</b>.`;
  $('#dieci-persone').innerHTML = d.map((v, i) => `<div class="p"><div class="mon">${'<i></i>'.repeat(Math.round(v))}</div><b>${v < 1 ? num(v, 1) : num(v)} €</b><div class="omino">${i + 1}ª</div></div>`).join('');
  $('#tdove').textContent = m.dove; $('#lx').textContent = m.lx; $('#nx').textContent = m.nx; $('#np').textContent = m.np;
  $('#x').value = mig(m.x0); $('#xs').value = aCur(m.x0, m.xmax); dove(m.x0);
  const ps = $('#ps'); ps.min = 0; ps.max = 1000; ps.value = mod === 'reddito' ? 259 : 699; muoviP();
  $('#tp').innerHTML = `<thead><tr><th>Gruppo</th><th>Quanto serve</th><th>Quanto ha il gruppo</th></tr></thead><tbody>${m.soglie.map(p => `<tr><td>${p === .5 ? 'metà più ricca' : quota(1 - p) + ' più ricco'}</td><td>${euro(arr(D.q(p)))}</td><td>${perc(100 * (1 - D.L(p)), 0)}</td></tr>`).join('')}</tbody>`;
  $('#tpar').innerHTML = `Immagina che ${mod === 'reddito' ? 'tutti i contribuenti sfilino' : 'tutte le famiglie sfilino'} davanti a te in un'ora, ${mod === 'reddito' ? 'dal più povero al più ricco' : 'dalla più povera alla più ricca'}. L'altezza di ognuno dipende da quanto ha: chi ha esattamente la media (${euro(arr(D.media))}) è alto 1 metro e 75. Per vedere passare qualcuno di altezza media bisogna aspettare <b>${Math.round(60 * D.rango(D.media))} minuti</b>.`;
  $('#ms').max = mod === 'reddito' ? 61 : 59; $('#ms').value = 30; disegnaParata(); }
function muoviP() { const m = M[mod], t = $('#ps').value / 1000; let q = (1 - m.pmin) * Math.pow((1 - m.pmax) / (1 - m.pmin), t); q = q > .02 ? Math.round(q * 100) / 100 : Math.round(q * 1000) / 1000; soglia(1 - q); }
document.querySelectorAll('.interruttore button').forEach(b => b.onclick = () => { mod = b.dataset.m; history.replaceState(null, '', mod === 'patrimonio' ? '#patrimonio' : location.pathname); tutto(); });
$('#x').oninput = e => { const v = leggiEuro(e.target.value); if (v != null) { $('#xs').value = aCur(Math.max(v, 0), M[mod].xmax); dove(v); } };
$('#xs').oninput = e => { const x = arr(daCur(+e.target.value, M[mod].xmax)); $('#x').value = mig(x); dove(x); };
$('#ps').oninput = muoviP; $('#ms').oninput = e => parata(+e.target.value);
ridisegna(tutto);
