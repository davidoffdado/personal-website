/* Esplora: mappa a punte e strumenti */
const SC=['#a3541a','#dc9650','#8fc3ba','#2f9284','#0b5a4f'],TG=[15000,18000,IT[jm],24000],cl=v=>v==null?'#999':SC[TG.filter(t=>v>=t).length];
$('#leg').innerHTML=SC.map((c,i)=>'<span><i style="background:'+c+'"></i>'+(i===0?'sotto 15.000 €':i===4?'da 24.000 € in su':mig(Math.round(TG[i-1]))+' - '+mig(Math.round(TG[i]))+' €')+'</span>').join('');
punteMappa($('#m'),{terra:'#e6ecea',bordo:'#b4c1bd',col:cl,alone:'#ffffffdd',ink:'#16211f',font:'"Source Sans"',max:900,alt:oltre,et:c=>num(1000*c[4][7]/c[3][0])+' su 1.000',it:oltreIT,altezza:.3,nomi:['Basiglio','Positano','Courmayeur','Cortina d\'Ampezzo','Capri'],nomiTel:2,sinistra:['Capri']});
/* confronto: fasce larghe quanto la quota */
const fascia = (el, d, col) => { el.innerHTML = d.map((v, i) => `<i style="flex:0 1 ${Math.max(v, 0)}%;background:${col[i]}${v < 5 ? ';padding:0' : ''}" title="${i + 1}° decimo: ${num(v, 1)}%">${v >= 5 ? num(v, 0) + (i === 9 ? '%' : '') : ''}</i>`).join(''); };
fascia($('#r1'), decR, ['#dbe9e6', '#c6ddd8', '#acd0c8', '#5f9f95', '#4f9288', '#40857b', '#32786e', '#246b62', '#175e56', '#0c524c']); fascia($('#r2'), decP, ['#f3e4c8', '#ecd5ab', '#e2c086', '#b98440', '#ad7734', '#a26a29', '#985f20', '#8f5519', '#834a12', '#6d390a']);
