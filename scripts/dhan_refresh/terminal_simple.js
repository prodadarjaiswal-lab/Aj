/* Three tabs, detail on click (ADARSH 30 Nov 2026): "keep only Terminal, Technical and Value; when I open anything,
   then it comes; no 1 2 3 4 5 6 codes; make it simple."
   Terminal = the old Terminal + Monitor: live Markets today on top, everything else a one-line card that opens on click.
   Technical = momentum picks first, the setup tests and screens behind cards.
   Value = value discount picks first, index drill-down and macro behind cards.
   Only moves and wraps panels other scripts already build; no data or live-price code here. */
(function(){
const $=id=>document.getElementById(id);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=(x,d=1)=>x==null||!isFinite(x)?"–":(x>0?"+":"")+(x*100).toFixed(d)+"%";
const UD=x=>x==null?"":x>0?"up":x<0?"down":"";
let M=null;                                  // window.AJM: the panel builders from terminal_monitor.js

/* a card: title + one-line glance; the body is a moved element, or rendered by fn only while open */
function card(host,{k,title,glance,el,fn}){
  const d=document.createElement("details");d.className="scard";d.dataset.k=k;
  d.innerHTML=`<summary><b>${E(title)}</b><span class="gl"></span></summary><div class="cb mon"></div>`;
  const body=d.querySelector(".cb");
  if(el){el.hidden=false;el.style.display="";if(el.tagName==="DETAILS"){el.open=true;el.classList.add("inner")}body.appendChild(el)}
  if(fn){d._fn=fn;d.addEventListener("toggle",()=>{if(d.open)paint(d)})}
  d._gl=glance;setGl(d);host.appendChild(d);return d}
function paint(d){if(!d._fn)return;try{d.querySelector(".cb").innerHTML=d._fn()}catch(e){console.error("card",d.dataset.k,e)}}
function setGl(d){const g=d.querySelector(".gl");if(!g)return;try{g.innerHTML=typeof d._gl==="function"?d._gl():(d._gl||"")}catch(e){g.textContent=""}}
function grid(id){const g=document.createElement("div");g.className="sgrid";g.id=id;return g}
function lead(title,sub,html){const d=document.createElement("div");d.className="slead mon";
  d.innerHTML=`<div class="sh"><b>${E(title)}</b><span>${sub||""}</span></div><div class="sb"></div>`;d.querySelector(".sb").innerHTML=html;return d}

/* glances, from the same rows the panels use */
function bySector(){const by={};M.rows().forEach(z=>{if(z.c==null)return;const s=by[z.ind]=by[z.ind]||{to:0,w:0};s.to+=z.to||0;s.w+=z.c*(z.to||0)});
  return Object.entries(by).filter(([k,s])=>s.to>0).map(([k,s])=>({k,c:s.w/s.to})).sort((a,b)=>b.c-a.c)}
const G={
  imap:()=>{const s=bySector();return s.length?`best <b class="up">${E(s[0].k)} ${P(s[0].c)}</b> · worst <b class="down">${E(s[s.length-1].k)} ${P(s[s.length-1].c)}</b>`:""},
  brdt:()=>{const R=M.rows().filter(z=>z.c!=null);return R.length?`<b class="up">${R.filter(z=>z.c>0).length} up</b> · <b class="down">${R.filter(z=>z.c<0).length} down</b> of ${R.length}`:""},
  mov:()=>{const R=M.rows().filter(z=>z.c!=null).sort((a,b)=>b.c-a.c);return R.length?`top <b class="up">${E(R[0].s)} ${P(R[0].c)}</b> · bottom <b class="down">${E(R[R.length-1].s)} ${P(R[R.length-1].c)}</b>`:""},
  most:()=>{const R=M.rows().slice().sort((a,b)=>b.to-a.to);return R.length?`led by ${R.slice(0,3).map(z=>E(z.s)).join(", ")}`:""},
  ival:()=>{let I=[];try{I=window.AJX.ivRows()}catch(e){}const n=k=>I.filter(x=>x.v[0]===k).length;return I.length?`<b class="up">${n("Undervalued")} undervalued</b> · <b class="warn">${n("Fair")} fair</b> · <b class="down">${n("Overvalued")} overvalued</b>`:""},
};

/* Terminal tab, fully detailed (ADARSH 30 Nov, 15:05 IST: "more detailed like the original Monitor tab"): Markets today, then every
   Monitor panel open in a two-column grid (plain titles, no codes), then the markets board, index ideas, what's next and news, all open. */
const MP=[["imap","Sector heat map","Nifty 500 · tiles sized by turnover · tap a tile",()=>M.imap(M.rows())],
  ["ival","Index valuation","every index · undervalued, fair or overvalued",()=>M.ival()],
  ["sect","Sectors","sorted by today",()=>M.sect(M.rows())],
  ["perf","Performance 1 day to 1 year","indices · ETFs · commodities",()=>M.perf()],
  ["corr","What moves together","120-day correlation of daily returns",()=>M.corr()]];
const MW=[["mom","Momentum picks","short, medium and long term · back-test grade · value",()=>M.mom()],["bt","Back-test status","every back-test the desk runs, and where it stands",()=>M.bt()]];
const MS=[["mov","Top gainers and losers","today",()=>M.mov(M.rows())],
  ["brdt","Market breadth","Nifty 500",()=>M.brdt(M.rows())],
  
  ["vdp","Value discount picks","Damodaran tests · not yet proven by our back-test",()=>M.vdp()],
  ["most","Most active","by turnover",()=>M.most(M.rows())],
  ["lvi","Volume surge","vs 20-day average",()=>M.lvi(M.rows())],
  ["own","FII and DII changes","last quarter",()=>M.own(M.rows())],
  ["eco","Macro and world","rates · rupee · oil · inflation",()=>M.eco()]];
const ALLP=MW.concat(MP,MS);
function mp(x){return `<div class="mp" id="mon-${x[0]}"><div class="mh"><b>${E(x[1])}</b><span class="ms">${E(x[2])}</span></div><div class="mb">${(()=>{try{return x[3]()}catch(e){console.error("panel",x[0],e);return""}})()}</div></div>`}
function paintMon(){const g=$("sg-mon");if(!g)return;g.innerHTML=`${MW.map(mp).join("")}<div class="mgrid"><div class="mcol">${MP.map(mp).join("")}</div><div class="mcol">${MS.map(mp).join("")}</div></div>`}
function paintOne(k){const x=ALLP.find(y=>y[0]===k),el=$("mon-"+k);if(x&&el)el.querySelector(".mb").innerHTML=(()=>{try{return x[3]()}catch(e){return""}})()}
function section(title,sub,el){const d=document.createElement("div");d.className="mp tsec";d.innerHTML=`<div class="mh"><b>${E(title)}</b><span class="ms">${E(sub)}</span></div><div class="mb"></div>`;
  el.hidden=false;el.style.display="";if(el.tagName==="DETAILS"){el.open=true;el.classList.add("inner")}d.querySelector(".mb").appendChild(el);return d}
function terminal(){const pg=$("pg-term");if(!pg||pg.querySelector("#sg-mon"))return;
  const mv=$("tm-move"),tables=pg.querySelector("details.tm-tables")||document.querySelector("#term details.tm-tables"),
        ide=$("sec-ide"),nx=$("tm-next"),news=$("newsx");
  ["tm-rec","tm-iv"].forEach(id=>{const e=$(id);if(e)e.style.display="none"});   // same content as the Momentum / Value / Index valuation panels
  const g=document.createElement("div");g.id="sg-mon";g.className="mon";
  const low=document.createElement("div");low.id="sg-low";low.className="mon tlow";
  if(mv){pg.prepend(mv);mv.after(g)}else pg.prepend(g);g.after(low);
  if(tables)low.appendChild(section("All indices, ETFs and commodities","live prices · 1-month change · 60-day chart",tables));
  if(ide)low.appendChild(section("Index trade ideas","hedged · tested on data they were never fitted on",ide));
  if(nx)low.appendChild(section("What's likely next","market type and what usually follows",nx));
  if(news)low.appendChild(section("News","NSE announcements and how each kind moved prices",news));
  const pf=$("pf");if(pf){pf.classList.remove("wrap");low.appendChild(section("Portfolio","your holdings, kept in this browser",pf));try{window.pfRender&&window.pfRender()}catch(e){}}   // asked for 23 Nov; was reachable only through a code
  paintMon();
  [...pg.children].forEach(c=>{if(c!==mv&&c!==g&&c!==low&&c.id!=="tm-status")c.style.display="none"});   // emptied layout rows, hidden stock half; the live status line stays
}

function technical(){const pg=$("pg-tech");if(!pg||pg.querySelector("#sg-tech"))return;
  const kids=[...pg.children],rule=kids.find(c=>c.classList.contains("panel")),hd=kids.find(c=>c.classList.contains("head")),pcg=pg.querySelector(".pcg"),
        note=pcg&&pcg.nextElementSibling&&pcg.nextElementSibling.tagName==="P"?pcg.nextElementSibling:null,screens=$("sec-tech");
  const top=lead("Momentum picks","short, medium and long term · back-test grade · value",M.mom());
  const g=grid("sg-tech");pg.prepend(g);pg.prepend(top);
  if(pcg){const box=document.createElement("div");if(hd)hd.remove();box.appendChild(pcg);if(note)box.appendChild(note);
    card(g,{k:"cards",title:"Setup cards with Time Machine odds",glance:"10,000 replays per setup, after charges",el:box})}
  if(rule)card(g,{k:"rule",title:"Which setup to use now",glance:"tested by kind of market",el:rule});
  if(screens)card(g,{k:"screens",title:"Every screen",glance:"all technical screens on Nifty 500",el:screens});
  card(g,{k:"gsq",title:"Risk check with gs-quant",glance:()=>{const G=window.GSQ||{},n=Object.keys(G.r||{}).length;return n?`Goldman Sachs' open-source quant library · ${n} stocks · data to ${E(G.asof||"")}`:"Goldman Sachs' open-source quant library · arrives with the next nightly run"},fn:()=>M.gsq()});   // ADARSH 12 Dec
  pg._lead=top}

function value(){const pg=$("pg-val");if(!pg||pg.querySelector("#sg-val"))return;
  const vm=$("vm");
  const top=lead("Value discount picks","Damodaran tests · hold 1–3 years · not yet proven by our back-test",M.vdp());
  const g=grid("sg-val");pg.prepend(g);pg.prepend(top);
  if(vm){const h=vm.querySelector(":scope>h2");if(h&&!h.textContent.trim())h.remove();
    card(g,{k:"vm",title:"Is the market overpriced? Macro",glance:"Nifty 50 valuation, sectors, rates, rupee, oil, inflation",el:vm})}
  /* "How to invest in an index" gets its own card; terminal_invest.js may mount it a moment after this runs */
  const addIv=()=>{const iv=$("ivx");if(!iv)return false;if(g.querySelector('[data-k="ivx"]'))return true;
    const c=card(g,{k:"ivx",title:"How to invest in an index",glance:"buy and hold, SIP, trend, gold mix: which fell least",el:iv});g.prepend(c);
    const b=$("ivbody");if(b)new MutationObserver(()=>{if(b.innerHTML.trim()&&!c.open){c.open=true;setTimeout(()=>c.scrollIntoView({behavior:"smooth",block:"start"}),60)}}).observe(b,{childList:true});
    return true};
  if(!addIv()){let n=0;const t=setInterval(()=>{if(addIv()||++n>60)clearInterval(t)},250)}
  pg._lead=top}

function chrome(){                                   // tab bar: only Terminal, Technical, Value
  const bar=document.querySelector(".tabs");if(!bar)return;
  [...bar.querySelectorAll(".tab")].forEach(b=>{const t=b.textContent.trim();if(!b.dataset.t&&(t==="News"||t==="Monitor"))b.style.display="none"});
  const th=$("thbtn"),sb=$("sbar");if(th&&sb&&th.parentNode!==sb){th.classList.remove("tab");th.classList.add("thb");sb.appendChild(th)}}

/* clicks inside cards: names open Analyze, heat-map period buttons, "best way to hold" opens the Value drill-down */
function wire(){document.addEventListener("click",e=>{const root=e.target.closest(".scard,.slead,#sg-mon");if(!root)return;
  const im=e.target.closest("[data-im]");if(im&&M){M.setIM(im.dataset.im);const d=im.closest(".scard");if(d)paint(d);else paintOne("imap");return}
  const g=e.target.closest("[data-ivgo]");if(g){const vb=[...document.querySelectorAll(".tabs .tab")].find(x=>!x.dataset.t&&x.textContent.trim()==="Value");if(vb)vb.click();setTimeout(()=>{if(window.ivOpen)window.ivOpen(g.dataset.ivgo)},150);return}
  const k=e.target.closest("[data-mk]");if(!k||!window.azGo)return;
  const own=root.id==="sg-mon"||root.classList.contains("slead")||(root._fn&&root.querySelector(".cb").contains(k));   // panels this script renders
  if(own){e.stopPropagation();window.azGo(k.dataset.mk)}},true)}

/* live ticks: refresh glances and any open card at most every 5 s */
/* 12 Dec (ADARSH: "make sure prices update on all three tabs"): the Value tab's lead table is repainted too, a tick that lands
   inside the 5 s window is painted when the window ends instead of being dropped, and switching tabs repaints at once. */
let last=0,due=null;
function onLive(force){const n=Date.now();if(!force&&n-last<5000){if(!due)due=setTimeout(()=>{due=null;onLive(true)},5000-(n-last));return}last=n;
  document.querySelectorAll(".scard").forEach(d=>{setGl(d);if(d.open&&d._fn)paint(d)});
  const pt=$("pg-term");if(pt&&pt.style.display!=="none")["imap","sect","mov","brdt","most","lvi","mom","vdp","ival","perf"].forEach(paintOne);
  document.querySelectorAll("#pg-tech>.slead .sb").forEach(b=>{try{b.innerHTML=M.mom()}catch(e){}});
  document.querySelectorAll("#pg-val>.slead .sb").forEach(b=>{try{b.innerHTML=M.vdp()}catch(e){}})}

let tries=0;const t=setInterval(()=>{M=window.AJM;
  const ready=M&&$("pg-term")&&$("pg-tech")&&$("pg-val")&&$("sbar")&&$("tm-move");
  if(!ready&&++tries<60)return;clearInterval(t);if(!M)return;
  for(const f of [chrome,terminal,technical,value]){try{f()}catch(e){console.error("simple",f.name,e)}}
  wire();document.addEventListener("tlive",()=>onLive(false));
  document.addEventListener("click",e=>{const b=e.target.closest(".tabs .tab");if(b&&!b.dataset.t&&window.TLIVE)setTimeout(()=>onLive(true),0)});
  setTimeout(()=>{if(scrollY<1200)scrollTo(0,0)},50)},150);   // open at the top: other scripts' scrollIntoView ran on hidden panels
})();
