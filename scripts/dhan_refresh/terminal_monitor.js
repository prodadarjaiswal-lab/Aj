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
function mom(){let T=[];try{const seen=new Set();T=X.techPicks(30).filter(z=>!seen.has(z.s)&&seen.add(z.s)).slice(0,10)}catch(e){}
  const S=X.SETUPS||{};
  return momMonthly()+(T.length?tbl([["Stock"],["Setup"],["Entry",1],["Stop",1],["Target",1],["Qty",1],["Target 1st",1],["Avg R",1]],T.map(z=>`<tr><td>${lnk(z.s)}</td><td class="mn2" style="white-space:normal">${E(S[z.k]||z.k)}</td><td class="n">${F(z.pl.e)}</td><td class="n down">${F(z.pl.st)}</td><td class="n up">${F(z.pl.tg)}</td><td class="n">${z.qty}</td><td class="n">${Math.round(z.m.tf*100)}%</td><td class="n ${UD(z.m.avgR)}">${z.m.avgR>0?"+":""}${z.m.avgR.toFixed(2)}</td></tr>`))
    :`<p class="mn">No setup that suits this market fired on the last close.</p>`)+
   `<p class="mn">Setups that suit today's market type, entry at the last close, stop under the setup, target 2× risk, quantity from the Rs ${F(((window.CFG||{}).max_loss_per_trade)||5000,0)} max loss on Rs ${F(((window.CFG||{}).capital)||500000,0)}. "Target 1st" = Time Machine odds the target is hit before the stop within 15 sessions.</p>`}
function ival(){let I=[];try{I=X.ivRows?X.ivRows():[]}catch(e){}if(!I.length)return`<p class="mn">Index P/E history not loaded yet.</p>`;
  const B=(window.IINV||{}).idx||{},G=(X.MK||{}).groups||{},H={};Object.values(G).forEach(a=>(a||[]).forEach(x=>H[x.k]=x));
  const cnt=k=>I.filter(x=>VL(x)[0]===k).length;
  return `<div class="bgrid" style="grid-template-columns:repeat(3,1fr)"><div class="bk"><span>Undervalued</span><b class="up">${cnt("Undervalued")}</b></div><div class="bk"><span>Fair</span><b class="warn">${cnt("Fair")}</b></div><div class="bk"><span>Overvalued</span><b class="down">${cnt("Overvalued")}</b></div></div>`+
   tbl([["Index"],["Verdict"],["P/E",1],["Usual",1],["Risk prem.",1],["Cheaper than",1],["Day",1],["1Y",1],["ETF"],["Best way to hold"]],I.map(x=>{const v=VL(x),h=H[x.name],d0=day(x.name),d={c:d0.c!=null?d0.c:(h?h.chg:null)},c=h&&h.hist&&h.hist.c,y=c&&c.length>252?c[c.length-1]/c[c.length-253]-1:null,b=B[x.name],bw=b&&b.rows.find(r=>r.k===b.best);
     return `<tr><td>${lnk(x.name)}</td><td><b class="${v[1]}">${v[0]}</b></td><td class="n">${F(x.pe,1)}</td><td class="n">${F(x.med,1)}</td><td class="n">${(x.erp*100).toFixed(1)}%</td><td class="n">${Math.round(x.pct*100)}%</td><td class="n ${UD(d.c)}">${P(d.c,2)}</td><td class="n ${UD(y)}">${P(y,1)}</td><td>${x.etf?lnk(x.etf):'<span class="mn2">–</span>'}</td><td class="mn2">${b?`<button class="mlk" data-ivgo="${E(x.name)}">${E(bw?bw.t:"")}${b.provisional?" *":""}</button>`:"–"}</td></tr>`}))+
   `<p class="mn">Damodaran's implied risk premium (earnings yield + sustainable growth − risk-free) ranked against each index's own monthly history: Undervalued = cheaper than two-thirds of its history, Overvalued = dearer than two-thirds. "Best way to hold" opens the Value tab drill-down${Object.values(B).some(b=>b.provisional)?" (* provisional until the long back-test runs)":""}.</p>`}

