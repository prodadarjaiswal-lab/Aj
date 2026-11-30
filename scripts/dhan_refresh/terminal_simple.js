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

function terminal(){const pg=$("pg-term");if(!pg||pg.querySelector("#sg-term"))return;
  const mv=$("tm-move"),tables=pg.querySelector("details.tm-tables")||document.querySelector("#term details.tm-tables"),
        ide=$("sec-ide"),nx=$("tm-next"),news=$("newsx");
  ["tm-rec","tm-iv"].forEach(id=>{const e=$(id);if(e)e.style.display="none"});   // now the Technical / Value tabs and the Index valuation card
  const g=grid("sg-term");
  if(mv){pg.prepend(mv)}
  if(mv)mv.after(g);else pg.prepend(g);
  if(tables)card(g,{k:"mk",title:"All indices, ETFs and commodities",glance:"live prices, 1-month change, 60-day chart",el:tables});
  card(g,{k:"ival",title:"Index valuation",glance:G.ival,fn:()=>M.ival()});
  if(ide)card(g,{k:"ide",title:"Index trade ideas (back-tested)",glance:"hedged ideas with their test results",el:ide});
  if(nx)card(g,{k:"next",title:"What's likely next",glance:"market type and what usually follows",el:nx});
  card(g,{k:"imap",title:"Sector heat map",glance:G.imap,fn:()=>M.imap(M.rows())});
  card(g,{k:"mov",title:"Top gainers and losers",glance:G.mov,fn:()=>M.mov(M.rows())});
  card(g,{k:"brdt",title:"Market breadth",glance:G.brdt,fn:()=>M.brdt(M.rows())});
  card(g,{k:"most",title:"Most active",glance:G.most,fn:()=>M.most(M.rows())});
  card(g,{k:"lvi",title:"Volume surge",glance:"volume vs the 20-day average",fn:()=>M.lvi(M.rows())});
  card(g,{k:"sect",title:"Sectors",glance:"day, 1M, 3M, trend, P/E, FII change",fn:()=>M.sect(M.rows())});
  card(g,{k:"perf",title:"Performance 1 day to 1 year",glance:"indices, ETFs and commodities",fn:()=>M.perf()});
  card(g,{k:"corr",title:"What moves together",glance:"120-day correlation",fn:()=>M.corr()});
  card(g,{k:"own",title:"FII and DII changes",glance:"last quarter's holdings",fn:()=>M.own(M.rows())});
  card(g,{k:"eco",title:"Macro and world",glance:"rates, rupee, oil, inflation, world indices",fn:()=>M.eco()});
  if(news)card(g,{k:"news",title:"News",glance:"NSE announcements and how each kind moved prices",el:news});
  /* Roast Room 30 Nov: show the six decision cards; the other nine sit behind one "More market detail" line */
  const more=[...g.children].slice(6);if(more.length){const m=document.createElement("button");m.type="button";m.className="smore";
    const lab=on=>m.textContent=on?"Less market detail":`More market detail (${more.length})`;let on=false;lab(on);more.forEach(x=>x.hidden=true);
    m.onclick=()=>{on=!on;more.forEach(x=>{x.hidden=!on;if(!on)x.open=false});lab(on)};g.after(m)}
  [...pg.children].forEach(c=>{if(c!==mv&&c!==g&&c.id!=="tm-status"&&!c.classList.contains("smore"))c.style.display="none"});   // leftovers (emptied layout rows, hidden stock half); the live status line stays
}

function technical(){const pg=$("pg-tech");if(!pg||pg.querySelector("#sg-tech"))return;
  const kids=[...pg.children],rule=kids.find(c=>c.classList.contains("panel")),hd=kids.find(c=>c.classList.contains("head")),pcg=pg.querySelector(".pcg"),
        note=pcg&&pcg.nextElementSibling&&pcg.nextElementSibling.tagName==="P"?pcg.nextElementSibling:null,screens=$("sec-tech");
  const top=lead("Momentum picks","entry, stop, target and quantity from Rs 5,000 max loss on Rs 5,00,000",M.mom());
  const g=grid("sg-tech");pg.prepend(g);pg.prepend(top);
  if(pcg){const box=document.createElement("div");if(hd)hd.remove();box.appendChild(pcg);if(note)box.appendChild(note);
    card(g,{k:"cards",title:"Setup cards with Time Machine odds",glance:"10,000 replays per setup, after charges",el:box})}
  if(rule)card(g,{k:"rule",title:"Which setup to use now",glance:"tested by kind of market",el:rule});
  if(screens)card(g,{k:"screens",title:"Every screen",glance:"all technical screens on Nifty 500",el:screens});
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
function wire(){document.addEventListener("click",e=>{const root=e.target.closest(".scard,.slead");if(!root)return;
  const im=e.target.closest("[data-im]");if(im&&M){M.setIM(im.dataset.im);const d=im.closest(".scard");if(d)paint(d);return}
  const g=e.target.closest("[data-ivgo]");if(g){const vb=[...document.querySelectorAll(".tabs .tab")].find(x=>!x.dataset.t&&x.textContent.trim()==="Value");if(vb)vb.click();setTimeout(()=>{if(window.ivOpen)window.ivOpen(g.dataset.ivgo)},150);return}
  const k=e.target.closest("[data-mk]");if(!k||!window.azGo)return;
  const own=root.classList.contains("slead")||(root._fn&&root.querySelector(".cb").contains(k));   // panels this script renders
  if(own){e.stopPropagation();window.azGo(k.dataset.mk)}},true)}

/* live ticks: refresh glances and any open card at most every 5 s */
let last=0;
function onLive(){const n=Date.now();if(n-last<5000)return;last=n;
  document.querySelectorAll(".scard").forEach(d=>{setGl(d);if(d.open&&d._fn)paint(d)});
  document.querySelectorAll("#pg-tech>.slead .sb").forEach(b=>{try{b.innerHTML=M.mom()}catch(e){}})}

let tries=0;const t=setInterval(()=>{M=window.AJM;
  const ready=M&&$("pg-term")&&$("pg-tech")&&$("pg-val")&&$("sbar")&&$("tm-move");
  if(!ready&&++tries<60)return;clearInterval(t);if(!M)return;
  for(const f of [chrome,terminal,technical,value]){try{f()}catch(e){console.error("simple",f.name,e)}}
  wire();document.addEventListener("tlive",onLive);
  setTimeout(()=>{if(scrollY<1200)scrollTo(0,0)},50)},150);   // open at the top: other scripts' scrollIntoView ran on hidden panels
})();
