/* Botón flotante circular (estilo AssistiveTouch de iPhone): se arrastra por la pantalla, se pega al borde
   y al tocarlo abre un panel con accesos: Inicio, Atrás, Adelante, Arriba, STOP y Más. */
(function(){
"use strict";
const TX={es:{home:"Inicio",back:"Atrás",fwd:"Adelante",top:"Arriba",stop:"STOP",more:"Más",aria:"Botón flotante de accesos"},
en:{home:"Home",back:"Back",fwd:"Forward",top:"Top",stop:"STOP",more:"More",aria:"Floating shortcuts button"},
de:{home:"Start",back:"Zurück",fwd:"Vor",top:"Nach oben",stop:"STOP",more:"Mehr",aria:"Schwebende Schnellzugriffstaste"},
pt:{home:"Início",back:"Voltar",fwd:"Avançar",top:"Topo",stop:"STOP",more:"Mais",aria:"Botão flutuante de atalhos"},
fr:{home:"Accueil",back:"Retour",fwd:"Avancer",top:"Haut",stop:"STOP",more:"Plus",aria:"Bouton flottant de raccourcis"},
zh:{home:"首页",back:"返回",fwd:"前进",top:"顶部",stop:"STOP",more:"更多",aria:"悬浮快捷按钮"}};
const T=()=>TX[LANG]||TX.en;
const SV=p=>'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const ITEMS=[["home",'<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>'],
["back",'<path d="M14 6l-6 6 6 6"/>'],["fwd",'<path d="M10 6l6 6-6 6"/>'],
["top",'<path d="M12 19V6"/><path d="M6 11l6-6 6 6"/>'],
["stop",'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
["more",'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>']];
/* ---------- historial propio de pantallas ---------- */
let stack=[],ix=-1,nav=false;
function track(){if(nav)return;if(typeof TAB==="undefined")return;if(stack[ix]!==TAB){stack=stack.slice(0,ix+1);stack.push(TAB);if(stack.length>40)stack.shift();ix=stack.length-1;}}
const _render=window.render;
window.render=function(){const r=_render.apply(this,arguments);try{track();sync();}catch(e){}return r;};
function goTab(t){nav=true;try{TAB=t;render();window.scrollTo(0,0);}finally{nav=false;}}
/* ---------- elementos ---------- */
const st=document.createElement("style");
st.textContent="#fab{position:fixed;z-index:9000;width:56px;height:56px;border-radius:50%;background:rgba(60,56,54,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 2px 10px rgba(0,0,0,.35);border:0;padding:0;touch-action:none;display:none;align-items:center;justify-content:center;transition:opacity .4s,left .22s,top .22s;opacity:.95;-webkit-tap-highlight-color:transparent}"
+"#fab.idle{opacity:.45}#fab.drag{transition:opacity .4s}#fab i{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;pointer-events:none}#fab i b{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.92);display:block}"
+"#fabm{position:fixed;inset:0;z-index:9001;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.25)}#fabm.on{display:flex}"
+"#fabp{width:min(300px,86vw);padding:14px;border-radius:30px;background:rgba(48,44,43,.82);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);display:grid;grid-template-columns:repeat(3,1fr);gap:8px;animation:fabin .18s ease-out;box-shadow:0 10px 40px rgba(0,0,0,.45)}"
+"@keyframes fabin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}"
+"#fabp button{border:0;background:none;color:#fff;font:inherit;font-size:13px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 2px;border-radius:20px;cursor:pointer}#fabp button:active{background:rgba(255,255,255,.18)}#fabp button:disabled{opacity:.35}#fabp button span{width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center}"
+"@media (prefers-reduced-motion:reduce){#fabp{animation:none}#fab{transition:none}}";
document.head.appendChild(st);
const fab=document.createElement("button");fab.id="fab";fab.type="button";fab.innerHTML="<i><b></b></i>";
const menu=document.createElement("div");menu.id="fabm";menu.innerHTML='<div id="fabp" role="menu"></div>';
document.body.appendChild(fab);document.body.appendChild(menu);
const P=menu.querySelector("#fabp");
function paint(){const t=T();fab.setAttribute("aria-label",t.aria);
 P.innerHTML=ITEMS.map(it=>`<button type="button" role="menuitem" data-fab="${it[0]}"><span>${SV(it[1])}</span>${t[it[0]]}</button>`).join("");sync();}
function sync(){const b=P.querySelector('[data-fab="back"]'),f=P.querySelector('[data-fab="fwd"]');if(b)b.disabled=ix<=0;if(f)f.disabled=ix>=stack.length-1;
 const on=typeof ME!=="undefined"&&!!ME;fab.style.display=on?"flex":"none";if(!on)close();}
/* ---------- posición y arrastre ---------- */
const KEY="wq:fab";let pos=LS.get(KEY,null),idleT=0;
function clamp(x,y){const w=innerWidth,h=innerHeight;return[Math.min(w-60,Math.max(4,x)),Math.min(h-130,Math.max(60,y))];}
function place(x,y,snap){let p=clamp(x,y);if(snap)p[0]=(p[0]+28<innerWidth/2)?6:innerWidth-62;fab.style.left=p[0]+"px";fab.style.top=p[1]+"px";pos=p;}
function wake(){fab.classList.remove("idle");clearTimeout(idleT);idleT=setTimeout(()=>{if(!menu.classList.contains("on"))fab.classList.add("idle");},3000);}
let sx=0,sy=0,ox=0,oy=0,mv=false,down=false;
fab.addEventListener("pointerdown",e=>{down=true;mv=false;sx=e.clientX;sy=e.clientY;ox=parseFloat(fab.style.left)||0;oy=parseFloat(fab.style.top)||0;try{fab.setPointerCapture(e.pointerId);}catch(_){}wake();});
fab.addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!mv&&Math.hypot(dx,dy)>6){mv=true;fab.classList.add("drag");}if(mv)place(ox+dx,oy+dy,false);});
fab.addEventListener("pointerup",e=>{if(!down)return;down=false;fab.classList.remove("drag");try{fab.releasePointerCapture(e.pointerId);}catch(_){}if(mv){place(parseFloat(fab.style.left),parseFloat(fab.style.top),true);LS.set(KEY,pos);}else open();wake();});
fab.addEventListener("pointercancel",()=>{down=false;fab.classList.remove("drag");});
fab.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
function open(){paint();menu.classList.add("on");fab.classList.remove("idle");}
function close(){menu.classList.remove("on");wake();}
menu.addEventListener("click",e=>{if(e.target===menu){close();return;}const b=e.target.closest("[data-fab]");if(!b||b.disabled)return;const a=b.dataset.fab;
 if(a==="home")goTab("home");
 else if(a==="back"){if(ix>0){ix--;goTab(stack[ix]);}}
 else if(a==="fwd"){if(ix<stack.length-1){ix++;goTab(stack[ix]);}}
 else if(a==="top")window.scrollTo({top:0,behavior:"smooth"});
 else if(a==="stop")goTab("stop");
 else if(a==="more")goTab("more");
 close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
addEventListener("resize",()=>{if(pos)place(pos[0],pos[1],true);});
if(pos)place(pos[0],pos[1],true);else place(innerWidth-62,innerHeight-230,false);
paint();wake();try{track();sync();}catch(e){}
})();
