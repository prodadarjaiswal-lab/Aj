/* Value tab: "How to invest in an index" (ADARSH 29 Nov 2026). Tap an index (chips at the top of Value, or any sector bar)
   to see its stocks and back-tested ways to hold it, ranked by downside: max drawdown, worst month, worst 5% of months,
   skew, then return. Data: window.IINV from docs/index-invest.json (index_invest.py, nightly on closes from 2010). */
(function(){
const V=window.IINV,X=window.AJX||{};if(!V||!V.idx||!Object.keys(V.idx).length)return;
const $=id=>document.getElementById(id);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const F=(x,d)=>x==null||!isFinite(x)?"–":Number(x).toLocaleString("en-IN",{maximumFractionDigits:d==null?(Math.abs(x)>=1000?0:2):d});
const P=(x,d=1)=>x==null||!isFinite(x)?"–":(x>0?"+":"")+(x*100).toFixed(d)+"%";
const R=x=>x==null||!isFinite(x)?"–":(x<0?"−":"")+"₹"+F(Math.abs(x),0);
const UD=x=>x==null?"":x>0?"up":x<0?"down":"";
const RS=X.RS||((window.D||{}).rs||{}).stocks||{};
const day=s=>{try{const d=X.dayChg(s);if(d&&d.c!=null)return d}catch(e){}const r=RS[s]||{};return{c:r.pc&&r.last?r.last/r.pc-1:null,ltp:r.last}};
const NAMES=Object.keys(V.idx);
const IV=Object.fromEntries((((window.MACRO||{}).idxval)||[]).map(x=>[x.name,x]));
let cur=null;

function members(b){let m=(b.members||[]).filter(s=>RS[s]),src=b.members_src||"";
  if(!m.length)return{src:"none",rows:[]}
  const to=m.reduce((s,k)=>s+(RS[k].turnover_cr||0),0)||1;
  return{src,rows:m.map(s=>{const r=RS[s],d=day(s);return{s,r,d,w:(r.turnover_cr||0)/to}}).sort((a,c)=>c.w-a.w)}}

function drill(name){const b=V.idx[name];if(!b)return"";cur=name;const iv=IV[name],ml=b.max_loss||5000,cap=b.capital||500000;
  const best=b.rows.find(r=>r.k===b.best),bh=b.rows.find(r=>r.k==="bh");
  const pct=(x)=>x==null?"–":(x*100).toFixed(1)+"%";
  const row=r=>{if(r.k==="sip"){const s=r.sip;return `<tr class="sipr"><td><b>${E(r.t)}</b><div class="sm">${E(r.desc)}</div></td><td class="n ${UD(s.xirr)}">${P(s.xirr,1)}<div class="sm">XIRR</div></td><td class="n down">${pct(s.worst_vs_put)}<div class="sm">vs money in</div></td><td class="n">–</td><td class="n">–</td><td class="n">–</td><td class="n">–</td><td class="n">–</td><td class="n">₹${F(Math.round(cap/12),0)}/mo<div class="sm">same total over a year</div></td><td class="n">–</td></tr>`}
    const f=r.full||{},l=r.last3||{},on=r.k===b.best,t=r.today;
    return `<tr class="${on?"bestr":""}"><td><b>${E(r.t)}</b>${on?' <span class="pill pass">best</span>':""}<div class="sm">${E(r.desc)}</div></td>
     <td class="n ${UD(f.cagr)}">${P(f.cagr,1)}</td><td class="n down">${pct(f.mdd)}</td><td class="n down">${pct(f.worst_m)}</td><td class="n down">${pct(f.cvar5)}</td>
     <td class="n ${f.skew<-0.5?"down":f.skew>0?"up":""}">${f.skew==null?"–":f.skew.toFixed(2)}</td><td class="n">${f.hit==null?"–":Math.round(f.hit*100)+"%"}</td><td class="n down">${l.mdd==null?"–":pct(l.mdd)}</td>
     <td class="n">${t.idx?Math.round(t.idx*100)+"% index":""}${t.gold?(t.idx?" + ":"")+Math.round(t.gold*100)+"% gold":""}${!t.idx&&!t.gold?"cash":""}<div class="sm">${t.rs_idx?R(t.rs_idx):""}${t.rs_gold?" + "+R(t.rs_gold)+" gold":""}</div></td>
     <td class="n down">${R(r.worst_m_rs)}</td></tr>`};
  const how=best&&best.full?(()=>{const t=best.today,etf=b.etf||"the index fund",wm=best.full.worst_m,cap1=wm<0?Math.floor(ml/-wm/1000)*1000:null;
     const parts=[];if(t.rs_idx)parts.push(`<b>${R(t.rs_idx)}</b> in ${E(etf)}`);if(t.rs_gold)parts.push(`<b>${R(t.rs_gold)}</b> in GOLDBEES`);if(!parts.length)parts.push("stay in a liquid fund for now (index below its 200-day average)");
     return `<p class="ivhow"><b>Today, on Rs ${F(cap,0)}:</b> ${parts.join(" and ")}${best.k==="gold"?", back to 50/50 on the first session of each month":best.k==="trend"||best.k==="tgold"?", re-check the 200-day average at each close":best.k==="vt"?", resize when its 20-day volatility changes":""}.
      Its worst month in the test would be <b class="down">${R(best.worst_m_rs)}</b> at this size and its deepest fall <b class="down">${R(best.mdd_rs)}</b>. That is an investment's risk, not a trade's: to keep even the worst month under your Rs ${F(ml,0)} max loss, invest at most <b>${R(cap1)}</b>.</p>`})():"";
  const M=members(b);
  return `<div class="ivhd"><div><h3>${E(name)}</h3><span class="sm">${E(b.from)} to ${E(b.to)} · ${b.years} years of daily closes${b.etf?` · ETF ${E(b.etf)}`:" · no index ETF in our list; use an index fund or the stocks below"}</span></div>
   ${iv?`<div class="ivv"><b class="${iv.pct>0.67?"up":iv.pct<0.33?"down":"warn"}">${iv.pct>0.67?"Undervalued":iv.pct<0.33?"Overvalued":"Fair"}</b><span class="sm">P/E ${F(iv.pe,1)} vs usual ${F(iv.med,1)} · risk premium cheaper than ${Math.round(iv.pct*100)}% of its history</span></div>`:""}
   <button class="chip" data-ivclose="1">Close</button></div>
   ${b.provisional?`<p class="ivwarn">Provisional: ${E(b.why)}.</p>`:`<p class="sm"><b>Why this pick:</b> ${E(b.why)}.</p>`}
   ${how}
   <div class="scroll"><table class="ivt"><tr><th>Way to hold it</th><th class="n">CAGR</th><th class="n">Max fall</th><th class="n">Worst month</th><th class="n">Worst 5% months</th><th class="n">Skew</th><th class="n">Months up</th><th class="n">Max fall, last 3y</th><th class="n">Today</th><th class="n">Worst month ₹</th></tr>${b.rows.map(row).join("")}</table></div>
   <p class="sm">Ranked by return per unit of max fall (Calmar); the pick must also have fallen less than buy-and-hold over the last 3 years. Skew below 0 = rare big down months; above 0 = rare big up months. Signals act on the next session; 0.10% cost per switch; idle cash earns ${(V.rf*100).toFixed(1)}%/yr. Back-tests, not promises: the past ${b.years} years include one market of their own.</p>
   <h4 class="ivh4">Stocks in ${E(name)} <span class="sm">${M.src==="none"?"(NSE's member list loads with the next nightly refresh)":M.src==="industry"?"(by NSE industry until tonight's NSE list)":E(M.src)} · ${M.rows.length} · weight = share of turnover</span></h4>
   <div class="scroll"><table class="ivm"><tr><th>Stock</th><th class="n">Weight</th><th class="n">Last</th><th class="n">Day</th><th class="n">1M</th><th class="n">3M</th><th>Trend</th><th class="n">P/E</th><th class="n">ROCE</th><th class="n">Debt/eq</th><th class="n">FII Δ</th></tr>
   ${M.rows.slice(0,60).map(z=>`<tr class="go" data-mk="${E(z.s)}"><td><button class="lnk" data-mk="${E(z.s)}">${E(z.s)}</button></td><td class="n">${(z.w*100).toFixed(1)}%</td><td class="n">${F(z.d.ltp)}</td><td class="n ${UD(z.d.c)}">${P(z.d.c,2)}</td><td class="n ${UD(z.r.r1m)}">${P(z.r.r1m,1)}</td><td class="n ${UD(z.r.r3m)}">${P(z.r.r3m,1)}</td><td class="${z.r.vs200>0?"up":"down"}">${z.r.vs200==null?"–":z.r.vs200>0?"above 200D":"below 200D"}</td><td class="n">${F(z.r.pe,1)}</td><td class="n">${F(z.r.roce,1)}</td><td class="n">${F(z.r.de,2)}</td><td class="n ${UD(z.r.d_fii)}">${z.r.d_fii==null?"–":(z.r.d_fii>0?"+":"")+z.r.d_fii.toFixed(2)}</td></tr>`).join("")}</table></div>`}

function panel(){const vm=$("vm");if(!vm||$("ivx"))return !!vm;
  const p=document.createElement("div");p.id="ivx";
  p.innerHTML=`<div class="head"><h2>How to invest in an index</h2><span class="sm">tap an index · ways to hold it ranked by worst case · ${E(V.asof||"")}</span></div>
   <div class="row ivchips">${NAMES.map(n=>{const b=V.idx[n],best=b.rows.find(r=>r.k===b.best);return `<button class="chip" data-iv="${E(n)}">${E(n.replace(/^Nifty /,""))}<span class="sm"> ${E(best?best.t.split(",")[0]:"")}</span></button>`}).join("")}</div>
   <div id="ivbody"></div>`;
  vm.insertBefore(p,vm.children[1]||null);
  const open=n=>{const b=$("ivbody");b.innerHTML=drill(n);p.querySelectorAll("[data-iv]").forEach(x=>x.classList.toggle("on",x.dataset.iv===n));p.scrollIntoView({behavior:"smooth",block:"start"})};
  window.ivOpen=open;
  p.addEventListener("click",e=>{const c=e.target.closest("[data-iv]");if(c){open(c.dataset.iv);return}
    if(e.target.closest("[data-ivclose]")){$("ivbody").innerHTML="";p.querySelectorAll("[data-iv]").forEach(x=>x.classList.remove("on"));return}
    const k=e.target.closest("[data-mk]");if(k&&window.azGo){e.stopPropagation();window.azGo(k.dataset.mk)}});
  /* sector bars and the Nifty 50 headline on the Value page open the same drill-down */
  vm.addEventListener("click",e=>{if(e.target.closest("#ivx"))return;const d=e.target.closest(".dbar");if(!d)return;const l=(d.querySelector(".dl")||{}).textContent||"";
    const n=NAMES.find(x=>x===l||x==="Nifty "+l||x.replace(/^Nifty /,"")===l);if(n){e.stopPropagation();e.preventDefault();open(n)}},true);
  vm.querySelectorAll(".dbar").forEach(d=>{const l=(d.querySelector(".dl")||{}).textContent||"";if(NAMES.some(x=>x===l||x==="Nifty "+l))d.classList.add("ivlink")});
  return true}
let n=0;const t=setInterval(()=>{let ok=false;try{ok=panel()}catch(e){console.error("invest",e);ok=true}if(ok||++n>50)clearInterval(t)},200);
})();
