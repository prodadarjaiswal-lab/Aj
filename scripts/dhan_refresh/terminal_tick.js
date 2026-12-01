/* Live tick visuals (ADARSH 30 Nov 2026: "I cannot see the light ticking").
   The live poller already updates prices every 5 s, but nothing showed it. This layer:
   - flashes each price green or red when it changes,
   - shows a pill (bottom right) with a dot that pulses on every new tick, the tick time, seconds since it,
     and how many prices moved; red with the reason when live is off or the feed has stalled,
   - renames the header's build time ("Live 09:42 IST") to "Page built 09:42 IST" so it is not read as a frozen tick. */
(function(){
const $=id=>document.getElementById(id);
const st=document.createElement("style");
st.textContent=`.tk-up{animation:tkU 1.4s ease-out}.tk-dn{animation:tkD 1.4s ease-out}
@keyframes tkU{0%{background:rgba(22,163,74,.6);color:#fff}100%{background:transparent}}
@keyframes tkD{0%{background:rgba(220,38,38,.6);color:#fff}100%{background:transparent}}
#tk-pill{position:fixed;right:12px;bottom:12px;z-index:9998;font:600 13px ui-monospace,SFMono-Regular,Menlo,monospace;padding:7px 12px;border-radius:999px;
  background:#0b0b0b;color:#eee;border:1px solid #333;display:flex;gap:8px;align-items:center;box-shadow:0 2px 10px rgba(0,0,0,.45);max-width:calc(100vw - 24px)}
#tk-pill i{flex:none;width:11px;height:11px;border-radius:50%;background:#888;display:inline-block}
#tk-pill.on i{background:#22c55e}#tk-pill.off i{background:#ef4444}#tk-pill.off{border-color:#7f1d1d}
#tk-pill.beat i{animation:tkB 1s ease-out}
/* ADARSH 30 Nov: no status-line text under the search bar; the live pill says it all. Zoom and Light stay. */
#sbar>span:not(.zm){display:none!important}#sbar{justify-content:flex-end}
#tk-pill span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@keyframes tkB{0%{box-shadow:0 0 0 0 rgba(34,197,94,.95);transform:scale(1.6)}100%{box-shadow:0 0 0 12px rgba(34,197,94,0);transform:scale(1)}}`;
document.head.appendChild(st);

const pill=document.createElement("div");pill.id="tk-pill";pill.setAttribute("role","status");
pill.innerHTML='<i></i><span id="tk-txt">Live: connecting…</span>';
const mount=()=>{if(document.body&&!$("tk-pill"))document.body.appendChild(pill)};mount();

const ist=()=>new Date(Date.now()+5.5*3600e3);
const open=()=>{const d=ist(),w=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes();return w>0&&w<6&&m>=555&&m<=930};
const num=s=>{const v=parseFloat(String(s||"").replace(/[^0-9.\-]/g,""));return isFinite(v)?v:null};

/* header: build time is not a live tick */
const relabel=()=>{document.querySelectorAll("header .sub,header p,#sbar .am").forEach(e=>{
  for(const n of e.childNodes){if(n.nodeType===3&&/^\s*Live (\d\d:\d\d) IST/.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace(/^(\s*)Live (\d\d:\d\d) IST/,"$1Page built $2 IST")}}
  if(e.children.length===0&&/^\s*Live (\d\d:\d\d) IST/.test(e.textContent))e.textContent=e.textContent.replace(/^(\s*)Live (\d\d:\d\d) IST/,"$1Page built $2 IST")})};
relabel();setTimeout(relabel,1500);setTimeout(relabel,5000);

/* flash prices that changed */
const seen=new WeakMap();
const SEL='[id^="lv-"],[id^="sv-"],[id^="tm-lv-"],[id^="tm-sv-"],[data-lv],[data-tk]';
function flash(){document.querySelectorAll(SEL).forEach(el=>{const v=num(el.textContent);if(v==null)return;const p=seen.get(el);seen.set(el,v);
  if(p==null||p===v)return;el.classList.remove("tk-up","tk-dn");void el.offsetWidth;el.classList.add(v>p?"tk-up":"tk-dn")})}

let lastT=null,lastAt=0,prev=null,moved=0;
document.addEventListener("tlive",()=>{const t=window.TLIVE_T,q=window.TLIVE;
  if(q&&t&&t!==lastT){moved=0;if(prev)for(const seg in q)for(const id in q[seg]){const a=q[seg][id],b=(prev[seg]||{})[id];if(b&&a&&a[0]!==b[0])moved++}
    prev=q;lastT=t;lastAt=Date.now();pill.classList.remove("beat");void pill.offsetWidth;pill.classList.add("beat")}
  setTimeout(flash,60)});

function paint(){mount();const txt=$("tk-txt");if(!txt)return;const t=window.TLIVE_T,today=ist().toISOString().slice(0,10);
  const note=(($("livenote")||{}).textContent||"").replace(/^\s*[●•]\s*/,"").trim();
  if(window.TLIVE&&t&&String(t).slice(0,10)===today){const age=Math.max(0,Math.round((Date.now()-lastAt)/1000));
    if(!open()){pill.className="";txt.textContent=`Market closed · last tick ${String(t).slice(11,19)} IST`;return}
    const stale=age>60;pill.className=stale?"off":"on";
    txt.textContent=stale?`LIVE STALLED · last tick ${String(t).slice(11,19)} IST (${age}s ago) · retrying`
      :`LIVE ${String(t).slice(11,19)} IST · ${age}s ago${moved?` · ${moved} prices moved`:""}`}
  else{pill.className=open()?"off":"";txt.textContent=note||(open()?"Live: connecting…":"Market closed")}}
setInterval(paint,1000);paint();
})();
