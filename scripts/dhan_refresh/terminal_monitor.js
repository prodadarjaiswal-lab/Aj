/* Monitor tab (ADARSH 29 Nov 2026): one dense screen built from market-terminal functions in his guide, using only data
   the page already carries (Dhan closes and live ticks, NSE fundamentals and holdings, macro tiles). Nothing new is fetched.
   IMAP sector heat map · SECT sector dashboard · BRDT market internals · MOST most active · LVI volume surge · MOV movers ·
   OWN FII/DII changes · PERF performance matrix · CORR correlation matrix · ECO macro and world. Every name opens Analyze. */
(function(){
const X=window.AJX;if(!X||!X.RS)return;
const $=id=>document.getElementById(id);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const F=(x,d)=>x==null||!isFinite(x)?"–":Number(x).toLocaleString("en-IN",{maximumFractionDigits:d==null?(Math.abs(x)>=1000?0:2):d});
const P=(x,d=1)=>x==null||!isFinite(x)?"–":(x>0?"+":"")+(x*100).toFixed(d)+"%";
const UD=x=>x==null?"":x>0?"up":x<0?"down":"";
const med=a=>{a=a.filter(v=>v!=null&&isFinite(v)).sort((p,q)=>p-q);if(!a.length)return null;const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const avg=a=>{a=a.filter(v=>v!=null&&isFinite(v));return a.length?a.reduce((s,v)=>s+v,0)/a.length:null};
const RS=X.RS,STK=X.STK||Object.keys(RS);
/* day change: live tick when the feed has one, else the last close vs the close before it */
const day=s=>{let d=null;try{d=X.dayChg(s)}catch(e){}if(d&&d.c!=null)return{c:d.c,ltp:d.ltp,live:!!d.live};const r=RS[s]||{};return{c:r.pc&&r.last?r.last/r.pc-1:null,ltp:r.last,live:false}};
const heat=(x,cap)=>{if(x==null||!isFinite(x))return"background:#15181c";const t=Math.min(1,Math.abs(x)/cap),a=(0.18+0.72*t).toFixed(2);return x>=0?`background:rgba(20,170,70,${a})`:`background:rgba(215,45,40,${a})`};
const lnk=s=>`<button class="mlk" data-mk="${E(s)}">${E(s)}</button>`;
const SHORTS={"Financial Services":"FINANCIALS","Capital Goods":"CAP GOODS","Healthcare":"HEALTHCARE","Automobile and Auto Components":"AUTO","Fast Moving Consumer Goods":"FMCG","Chemicals":"CHEMICALS",
  "Information Technology":"IT","Consumer Services":"CONS SERVICES","Metals & Mining":"METALS","Consumer Durables":"CONS DURABLES","Oil Gas & Consumable Fuels":"OIL & GAS","Power":"POWER",
  "Construction":"CONSTRUCTION","Services":"SERVICES","Realty":"REALTY","Construction Materials":"CEMENT ETC","Telecommunication":"TELECOM","Textiles":"TEXTILES","Media Entertainment & Publication":"MEDIA","Diversified":"DIVERSIFIED"};
const sh=s=>SHORTS[s]||String(s||"OTHER").toUpperCase();
const pnl=(id,code,title,sub,body,cls)=>`<div class="mp ${cls||""}" id="mon-${id}"><div class="mh"><span class="mc">${code}</span><b>${E(title)}</b><span class="ms">${sub||""}</span></div><div class="mb">${body}</div></div>`;

let IM="1D";
function rows(){return STK.map(s=>{const r=RS[s]||{},d=day(s);return{s,r,c:d.c,ltp:d.ltp,live:d.live,ind:r.ind||"Other",to:r.turnover_cr||0}})}

function imap(R){const by={};R.forEach(z=>(by[z.ind]=by[z.ind]||[]).push(z));
  const val=z=>IM==="1D"?z.c:IM==="1M"?z.r.r1m:z.r.r3m,cap=IM==="1D"?0.03:IM==="1M"?0.12:0.25;
  const secs=Object.entries(by).map(([k,a])=>{const to=a.reduce((s,z)=>s+z.to,0)||1;return{k,a:a.sort((p,q)=>q.to-p.to),to,w:a.reduce((s,z)=>s+(val(z)||0)*z.to,0)/to}}).sort((p,q)=>q.to-p.to);
  const tot=secs.reduce((s,x)=>s+x.to,0)||1;
  return `<div class="seg mseg">${["1D","1M","3M"].map(m=>`<button data-im="${m}" aria-pressed="${m===IM}">${m}</button>`).join("")}</div>
   <div class="imap">${secs.map(x=>`<div class="isec" style="flex:${Math.max(6,Math.round(x.to/tot*100))} 1 ${Math.max(150,Math.round(x.to/tot*900))}px"><div class="ish"><span>${E(sh(x.k))}</span><b class="${UD(x.w)}">${P(x.w,1)}</b></div>
     <div class="itl">${x.a.slice(0,14).map(z=>{const v=val(z);return `<button class="it" data-mk="${E(z.s)}" title="${E(z.s)} ${P(v,2)} · turnover ₹${F(z.to,0)} Cr" style="${heat(v,cap)};flex-grow:${Math.max(1,Math.round(Math.sqrt(z.to)))}"><span>${E(z.s)}</span><small>${P(v,1)}</small></button>`}).join("")}</div></div>`).join("")}</div>
   <p class="mn">Tiles sized by turnover, coloured by ${IM==="1D"?"today's change (live when the feed runs)":IM==="1M"?"1-month return":"3-month return"}; sector figure is turnover-weighted. Top 14 per sector.</p>`}

function sect(R){const by={};R.forEach(z=>(by[z.ind]=by[z.ind]||[]).push(z));
  const T=Object.entries(by).map(([k,a])=>{const to=a.reduce((s,z)=>s+z.to,0)||1;return{k,n:a.length,d:a.reduce((s,z)=>s+(z.c||0)*z.to,0)/to,m1:med(a.map(z=>z.r.r1m)),m3:med(a.map(z=>z.r.r3m)),
    a200:a.filter(z=>z.r.vs200!=null).length?a.filter(z=>z.r.vs200>0).length/a.filter(z=>z.r.vs200!=null).length:null,rsi:avg(a.map(z=>z.r.rsi)),pe:med(a.map(z=>z.r.pe>0?z.r.pe:null)),fii:avg(a.map(z=>z.r.d_fii)),to}}).sort((p,q)=>q.d-p.d);
  return `<div class="mt"><table><tr><th>Sector</th><th class="n">#</th><th class="n">Day</th><th class="n">1M med</th><th class="n">3M med</th><th class="n">&gt;200D</th><th class="n">RSI</th><th class="n">P/E med</th><th class="n">FII Δ</th></tr>
   ${T.map(x=>`<tr><td>${E(sh(x.k))}</td><td class="n">${x.n}</td><td class="n" style="${heat(x.d,0.03)}">${P(x.d,2)}</td><td class="n" style="${heat(x.m1,0.12)}">${P(x.m1,1)}</td><td class="n" style="${heat(x.m3,0.25)}">${P(x.m3,1)}</td>
     <td class="n ${x.a200>0.6?"up":x.a200<0.4?"down":""}">${x.a200==null?"–":Math.round(x.a200*100)+"%"}</td><td class="n">${F(x.rsi,0)}</td><td class="n">${F(x.pe,1)}</td><td class="n ${UD(x.fii)}">${x.fii==null?"–":(x.fii>0?"+":"")+x.fii.toFixed(2)+" pt"}</td></tr>`).join("")}</table></div>
   <p class="mn">Nifty 500 by NSE sector. Day = turnover-weighted. &gt;200D = share of stocks above their 200-day average. FII Δ = average change in FII holding last quarter (percentage points).</p>`}

function brdt(R){const L=R.filter(z=>z.c!=null),up=L.filter(z=>z.c>0).length,dn=L.filter(z=>z.c<0).length,un=L.length-up-dn;
  const has=R.filter(z=>z.r.vs200!=null),a200=has.filter(z=>z.r.vs200>0).length;
  const ob=R.filter(z=>z.r.rsi>=70).length,os=R.filter(z=>z.r.rsi!=null&&z.r.rsi<=30).length,hi=R.filter(z=>(z.r.inv||[]).includes("near_hi")).length,vs=R.filter(z=>z.r.volx>=2).length,trend=R.filter(z=>z.r.adx>=25).length;
  const live=L.some(z=>z.live),bar=(a,b,c)=>{const t=a+b+c||1;return `<div class="bbar"><i class="bu" style="width:${a/t*100}%"></i><i class="bn" style="width:${c/t*100}%"></i><i class="bd" style="width:${b/t*100}%"></i></div>`};
  const cell=(k,v,s,cl)=>`<div class="bk"><span>${k}</span><b class="${cl||""}">${v}</b><small>${s||""}</small></div>`;
  return `${bar(up,dn,un)}<div class="bgrid">
   ${cell("Advancing",up,live?"live":"last session","up")}${cell("Declining",dn,"","down")}${cell("A/D ratio",dn?F(up/dn,2):"–","",up>=dn?"up":"down")}
   ${cell("Above 200-day",has.length?Math.round(a200/has.length*100)+"%":"–",`${a200} of ${has.length}`,a200/has.length>0.6?"up":a200/has.length<0.4?"down":"")}
   ${cell("RSI ≥ 70",ob,"overbought")}${cell("RSI ≤ 30",os,"oversold")}${cell("Near 52-week high",hi,"within reach")}${cell("Volume 2×+",vs,"vs 20-day avg")}${cell("Strong trend",trend,"ADX ≥ 25")}
   ${cell("Median 1M",P(med(R.map(z=>z.r.r1m)),1),"",UD(med(R.map(z=>z.r.r1m))))}${cell("Median 3M",P(med(R.map(z=>z.r.r3m)),1),"",UD(med(R.map(z=>z.r.r3m))))}${cell("Median beta",F(med(R.map(z=>z.r.beta)),2),"vs Nifty")}</div>`}

const tbl=(head,rs)=>`<div class="mt"><table><tr>${head.map(h=>`<th${h[1]?' class="n"':""}>${h[0]}</th>`).join("")}</tr>${rs.join("")}</table></div>`;
function most(R){const a=R.slice().sort((p,q)=>q.to-p.to).slice(0,12);
  return tbl([["Stock"],["Last",1],["Day",1],["₹ Cr",1],["Vol×",1]],a.map(z=>`<tr><td>${lnk(z.s)}</td><td class="n">${F(z.ltp)}</td><td class="n ${UD(z.c)}">${P(z.c,2)}</td><td class="n">${F(z.to,0)}</td><td class="n">${F(z.r.volx,1)}</td></tr>`))}
function lvi(R){const a=R.filter(z=>z.r.volx!=null&&z.to>=10).sort((p,q)=>q.r.volx-p.r.volx).slice(0,12);
  return tbl([["Stock"],["Vol×",1],["Day",1],["1M",1],["Sector"]],a.map(z=>`<tr><td>${lnk(z.s)}</td><td class="n am">${F(z.r.volx,1)}×</td><td class="n ${UD(z.c)}">${P(z.c,2)}</td><td class="n ${UD(z.r.r1m)}">${P(z.r.r1m,1)}</td><td class="mn2">${E(sh(z.ind))}</td></tr>`))}
function mov(R){const L=R.filter(z=>z.c!=null&&z.to>=10).sort((p,q)=>q.c-p.c),g=L.slice(0,8),l=L.slice(-8).reverse();
  const r=z=>`<tr><td>${lnk(z.s)}</td><td class="n">${F(z.ltp)}</td><td class="n ${UD(z.c)}">${P(z.c,2)}</td></tr>`;
  return `<div class="m2">${tbl([["Gainers"],["Last",1],["Day",1]],g.map(r))}${tbl([["Losers"],["Last",1],["Day",1]],l.map(r))}</div><p class="mn">Nifty 500, turnover ₹10 Cr+.</p>`}
function own(R){const F2=R.filter(z=>z.r.d_fii!=null),D2=R.filter(z=>z.r.d_dii!=null);
  const r=(z,k)=>`<tr><td>${lnk(z.s)}</td><td class="n ${UD(z.r[k])}">${(z.r[k]>0?"+":"")+z.r[k].toFixed(2)}</td><td class="n">${F(z.r[k==="d_fii"?"fii":"dii"],1)}%</td><td class="n ${UD(z.r.r3m)}">${P(z.r.r3m,0)}</td></tr>`;
  const h=k=>[[k],["Δ pt",1],["Now",1],["3M",1]];
  return `<div class="m2">${tbl(h("FII adding"),F2.slice().sort((p,q)=>q.r.d_fii-p.r.d_fii).slice(0,7).map(z=>r(z,"d_fii")))}${tbl(h("FII cutting"),F2.slice().sort((p,q)=>p.r.d_fii-q.r.d_fii).slice(0,7).map(z=>r(z,"d_fii")))}</div>
   <div class="m2">${tbl(h("DII adding"),D2.slice().sort((p,q)=>q.r.d_dii-p.r.d_dii).slice(0,5).map(z=>r(z,"d_dii")))}${tbl(h("DII cutting"),D2.slice().sort((p,q)=>p.r.d_dii-q.r.d_dii).slice(0,5).map(z=>r(z,"d_dii")))}</div>
   <p class="mn">Change in foreign (FII) and domestic institutional (DII) holding over the last reported quarter, percentage points, from NSE shareholding filings.</p>`}

/* PERF and CORR from the 3-year daily closes in the markets board */
const INSTR=()=>{const G=(X.MK||{}).groups||{},o=[];Object.entries(G).forEach(([g,a])=>(a||[]).forEach(x=>{if(x.hist&&x.hist.c&&x.hist.c.length>30)o.push(Object.assign({g},x))}));return o};
function perf(){const I=INSTR();const ytd=x=>{const y=String(new Date().getFullYear()),d=x.hist.d,i=d.findIndex(v=>v.startsWith(y));return i>0?x.hist.c[i-1]:null};
  const R=I.map(x=>{const c=x.hist.c,n=c.length,last=(()=>{const d=day(x.k);return d.live&&d.ltp?d.ltp:c[n-1]})(),ret=k=>n>k?last/c[n-1-k]-1:null;
    const y=c.slice(-253),rets=y.slice(1).map((v,i)=>Math.log(v/y[i])),sd=Math.sqrt(avg(rets.map(r=>r*r))-Math.pow(avg(rets),2))*Math.sqrt(252);
    const hi=Math.max(...y),lo=Math.min(...y),yb=ytd(x);
    return{x,last,d:(()=>{const d=day(x.k);return d.c!=null?d.c:x.chg})(),w:ret(5),m:ret(21),q:ret(63),h:ret(126),y1:ret(252),ytd:yb?last/yb-1:null,vol:sd,fh:last/hi-1,fl:last/lo-1}});
  const hc=(v,cap)=>`<td class="n" style="${heat(v,cap)}">${P(v,1)}</td>`;
  return `<div class="mt"><table><tr><th>Instrument</th><th class="n">Last</th><th class="n">1D</th><th class="n">1W</th><th class="n">1M</th><th class="n">3M</th><th class="n">6M</th><th class="n">1Y</th><th class="n">YTD</th><th class="n">Vol 1Y</th><th class="n">vs 52W hi</th><th class="n">vs 52W lo</th><th>Value</th></tr>
   ${R.map((z,i)=>`${i&&R[i-1].x.g!==z.x.g?`<tr class="gsep"><td colspan="13">${E(z.x.g)}</td></tr>`:i===0?`<tr class="gsep"><td colspan="13">${E(z.x.g)}</td></tr>`:""}<tr><td>${lnk(z.x.k)}<span class="mn2"> ${E(z.x.name&&z.x.name!==z.x.k?z.x.name:"")}</span></td><td class="n">${F(z.last)}</td>${hc(z.d,0.03)}${hc(z.w,0.05)}${hc(z.m,0.1)}${hc(z.q,0.2)}${hc(z.h,0.3)}${hc(z.y1,0.4)}${hc(z.ytd,0.4)}<td class="n">${z.vol?(z.vol*100).toFixed(0)+"%":"–"}</td><td class="n ${UD(z.fh)}">${P(z.fh,1)}</td><td class="n up">${P(z.fl,1)}</td><td>${(v=>v?`<b class="${VL(v)[1]}">${VL(v)[0]}</b>`:'<span class="mn2">–</span>')(IVM()[z.x.k])}</td></tr>`).join("")}</table></div>
   <p class="mn">From Dhan daily closes; Last and 1D follow the live feed when it runs. Vol 1Y = annualised volatility of daily moves.</p>`}
function corr(){const I=INSTR().filter(x=>x.g==="Indices"&&x.k!=="India VIX"||["GOLD","SILVER","CRUDEOIL"].includes(x.k));
  const N=120,ser=I.map(x=>{const m={};x.hist.d.forEach((d,i)=>{if(i)m[d]=Math.log(x.hist.c[i]/x.hist.c[i-1])});return m});
  const dates=Object.keys(ser[0]||{}).filter(d=>ser.every(s=>s[d]!=null)).sort().slice(-N);
  const v=ser.map(s=>dates.map(d=>s[d]));const cr=(a,b)=>{const ma=avg(a),mb=avg(b);let sab=0,sa=0,sb=0;for(let i=0;i<a.length;i++){sab+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2}return sab/Math.sqrt(sa*sb)};
  const ab=x=>x.k.replace(/^Nifty /,"").replace("Financial Services","Fin Svcs").replace("Midcap 100","Midcap").replace("CRUDEOIL","Crude").replace("GOLD","Gold").replace("SILVER","Silver");
  const col=r=>{const t=Math.max(-1,Math.min(1,r));return t>=0?`background:rgba(255,160,40,${(0.1+0.8*t).toFixed(2)});color:${t>0.6?"#000":"inherit"}`:`background:rgba(94,200,255,${(0.1+0.8*-t).toFixed(2)})`};
  return `<div class="mt"><table class="cm"><tr><th></th>${I.map(x=>`<th class="n">${E(ab(x))}</th>`).join("")}</tr>${I.map((x,i)=>`<tr><th>${E(ab(x))}</th>${I.map((y,j)=>`<td class="n" style="${i===j?"background:#222":col(cr(v[i],v[j]))}">${i===j?"":cr(v[i],v[j]).toFixed(2)}</td>`).join("")}</tr>`).join("")}</table></div>
   <p class="mn">Correlation of daily returns, last ${dates.length} common sessions. Amber = move together, blue = move opposite. Low numbers = better hedge or diversifier.</p>`}
function eco(){const M=window.MACRO||{},t=M.tiles||[],g=M.glob||[];
  return `<div class="bgrid">${t.map(x=>`<div class="bk"><span>${E(x.name)}</span><b>${F(x.v,2)}${E(x.unit||"")}</b><small>${E(x.m||"")}${x.y!=null?` · 1Y range ${F(x.y,2)}`:""}</small></div>`).join("")}</div>
   ${g.length?tbl([["World index"],["Last",1],["1M",1],["As of"]],g.map(x=>`<tr><td>${E(x.name)}</td><td class="n">${F(x.v)}</td><td class="n ${UD(x.m1)}">${P(x.m1,1)}</td><td class="mn2">${E(x.d||"")}</td></tr>`)):""}
   <p class="mn">Macro tiles and world indices from the nightly refresh (${E(M.asof||"")}); monthly series show their latest month.</p>`}


/* Value discount picks, momentum picks (same lists as the Terminal's Recommendations) and every index's valuation */
const VL=x=>x.pct>0.67?["Undervalued","up"]:x.pct<0.33?["Overvalued","down"]:["Fair","warn"];
const IVM=()=>{const o={};try{(X.ivRows?X.ivRows():[]).forEach(x=>{o[x.name]=x;if(x.etf)o[x.etf]=x})}catch(e){}return o};
function vdp(){const V=(window.DAMV||[]).slice(0,10),N=V.length?[]:(window.DAMN||[]).slice(0,8);
  const r=z=>{const d=day(z.s);return `<tr><td>${lnk(z.s)}</td><td class="n">${F(d.ltp)}</td><td class="n ${UD(d.c)}">${P(d.c,2)}</td><td class="mn2" style="white-space:normal">${E(z.line||"")}</td></tr>`};
  return (V.length?tbl([["Stock"],["Last",1],["Day",1],["Why it is a discount"]],V.map(r))
    :`<p class="mn" style="color:var(--warn)">No stock passes all three value tests today (earns above its cost of capital, debt/equity ≤ 1.5, priced 25%+ below value). Closest:</p>`+tbl([["Stock"],["Last",1],["Day",1],["How close"]],N.map(r)))+
   `<p class="mn">Damodaran-style: return on capital vs cost of equity, two-stage value vs price, low debt; cyclicals left out. Hold 1–3 years; a value call, not a timing signal. <b class="warn">Untested by our back-test:</b> there are no point-in-time fundamentals to test it on, and no price-based value rule passed.</p>`}
/* Monthly momentum rule from the factor lab (journal/factor-picks.json): leaning, never called proven */
const FP=()=>{const f=window.FPICK||{},r=(f.rules||{}).mom12_1;return r&&r.picks&&r.picks.length?{f,r}:null};
const GR=g=>g==="keep"?["Proven","up"]:g==="leaning"?["Leaning, not proven","warn"]:["Not proven","down"];
const fstat=o=>o?`out of sample ${E(o.from||"")} to ${E(o.to||"")} (${o.months} months): ${P(o.ex,2)}/month vs the average stock (t ${o.t_ex==null?"–":o.t_ex.toFixed(2)}), ${P(o.net,2)}/month net vs Nifty, worst fall ${P(o.maxdd,0)} (Nifty ${P(o.nifty_maxdd,0)})`:"";
function momMonthly(){const q=FP();if(!q)return`<p class="mn">Monthly momentum rule loads with the nightly journal run.</p>`;const {f,r}=q,g=GR(r.grade),z=f.sizing||{},o=r.out||{};
  const others=(f.leaning||[]).filter(k=>k!=="mom12_1").map(k=>(f.rules||{})[k]).filter(Boolean);
  return `<p class="mn"><b>Monthly: ${E(r.name)}</b> · <b class="${g[1]}">${g[0]}</b> · as of ${E(f.asof||"")}</p><p class="mn">${fstat(o)}. Positive before and after the cut-off and net of charges, but not significant after the correction for testing many ideas at once.</p>`+
   tbl([["Stock"],["Last",1],["Day",1],["12-1 return",1],["Qty",1],["Stop",1],["Vol",1]],r.picks.map(p=>{const d=day(p.sym);return `<tr><td>${lnk(p.sym)}</td><td class="n">${F(d.ltp!=null?d.ltp:p.px)}</td><td class="n ${UD(d.c)}">${P(d.c,2)}</td><td class="n up">${P(p.score,0)}</td><td class="n">${p.qty}</td><td class="n down">${F(p.stop)}</td><td class="n">${p.vol==null?"–":Math.round(p.vol*100)+"%"}</td></tr>`}))+
   `<p class="mn">Form on the month's first close, hold one month, equal weight: Rs ${F(z.per_name||16667,0)} a name of Rs ${F(z.capital||500000,0)}, ${Math.round((z.stop_pct||0.15)*100)}% stop, so at most Rs ${F(z.max_loss_per_name||2500,0)} lost per name. 12-1 return = the 12 months to a month ago.${others.length?" Also leaning, not proven: "+others.map(x=>`${E(x.name)} (${P((x.out||{}).ex,2)}/month vs average)`).join("; ")+".":""}</p><p class="mn"><b>Short-term setups</b></p>`}
/* Momentum picks by horizon (ADARSH 30 Nov): what to buy short, medium and long term, each with the back-test grade of the
   rule behind it, and a last column for value. Short = trader-skill setups (lab test in today's market type + Time Machine);
   medium = factor lab's monthly 12-1 momentum; long = factor lab's risk-adjusted 6/12-month momentum. */
const valCell=s=>{const r=RS[s]||{},v=String(r.value||"").toLowerCase(),c=/cheap/.test(v)&&!/weak|loss/.test(v)?"up":/expensive|loss/.test(v)?"down":"warn";
  const pe=r.pe>0?` · P/E ${F(r.pe,1)}${r.pe_sec>0?" vs sector "+F(r.pe_sec,1):""}`:"";return `<b class="${c}">${E(r.value||"–")}</b><span class="mn2">${pe}</span>`};
const facRow=(r,n,hz)=>{const g=GR(r.grade),o=r.out||{};return (r.picks||[]).slice(0,n).map(p=>({hz,s:p.sym,rule:r.name.split(":")[0],
  grade:`<b class="${g[1]}">${g[0]}</b><span class="mn2"> · ${P(o.ex,2)}/month vs avg stock, t ${o.t_ex==null?"–":o.t_ex.toFixed(2)}, ${o.months||"–"} months out of sample</span>`,
  e:p.px,st:p.stop,tg:null,q:p.qty}))};
function mom(){const S=X.SETUPS||{},Y=window.PLAY||{},mt=Y.type||"rising",L=(Y.setups)||{},f=window.FPICK||{},R=f.rules||{},rows=[];
  let T=[];try{const seen=new Set();T=X.techPicks(30).filter(z=>!seen.has(z.s)&&seen.add(z.s)).slice(0,6)}catch(e){}
  /* 12 Dec (ADARSH): the grade is the lab's own verdict. "Proven" only when the indicator lab keeps the setup's twin after the
     correction for testing 78 ideas; otherwise "Leaning" when it beat the average stock in this kind of market, with its t-score. */
  T.forEach(z=>{const sv=L[z.k]||{},v=sv[mt],ok=v&&v[1]>=60,lab=ok?(sv.v==="keep"&&v[0]>0?["Proven","up"]:v[0]>=0.002?["Leaning, not proven","warn"]:["Weak in this market","down"]):["No lab test, own record only","mn2"];
    rows.push({hz:"Short term · up to 15 sessions",s:z.s,rule:S[z.k]||z.k,
      grade:`<b class="${lab[1]}">${lab[0]}</b><span class="mn2">${ok?` · ${P(v[0],2)} vs avg stock over 21 days in ${E(mt)} markets${v[2]!=null?`, t ${Number(v[2]).toFixed(2)}`:""} (${v[1]} cases)`:""} · Time Machine: target first ${Math.round(z.m.tf*100)}%, avg ${z.m.avgR>0?"+":""}${z.m.avgR.toFixed(2)}R</span>`,
      e:z.pl.e,st:z.pl.st,tg:z.pl.tg,q:z.qty})});
  if(R.mom12_1)rows.push(...facRow(R.mom12_1,6,"Medium term · 1 month, rebalance monthly"));
  if(R.mom_nse)rows.push(...facRow(R.mom_nse,6,"Long term · 6–12 months, review monthly"));
  if(!rows.length)return`<p class="mn">No momentum picks yet: setups fire on the daily close and the factor lab runs nightly.</p>`;
  let last="";const body=rows.map(z=>{const h=z.hz!==last?`<tr class="gsep"><td colspan="9">${E(z.hz)}</td></tr>`:"";last=z.hz;
    const d=day(z.s);
    return h+`<tr><td>${lnk(z.s)}</td><td class="n">${F(d.ltp)}${d.c!=null?` <small class="${UD(d.c)}">${P(d.c,2)}</small>`:""}</td><td class="mn2" style="white-space:normal">${E(z.rule)}</td><td class="mn2" style="white-space:normal;min-width:220px">${z.grade}</td><td class="n">${F(z.e)}</td><td class="n down">${F(z.st)}</td><td class="n up">${z.tg==null?"–":F(z.tg)}</td><td class="n">${z.q==null?"–":z.q}</td><td style="white-space:normal">${valCell(z.s)}</td></tr>`}).join("");
  const sz=f.sizing||{};
  return tbl([["Stock"],["Live",1],["Rule"],["Back-test grade"],["Entry",1],["Stop",1],["Target",1],["Qty",1],["Value"]],[body])+
   `<p class="mn">Live = latest Dhan price and today's change (updates every 5 s in market hours). Short term: entry at the last close, stop under the setup, target 2× risk, quantity from the Rs ${F(((window.CFG||{}).max_loss_per_trade)||5000,0)} max loss on Rs ${F(((window.CFG||{}).capital)||500000,0)}. Medium and long term: ${sz.names||30}-name baskets, Rs ${F(sz.per_name||16667,0)} a name, ${Math.round((sz.stop_pct||0.15)*100)}% stop, no fixed target (sell when a name leaves the top ${sz.names||30} at the monthly rebalance). "Leaning, not proven" = positive out of sample but not significant after testing many ideas. Value = the desk's value model (cheap / fair / expensive) and P/E vs its sector.</p>`}

/* gs-quant (ADARSH 12 Dec: "install all of the quants in that GitHub repo, without the Goldman account"): Goldman's open-source
   gs-quant timeseries toolkit run nightly on our Dhan closes (gs_quant_lab.py -> window.GSQ). Live column from the Dhan feed. */
const gq=s=>{const G=window.GSQ||{},r=(G.r||{})[s];if(!r)return null;const o={};(G.f||[]).forEach((k,i)=>o[k]=r[i]);o.n=r[(G.f||[]).length];return o};
function gsq(){const G=window.GSQ||{};if(!G.r||!Object.keys(G.r).length)return`<p class="mn">gs-quant numbers arrive with the next nightly run${G.note?` (${E(G.note)})`:""}.</p>`;
  const N=gq("Nifty 50")||{},sh=x=>x==null?"–":`<b class="${x>=1?"up":x<0?"down":"warn"}">${F(x,2)}</b>`,
    row=s=>{const g=gq(s);if(!g)return"";const d=day(s);
      return`<tr><td>${lnk(s)}</td><td class="n">${F(d.ltp)}${d.c!=null?` <small class="${UD(d.c)}">${P(d.c,2)}</small>`:""}</td><td class="n">${sh(g.sharpe)}</td><td class="n">${F(g.beta,2)}</td><td class="n">${g.vol20==null?"–":F(g.vol20,1)+"%"}</td><td class="n ${g.mdd<-30?"down":""}">${g.mdd==null?"–":F(g.mdd,1)+"%"}</td><td class="n ${g.rsi>70||g.rsi<30?"warn":""}">${F(g.rsi,0)}</td><td class="n ${Math.abs(g.z20)>2?"warn":""}">${F(g.z20,2)}</td><td class="n ${g.macd>0?"up":g.macd<0?"down":""}">${g.macd>0?"Above":g.macd<0?"Below":"–"}</td></tr>`};
  let T=[];try{const seen=new Set();T=X.techPicks(30).filter(z=>!seen.has(z.s)&&seen.add(z.s)).slice(0,6).map(z=>z.s)}catch(e){}
  const top=Object.keys(G.r).filter(s=>s!=="Nifty 50"&&STK.includes(s)).map(s=>[s,gq(s)]).filter(([s,g])=>g.sharpe!=null&&g.n>=200).sort((a,b)=>b[1].sharpe-a[1].sharpe).slice(0,10).map(z=>z[0]);
  const sep=t=>`<tr class="gsep"><td colspan="9">${E(t)}</td></tr>`;
  const body=(T.length?sep("Today's momentum picks")+T.map(row).join(""):"")+sep("Best 1-year Sharpe in the Nifty 500")+top.map(row).join("");
  return`<p class="mn">Nifty 50: 20-day volatility ${F(N.vol20,1)}% · worst fall in a year ${F(N.mdd,1)}% · RSI ${F(N.rsi,0)} · 1-year Sharpe ${F(N.sharpe,2)}. Data to ${E(G.asof||"–")}, ${E(G.lib||"gs-quant")}.</p>`+
   tbl([["Stock"],["Live",1],["Sharpe 1y",1],["Beta",1],["Vol 20d",1],["Worst fall 1y",1],["RSI 14",1],["vs 20-day (z)",1],["MACD",1]],[body])+
   `<p class="mn">Worked out each night by Goldman Sachs' open-source gs-quant library on Dhan daily closes for the last year, with the Nifty 50 as the benchmark and a ${F((G.rf||0.065)*100,1)}% cash rate. Sharpe here is gs-quant's own: yearly return above cash ÷ yearly volatility. Beta 1 = moves with the Nifty. z above 2 or below −2 = stretched from the 20-day average. MACD = 12/26 line vs its 9-day signal. Left out because they need a Goldman account: ${E((G.ng||[]).length?"Goldman's risk-free curves, Marquee portfolio reports, factor risk models and Goldman market data":"none")}.</p>`}

/* every back-test in one place (ADARSH 30 Nov: "keep all of the back testing on the trading terminal only") */
function bt(){const Y=window.PLAY||{},M=window.MVIEW||{},f=window.FPICK||{},R=f.rules||{},cnt=(a,k)=>(a||[]).filter(x=>x.v===k).length;
  const st=(ok,lean)=>ok?`<b class="up">Proven</b>`:lean?`<b class="warn">Leaning, not proven</b>`:`<b class="down">Nothing proven</b>`;
  const sv=(a,k)=>cnt(a,"PROVEN")?`<b class="up">Proven</b>`:cnt(a,"UNPROVEN")?`<b class="warn">Unproven</b>`:`<b class="down">All fail</b>`;
  const fr=Object.values(R),fk=fr.filter(r=>r.grade==="keep").length,fl=fr.filter(r=>r.grade==="leaning").length;
  const B=M.beliefs||[],I=M.ideas||[],Tm=M.timing||[],use=(Y.use||[]).length,av=(Y.avoid||[]).length;
  const rows=[
    ["Stock factors (factor lab)",`${fr.length} rules, monthly, ${(Object.values(R)[0]||{}).out?.from||"–"} to ${(Object.values(R)[0]||{}).out?.to||"–"}`,st(fk,fl),`${fk} proven, ${fl} leaning: ${fr.map(r=>E(r.name.split(":")[0])+" "+P((r.out||{}).ex,2)+"/mo").join("; ")}`,"Medium and long term momentum picks"],
    ["Indicators and setups (desk journal)",`${Y.tested||78} indicators on Dhan daily data from ${E(Y.from||"–")}, out of sample since ${E(Y.cutoff||"–")}`,st(false,use),`${use} lean positive and ${av} lean negative in a ${E(Y.type||"")} market; 0 survive the many-ideas test`,"Short term picks, Which setup to use now (Technical)"],
    ["Market beliefs (market view)",`${B.length} popular beliefs, out of sample since ${E(M.oos_from||"–")}`,sv(B),`${cnt(B,"PROVEN")} proven, ${cnt(B,"UNPROVEN")} unproven, ${cnt(B,"FAILS")} fail`,"Index trade ideas panel"],
    ["Index trade ideas",`${I.length} hedged ideas, tested on data they were never fitted on`,sv(I),I.map(i=>`${E(i.t)}: <b class="${i.v==="FAILS"?"down":"warn"}">${E(i.v)}</b>`).join("; "),"Index trade ideas panel"],
    ["Index timing rules",`${Tm.length} rules (trend, fear-buy and others) vs buy and hold`,sv(Tm),`${cnt(Tm,"PROVEN")} proven, ${cnt(Tm,"UNPROVEN")} unproven, ${cnt(Tm,"FAILS")} fail`,"Index trade ideas panel"],
    ["Sector rotation",M.rot?`${M.rot.months} months`:"–",st(false,M.rot&&M.rot.t>1),M.rot?`${P(M.rot.mean,2)}/month, t ${M.rot.t}, hit ${Math.round(M.rot.hit*100)}%`:"–","Sectors panel"],
    ["Low-risk stock screen",`Nifty 500, out of sample`,(M.screen_v==="PROVEN"?`<b class="up">Proven</b>`:`<b class="warn">Unproven</b>`),`${E(M.screen_v||"–")}: ${P(M.screen_m,2)}/month, hit ${Math.round((M.screen_hit||0)*100)}%`,"Index trade ideas panel"],
    ["Value discount picks","no point-in-time fundamentals to test on",`<b class="down">Untested</b>`,"Damodaran-style value call, hold 1–3 years","Value tab"],
  ];
  return tbl([["Back-test"],["What was tested"],["Status"],["Result"],["Used in"]],rows.map(r=>`<tr>${r.map((c,i)=>`<td style="white-space:normal${i===3?";min-width:260px":""}">${c}</td>`).join("")}</tr>`))+
   `<p class="mn">Every back-test the desk runs, in one place. All are rebuilt by the nightly refresh from Dhan data. "Proven" needs a positive result out of sample that survives the many-ideas correction; nothing is proven yet. Built ${E(f.asof||M.asof||"")}.</p>`}

function ival(){let I=[];try{I=X.ivRows?X.ivRows():[]}catch(e){}if(!I.length)return`<p class="mn">Index P/E history not loaded yet.</p>`;
  const B=(window.IINV||{}).idx||{},G=(X.MK||{}).groups||{},H={};Object.values(G).forEach(a=>(a||[]).forEach(x=>H[x.k]=x));
  const cnt=k=>I.filter(x=>VL(x)[0]===k).length;
  return `<div class="bgrid" style="grid-template-columns:repeat(3,1fr)"><div class="bk"><span>Undervalued</span><b class="up">${cnt("Undervalued")}</b></div><div class="bk"><span>Fair</span><b class="warn">${cnt("Fair")}</b></div><div class="bk"><span>Overvalued</span><b class="down">${cnt("Overvalued")}</b></div></div>`+
   tbl([["Index"],["Verdict"],["P/E",1],["Usual",1],["Risk prem.",1],["Cheaper than",1],["Day",1],["1Y",1],["ETF"],["Best way to hold"]],I.map(x=>{const v=VL(x),h=H[x.name],d0=day(x.name),d={c:d0.c!=null?d0.c:(h?h.chg:null)},c=h&&h.hist&&h.hist.c,y=c&&c.length>252?c[c.length-1]/c[c.length-253]-1:null,b=B[x.name],bw=b&&b.rows.find(r=>r.k===b.best);
     return `<tr><td>${lnk(x.name)}</td><td><b class="${v[1]}">${v[0]}</b></td><td class="n">${F(x.pe,1)}</td><td class="n">${F(x.med,1)}</td><td class="n">${(x.erp*100).toFixed(1)}%</td><td class="n">${Math.round(x.pct*100)}%</td><td class="n ${UD(d.c)}">${P(d.c,2)}</td><td class="n ${UD(y)}">${P(y,1)}</td><td>${x.etf?lnk(x.etf):'<span class="mn2">–</span>'}</td><td class="mn2">${b?`<button class="mlk" data-ivgo="${E(x.name)}">${E(bw?bw.t:"")}${b.provisional?" *":""}</button>`:"–"}</td></tr>`}))+
   `<p class="mn">Damodaran's implied risk premium (earnings yield + sustainable growth − risk-free) ranked against each index's own monthly history: Undervalued = cheaper than two-thirds of its history, Overvalued = dearer than two-thirds. "Best way to hold" opens the Value tab drill-down${Object.values(B).some(b=>b.provisional)?" (* provisional until the long back-test runs)":""}.</p>`}

/* 30 Nov (ADARSH): no Monitor tab any more. The Terminal tab (terminal_simple.js) shows each of these as a card that
   renders only when opened. */
window.AJM={rows,imap,ival,sect,perf,corr,vdp,mom,gsq,gq,bt,brdt,most,lvi,mov,own,eco,setIM:m=>{IM=m}};
})();