function render(){const pg=$("pg-mon");if(!pg)return;const R=rows();
  pg.innerHTML=`<div class="mgrid"><div class="mcol">
   ${pnl("imap","IMAP","Sector heat map","Nifty 500 · tap a tile",imap(R))}
   ${pnl("ival","IVAL","Index valuation","every index · undervalued, fair or overvalued",ival())}
   ${pnl("sect","SECT","Sector dashboard","sorted by today",sect(R))}
   ${pnl("perf","PERF","Performance matrix","indices · ETFs · MCX",perf())}
   ${pnl("corr","CORR","Correlation matrix","daily returns",corr())}
  </div><div class="mcol">
   ${pnl("vdp","VDP","Value discount picks","Damodaran tests · 1–3 years · untested by back-test",vdp())}
   ${pnl("mom","MOM","Momentum picks","monthly 12-1 rule · leaning, not proven · plus setups",mom())}
   ${pnl("brdt","BRDT","Market internals","breadth · Nifty 500",brdt(R))}
   ${pnl("most","MOST","Most active","by turnover",most(R))}
   ${pnl("lvi","LVI","Volume surge","vs 20-day average",lvi(R))}
   ${pnl("mov","MOV","Movers","today",mov(R))}
   ${pnl("own","OWN","Institutional changes","last quarter",own(R))}
   ${pnl("eco","ECO","Macro and world","rates · FX · oil · inflation",eco())}
  </div></div>`;
  const st=$("mon-st");if(st)st.textContent=new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour12:false})}

function mount(){const tw=document.querySelector("#term .twrap"),bar=document.querySelector(".tabs");if(!tw||!bar||$("pg-mon"))return false;
  const term=[...bar.querySelectorAll(".tab")].find(b=>!b.dataset.t&&b.textContent.trim()==="Terminal");if(!term)return false;
  const pg=document.createElement("div");pg.id="pg-mon";pg.className="twrap";pg.style.display="none";tw.appendChild(pg);
  const b=document.createElement("button");b.className="tab";b.textContent="Monitor";b.setAttribute("aria-selected","false");term.after(b);
  const show=on=>{pg.style.display=on?"":"none";b.setAttribute("aria-selected",on?"true":"false")};
  b.onclick=()=>{term.click();const t=$("pg-term");if(t)t.style.display="none";term.setAttribute("aria-selected","false");show(true);render();try{history.replaceState(null,"","#mon")}catch(e){}};
  bar.addEventListener("click",e=>{const x=e.target.closest(".tab");if(x&&x!==b)show(false)},true);
  pg.addEventListener("click",e=>{const im=e.target.closest("[data-im]");if(im){IM=im.dataset.im;const p=$("mon-imap");if(p)p.querySelector(".mb").innerHTML=imap(rows());return}
    const g=e.target.closest("[data-ivgo]");if(g){const vb=[...document.querySelectorAll(".tabs .tab")].find(x=>!x.dataset.t&&x.textContent.trim()==="Value");if(vb)vb.click();setTimeout(()=>{if(window.ivOpen)window.ivOpen(g.dataset.ivgo)},150);return}
    const k=e.target.closest("[data-mk]");if(k&&window.azGo){e.stopPropagation();window.azGo(k.dataset.mk)}});
  let last=0;document.addEventListener("tlive",()=>{if(pg.style.display==="none")return;const n=Date.now();if(n-last<5000)return;last=n;try{render()}catch(e){console.error("monitor",e)}});
  if(/^#(mon|monitor)$/.test(window.AJ_H0||location.hash))setTimeout(()=>b.click(),60);
  return true}
let n=0;const t=setInterval(()=>{let ok=false;try{ok=mount()}catch(e){console.error("monitor",e);ok=true}if(ok||++n>40)clearInterval(t)},200);
})();
