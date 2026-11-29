/* Function bar for big screens (ADARSH 29 Nov 2026): type a code or a name and press Enter, like a market terminal.
   Codes jump to the existing tabs and panels; anything else opens Analyze for that stock, index, ETF or MCX contract.
   Keys: any letter starts typing a code, 1-5 switch tabs, Esc clears, ? shows the codes. Nothing here changes data. */
(function(){
const $=id=>document.getElementById(id);
const pageBtn=n=>[...document.querySelectorAll(".tabs .tab")].find(b=>!b.dataset.t&&b.textContent.trim().toLowerCase()===n);
const goPage=n=>{const b=pageBtn(n);if(b){b.click();return true}return false};
const reveal=(id,page)=>{goPage(page||"terminal");setTimeout(()=>{const el=$(id);if(!el)return;if(el.tagName==="DETAILS")el.open=true;
  const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({behavior:"smooth",block:"start"});el.classList.add("fflash");setTimeout(()=>el.classList.remove("fflash"),1600)},60)};
const tables=()=>{const d=document.querySelector("#term details.tm-tables");if(d){goPage("terminal");d.open=true;setTimeout(()=>d.scrollIntoView({behavior:"smooth",block:"start"}),60)}};
const CODES=[
  ["1 / TERM","Terminal: markets, recommendations, what's next",()=>goPage("terminal")],
  ["2 / TECH","Technical: which setup to use now, best setups",()=>goPage("technical")],
  ["3 / VAL","Value: Damodaran detail and macro",()=>goPage("value")],
  ["4 / NEWS","News and how each kind moved prices",()=>goPage("news")],
  ["WEI / MKT","Markets board: indices, ETFs, MCX",tables],
  ["5 / MON","Monitor: everything on one screen",()=>goPage("monitor")],
  ["IMAP","Sector heat map (Monitor)",()=>reveal("mon-imap","monitor")],
  ["SECT","Sector dashboard (Monitor)",()=>reveal("mon-sect","monitor")],
  ["BRDT","Market internals: breadth (Monitor)",()=>reveal("mon-brdt","monitor")],
  ["MOST","Most active by turnover (Monitor)",()=>reveal("mon-most","monitor")],
  ["LVI","Volume surge (Monitor)",()=>reveal("mon-lvi","monitor")],
  ["MOV","Movers: gainers and losers (Monitor)",()=>reveal("mon-mov","monitor")],
  ["OWN","FII / DII holding changes (Monitor)",()=>reveal("mon-own","monitor")],
  ["VDP","Value discount picks (Monitor)",()=>reveal("mon-vdp","monitor")],
  ["MOM","Momentum picks (Monitor)",()=>reveal("mon-mom","monitor")],
  ["IVAL","Every index: undervalued, fair or overvalued (Monitor)",()=>reveal("mon-ival","monitor")],
  ["PERF","Performance matrix 1D to 1Y (Monitor)",()=>reveal("mon-perf","monitor")],
  ["CORR","Correlation matrix (Monitor)",()=>reveal("mon-corr","monitor")],
  ["ECO","Macro and world indices (Monitor)",()=>reveal("mon-eco","monitor")],
  ["REC","Recommendations: value discount picks and momentum picks",()=>reveal("tm-rec")],
  ["IV","What indices and ETFs are worth",()=>reveal("tm-iv")],
  ["NEXT","What's likely next",()=>reveal("tm-next")],
  ["IDEA","Index trade ideas and their tests",()=>reveal("sec-ide")],
  ["PF","Portfolio",()=>{try{tab("pf")}catch(e){}}],
  ["HELP / ?","Show or hide this list",()=>help()],
];
const MAP={"1":0,TERM:0,TERMINAL:0,"2":1,TECH:1,TECHNICAL:1,"3":2,VAL:2,VALUE:2,"4":3,NEWS:3,TOP:3,CN:3,WEI:4,MKT:4,MARKETS:4};
CODES.forEach((c,i)=>c[0].split(" / ").forEach(k=>{if(MAP[k]==null)MAP[k]=i}));Object.assign(MAP,{MON:CODES.findIndex(c=>c[0]==="5 / MON"),MONITOR:CODES.findIndex(c=>c[0]==="5 / MON"),RECS:CODES.findIndex(c=>c[0]==="REC"),WORTH:CODES.findIndex(c=>c[0]==="IV"),IDEAS:CODES.findIndex(c=>c[0]==="IDEA"),PORT:CODES.findIndex(c=>c[0]==="PF"),PORTFOLIO:CODES.findIndex(c=>c[0]==="PF"),HELP:CODES.length-1,"?":CODES.length-1});
function help(){let h=$("fhelp");if(h){h.remove();return}h=document.createElement("div");h.id="fhelp";h.setAttribute("role","dialog");h.setAttribute("aria-label","Function codes");
  h.innerHTML=`<h3>Function codes · type + Enter</h3><table>${CODES.map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td></tr>`).join("")}<tr><td>Any name</td><td>Opens Analyze: RELIANCE, NIFTY 50, GOLDBEES, Gold…</td></tr></table>
   <p class="sm">Keys: start typing anywhere to use the bar · 1-5 switch tabs · Esc clears · A− / A+ resize text for a big screen.</p>`;
  document.body.appendChild(h);h.addEventListener("click",()=>h.remove())}
function run(q){q=(q||"").trim();if(!q)return;const k=MAP[q.toUpperCase()];msg("");
  if(k!=null){CODES[k][2]();return}
  if(window.azGo){window.azGo(q);setTimeout(()=>{const e=$("az-empty");if(e&&!e.hidden&&/Nothing found/.test(e.textContent))msg(`No code or name "${q}". Type ? for codes.`)},120)}}
function msg(t){const m=$("fmsg");if(m)m.textContent=t}

/* zoom for big screens, kept in this browser */
let Z=1;try{Z=parseFloat(localStorage.getItem("aj-zoom"))||1}catch(e){}
const setZ=z=>{Z=Math.min(2,Math.max(0.7,Math.round(z*10)/10));document.body.style.zoom=Z===1?"":String(Z);try{localStorage.setItem("aj-zoom",String(Z))}catch(e){}const l=$("sb-z");if(l)l.textContent=Math.round(Z*100)+"%"};

/* IST clock and NSE session by the clock (holidays are not known here, so "closed" also shows on a holiday only via the feed line) */
function ist(){const n=new Date(Date.now()+(330+new Date().getTimezoneOffset())*60000);return n}
function sess(n){const d=n.getDay(),m=n.getHours()*60+n.getMinutes();if(d===0||d===6)return["CLOSED · weekend","off"];
  if(m<540)return["CLOSED · opens 09:15","off"];if(m<555)return["PRE-OPEN","am"];if(m<930)return["OPEN","on"];return["CLOSED · after 15:30","off"]}
const p2=x=>String(x).padStart(2,"0");
function tick(){const n=ist(),c=$("sb-clk"),s=$("sb-ses");if(c)c.textContent=`${p2(n.getHours())}:${p2(n.getMinutes())}:${p2(n.getSeconds())}`;
  if(s){const [t,k]=sess(n);s.textContent=t;s.className=k}}
function mirrorLive(){const src=$("tm-livenote")||$("livenote"),dst=$("sb-live");if(!src||!dst)return false;
  const copy=()=>{dst.innerHTML=src.innerHTML};copy();new MutationObserver(copy).observe(src,{childList:true,subtree:true,characterData:true});return true}

function build(){const hd=document.querySelector("header");if(!hd||$("fbar"))return;
  const asof=(document.querySelector("header .sub,header p")||{}).textContent||"";
  const f=document.createElement("div");f.id="fbar";
  f.innerHTML=`<form id="fform" autocomplete="off"><input id="fcmd" list="az-list" placeholder="Code or name, then Enter  (? = codes)" aria-label="Function code or name" spellcheck="false"><button class="go" type="submit">GO</button></form>
   <div class="keys">${[["1","TERM"],["2","TECH"],["3","VAL"],["4","NEWS"],["5","MON"]].map(([n,c])=>`<button type="button" class="fk" data-fc="${c}"><b>${n}</b>${c}</button>`).join("")}
   ${["VDP","MOM","IVAL","IMAP","SECT","PERF","CORR","MOST","OWN","WEI","REC","IDEA"].map(c=>`<button type="button" class="fk alt opt" data-fc="${c}">${c}</button>`).join("")}<button type="button" class="fk alt" data-fc="HELP">?</button></div><span id="fmsg" role="status"></span>`;
  const s=document.createElement("div");s.id="sbar";
  s.innerHTML=`<span>IST <b id="sb-clk">--:--:--</b></span><span>NSE <b id="sb-ses">…</b></span><span class="am">${asof.replace(/[<]/g,"&lt;")}</span><span id="sb-live"></span>
   <span class="zm"><button type="button" class="fk alt" id="sb-zo" aria-label="Smaller text">A−</button><span id="sb-z">100%</span><button type="button" class="fk alt" id="sb-zi" aria-label="Bigger text">A+</button></span>`;
  hd.appendChild(f);hd.appendChild(s);
  $("fform").addEventListener("submit",e=>{e.preventDefault();const i=$("fcmd");run(i.value);i.value="";i.blur()});
  f.addEventListener("click",e=>{const b=e.target.closest("[data-fc]");if(b)run(b.dataset.fc)});
  $("sb-zo").onclick=()=>setZ(Z-0.1);$("sb-zi").onclick=()=>setZ(Z+0.1);setZ(Z);
  tick();setInterval(tick,1000);
  if(!mirrorLive()){let n=0;const t=setInterval(()=>{if(mirrorLive()||++n>40)clearInterval(t)},250)}
  document.addEventListener("keydown",e=>{const a=document.activeElement,typing=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.isContentEditable);
    if(e.key==="Escape"){const h=$("fhelp");if(h)h.remove();const i=$("fcmd");if(i){i.value="";i.blur()}msg("");return}
    if(typing||e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[1-5]$/.test(e.key)){e.preventDefault();run(e.key);return}
    if(e.key==="?"){e.preventDefault();help();return}
    if(/^[a-zA-Z]$/.test(e.key)){const i=$("fcmd");if(i){i.focus();i.value="";}}})}
const st=document.createElement("style");st.textContent=".fflash{outline:2px solid #ffd23f!important;outline-offset:2px;transition:outline-color 1.4s}";(document.head||document.body).appendChild(st);
/* on a wide screen the full markets board starts open: that is the dense view a big screen is for */
const openBoard=()=>{if(innerWidth>=1500){const d=document.querySelector("#term details.tm-tables");if(d)d.open=true}};
function layout(){const pg=$("pg-term");if(!pg||$("bs-g"))return;const q=id=>$(id),mv=q("tm-move"),rec=q("tm-rec"),nx=q("tm-next"),iv=q("tm-iv"),ide=q("sec-ide"),mk=pg.querySelector("details.tm-tables");
  if(!mv||!rec||!nx)return;const el=id=>{const d=document.createElement("div");d.id=id;return d};const g=el("bs-g"),l=el("bs-l"),r=el("bs-r"),t=el("bs-t");
  const anchor=q("tm-row")||mv;anchor.parentNode.insertBefore(g,anchor);g.append(l,r);l.append(mv);if(mk)l.append(mk);r.append(t);t.append(rec,nx);if(iv)r.append(iv);if(ide)r.append(ide)}
let tries=0;const t=setInterval(()=>{if(document.querySelector("header")&&((pageBtn("terminal")&&$("tm-iv"))||++tries>40)){clearInterval(t);build();try{layout()}catch(e){console.error("layout",e)}openBoard()}},150);
})();
