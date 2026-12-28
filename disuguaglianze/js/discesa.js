/* Storia: Due milioni e ottocentomila euro */
const TOP=gruppoP(9,10),px=innerWidth<760?300:210,Y=v=>(TOP-v)/px,giu=$('#giu');giu.style.height=TOP/px+'px';
const CL=['#3f7d4e','#4c9a5c','#74b870','#a9d18a','#f6dc8a','#ffc46b','#ff9e5e','#f0705a','#b84a78','#5a3a8c'],sog=[0,...[.1,.2,.3,.4,.5,.6,.7,.8,.9].map(p=>Math.max(PT.q(p),0)),TOP];
CL.forEach((c,i)=>{const a=sog[i],b=sog[i+1];if(b<=a)return;giu.insertAdjacentHTML('beforeend',`<div class="fas" style="top:${Y(b)}px;height:${(b-a)/px+.5}px;background:${i===9?'linear-gradient(#10183a,#5a3a8c)':c};color:${i>1&&i<7?'#10183a':'#fff'}">${(b-a)/px>70?`<span>${i===9?'da qui in su, il 10% più ricco':'da qui in su, '+(100-i*10)+' famiglie su 100'}</span>`:''}</div>`)});
const cas=(v,c)=>`<svg class="cas" viewBox="0 0 40 38" fill="${c}" style="left:VLpx;top:${Y(v)-24}px"><path d="M20 2 1 19h5v18h28V19h5z"/></svg>`;
{const W=innerWidth,x0=W<760?W*.06:W*.44,post=[];let h='';for(let i=0;i<95;i++){const v=Math.max(PT.q((i+.5)/100),0),y=Y(v);let l=0;while(post.some(p=>p[0]===l&&Math.abs(p[1]-y)<27))l++;post.push([l,y]);h+=cas(v,'#10183a').replace('VLpx',(W<760?x0+l*28:x0-l*29+ (W*.1))+'px')}giu.insertAdjacentHTML('beforeend',h)}
const st=(v,t,p,sc)=>giu.insertAdjacentHTML('beforeend',`<div class="st${sc?' scu':''}" style="top:${Y(v)}px"><h2>${t}</h2><p>${p}</p></div>`),m0=IT[jm],anni=v=>num(Math.round(v/m0));
st(2.45e6,'Nessuno in vista',`Per mettere insieme questa cifra servono ${anni(2.45e6)} anni di reddito mediano lordo, senza spendere niente.`);
st(1.75e6,'Ancora niente','Da qui in su ci sono solo le famiglie più ricche. Di loro si sa poco, perché le indagini faticano a raggiungerle.');
st(1.27e6,'Le prime case',`Per stare nel 5% più ricco servono circa ${euroT(PT.q(.95))}. È una stima.`);
st(PT.q(.9)-15000,euro(arr(PT.q(.9))),`La porta d'ingresso del 10% più ricco, che da solo ha il ${num(decP[9])}% di tutto il patrimonio.`,1);
st(mdP-8000,euro(arr(mdP)),'La media. Sembra il centro, ma quasi otto famiglie su dieci stanno più in basso.'.replace('quasi otto famiglie su dieci stanno',Math.round(100*PT.rango(mdP))+' famiglie su 100 stanno'),1);
st(PT.q(.5)-4000,euro(arr(PT.q(.5))),'La mediana: metà delle famiglie sopra, metà sotto.',1);
const agg=()=>{const r=giu.getBoundingClientRect(),y=(innerWidth<=760?$('#cont div').getBoundingClientRect().bottom:innerHeight*.44-12)-r.top,v=Math.max(0,Math.min(TOP,TOP-y*px));$('#val').textContent=euro(Math.round(v/1000)*1000);const q=100*PT.rango(v);$('#sot').textContent=v<=0?'':q>95?'più in alto di almeno 95 famiglie su 100':'più in alto di '+num(q)+' famiglie su 100';$('#cont').style.color=innerWidth>760&&v<PT.q(.7)&&v>PT.q(.2)?'#10183a':'#fff'};addEventListener('scroll',agg,{passive:true});agg();
const io=()=>{const x=leggiEuro($('#x').value);if(x!=null)$('#rx').textContent=Math.min(99,Math.max(0,Math.round(100*PT.rango(x))))};$('#x').oninput=io;io();
