/* WMS BY Analizar lotes + WMS PrIME Analizar lotes
   Port al navegador de los macros de Excel ProcesarInventario (Origen) y ProcesarPrIME (Analizar).
   Todo corre en el dispositivo: ningún archivo se envía a ningún servidor. Datos de ejemplo ficticios. */
(function(){
"use strict";
/* ===================== utilidades de texto / fecha ===================== */
const DAY=864e5,TODAY=(()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());})();
const D=(y,m,d)=>Date.UTC(y,m-1,d);
const pad=(n,l)=>String(n).padStart(l||2,"0");
const fd=t=>{const d=new Date(t);return pad(d.getUTCDate())+"/"+pad(d.getUTCMonth()+1)+"/"+d.getUTCFullYear();};
const yr=t=>new Date(t).getUTCFullYear(),mo=t=>new Date(t).getUTCMonth()+1;
const isD=v=>typeof v==="number"&&isFinite(v);
const Tx=v=>v==null?"":String(v);
const trim=s=>String(s).replace(/^\s+|\s+$/g,"");
const wsTrim=s=>String(s).replace(/\s+/g," ").replace(/^ | $/g,"");
const serial=n=>Math.floor(Date.UTC(1899,11,30)+n*DAY);
const diasAnio=a=>((a%4===0&&a%100!==0)||a%400===0)?366:365;
function Norm(s){s=String(s||"").toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g,"");return s.replace(/[^A-Z0-9]/g," ").replace(/\s+/g," ").trim();}
function limpiarLote(t){return String(t||"").toUpperCase().replace(/[-\s \t​﻿]/g,"");}
const RUIDO=" IT SRP PG MX NEW TSL TSA TM EXP SF ";
const esRuido=p=>RUIDO.indexOf(" "+p+" ")>=0;
const unDigito=(a,b)=>{if(a.length!==b.length||!a.length)return false;let d=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;return d===1;};
const posDif=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return i+1;return 0;};
const mid=(s,p,l)=>l==null?s.substr(p-1):s.substr(p-1,l);
const aLista=(d,k,v)=>{if(!v)return;if(!d.has(k))d.set(k,"|"+v+"|");else if(d.get(k).indexOf("|"+v+"|")<0)d.set(k,d.get(k)+v+"|");};
const lst=s=>s.slice(1,-1).split("|");
const inc=(m,k,n)=>m.set(k,(m.get(k)||0)+(n==null?1:n));
function contarGrupo(cnt,list,tot,g,v){inc(cnt,g+"|"+v);inc(tot,g);aLista(list,g,v);}
const add=(t,nivel,msg)=>(t?t+" | ":"")+nivel+": "+msg;
const rx4=/^\d{4}$/,rxPl=/^(\d{4}|[A-Z]\d{3})$/;
function anioDeLote(dig){const y=yr(TODAY);if(dig===(y+1)%10)return y+1;return y-(((y%10)-dig+10)%10);}
const MAX_ANIOS_ATRAS=1,MAX_MESES_LOTE=12,MIN_LOTES_PL=3,MIN_VIDA_PCT=0.33,TOL_VIDA_DIAS=31;
function validarLote(lote){lote=lote.replace(/[-\s]/g,"");
 if(lote.length<8)return "Lote incompleto (menos de 8 caracteres)";
 if(!rx4.test(lote.slice(0,4))){return /[OI]/.test(lote.slice(0,4))?"Hay una letra O o I donde van números (¿0 o 1?) en "+lote.slice(0,4):"Los primeros 4 caracteres no son números";}
 const dig=+lote[0],dia=+lote.substr(1,3),y=yr(TODAY);
 if(dig===(y+1)%10)return "Año del lote en el futuro ("+(y+1)+")";
 const al=anioDeLote(dig);
 if(y-al>MAX_ANIOS_ATRAS)return "Año del lote fuera de rango ("+al+")";
 if(dia<1||dia>diasAnio(al))return "Día juliano "+pad(dia,3)+" no existe en "+al;
 if(D(al,1,dia)>TODAY)return "Fecha del lote en el futuro";
 return "OK";}
function fechaDeLote(lote){lote=lote.replace(/[-\s]/g,"");if(lote.length<4||!rx4.test(lote.slice(0,4)))return null;const al=anioDeLote(+lote[0]),dia=+lote.substr(1,3);return(dia>=1&&dia<=diasAnio(al))?D(al,1,dia):null;}
function prefijoJul(t){const y=yr(t);return String(y%10)+pad(Math.round((t-D(y,1,1))/DAY)+1,3);}
const difMeses=(a,b)=>(yr(b)-yr(a))*12+(mo(b)-mo(a));
function formatoLote(lote){if(lote.length<8)return "";
 if(lote.length!==10)return "REVISAR: El lote tiene "+lote.length+" caracteres; normalmente son 10 (año, día juliano, planta y línea). Confirma con la etiqueta";
 const pl=mid(lote,5,4),ln=mid(lote,9,2);
 if(!rxPl.test(pl)){let alt=/^\d/.test(pl)?pl.replace(/O/g,"0").replace(/I/g,"1"):pl[0]+pl.slice(1).replace(/O/g,"0").replace(/I/g,"1");
  return rxPl.test(alt)?"ERROR: La planta del lote ("+pl+") tiene una letra O o I donde van números (¿0 o 1?). Corrige la captura":"REVISAR: La planta del lote ("+pl+") no tiene el formato esperado (4 números, o 1 letra y 3 números). Confirma con la etiqueta";}
 if(!/^[A-Z0-9]{2}$/.test(ln))return "REVISAR: La línea del lote ("+ln+") tiene caracteres no válidos. Confirma con la etiqueta";
 return "";}
/* ===================== tipos de producto ===================== */
const TIPOS=["SHAMPOO","ACONDICIONADOR","JABON","LAVATRASTES","DETERGENTE","SUAVIZANTE","LIMPIADOR","AROMATIZANTE","PANAL","PROTECCION FEMENINA","RASTRILLO","DESODORANTE","CUIDADO ORAL","PAPEL","MEDICAMENTO","CUIDADO CABELLO"];
const GRUPOS=["CABELLO","CABELLO","JABON","LIMPIEZA","LIMPIEZA","LIMPIEZA","LIMPIEZA","LIMPIEZA","BEBE","FEMENINO","AFEITADO","DESODORANTE","ORAL","PAPEL","SALUD","CABELLO"];
const KW=["SH SHAMPOO SHAMP SHAMPU CHAMPU","AC ACOND ACONDICIONADOR COND CN CONDITIONER","JABON JAB SOAP SAFEGUARD ESCUDO ZEST","SALVO LAVATRASTES DAWN JOY","ARIEL TIDE ACE PWD DETERGENTE DET POLVO PODS","DOWNY SUAVIZANTE SUAV LENOR","MAESTRO MRCLEAN","FEBREZE FEBREEZE FBRZ","PAMPERS PANAL PANALES DIAPER","ALWAYS ALW NATURELLA SABA TAMPAX TAM PADSX LINERS TOALLA TOALLAS","MACH MACH3 VENUS PRESTOBARBA PREST RAZOR CART CRT CARTUCHO CARTUCHOS FUSION","DEO DESODORANTE AP SECRET SPICE ANTITRANSPIRANTE","CREST ORAL ORALB OB PASTA DENTAL FIXODENT CEPILLO","CHARMIN BOUNTY SERVILLETAS SERV PAPEL","VICK VICKS VTD CLEARBLUE PRUEBA EMBARAZO VAPORUB PEPTO PEPTOBISMOL NEUROBION DOLO SEDALMERCK JARABE METAMUCIL PYRENA","PANTENE PTN HS HE HERBAL ESS"];
const DKW=new Map();KW.forEach((s,i)=>s.split(" ").forEach(p=>{if(p&&!DKW.has(p))DKW.set(p,i);}));
function tipoProd(desc){let m=999;for(const t of Norm(desc).split(" "))if(t&&DKW.has(t)&&DKW.get(t)<m)m=DKW.get(t);return m<999?TIPOS[m]:"";}
const grupoDe=t=>{const i=TIPOS.indexOf(t);return i<0?"":GRUPOS[i];};
function compat(a,b){if(!a||!b||a===b)return true;return(a==="CUIDADO CABELLO"||b==="CUIDADO CABELLO")&&grupoDe(a)===grupoDe(b);}
function similitud(origen,master){const ta=new Set(Norm(origen).split(" ").filter(Boolean));let tot=0,hit=0;
 for(const p of Norm(master).split(" ")){if(p.length>=2&&!esRuido(p)){tot++;let f=ta.has(p);
  if(!f&&p.length>=3)for(const q of ta)if(q.length>=3&&(q.startsWith(p)||p.startsWith(q))){f=true;break;}
  if(f)hit++;}}
 return tot===0?1:hit/tot;}
function palabrasDistintas(o,m){const da=new Set(),db=new Set();
 for(const p of Norm(o).split(" "))if(p.length>=3&&/^[A-Z]+$/.test(p)&&!esRuido(p))da.add(p);
 for(const p of Norm(m).split(" "))if(p.length>=3&&/^[A-Z]+$/.test(p)&&!esRuido(p))db.add(p);
 let sa="",sb="";for(const p of da)if(!db.has(p)){sa=p;break;}for(const p of db)if(!da.has(p)){sb=p;break;}
 return sa&&sb?sa+"/"+sb:"";}
function ordenarAlertas(s){const e=[],r=[],o=[];for(const p of s.split(" | ")){if(p.startsWith("ERROR"))e.push(p);else if(p.startsWith("REVISAR"))r.push(p);else o.push(p);}return e.concat(r,o).join(" | ");}
/* ===================== lectura de fechas ===================== */
function fechaDMY(v){if(v==null||v==="")return null;
 if(typeof v==="number")return v>20000?serial(v):null;
 let s=trim(String(v));const i=s.indexOf(" ");if(i>0)s=s.slice(0,i);const p=s.split("/");if(p.length!==3)return null;
 const a=+p[0],b=+p[1],c=+String(p[2]).slice(0,4);if(isNaN(a)||isNaN(b)||isNaN(c))return null;return D(c,b,a);}
function fechaUS(v){if(v==null||v==="")return null;
 if(typeof v==="number")return v>20000&&v<80000?serial(v):null;
 let s=trim(String(v));const i=s.indexOf(" ");if(i>0)s=s.slice(0,i);const p=s.split("/");if(p.length!==3)return null;
 const m=+p[0],d=+p[1],y=+String(p[2]).slice(0,4);if(isNaN(m)||isNaN(d)||isNaN(y))return null;if(m>=1&&m<=12&&d>=1&&d<=31)return D(y,m,d);return null;}
function textoRecibo(v){if(v==null||v==="")return "(sin recibo)";
 if(typeof v==="number"&&v>20000&&v<80000){const t=serial(v),fr=v-Math.floor(v),mi=Math.round(fr*1440);return fd(t)+" "+pad(Math.floor(mi/60))+":"+pad(mi%60);}
 const s=trim(String(v));return s||"(sin recibo)";}
/* ===================== datos de apoyo (master, plantas, CODIGOPLANTA) ===================== */
const SUP={mDesc:new Map(),mFam:new Map(),plNum:new Map(),codPlantas:new Map(),plCat:new Map(),codAlm:new Map(),codPL:new Map(),codPLLn:new Map(),codLC:new Map(),statM:new Map(),plM:new Map(),src:"none"};
const bcol=(hdr,nombre)=>{const n=nombre.replace(/ /g,"").toUpperCase();for(let c=0;c<hdr.length;c++){const t=Tx(hdr[c]).replace(/[\r\n  ]/g,"").toUpperCase();if(t===n)return c;}return -1;};
const normAlm=a=>{a=trim(a).toUpperCase();return a==="B777"?"B775":a;};
function supReset(){for(const k of Object.keys(SUP))if(SUP[k] instanceof Map)SUP[k].clear();SUP.src="none";}
function supFromWB(wb){supReset();
 const sh=n=>{const k=wb.SheetNames.find(x=>x.toUpperCase()===n.toUpperCase());return k?XLSX.utils.sheet_to_json(wb.Sheets[k],{header:1,raw:true,defval:""}):null;};
 let m=sh("MasterData");
 if(m&&m.length>1){const orig=String(m[0][0]).replace(/ /g,"").toUpperCase()==="ITEMCLIENTID";
  for(let r=1;r<m.length;r++){const row=m[r];const cod=trim(Tx(orig?row[1]:row[0]));if(!cod)continue;
   if(orig&&String(row[0]).replace(/ /g,"").toUpperCase()==="ITEMCLIENTID")continue;
   if(!SUP.mDesc.has(cod)){SUP.mDesc.set(cod,Tx(orig?row[2]:row[1]));SUP.mFam.set(cod,Tx(orig?row[3]:row[2]));}}
  /* estatus de recibo */
  if(orig){for(let r=1;r<m.length;r++){const pl=trim(Tx(m[r][0])).toUpperCase(),cod=trim(Tx(m[r][1])),st=trim(Tx(m[r][4]));if(pl&&cod&&st){SUP.statM.set(pl+"|"+cod,st);SUP.plM.set(pl,1);}}}
  else{for(let r=1;r<m.length;r++){const pl=trim(Tx(m[r][6])).toUpperCase(),cod=trim(Tx(m[r][8])),st=trim(Tx(m[r][10]));if(/^[A-Z]\d{3}$/.test(pl)&&cod&&st){SUP.statM.set(pl+"|"+cod,st);SUP.plM.set(pl,1);}}}}
 const sp=sh("ESTATUS");if(sp&&sp.length>1){for(let r=1;r<sp.length;r++){const pl=trim(Tx(sp[r][0])).toUpperCase(),cod=trim(Tx(sp[r][1])),st=trim(Tx(sp[r][4]));if(pl&&cod&&st&&pl.replace(/ /g,"")!=="ITEMCLIENTID"){SUP.statM.set(pl+"|"+cod,st);SUP.plM.set(pl,1);}}}
 const p=sh("Plantas");if(p)for(let r=1;r<p.length;r++){const num=trim(Tx(p[r][0])),nom=trim(Tx(p[r][1])).toUpperCase();if(num&&nom)SUP.plNum.set(num,nom);}
 const cp=sh("CodigoPlanta");
 if(cp&&cp.length>1){const hdr=cp[0];let cCod=-1,cAlm=-1,cPL=-1,cLn=-1,cLC=-1;
  hdr.forEach((h,c)=>{const t=Norm(Tx(h));if(t.indexOf("PLANTA DEL LOTE")>=0)cPL=c;else if(t.indexOf("LOTE COMPLETO")>=0)cLC=c;else if(t.slice(0,5)==="LINEA")cLn=c;else if(t==="PLANT")cAlm=c;else if(t.slice(0,6)==="CODIGO"&&cCod<0)cCod=c;});
  if(cPL>=0){if(cCod<0)cCod=0;
   for(let r=1;r<cp.length;r++){const row=cp[r],cod=trim(Tx(row[cCod]));if(!cod)continue;
    if(cAlm>=0&&trim(Tx(row[cAlm])))aLista(SUP.codAlm,cod,normAlm(Tx(row[cAlm])));
    let pl=Tx(row[cPL]).replace(/ /g,"").toUpperCase();if(typeof row[cPL]==="number"&&pl.length<4&&pl)pl=pl.padStart(4,"0");
    if(pl){aLista(SUP.codPL,cod,pl);SUP.plCat.set(pl,1);
     if(cLn>=0){let ln=Tx(row[cLn]).replace(/ /g,"").toUpperCase();if(typeof row[cLn]==="number"&&ln.length===1)ln="0"+ln;if(ln)aLista(SUP.codPLLn,cod+"|"+pl,ln);}}
    if(cLC>=0){const lc=limpiarLote(Tx(row[cLC]));if(lc)aLista(SUP.codLC,cod,lc);}}}
  else{for(let r=1;r<cp.length;r++){const cod=trim(Tx(cp[r][0]));if(cod)for(const q of Tx(cp[r][1]).split(","))aLista(SUP.codPlantas,cod,trim(q).toUpperCase());}}}
 SUP.src="file";}
/* datos de apoyo ficticios (demo) */
const DEMO_MASTER=[["80910011","SH PANTENE DEMO 400ML","FHC"],["80910027","AC PANTENE DEMO 400ML","FHC"],["80910035","JABON ZEST DEMO 3PZ","FHC"],["80910043","SH HS DEMO MENTHOL 375ML","FHC"],["80910051","SH HS DEMO HONEY 375ML","FHC"],["80920018","ARIEL DEMO POLVO 1KG","HRC"],["80920026","DOWNY DEMO SUAVIZANTE 800ML","HRC"],["80920034","SALVO DEMO LAVATRASTES 500ML","HRC"],["80930012","ALWAYS DEMO TOALLAS 10PZ","FEM"],["80930020","PAMPERS DEMO PANAL G 30PZ","INF"],["80940016","VICKS DEMO VAPORUB 50G","HLC"]];
function supDemo(){supReset();
 DEMO_MASTER.forEach(r=>{SUP.mDesc.set(r[0],r[1]);SUP.mFam.set(r[0],r[2]);});
 [["4357","PLANTA DEMO NORTE"],["4412","PLANTA DEMO CENTRO"],["D981","PLANTA DEMO SUR"]].forEach(r=>SUP.plNum.set(r[0],r[1]));
 const reg={"80910011":["4357","35"],"80910027":["4357","35"],"80910035":["4412","21"],"80910043":["D981","35"],"80910051":["D981","35"],"80920018":["4412","11"],"80920026":["4412","11"],"80920034":["4412","12"],"80930012":["4357","41"],"80930020":["4357","42"]};
 for(const c in reg){aLista(SUP.codPL,c,reg[c][0]);SUP.plCat.set(reg[c][0],1);aLista(SUP.codPLLn,c+"|"+reg[c][0],reg[c][1]);aLista(SUP.codAlm,c,"C097");}
 aLista(SUP.codLC,"80940016","DM4120A1");aLista(SUP.codLC,"80940016","DM4125B2");
 DEMO_MASTER.forEach(r=>{SUP.statM.set("C097|"+r[0],r[0]==="80910043"?"Quality Inspection":"Unrestricted");SUP.statM.set("B775|"+r[0],"Unrestricted");});SUP.plM.set("C097",1);SUP.plM.set("B775",1);
 SUP.src="demo";}
/* ===================== análisis común: perfiles ===================== */
function perfil(R,n,skip){const P={cPcnt:new Map(),cPlist:new Map(),cPtot:new Map(),cPLcnt:new Map(),cPLlist:new Map(),cPLtot:new Map(),dPL:new Map(),dPLTipos:new Map()};
 for(let f=0;f<n;f++){const r=R[f];if(skip&&skip(r))continue;
  if(r.cod&&r.planta&&r.planta!=="????"){contarGrupo(P.cPcnt,P.cPlist,P.cPtot,r.cod,r.planta);
   if(r.linea&&r.linea!=="????"&&r.linea!=="S/L")contarGrupo(P.cPLcnt,P.cPLlist,P.cPLtot,r.cod+"|"+r.planta,r.linea);}}
 return P;}
function perfilTipos(P,dLC){for(const v of dLC.values()){const p=(v+"||").split("|");if(p[0]&&p[1]&&p[1]!=="????"){const pl=p[1]+"|"+p[2];inc(P.dPL,pl+"|"+p[0]);aLista(P.dPLTipos,pl,p[0]);}}}
function reglasPlantaLinea(r,P,enCP,ctx){let out="";
 /* 2) planta por mayoría (solo si no está en CODIGOPLANTA) */
 return out;}
/* ===================== reglas compartidas por renglón ===================== */
function reglaMaster(r,ctx,prime){let a="";
 if(!ctx.hayMaster)return a;
 if(SUP.mDesc.has(r.cod)){const dM=SUP.mDesc.get(r.cod),tM=tipoProd(dM);
  if(!compat(r.tipoO,tM))a=add(a,"ERROR PRODUCTO","La descripción ("+r.tipoO+") no corresponde al código en la master ("+tM+"). Separa la tarima y avisa a Calidad");
  else if(r.desc){
   if(prime){if(palabrasDistintas(r.desc,dM)){let sug="";const dk=Norm(r.desc);if(ctx.revM.has(dk)){const v=ctx.revM.get(dk);if(v!==r.cod&&v!=="*")sug=v;}
     a=add(a,"ERROR CÓDIGO","La descripción ("+r.desc+") no corresponde al código "+r.cod+" en la master ("+dM+")"+(sug?"; esa descripción es del código "+sug:"")+". Posible código mal capturado; verifica en piso");}
    else if(similitud(r.desc,dM)<0.5)a=add(a,"REVISAR","La descripción no coincide con la master. Confirma el producto con la etiqueta");}
   else if(similitud(r.desc,dM)<0.5)a=add(a,"REVISAR","La descripción no coincide con la master. Confirma el producto con la etiqueta");}}
 else{ctx.nNoMaster++;ctx.noMaster.set(r.cod,r.desc);}
 return a;}
function reglaLoteVariosCodigos(r,ctx){let a="";
 if(r.lote&&ctx.loteCods.has(r.lote)){const cl=ctx.loteCods.get(r.lote),otros=lst(cl);
  if(otros.length>=2){let domV="",domC=0,totG=0,emp=false;
   for(const oc of otros){const c=ctx.lcCnt.get(r.lote+"|"+oc)||0;totG+=c;if(c>domC){domC=c;domV=oc;emp=false;}else if(c===domC)emp=true;}
   if(!emp&&domC*2>totG){if(r.cod!==domV){ctx.nLoteCod++;let mt=unDigito(r.cod,domV)?" (difiere en un dígito, posible error de captura)":" (posible error de captura)";
     const tO=ctx.codTipo.get(domV)||"";if(!compat(r.tipo,tO))mt+=". Además es otro producto ("+tO+")";
     a=add(a,"ERROR CÓDIGO","El lote "+r.lote+" viene con el código "+domV+" en "+domC+" tarima(s); esta trae "+r.cod+mt+". Verifica en piso");}}
   else{ctx.nLoteCod++;a=add(a,"ERROR CÓDIGO","El lote "+r.lote+" viene con varios códigos ("+otros.join(", ")+") sin mayoría clara. Verifica en piso todas sus tarimas");}
   if(!ctx.lotesVarios.has(r.lote))ctx.lotesVarios.set(r.lote,otros.join(", "));}}
 return a;}
function reglaMismoCodDescDistinta(r,ctx){let a="";
 if(r.cod&&r.desc&&!SUP.mDesc.has(r.cod)&&ctx.cDlist.has(r.cod)){const dk=Norm(r.desc),otros=lst(ctx.cDlist.get(r.cod));
  if(otros.length>=2){const cv=ctx.cDcnt.get(r.cod+"|"+dk)||0;
   for(const oc of otros)if(oc!==dk){if((ctx.cDcnt.get(r.cod+"|"+oc)||0)>=cv&&similitud(r.desc,ctx.descOrig.get(oc))<0.8){
    a=add(a,"ERROR CÓDIGO","El código "+r.cod+" aparece con otra descripción en "+ctx.cDcnt.get(r.cod+"|"+oc)+" renglón(es) ("+ctx.descOrig.get(oc)+"). Posible código mal capturado; verifica código y producto en piso");break;}}}}
 return a;}
function reglaPlantaPri(r,ctx){let pri="";
 if(SUP.codPlantas.has(r.cod)&&r.planta!=="????"&&r.planta){const cl=SUP.codPlantas.get(r.cod),nom=SUP.plNum.get(r.planta)||"";
  if(cl.indexOf("|"+r.planta+"|")>=0){}
  else if(nom&&cl.indexOf("|"+nom+"|")>=0){}
  else if(nom||lst(cl).some(p=>/^\d{4}$/.test(p))){ctx.nPlantaDif++;pri="ERROR PLANTA: Este código se produce en la planta "+lst(cl).join(", ")+" y el lote indica "+r.planta+(nom?" "+nom:"")+". Separa la tarima y avisa a Calidad";}
  else{inc(ctx.sinNombre,r.planta);if(lst(cl).length===1)inc(ctx.sug,r.planta+"|"+lst(cl)[0]);}}
 return pri;}
function reglaCodigoPlanta(r,ctx,prime){let a="";let flagAlm=false;
 const enCP=SUP.codPL.has(r.cod)||SUP.codLC.has(r.cod)||(prime&&SUP.codAlm.has(r.cod));
 if(prime&&enCP&&r.plOrigen&&SUP.codAlm.has(r.cod)){if(SUP.codAlm.get(r.cod).indexOf("|"+normAlm(r.plOrigen)+"|")<0){flagAlm=true;
   a=add(a,"ERROR ALMACÉN","El código "+r.cod+" está registrado en CODIGOPLANTA solo en "+lst(SUP.codAlm.get(r.cod)).join(", ")+"; este renglón dice "+r.plOrigen+". Verifica la planta de origen");}}
 const okLote=prime?(r.planta!=="????"&&r.planta):(r.lote.length>=8&&r.planta!=="????");
 if(enCP&&(prime||r.lote)){
  if(r.med){if(SUP.codLC.has(r.cod)&&SUP.codLC.get(r.cod).indexOf("|"+r.lote+"|")<0){let sug="";for(const t of lst(SUP.codLC.get(r.cod)))if(t.length===r.lote.length&&unDigito(t,r.lote)){sug=t;break;}
    ctx.nCPrev++;
    a=sug?add(a,"ERROR LOTE","El lote "+r.lote+" no está registrado para este código; difiere en un carácter de "+sug+". Corrige la captura"):add(a,"REVISAR","El lote "+r.lote+" no está registrado para este código en CODIGOPLANTA. Confirma con la etiqueta; si es correcto, agrégalo");}}
  else if(okLote&&SUP.codPL.has(r.cod)){
   if(SUP.codPL.get(r.cod).indexOf("|"+r.planta+"|")<0){const reg=lst(SUP.codPL.get(r.cod)).join(", ");let sug="";for(const t of lst(SUP.codPL.get(r.cod)))if(t.length===r.planta.length&&unDigito(t,r.planta)){sug=t;break;}
    ctx.nCPrev++;
    a=sug?add(a,"ERROR PLANTA","La planta del lote "+r.planta+" no está registrada para este código (registradas: "+reg+"); difiere en un carácter de "+sug+". Corrige la captura"):add(a,"REVISAR","La planta del lote "+r.planta+" no está registrada para este código (registradas: "+reg+"). Confirma con la etiqueta");}
   else if(r.linea!=="S/L"&&r.linea!=="????"&&SUP.codPLLn.has(r.cod+"|"+r.planta)){const gk=r.cod+"|"+r.planta;
    if(SUP.codPLLn.get(gk).indexOf("|"+r.linea+"|")<0){const reg=lst(SUP.codPLLn.get(gk)).join(", ");let sug="";
     for(const t of lst(SUP.codPLLn.get(gk)))if(t.length===2&&unDigito(t,r.linea)){const p=posDif(r.linea,t);if((r.linea[p-1]==="O"||r.linea[p-1]==="I")&&/\d/.test(t[p-1])){sug=t;break;}}
     ctx.nCPrev++;
     a=sug?add(a,"ERROR LOTE","La línea "+r.linea+" tiene una letra donde la línea registrada "+sug+" tiene número (¿"+sug+"?). Corrige la captura"):add(a,"REVISAR","Línea "+r.linea+" no registrada para este código y planta "+r.planta+" (registradas: "+reg+"). Confirma con la etiqueta");}}}}
 else if(prime&&SUP.codAlm.size>0&&r.cod)a=add(a,"INFO","Código sin registro en CODIGOPLANTA; no se validó planta ni línea por código");
 return{a,enCP,flagAlm};}
function reglaPlantaCasiIgual(r,P,ctx){let a="",casi=false;
 if(r.planta!=="????"&&r.planta&&P.cPlist.has(r.cod)){let regOK=false;if(SUP.codPlantas.has(r.cod))regOK=SUP.codPlantas.get(r.cod).indexOf("|"+r.planta+"|")>=0;
  if(!regOK){const cv=P.cPcnt.get(r.cod+"|"+r.planta)||0;
   for(const t of lst(P.cPlist.get(r.cod)))if(t!==r.planta&&unDigito(t,r.planta)&&(P.cPcnt.get(r.cod+"|"+t)||0)>=cv){casi=true;ctx.nVerifPl++;
    const lo=r.lote.slice(0,4)+t+mid(r.lote,9);
    a=ctx.dLC.has(lo+"|"+r.cod)?add(a,"ERROR PLANTA","El lote "+r.lote+" es igual al "+lo+" del mismo código, salvo la planta ("+r.planta+" / "+t+"). Posible error de captura; verifica la etiqueta en piso"):add(a,"REVISAR","Planta "+r.planta+" casi igual a "+t+" (difiere en un carácter) en otro renglón del mismo código. Posible error de captura; confirma con la etiqueta");break;}}}
 return{a,casi};}
function reglaLineaYTipo(r,P,enCP,ctx){let a="";
 const gk=r.cod+"|"+r.planta;
 if(!enCP&&r.linea&&r.linea!=="????"&&r.linea!=="S/L"&&P.cPLlist.has(gk)){const totG=P.cPLtot.get(gk);let domV="",domC=0;
  for(const t of lst(P.cPLlist.get(gk)))if((P.cPLcnt.get(gk+"|"+t)||0)>domC){domC=P.cPLcnt.get(gk+"|"+t);domV=t;}
  const cv=P.cPLcnt.get(gk+"|"+r.linea)||0;
  if(totG>=3&&domV!==r.linea&&cv/totG<=0.25&&domC/totG>=0.6){ctx.nVerifLin++;a=add(a,"REVISAR","Línea "+r.linea+" poco común para este código y planta (normalmente "+domV+", en "+domC+" de "+totG+"). Confirma con la etiqueta; si está bien, libera");}}
 if(r.tipo&&r.planta!=="????"&&r.planta&&P.dPLTipos.has(r.planta+"|"+r.linea)){const pl=r.planta+"|"+r.linea;let tot=0,mis=0,domT="",domN=0;
  for(const t of lst(P.dPLTipos.get(pl))){const c=P.dPL.get(pl+"|"+t)||0;tot+=c;if(compat(t,r.tipo))mis+=c;else if(c>domN){domN=c;domT=t;}}
  if(tot-1>=MIN_LOTES_PL&&mis-1<=0&&domT)a=add(a,"REVISAR","La planta "+r.planta+" línea "+r.linea+" normalmente produce "+domT+" ("+domN+" lotes), no "+r.tipo+". Confirma con la etiqueta");}
 return a;}
/* ===================== WMS BY (ProcesarInventario) ===================== */
function lpnTxt(ws,r0,c0,rows,i,c){const v=rows[i][c];if(typeof v==="number"){const cell=ws&&ws[XLSX.utils.encode_cell({r:r0+i,c:c0+c})];if(cell&&cell.w)return String(cell.w).replace(/[\s,]/g,"");return String(Math.round(v));}return Tx(v);}
function leerCantidad(txt){txt=wsTrim(Tx(txt).replace(/[\r\n]/g," "));let u="CS";if(!txt)return{q:0,u};const p=txt.split(" ");const q=parseFloat(p[0].replace(/,/g,""));if(p.length>1)u=p[1];return{q:isNaN(q)?0:q,u};}
function analizarBY(rows){
 const ctx={hayMaster:SUP.mDesc.size>0,nNoMaster:0,noMaster:new Map(),loteCods:new Map(),lcCnt:new Map(),codTipo:new Map(),lotesVarios:new Map(),nLoteCod:0,nPlantaDif:0,nVerifPl:0,nVerifLin:0,nCPrev:0,sinNombre:new Map(),sug:new Map(),cDcnt:new Map(),cDlist:new Map(),cDtot:new Map(),descOrig:new Map(),dLC:new Map()};
 const R=[],dictLPN=new Map(),lpnFilas=new Map(),conteo=new Map(),recChep=new Map(),recs=new Map();
 for(let i=1;i<rows.length;i++){const row=rows[i];const lpn=trim(Tx(row.lpn));const itemRaw=Tx(row.item).replace(/\r/g,"");const lines=itemRaw.split("\n");const cod=trim(lines[0]||"");
  if(!lpn&&!cod)continue;
  const r={lpn,cod,desc:wsTrim(lines.slice(1).map(trim).join(" ")),fila:i+1};
  const cq=leerCantidad(row.qty);r.qty=cq.q;r.uni=cq.u;r.mfg=fechaDMY(row.mfg);
  const lotRaw=Tx(row.lote).replace(/\r/g,"");let lot="",extra="";
  if(lotRaw)for(const ln of lotRaw.split("\n")){const cl=limpiarLote(trim(ln));if(cl){if(cl.length===4&&!/^\d/.test(cl)&&/^\d{3}$/.test(cl.slice(1)))extra=cl;else if(!lot)lot=cl;}}
  r.lote=lot;r.plOrigen=extra;r.med=false;
  if(lot.length>0&&lot.length<10&&(SUP.codLC.has(cod)||tipoProd(r.desc)==="MEDICAMENTO"))r.med=true;
  if(r.med){r.planta="????";r.linea="????";}
  else if(lot.length>=8){r.planta=mid(lot,5,4);r.linea=lot.length>=10?mid(lot,9,2):"S/L";}
  else if(extra){r.planta=extra;r.linea="S/L";}
  else{r.planta="????";r.linea="????";}
  r.tipoO=tipoProd(r.desc);r.tipo=r.tipoO;
  if(SUP.mDesc.has(cod)){const tm=tipoProd(SUP.mDesc.get(cod));if(tm)r.tipo=tm;}
  if(r.tipo||!ctx.codTipo.has(cod))ctx.codTipo.set(cod,r.tipo);
  r.rec=textoRecibo(row.rec);r.recv=fechaDMY(row.recv);recs.set(r.rec,1);
  r.chep=itemRaw.toUpperCase().indexOf("CHEP")>=0;R.push(r);
  if(r.chep){inc(recChep,r.rec,r.qty);continue;}
  if(cod&&r.desc){const dk=Norm(r.desc);if(dk){contarGrupo(ctx.cDcnt,ctx.cDlist,ctx.cDtot,cod,dk);if(!ctx.descOrig.has(dk))ctx.descOrig.set(dk,r.desc);}}
  inc(dictLPN,lpn);lpnFilas.set(lpn,(lpnFilas.get(lpn)?lpnFilas.get(lpn)+", ":"")+(R.length+1));
  inc(conteo,cod+"|"+r.qty);
  if(lot&&cod){const cl=lot+"|"+cod;if(!ctx.dLC.has(cl))ctx.dLC.set(cl,r.tipo+"|"+r.planta+"|"+r.linea);inc(ctx.lcCnt,cl);aLista(ctx.loteCods,lot,cod);}}
 const n=R.length;if(!n)return null;
 const moda=new Map(),modaVal=new Map();
 for(const[k,cnt]of conteo){const p=k.split("|");if(!moda.has(p[0])){moda.set(p[0],cnt);modaVal.set(p[0],+p[1]);}else if(cnt>moda.get(p[0])){moda.set(p[0],cnt);modaVal.set(p[0],+p[1]);}}
 const lpnFac=new Map(),recPal=new Map();
 for(const r of R)if(!r.chep&&r.lpn){let fac=1;const mv=modaVal.get(r.cod);if(mv>0&&r.qty===2*mv)fac=2;const k=r.rec+"|"+r.lpn;if(fac>(lpnFac.get(k)||0))lpnFac.set(k,fac);}
 for(const[k,v]of lpnFac)inc(recPal,k.split("|")[0],v);
 const P=perfil(R,n,r=>r.chep);perfilTipos(P,ctx.dLC);
 const S={n,ok:0,doble:0,consultar:0,loteMal:0,nDup:0,nErrCod:0,nRevCod:0,total:0,lotesInv:new Map(),plantas:new Set(),lineas:new Set()};
 const out=[];
 for(const r of R){
  if(r.chep){const ch=recChep.get(r.rec)||0,pr=recPal.get(r.rec)||0;
   out.push({sto:"",lpn:r.lpn,cod:r.cod,desc:r.desc,qty:r.qty,uni:r.uni,lote:"",pl:"",plin:"CHEP",alert:ch===pr?"CHEP: cuadran con el total de tarimas con producto ("+pr+" de "+ch+")":"ERROR CHEP: no cuadran (CHEP "+ch+", tarimas con producto "+pr+"). Consultar cantidad en piso",fl:null,fm:null,dif:null,chep:true,rec:r.rec});continue;}
  const cod=r.cod,lot=r.lote,modo=modaVal.get(cod)||0;
  let lpnDup="",msgDup="";
  if((dictLPN.get(r.lpn)||0)>1){lpnDup="D";S.nDup++;msgDup="ERROR LPN DUPLICADA: aparece "+dictLPN.get(r.lpn)+" veces (renglones "+lpnFilas.get(r.lpn)+" de Destino). Verificar en piso";}
  let aq;if(r.qty===modo){aq="OK";S.ok++;}else if(r.qty===2*modo){aq="Doble pallet";S.doble++;}else{aq="Consultar cantidad";S.consultar++;}
  let errorLote="",info="",fl=null;
  if(!lot)errorLote="Sin lote. Revisa la etiqueta física y captúralo";
  else if(!r.med){const rv=validarLote(lot);fl=fechaDeLote(lot);const ep=r.mfg!=null?prefijoJul(r.mfg):"";
   if(ep&&lot.slice(0,4)!==ep)errorLote="El lote empieza con "+lot.slice(0,4)+", debería empezar con "+ep+" (fabricado "+fd(r.mfg)+"). Revisa la etiqueta física y corrige la captura";
   else if(rv!=="OK")errorLote=rv+". Revisa la etiqueta física y corrige la captura";
   if(!errorLote&&fl!=null&&r.recv!=null){
    if(fl>r.recv)errorLote="La fecha del lote ("+fd(fl)+") es posterior al recibo ("+fd(r.recv)+")";
    else if(difMeses(fl,r.recv)>MAX_MESES_LOTE)info=(info?info+" | ":"")+"REVISAR: Lote con más de "+MAX_MESES_LOTE+" meses al recibirse (lote "+fd(fl)+", recibido "+fd(r.recv)+"). Confirma con la etiqueta";}
   if(!ep)info=(info?info+" | ":"")+"REVISAR: Falta fecha de manufactura (columna M); no se pudo comparar el lote";}
  if(errorLote){S.loteMal++;const k=lot||"(Vacío)";if(!S.lotesInv.has(k))S.lotesInv.set(k,errorLote);}else{S.plantas.add(r.planta);S.lineas.add(r.linea);}
  let aCod=reglaMaster(r,ctx,false);
  const x=reglaLoteVariosCodigos(r,ctx);if(x)aCod=aCod?aCod+" | "+x:x;
  const y=reglaMismoCodDescDistinta(r,ctx);if(y)aCod=aCod?aCod+" | "+y:y;
  const cp=reglaCodigoPlanta(r,ctx,false);if(cp.a)aCod=aCod?aCod+" | "+cp.a:cp.a;
  const pri=reglaPlantaPri(r,ctx);
  const ci=reglaPlantaCasiIgual(r,P,ctx);if(ci.a)aCod=aCod?aCod+" | "+ci.a:ci.a;
  if(!ci.casi&&!cp.enCP&&!SUP.codPlantas.has(cod)&&r.planta!=="????"&&r.planta&&P.cPlist.has(cod)){const totG=P.cPtot.get(cod);let domV="",domC=0;
   for(const t of lst(P.cPlist.get(cod)))if((P.cPcnt.get(cod+"|"+t)||0)>domC){domC=P.cPcnt.get(cod+"|"+t);domV=t;}
   const cv=P.cPcnt.get(cod+"|"+r.planta)||0;
   if(totG>=3&&domV!==r.planta&&cv/totG<=0.25&&domC/totG>=0.6){ctx.nVerifPl++;aCod=add(aCod,"REVISAR","Planta "+r.planta+" poco común para este código (normalmente "+domV+", en "+domC+" de "+totG+"). Confirma con la etiqueta; si está bien, libera");}}
  const lt=reglaLineaYTipo(r,P,cp.enCP,ctx);if(lt)aCod=aCod?aCod+" | "+lt:lt;
  if(info)aCod=aCod?aCod+" | "+info:info;
  if(pri||aCod.indexOf("ERROR")>=0)S.nErrCod++;else if(aCod.indexOf("REVISAR")>=0)S.nRevCod++;
  let al=msgDup;
  const J=t=>{if(t)al=al?al+" | "+t:t;};
  J(pri);if(errorLote)J("ERROR LOTE: "+errorLote);
  if(aq==="Consultar cantidad")J("REVISAR: Cantidad distinta a la habitual (habitual "+modo+"). Cuenta cajas en piso");
  else if(aq==="Doble pallet")J("INFO: Doble pallet ("+r.qty+" = 2 × "+modo+", cuenta como 2 CHEP)");
  J(aCod);if(!r.plOrigen)J("REVISAR: Falta planta de origen (C828, C108...) en la celda del lote");
  out.push({sto:"",lpn:r.lpn,cod,desc:r.desc,qty:r.qty,uni:r.uni,lote:lot,pl:r.plOrigen,plin:r.planta==="????"?"????":r.planta+"-"+r.linea,alert:al||"OK",fl,fm:r.mfg,dif:(fl!=null&&r.mfg!=null)?Math.round((fl-r.mfg)/DAY):null,rec:r.rec,aq,lpnDup});
  S.total+=r.qty;}
 let chOk=0,chMal=0;const chepRows=[];
 for(const k of recs.keys()){const ch=recChep.get(k)||0,pr=recPal.get(k)||0;if(ch===pr)chOk++;else chMal++;chepRows.push([k,ch,pr,ch===pr?"Cuadran":ch===0?"Sin línea CHEP. Consultar en piso":"No cuadran. Consultar cantidad en piso"]);}
 return{kind:"by",rows:out,S,ctx,lpnUnicas:dictLPN.size,chepRows,chOk,chMal};}
/* ===================== WMS PrIME (ProcesarPrIME) ===================== */
const ALM_NAC="|C108|C097|",ALM_IMP="|B777|B775|",ALM_CRYD="|B775|C097|",IMP_B775=" TIDE PODS UNSTOPABLES ";
const grupoAlm=a=>!a?"":ALM_NAC.indexOf("|"+a+"|")>=0?"Nacional":ALM_IMP.indexOf("|"+a+"|")>=0?"Importado":"";
const normEst=s=>{s=String(s).replace(/ /g,"").toUpperCase();return s.slice(0,7)==="QUALITY"?"QUALITYINSPECTION":s.slice(0,7)==="UNRESTR"?"UNRESTRICTED":s.slice(0,5)==="BLOCK"?"BLOCKED":s;};
function palabraImp(desc){for(const p of Norm(desc).split(" "))if(p&&IMP_B775.indexOf(" "+p+" ")>=0)return p;return "";}
function codigoParecido(cod,desc){for(const[k,v]of SUP.mDesc){if(k.length===cod.length&&unDigito(cod,k)&&desc&&similitud(desc,v)>=0.6)return k;}return "";}
function analizarPrIME(rows,hdrRow,cols,ws,r0,c0){
 const ctx={hayMaster:SUP.mDesc.size>0,nNoMaster:0,noMaster:new Map(),loteCods:new Map(),lcCnt:new Map(),codTipo:new Map(),lotesVarios:new Map(),nLoteCod:0,nPlantaDif:0,nVerifPl:0,nVerifLin:0,nCPrev:0,sinNombre:new Map(),sug:new Map(),cDcnt:new Map(),cDlist:new Map(),cDtot:new Map(),descOrig:new Map(),dLC:new Map(),revM:new Map()};
 for(const[k,v]of SUP.mDesc){const dk=Norm(v);if(dk){if(!ctx.revM.has(dk))ctx.revM.set(dk,k);else if(ctx.revM.get(dk)!==k)ctx.revM.set(dk,"*");}}
 const R=[],dictLPN=new Map(),DC={cnt:new Map(),list:new Map(),tot:new Map()},XL={cnt:new Map(),list:new Map(),tot:new Map()},V={cnt:new Map(),list:new Map(),tot:new Map()},CA={cnt:new Map(),list:new Map(),tot:new Map()},lAcnt=new Map();
 for(let i=hdrRow+1;i<rows.length;i++){const row=rows[i];const cod=trim(Tx(row[cols.item]));
  const lpn=cols.lpn>=0?String(lpnTxt(ws,r0,c0,rows,i,cols.lpn)).replace(/[  ]/g,""):"";
  const lpnF=(/^\d+$/.test(lpn)&&lpn.length<20)?lpn.padStart(20,"0"):lpn;
  if(!lpnF&&!cod)continue;
  const r={lpn:lpnF,cod,fila:i+1};
  r.desc=cols.desc>=0?wsTrim(Tx(row[cols.desc])):"";r.plOrigen=cols.cli>=0?limpiarLote(Tx(row[cols.cli])):"";
  r.qty=(cols.qty>=0&&typeof row[cols.qty]==="number")?row[cols.qty]:(cols.qty>=0&&row[cols.qty]!==""&&!isNaN(+row[cols.qty])?+row[cols.qty]:0);
  r.mfg=cols.mfg>=0?fechaUS(row[cols.mfg]):null;r.recv=cols.recv>=0?fechaUS(row[cols.recv]):null;r.exp=cols.exp>=0?fechaUS(row[cols.exp]):null;
  r.stat=cols.stat>=0?wsTrim(Tx(row[cols.stat])):"";
  const lot=limpiarLote(Tx(row[cols.lot]));r.lote=lot;r.med=false;
  if(lot.length>0&&lot.length<10&&(SUP.codLC.has(cod)||tipoProd(r.desc)==="MEDICAMENTO"))r.med=true;
  if(r.med){r.planta="????";r.linea="????";}else if(lot.length>=8){r.planta=mid(lot,5,4);r.linea=lot.length>=10?mid(lot,9,2):"S/L";}else{r.planta="????";r.linea="????";}
  r.tipoO=tipoProd(r.desc);r.tipo=r.tipoO;if(SUP.mDesc.has(cod)){const tm=tipoProd(SUP.mDesc.get(cod));if(tm)r.tipo=tm;}
  if(r.tipo||!ctx.codTipo.has(cod))ctx.codTipo.set(cod,r.tipo);
  R.push(r);
  if(cod&&r.desc){const dk=Norm(r.desc);if(dk)contarGrupo(DC.cnt,DC.list,DC.tot,dk,cod);}
  if(lot){if(cod)contarGrupo(XL.cnt,XL.list,XL.tot,"C:"+cod,lot);if(r.desc)contarGrupo(XL.cnt,XL.list,XL.tot,"D:"+Norm(r.desc),lot);}
  if(cod&&r.desc){const dk=Norm(r.desc);if(dk){contarGrupo(ctx.cDcnt,ctx.cDlist,ctx.cDtot,cod,dk);if(!ctx.descOrig.has(dk))ctx.descOrig.set(dk,r.desc);}}
  if(r.lpn)inc(dictLPN,r.lpn);
  if(lot&&cod){const cl=lot+"|"+cod;if(!ctx.dLC.has(cl))ctx.dLC.set(cl,r.tipo+"|"+r.planta+"|"+r.linea);inc(ctx.lcCnt,cl);aLista(ctx.loteCods,lot,cod);}
  if(cod&&r.plOrigen){contarGrupo(CA.cnt,CA.list,CA.tot,cod,r.plOrigen);inc(lAcnt,lot+"|"+cod+"|"+r.plOrigen);}
  if(r.mfg!=null&&r.exp!=null&&cod&&r.exp>r.mfg)contarGrupo(V.cnt,V.list,V.tot,cod,String(Math.round((r.exp-r.mfg)/DAY)));}
 const n=R.length;if(!n)return null;
 const P=perfil(R,n);perfilTipos(P,ctx.dLC);
 const S={n,loteMal:0,nDup:0,nCaducado:0,nCadError:0,nVidaBaja:0,nErrCod:0,nRevCod:0,total:0,lotesInv:new Map(),plantas:new Set(),lineas:new Set(),nEst:0,nAlmErr:0,nAlmRev:0,nSinPlOrigen:0};
 const casiCod=new Map(),out=[];
 for(const r of R){const cod=r.cod,lot=r.lote;let msgDup="";
  if(!r.lpn){msgDup="ERROR LPN: Renglón sin LPN (Load Number). Verificar en piso";S.nDup++;}
  let errorLote="",info="",fl=null;
  if(!lot)errorLote="Sin lote. Revisa la etiqueta física y captúralo";
  else if(!r.med){const rv=validarLote(lot);fl=fechaDeLote(lot);const ep=r.mfg!=null?prefijoJul(r.mfg):"";
   if(ep&&lot.slice(0,4)!==ep)errorLote="El lote empieza con "+lot.slice(0,4)+", debería empezar con "+ep+" (fabricado "+fd(r.mfg)+"). Revisa la etiqueta física y corrige la captura";
   else if(rv!=="OK")errorLote=rv+". Revisa la etiqueta física y corrige la captura";
   if(!errorLote){const fv=formatoLote(lot);if(fv.startsWith("ERROR:"))errorLote=fv.slice(7);else if(fv.startsWith("REVISAR:"))info=add(info,"REVISAR",fv.slice(9));}
   if(!errorLote&&fl!=null&&r.recv!=null){
    if(fl>r.recv)errorLote="La fecha del lote ("+fd(fl)+") es posterior al recibo ("+fd(r.recv)+")";
    else if(difMeses(fl,r.recv)>MAX_MESES_LOTE)info=add(info,"REVISAR","Lote con más de "+MAX_MESES_LOTE+" meses al recibirse (lote "+fd(fl)+", recibido "+fd(r.recv)+"). Confirma con la etiqueta");}
   if(!ep)info=add(info,"REVISAR","Falta fecha de manufactura (Manufactured Date); no se pudo comparar el lote");}
  if(errorLote){S.loteMal++;const k=lot||"(Vacío)";if(!S.lotesInv.has(k))S.lotesInv.set(k,errorLote);}else{S.plantas.add(r.planta);S.lineas.add(r.linea);}
  let aCod=reglaMaster(r,ctx,true);
  const J=t=>{if(t)aCod=aCod?aCod+" | "+t:t;};
  J(reglaLoteVariosCodigos(r,ctx));J(reglaMismoCodDescDistinta(r,ctx));
  const pri=reglaPlantaPri(r,ctx);
  const cp=reglaCodigoPlanta(r,ctx,true);J(cp.a);let flagAlm=cp.flagAlm;const enCP=cp.enCP;
  if(SUP.plCat.size>0&&!enCP&&r.planta!=="????"&&r.planta&&!SUP.plCat.has(r.planta)){let sug="";for(const t of SUP.plCat.keys())if(t.length===r.planta.length&&unDigito(t,r.planta)){sug=t;break;}
   aCod=add(aCod,"REVISAR",sug?"La planta del lote "+r.planta+" no está registrada en CODIGOPLANTA. Posible error de captura (¿"+sug+"?); confirma con la etiqueta":"La planta del lote "+r.planta+" no está registrada en CODIGOPLANTA. Confirma con la etiqueta; si es correcta, agrégala al catálogo");}
  const ci=reglaPlantaCasiIgual(r,P,ctx);J(ci.a);
  /* misma descripción, distinto código */
  let flagCod=false;
  if(cod&&r.desc){const dk=Norm(r.desc);if(DC.list.has(dk)){const otros=lst(DC.list.get(dk));if(otros.length>=2){const cv=DC.cnt.get(dk+"|"+cod)||0;let domV="",domC=0;
    for(const oc of otros)if(oc!==cod&&(DC.cnt.get(dk+"|"+oc)||0)>domC){domC=DC.cnt.get(dk+"|"+oc);domV=oc;}
    if(domC===cv&&SUP.mDesc.has(cod)&&!SUP.mDesc.has(domV))domV="";
    if(domC>=cv&&domV){flagCod=true;aCod=add(aCod,"ERROR CÓDIGO","La misma descripción viene con el código "+domV+" en "+domC+" renglón(es); este trae "+cod+(unDigito(cod,domV)?" (difiere en un dígito, posible error de captura)":" (posible error de captura)")+". Verifica en piso");}}}}
  if(!flagCod&&ctx.hayMaster&&cod&&!SUP.mDesc.has(cod)){if(!casiCod.has(cod))casiCod.set(cod,codigoParecido(cod,r.desc));
   if(casiCod.get(cod))aCod=add(aCod,"ERROR CÓDIGO","El código "+cod+" no está en la master y difiere en un dígito de "+casiCod.get(cod)+" ("+SUP.mDesc.get(casiCod.get(cod))+"), que sí está. Posible error de captura; verifica en piso");}
  if(/[^0-9]/.test(cod)){aCod=!/[^0-9]/.test(cod.replace(/O/g,"0").replace(/I/g,"1"))?add(aCod,"ERROR CÓDIGO","El código "+cod+" tiene una letra O o I donde van números (¿0 o 1?). Corrige la captura"):add(aCod,"REVISAR","El código "+cod+" tiene caracteres que no son números. Confirma con la etiqueta");}
  if(ctx.hayMaster&&cod&&!flagCod&&!SUP.mDesc.has(cod)&&casiCod.has(cod)&&casiCod.get(cod)==="")aCod=add(aCod,"INFO","Código no está en la master. Darlo de alta (no requiere acción en piso)");
  /* lote casi igual */
  if(lot){let hecho=false;
   for(const pk of["C:"+cod,"D:"+Norm(r.desc)]){if(hecho||!XL.list.has(pk))continue;const cv=XL.cnt.get(pk+"|"+lot)||0;
    for(const l2 of lst(XL.list.get(pk))){if(l2!==lot&&l2.length===lot.length&&unDigito(l2,lot)){const pos=posDif(lot,l2),c1=lot[pos-1],c2=l2[pos-1];
     if((c1==="O"&&c2==="0")||(c1==="I"&&c2==="1")){aCod=add(aCod,"ERROR LOTE","El lote "+lot+" tiene la letra "+c1+" donde el lote "+l2+" del mismo producto tiene "+c2+" (¿letra "+c1+" en lugar de "+(c2==="0"?"cero":"uno")+"?). Corrige la captura");hecho=true;break;}
     else if((c1==="0"&&c2==="O")||(c1==="1"&&c2==="I")){}
     else if(pos>=5&&pos<=8){}
     else if((XL.cnt.get(pk+"|"+l2)||0)>=cv){aCod=add(aCod,"REVISAR","El lote "+lot+" difiere en un solo carácter (posición "+pos+") del lote "+l2+" del mismo producto. Posible error de captura; confirma con la etiqueta");hecho=true;break;}}}}
   if(!hecho&&lot.length===10&&XL.list.has("C:"+cod)){for(const l2 of lst(XL.list.get("C:"+cod))){if(l2.length===10&&mid(l2,5)!==mid(lot,5)&&unDigito(mid(lot,5),mid(l2,5))){const a5=mid(lot,5),b5=mid(l2,5),pos=posDif(a5,b5),c1=a5[pos-1],c2=b5[pos-1];
     if((c1==="O"||c1==="I")&&/\d/.test(c2)){aCod=add(aCod,"ERROR LOTE","La planta-línea del lote "+lot+" ("+a5+") tiene la letra "+c1+" donde otro renglón del mismo código tiene "+c2+" (lote "+l2+"). Corrige la captura");break;}}}}}
  /* planta por mayoría (respaldo, desde 2 renglones) */
  if(!ci.casi&&!enCP&&!SUP.codPlantas.has(cod)&&r.planta!=="????"&&r.planta&&P.cPlist.has(cod)){const totG=P.cPtot.get(cod);let domV="",domC=0;
   for(const t of lst(P.cPlist.get(cod)))if(t!==r.planta&&(P.cPcnt.get(cod+"|"+t)||0)>domC){domC=P.cPcnt.get(cod+"|"+t);domV=t;}
   const cv=P.cPcnt.get(cod+"|"+r.planta)||0;
   if(domV&&domC>=cv){ctx.nVerifPl++;aCod=add(aCod,"REVISAR","Planta "+r.planta+" poco común para este código: otros renglones traen "+domV+" ("+domC+" de "+totG+"). Confirma con la etiqueta; si está bien, libera");}}
  J(reglaLineaYTipo(r,P,enCP,ctx));
  /* almacén CRyD */
  if(r.plOrigen){if(ALM_CRYD.indexOf("|"+r.plOrigen+"|")<0){flagAlm=true;aCod=add(aCod,"ERROR ALMACÉN","El almacén "+r.plOrigen+" no pertenece a CRyD (solo B775 y C097). Verifica la planta de origen");}
   else if(!SUP.codAlm.has(cod)){const kw=palabraImp(r.desc);if(kw&&r.plOrigen!=="B775"){flagAlm=true;aCod=add(aCod,"ERROR ALMACÉN","Producto "+kw+" siempre llega por B775; este renglón dice "+r.plOrigen+". Verifica la planta de origen");}}}
  let dk=" "+Norm(r.desc)+" ";if(SUP.mDesc.has(cod))dk+=Norm(SUP.mDesc.get(cod))+" ";let kw2="";
  if(SUP.codAlm.has(cod)){}else if(dk.indexOf(" TAMPAX ")>=0)kw2="Tampax";else if(dk.indexOf(" CLEARBLUE ")>=0)kw2="Clearblue";
  if(kw2)aCod=add(aCod,"INFO","Validar en PrIME que "+(r.desc||kw2+" "+cod)+" pertenece a "+(r.plOrigen||"(sin planta)"));
  /* estatus según master */
  let stM="";if(r.plOrigen&&SUP.statM.has(r.plOrigen+"|"+cod))stM=SUP.statM.get(r.plOrigen+"|"+cod);
  if(SUP.statM.size>0&&!flagAlm&&cod&&r.plOrigen&&SUP.mDesc.has(cod)){
   if(!SUP.plM.has(r.plOrigen))aCod=add(aCod,"REVISAR","El almacén "+r.plOrigen+" no está en la master (solo "+[...SUP.plM.keys()].join(", ")+"). Confirma la planta de origen");
   else if(!stM)aCod=add(aCod,"ERROR ALMACÉN","El código "+cod+" no está dado de alta en el almacén "+r.plOrigen+" en la master. Verifica la planta de origen");
   else if(r.stat&&normEst(r.stat)!==normEst(stM)){S.nEst++;aCod=normEst(r.stat)==="UNRESTRICTED"?add(aCod,"ERROR ESTATUS","Está como "+r.stat+" pero en la master este código se recibe como "+stM+" ("+r.plOrigen+"). Cambia el estatus antes de liberar"):add(aCod,"REVISAR","Estatus "+r.stat+" distinto al de la master ("+stM+", "+r.plOrigen+"). Confirma con Calidad");}}
  /* caducidad */
  let aCad="",vida=null;
  if(r.exp!=null){
   if(r.mfg!=null&&r.exp<=r.mfg){aCad=add(aCad,"ERROR CADUCIDAD","La caducidad ("+fd(r.exp)+") es igual o anterior a la fabricación ("+fd(r.mfg)+"). Revisa la etiqueta y corrige la captura");S.nCadError++;}
   if(!aCad){if(r.exp<TODAY){aCad=add(aCad,"ERROR CADUCIDAD","Producto caducado (venció el "+fd(r.exp)+"). Separa la tarima y avisa a Calidad");S.nCaducado++;}
    else if(r.recv!=null&&r.mfg!=null){if(r.exp<=r.recv){aCad=add(aCad,"ERROR CADUCIDAD","Se recibió caducado (vence "+fd(r.exp)+", recibido "+fd(r.recv)+"). Separa la tarima y avisa a Calidad");S.nCaducado++;}
     else{vida=(r.exp-r.recv)/(r.exp-r.mfg);if(vida>1)vida=1;if(vida<MIN_VIDA_PCT){aCad=add(aCad,"REVISAR","Vida útil baja al recibir ("+Math.round(vida*100)+"%, vence "+fd(r.exp)+"). Confirma con Calidad");S.nVidaBaja++;}}}}
   if(!aCad&&r.mfg!=null&&V.list.has(cod)){const totG=V.tot.get(cod);let domV="",domC=0;for(const t of lst(V.list.get(cod)))if((V.cnt.get(cod+"|"+t)||0)>domC){domC=V.cnt.get(cod+"|"+t);domV=t;}
    const vt=Math.round((r.exp-r.mfg)/DAY),vh=+domV;if(totG>=3&&domC/totG>=0.6&&Math.abs(vt-vh)>TOL_VIDA_DIAS)aCad=add(aCad,"REVISAR","Vida útil de "+vt+" días; este código normalmente tiene "+vh+" ("+domC+" de "+totG+"). Confirma la caducidad con la etiqueta");}}
  else if(cols.exp>=0)aCad=add(aCad,"REVISAR","Sin fecha de caducidad (Expiration Date)");
  if(info)aCod=aCod?aCod+" | "+info:info;
  if(pri||aCod.indexOf("ERROR")>=0)S.nErrCod++;else if(aCod.indexOf("REVISAR")>=0)S.nRevCod++;
  let al=msgDup;const JJ=t=>{if(t)al=al?al+" | "+t:t;};
  JJ(pri);if(errorLote)JJ("ERROR LOTE: "+errorLote);JJ(aCad);JJ(aCod);
  if(!r.plOrigen){S.nSinPlOrigen++;JJ("REVISAR: Falta planta de origen (Item Client ID)");}
  const alm=r.plOrigen;
  if(alm&&cod&&CA.list.has(cod)){let marcar=false,domA="",domAc=0;
   for(const t of lst(CA.list.get(cod)))if(t!==alm){if((CA.cnt.get(cod+"|"+t)||0)>=(CA.cnt.get(cod+"|"+alm)||0))marcar=true;if((CA.cnt.get(cod+"|"+t)||0)>domAc){domAc=CA.cnt.get(cod+"|"+t);domA=t;}}
   if(marcar){const ga=grupoAlm(alm),gb=grupoAlm(domA);let m="El código "+cod+" viene de "+domA+(gb?" ("+gb+")":"")+" en "+domAc+" renglón(es)";
    if(lAcnt.has(lot+"|"+cod+"|"+domA))m+=", incluso del mismo lote "+lot;
    m+="; este dice "+alm+(ga?" ("+ga+")":"")+". Posible planta mal capturada; verifica en piso";
    if(ga&&gb&&ga!==gb){JJ("ERROR ALMACÉN: "+m);S.nAlmErr++;}else{JJ("REVISAR: "+m);S.nAlmRev++;}}}
  out.push({lpn:r.lpn,cod,desc:r.desc,qty:r.qty,lote:lot,pl:r.plOrigen,plin:r.planta==="????"?"????":r.planta+"-"+r.linea,alert:al?ordenarAlertas(al):"OK",fl,fm:r.mfg,dif:(fl!=null&&r.mfg!=null)?Math.round((fl-r.mfg)/DAY):null,recv:r.recv,exp:r.exp,vida,stat:r.stat,statM:stM});
  S.total+=r.qty;}
 return{kind:"prime",rows:out,S,ctx,lpnUnicas:dictLPN.size};}
/* ===================== datos de ejemplo (ficticios) ===================== */
const julD=t=>String(yr(t)%10)+pad(Math.round((t-D(yr(t),1,1))/DAY)+1,3);
const SB=[["80910011","SH PANTENE DEMO 400ML",40,"4357","35"],["80910027","AC PANTENE DEMO 400ML",40,"4357","35"],["80910035","JABON ZEST DEMO 3PZ",30,"4412","21"],["80910043","SH HS DEMO MENTHOL 375ML",30,"D981","35"],["80920018","ARIEL DEMO POLVO 1KG",60,"4412","11"],["80920026","DOWNY DEMO SUAVIZANTE 800ML",50,"4412","11"],["80930012","ALWAYS DEMO TOALLAS 10PZ",80,"4357","41"]];
const mfOf=i=>TODAY-90*DAY-i*4*DAY;
function sampleBY(){const rv=TODAY-30*DAY;const rows=[["LPN","Item","Cantidad","","","","Lote","","","","","Received","Manufactura","","Receipt confirmation"]];let k=1;
 const push=(c,d,q,lote,pl,mfg,lpn)=>rows.push([lpn||pad(k++,20),c+"\n"+d,q+" CS","","","",lote+(pl?"\n"+pl:""),"","","","",fd(rv)+" 09:00",fd(mfg)+" 08:00","","STO-DEMO-1"]);
 const L=(i,p,l)=>julD(mfOf(i))+p+l;
 SB.forEach((p,i)=>{for(let j=0;j<3;j++)push(p[0],p[1],p[2],L(i,p[3],p[4]),"C828",mfOf(i));});
 push("80910011","SH PANTENE DEMO 400ML",80,L(0,"4357","35"),"C828",mfOf(0));              /* doble pallet */
 push("80910011","SH PANTENE DEMO 400ML",33,L(0,"4357","35"),"C828",mfOf(0));              /* cantidad distinta */
 push("80910027","AC PANTENE DEMO 400ML",40,julD(mfOf(0)-9*DAY)+"435735","C828",mfOf(1));  /* lote vs manufactura */
 push("80920018","ARIEL DEMO POLVO 1KG",60,L(4,"4412","1O"),"C828",mfOf(4));               /* línea con letra O */
 push("80920026","DOWNY DEMO SUAVIZANTE 800ML",50,L(5,"4421","11"),"C828",mfOf(5));       /* planta no registrada */
 push("80930012","ALWAYS DEMO TOALLAS 10PZ",80,L(6,"4357","41"),"",mfOf(6));               /* falta planta origen */
 push("80910099","SH FICTICIO NUEVO 200ML",20,julD(mfOf(2)-20*DAY)+"435735","C828",mfOf(2)-20*DAY); /* fuera de master */
 push("80910035","JABON ZEST DEMO 3PZ",30,L(2,"4412","21"),"C828",mfOf(2),"00000000000000000007");
 push("80910043","SH HS DEMO MENTHOL 375ML",30,L(3,"D981","35"),"C828",mfOf(3),"00000000000000000007"); /* LPN duplicada */
 push("80940016","VICKS DEMO VAPORUB 50G",24,"DM4120A1","C828",mfOf(0));                  /* medicamento OK */
 push("80940016","VICKS DEMO VAPORUB 50G",24,"DM4120A7","C828",mfOf(0));                  /* lote no registrado */
 rows.push([pad(9001,20),"CHEP\nTARIMA CHEP","2 CS","","","","","","","","",fd(rv)+" 09:00","","","STO-DEMO-1"]);
 return rows;}
function samplePrIME(){const H=["Item Client ID","Item Number","Item Description","Unit Quantity","Lot Number","Load Number","Manufactured Date","Expiration Date","Received Date","Inventory Status"];
 const us=t=>{const d=new Date(t);return (d.getUTCMonth()+1)+"/"+d.getUTCDate()+"/"+d.getUTCFullYear()+" 12:00:00 AM";};
 const rv=TODAY-30*DAY,rows=[H];let k=1;
 const P=(alm,c,d,q,lote,mfg,exp,st,lpn)=>rows.push([alm,c,d,q,lote,lpn===undefined?pad(k++,20):lpn,us(mfg),us(exp),us(rv),st||"Unrestricted"]);
 const ex=i=>mfOf(i)+900*DAY,L=(i,p,l)=>julD(mfOf(i))+p+l;
 SB.forEach((p,i)=>{for(let j=0;j<3;j++)P("C097",p[0],p[1],p[2],L(i,p[3],p[4]),mfOf(i),ex(i),p[0]==="80910043"?"Quality Inspection":"Unrestricted");});
 P("C097","80910011","SH PANTENE DEMO 400ML",40,L(0,"4357","35"),mfOf(0),rv-5*DAY);                 /* se recibió caducado */
 P("C097","80910011","SH PANTENE DEMO 400ML",40,L(0,"4357","35"),mfOf(0),mfOf(0)-10*DAY);         /* caducidad < fabricación */
 P("C097","80920026","DOWNY DEMO SUAVIZANTE 800ML",50,L(5,"4412","11"),mfOf(5),TODAY+5*DAY);   /* vida útil baja */
 P("C097","80910043","SH HS DEMO MENTHOL 375ML",30,L(3,"D981","35"),mfOf(3),ex(3),"Unrestricted"); /* master: Quality Inspection */
 P("C108","80920034","SALVO DEMO LAVATRASTES 500ML",30,julD(mfOf(3))+"441212",mfOf(3),ex(3));       /* almacén no CRyD */
 P("B775","80920018","ARIEL DEMO POLVO 1KG",60,L(4,"4412","11"),mfOf(4),ex(4));                    /* almacén distinto */
 P("C097","80930020","PAMPERS DEMO PANAL G 30PZ",30,julD(mfOf(6)-8*DAY)+"43574O",mfOf(6)-8*DAY,ex(6)); /* línea con letra O */
 P("C097","80910051","SH HS DEMO MENTHOL 375ML",30,julD(mfOf(3)-6*DAY)+"D98135",mfOf(3)-6*DAY,ex(3)); /* descripción vs código */
 P("C097","80910099","SH FICTICIO NUEVO 200ML",20,julD(mfOf(1)-12*DAY)+"435735",mfOf(1)-12*DAY,ex(1)); /* fuera de master */
 P("C097","80910011","SH PANTENE DEMO 400ML",40,L(0,"4357","35"),mfOf(0),ex(0),"Unrestricted","");   /* sin LPN */
 return rows;}
/* ===================== UI ===================== */
const W={tool:"by",res:null,filter:"all",busy:false,file:"",sup:"demo"};
const TX={es:{title:"WMS · Analizar lotes",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"Reporte de recibo (columnas A, B, C, G, L, M, O).",primeD:"Reporte de inventario PrIME (columnas por encabezado).",file:"Subir archivo Excel",sample:"Usar datos de ejemplo",dl:"Descargar ejemplo",sup:"Datos de apoyo (Master Data, Plantas, CodigoPlanta)",supD:"Opcional: sube un Excel con las hojas MasterData, Plantas y CodigoPlanta. Por defecto se usan datos ficticios de demostración.",supUp:"Subir datos de apoyo",supDemo:"Usar datos ficticios",supNow:"En uso",all:"Todo",exp:"Exportar resultado",none:"Sin resultados.",note:"Todo se procesa en tu dispositivo. Los mensajes de alerta se muestran en español, igual que en el macro original. Datos de demostración ficticios.",rows:"Renglones",lpn:"LPN únicas",total:"Total",bad:"No se pudo analizar el archivo.",hdr:"No se encontraron los encabezados de PrIME (Item Number, Lot Number, Load Number).",sheet:"Resultado",sum:"Resumen",filter:"Filtrar",ok:"OK",readyBy:"Listo para analizar",run:"Analizar"},
en:{title:"WMS · Lot analyzer",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"Receiving report (columns A, B, C, G, L, M, O).",primeD:"PrIME inventory report (columns by header).",file:"Upload Excel file",sample:"Use sample data",dl:"Download sample",sup:"Support data (Master Data, Plants, CodigoPlanta)",supD:"Optional: upload an Excel with the sheets MasterData, Plantas and CodigoPlanta. Fictitious demo data is used by default.",supUp:"Upload support data",supDemo:"Use fictitious data",supNow:"In use",all:"All",exp:"Export result",none:"No results.",note:"Everything is processed on your device. Alert messages are shown in Spanish, like the original macro. Fictitious demo data.",rows:"Rows",lpn:"Unique LPNs",total:"Total",bad:"The file could not be analyzed.",hdr:"PrIME headers not found (Item Number, Lot Number, Load Number).",sheet:"Result",sum:"Summary",filter:"Filter",ok:"OK",readyBy:"Ready to analyze",run:"Analyze"},
de:{title:"WMS · Chargenanalyse",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"Wareneingangsbericht (Spalten A, B, C, G, L, M, O).",primeD:"PrIME-Bestandsbericht (Spalten nach Überschrift).",file:"Excel-Datei hochladen",sample:"Beispieldaten verwenden",dl:"Beispiel herunterladen",sup:"Stützdaten (Master Data, Werke, CodigoPlanta)",supD:"Optional: Excel mit den Blättern MasterData, Plantas und CodigoPlanta hochladen. Standardmäßig werden fiktive Demodaten genutzt.",supUp:"Stützdaten hochladen",supDemo:"Fiktive Daten nutzen",supNow:"Aktiv",all:"Alle",exp:"Ergebnis exportieren",none:"Keine Ergebnisse.",note:"Alles wird auf deinem Gerät verarbeitet. Warnmeldungen erscheinen wie im Original-Makro auf Spanisch. Fiktive Demodaten.",rows:"Zeilen",lpn:"Eindeutige LPN",total:"Gesamt",bad:"Die Datei konnte nicht analysiert werden.",hdr:"PrIME-Überschriften nicht gefunden (Item Number, Lot Number, Load Number).",sheet:"Ergebnis",sum:"Zusammenfassung",filter:"Filter",ok:"OK",readyBy:"Bereit",run:"Analysieren"},
pt:{title:"WMS · Analisar lotes",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"Relatório de recebimento (colunas A, B, C, G, L, M, O).",primeD:"Relatório de inventário PrIME (colunas por cabeçalho).",file:"Enviar arquivo Excel",sample:"Usar dados de exemplo",dl:"Baixar exemplo",sup:"Dados de apoio (Master Data, Plantas, CodigoPlanta)",supD:"Opcional: envie um Excel com as abas MasterData, Plantas e CodigoPlanta. Por padrão usam-se dados fictícios de demonstração.",supUp:"Enviar dados de apoio",supDemo:"Usar dados fictícios",supNow:"Em uso",all:"Tudo",exp:"Exportar resultado",none:"Sem resultados.",note:"Tudo é processado no seu dispositivo. As mensagens de alerta aparecem em espanhol, como no macro original. Dados fictícios de demonstração.",rows:"Linhas",lpn:"LPN únicas",total:"Total",bad:"Não foi possível analisar o arquivo.",hdr:"Cabeçalhos do PrIME não encontrados (Item Number, Lot Number, Load Number).",sheet:"Resultado",sum:"Resumo",filter:"Filtrar",ok:"OK",readyBy:"Pronto",run:"Analisar"},
fr:{title:"WMS · Analyse des lots",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"Rapport de réception (colonnes A, B, C, G, L, M, O).",primeD:"Rapport d'inventaire PrIME (colonnes par en-tête).",file:"Importer un fichier Excel",sample:"Utiliser des données d'exemple",dl:"Télécharger l'exemple",sup:"Données d'appui (Master Data, Usines, CodigoPlanta)",supD:"Facultatif : importez un Excel avec les feuilles MasterData, Plantas et CodigoPlanta. Par défaut, des données fictives de démonstration sont utilisées.",supUp:"Importer les données d'appui",supDemo:"Utiliser les données fictives",supNow:"Utilisées",all:"Tout",exp:"Exporter le résultat",none:"Aucun résultat.",note:"Tout est traité sur votre appareil. Les messages d'alerte sont en espagnol, comme dans la macro d'origine. Données de démonstration fictives.",rows:"Lignes",lpn:"LPN uniques",total:"Total",bad:"Le fichier n'a pas pu être analysé.",hdr:"En-têtes PrIME introuvables (Item Number, Lot Number, Load Number).",sheet:"Résultat",sum:"Résumé",filter:"Filtrer",ok:"OK",readyBy:"Prêt",run:"Analyser"},
zh:{title:"WMS · 批次分析",by:"WMS BY Analizar lotes",prime:"WMS PrIME Analizar lotes",byD:"收货报表(A、B、C、G、L、M、O 列)。",primeD:"PrIME 库存报表(按表头识别列)。",file:"上传 Excel 文件",sample:"使用示例数据",dl:"下载示例",sup:"辅助数据(Master Data、工厂、CodigoPlanta)",supD:"可选:上传含 MasterData、Plantas、CodigoPlanta 工作表的 Excel。默认使用虚构的演示数据。",supUp:"上传辅助数据",supDemo:"使用虚构数据",supNow:"使用中",all:"全部",exp:"导出结果",none:"无结果。",note:"所有处理均在你的设备上完成。警报信息与原始宏一样以西班牙语显示。演示数据为虚构。",rows:"行数",lpn:"唯一 LPN",total:"合计",bad:"无法分析该文件。",hdr:"未找到 PrIME 表头(Item Number、Lot Number、Load Number)。",sheet:"结果",sum:"摘要",filter:"筛选",ok:"OK",readyBy:"就绪",run:"分析"}};
const T=()=>TX[LANG]||TX.en;
const lvl=a=>a==="OK"||a.startsWith("CHEP: cuadran")?"ok":/ERROR/.test(a)?"er":/REVISAR/.test(a)?"rv":"in";
function sumCards(R){const S=R.S,t=T();const c=[[t.rows,S.n],[t.lpn,R.lpnUnicas],[t.total,S.total]];
 const rows=R.rows;const cnt=l=>rows.filter(r=>lvl(r.alert)===l).length;
 c.push(["ERROR",cnt("er")],["REVISAR",cnt("rv")],["INFO",cnt("in")],["OK",cnt("ok")]);
 if(R.kind==="by")c.push(["Doble pallet",S.doble],["Consultar cantidad",S.consultar],["LPN duplicadas",S.nDup],["CHEP",R.chOk+" ✓ / "+R.chMal+" ✗"]);
 else c.push(["Caducados",S.nCaducado],["Caducidad mal capturada",S.nCadError],["Vida útil baja",S.nVidaBaja],["Sin LPN",S.nDup]);
 c.push(["Lote con alerta",S.loteMal],["Código fuera de master",R.ctx.nNoMaster],["Lote con código distinto",R.ctx.nLoteCod],["Planta ≠ CODIGOPLANTA",R.ctx.nPlantaDif]);
 return c;}
function viewWms(){const t=T();const R=W.res;
 const tabs=`<div class="seg" style="grid-template-columns:repeat(2,1fr)"><button type="button" class="${W.tool==="by"?"on":""}" data-wms="tool:by">${t.by}</button><button type="button" class="${W.tool==="prime"?"on":""}" data-wms="tool:prime">${t.prime}</button></div>`;
 let h=`<div class="card"><h2 class="sh"><i>1</i>${esc(W.tool==="by"?t.by:t.prime)}</h2><p class="mu" style="margin:6px 0 12px;font-size:14px">${W.tool==="by"?t.byD:t.primeD}</p>
 <div class="row3" style="grid-template-columns:1fr 1fr"><button type="button" class="btn pri" data-wms="file">${t.file}</button><button type="button" class="btn" data-wms="sample">${t.sample}</button></div>
 <button type="button" class="btn txt" data-wms="dl" style="margin-top:6px">${t.dl}</button>
 <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600;font-size:14px">${t.sup} · ${t.supNow}: ${W.sup==="demo"?"demo":esc(W.sup)}</summary><p class="mu" style="margin:6px 0 8px;font-size:13px">${t.supD}</p><div class="row3" style="grid-template-columns:1fr 1fr"><button type="button" class="btn" data-wms="supfile">${t.supUp}</button><button type="button" class="btn" data-wms="supdemo">${t.supDemo}</button></div></details>
 <p class="mu" style="margin-top:10px;font-size:12px">${t.note}</p></div>`;
 if(R){const cards=sumCards(R).map(c=>`<div style="background:var(--in);border-radius:12px;padding:8px 10px"><b style="font-size:18px">${esc(c[1])}</b><div class="mu" style="font-size:11px">${esc(c[0])}</div></div>`).join("");
  const F=W.filter,list=R.rows.filter(r=>F==="all"||lvl(r.alert)===F);
  const chips=[["all",t.all],["er","ERROR"],["rv","REVISAR"],["in","INFO"],["ok","OK"]].map(x=>`<button type="button" class="chip ${F===x[0]?"on":""}" data-wms="f:${x[0]}">${x[1]}</button>`).join("");
  const col={ok:"var(--okb)",er:"var(--erb)",rv:"#ffeb9c",in:"var(--in)"};
  const th=R.kind==="by"?["LPN","Código","Descripción","Cant.","Lote","Planta","PLANTA-LÍNEA","ALERTAS","F. lote","F. manuf.","Dif."]:["LPN","Código","Descripción","Cant.","Lote","Alm.","PLANTA-LÍNEA","ALERTAS","F. lote","F. manuf.","Dif.","Recibo","Caduc.","Vida","Estatus","Master"];
  const cell=(r)=>{const base=[r.lpn,r.cod,r.desc,r.qty,r.lote,r.pl,r.plin];const tail=[r.fl!=null?fd(r.fl):"",r.fm!=null?fd(r.fm):"",r.dif==null?"":r.dif];
   const mid=[`<td style="min-width:260px;background:${col[lvl(r.alert)]};font-size:12px">${esc(r.alert)}</td>`];
   const ex=R.kind==="prime"?[r.recv!=null?fd(r.recv):"",r.exp!=null?fd(r.exp):"",r.vida!=null?Math.round(r.vida*100)+"%":"",r.stat,r.statM]:[];
   return "<tr>"+base.map(x=>`<td>${esc(x)}</td>`).join("")+mid.join("")+tail.concat(ex).map(x=>`<td>${esc(x)}</td>`).join("")+"</tr>";};
  h+=`<div class="card"><h2 class="sh"><i>2</i>${t.sum}</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">${cards}</div>
  <div class="chips">${chips}</div><button type="button" class="btn" data-wms="exp" style="margin:8px 0">${t.exp}</button>
  <div style="overflow:auto;max-height:70vh;border:1px solid var(--bd);border-radius:10px"><table class="wmsT" style="border-collapse:collapse;font-size:12px;white-space:nowrap"><thead><tr>${th.map(x=>`<th style="position:sticky;top:0;background:var(--card);padding:6px 8px;text-align:left;border-bottom:1px solid var(--bd)">${x}</th>`).join("")}</tr></thead><tbody>${list.length?list.map(cell).join(""):`<tr><td colspan="${th.length}" class="mu" style="padding:12px">${t.none}</td></tr>`}</tbody></table></div>
  <style>.wmsT td{padding:4px 8px;border-bottom:1px solid var(--bd)}</style></div>`;
  const lists=[];
  if(R.S.lotesInv.size)lists.push(["LOTES CON ERROR",[...R.S.lotesInv].map(x=>x[0]+" → "+x[1])]);
  if(R.ctx.lotesVarios.size)lists.push(["LOTE EN VARIOS CÓDIGOS",[...R.ctx.lotesVarios].map(x=>x[0]+" → "+x[1])]);
  if(R.ctx.noMaster.size)lists.push(["CÓDIGOS FUERA DE MASTER",[...R.ctx.noMaster].map(x=>x[0]+" "+x[1])]);
  if(R.kind==="by"&&R.chepRows.length)lists.push(["CHEP POR RECIBO",R.chepRows.map(x=>x[0]+" · CHEP "+x[1]+" · tarimas "+x[2]+" · "+x[3])]);
  if(lists.length)h+=`<div class="card"><h2 class="sh"><i>3</i>${t.sum}</h2>${lists.map(l=>`<details style="margin-bottom:8px"><summary style="font-weight:600;cursor:pointer;font-size:14px">${l[0]} (${l[1].length})</summary><ul style="margin:6px 0 0 18px;font-size:12px">${l[1].slice(0,200).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`).join("")}</div>`;}
 return tabs+h;}
function setFor(tool){/* datos de apoyo por defecto */if(W.sup==="demo"&&SUP.src!=="demo")supDemo();}
function afterRun(){render();window.scrollTo(0,0);}
function pickSheetRows(wb){const ws=wb.Sheets[wb.SheetNames[0]];const rg=ws["!ref"]?XLSX.utils.decode_range(ws["!ref"]):{s:{r:0,c:0}};
 const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:"",blankrows:true});return{ws,rows,r0:rg.s.r,c0:rg.s.c};}
const lpnStr=v=>typeof v==="number"?String(Math.round(v)):v;
function runBYrows(aoa){const rows=aoa.map(r=>({lpn:lpnStr(r[0]),item:r[1],qty:r[2],lote:r[6],recv:r[11],mfg:r[12],rec:r[14]}));return analizarBY(rows);}
function runPrimeAoa(aoa,ws,r0,c0){let h=-1;for(let i=0;i<Math.min(5,aoa.length);i++){if(bcol(aoa[i],"Item Number")>=0){h=i;break;}}
 if(h<0)return"hdr";const H=aoa[h];const cols={item:bcol(H,"Item Number"),desc:bcol(H,"Item Description"),cli:bcol(H,"Item Client ID"),qty:bcol(H,"Unit Quantity"),lot:bcol(H,"Lot Number"),lpn:bcol(H,"Load Number"),mfg:bcol(H,"Manufactured Date"),exp:bcol(H,"Expiration Date"),recv:bcol(H,"Received Date"),stat:bcol(H,"Inventory Status")};
 if(cols.item<0||cols.lot<0||cols.lpn<0)return"hdr";return analizarPrIME(aoa,h,cols,ws,r0,c0);}
async function loadFile(f){busy("…");try{if(typeof XLSX==="undefined"){busy("");toast(_t(110,"Could not load the Excel reader. Check your connection."));return;}
  const csv=/\.csv$/i.test(f.name);const wb=XLSX.read(csv?await f.text():await f.arrayBuffer(),{type:csv?"string":"array"});
  const sr=pickSheetRows(wb);setFor();let res;
  if(W.tool==="by")res=runBYrows(sr.rows.slice(0)); else res=runPrimeAoa(sr.rows,sr.ws,sr.r0,sr.c0);
  busy("");if(res==="hdr"){toast(T().hdr);return;}if(!res){toast(T().bad);return;}W.res=res;W.filter="all";W.file=f.name;afterRun();}
 catch(e){busy("");console.warn(e);toast(T().bad);}}
function runSample(){setFor();const aoa=W.tool==="by"?sampleBY():samplePrIME();let res;
 if(W.tool==="by")res=runBYrows(aoa);else res=runPrimeAoa(aoa,null,0,0);
 if(!res||res==="hdr"){toast(T().bad);return;}W.res=res;W.filter="all";afterRun();}
function dlSample(){if(typeof XLSX==="undefined"){toast(_t(638,"Could not load the Excel reader."));return;}
 const aoa=W.tool==="by"?sampleBY():samplePrIME();const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(aoa),"Origen");
 /* hojas de apoyo ficticias */
 supDemo();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["Item Number","Description","Item Family"]].concat(DEMO_MASTER)),"MasterData");
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["Número","Nombre"],["4357","PLANTA DEMO NORTE"],["4412","PLANTA DEMO CENTRO"],["D981","PLANTA DEMO SUR"]]),"Plantas");
 const cp=[["Código","Plant","Planta del lote","Línea","Lote completo"]];[["80910011","C097","4357","35"],["80910027","C097","4357","35"],["80910035","C097","4412","21"],["80910043","C097","D981","35"],["80920018","C097","4412","11"],["80920026","C097","4412","11"],["80920034","C097","4412","12"],["80930012","C097","4357","41"],["80930020","C097","4357","42"]].forEach(r=>cp.push(r.concat([""])));cp.push(["80940016","C097","","","DM4120A1"],["80940016","C097","","","DM4125B2"]);
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cp),"CodigoPlanta");
 saveBlob("DEMO_"+(W.tool==="by"?"WMS_BY":"WMS_PrIME")+"_Analizar_lotes.xlsx",new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));}
function exportRes(){const R=W.res;if(!R||typeof XLSX==="undefined")return;
 const head=R.kind==="by"?["STO","LPN","Código","Descripción","Cantidad","Unidad","Lote","Planta","PLANTA-LÍNEA","ALERTAS","FECHA SEGÚN LOTE","FECHA MANUFACTURA","DIF. DÍAS"]:["LPN","Código","Descripción","Cantidad","Lote","Planta","PLANTA-LÍNEA","ALERTAS","FECHA SEGÚN LOTE","FECHA MANUFACTURA","DIF. DÍAS","FECHA RECIBO","CADUCIDAD","VIDA ÚTIL AL RECIBIR","ESTATUS","ESTATUS MASTER"];
 const f=x=>x==null?"":fd(x);
 const body=R.rows.map(r=>R.kind==="by"?["",r.lpn,r.cod,r.desc,r.qty,r.uni,r.lote,r.pl,r.plin,r.alert,f(r.fl),f(r.fm),r.dif==null?"":r.dif]:[r.lpn,r.cod,r.desc,r.qty,r.lote,r.pl,r.plin,r.alert,f(r.fl),f(r.fm),r.dif==null?"":r.dif,f(r.recv),f(r.exp),r.vida==null?"":Math.round(r.vida*100)+"%",r.stat,r.statM]);
 const sm=sumCards(R).map(c=>[c[0],c[1]]);
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([head].concat(body)),"Destino");XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["RESUMEN"]].concat(sm)),"Resumen");
 saveBlob((R.kind==="by"?"WMS_BY_Analizar_lotes_":"WMS_PrIME_Analizar_lotes_")+today()+".xlsx",new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));}
/* entradas de archivo ocultas */
function ensureInputs(){if(!document.getElementById("fwms")){const a=document.createElement("input");a.type="file";a.id="fwms";a.accept=".xlsx,.xls,.xlsm,.csv";a.hidden=true;a.addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";if(f)loadFile(f);});document.body.appendChild(a);
  const b=document.createElement("input");b.type="file";b.id="fwmss";b.accept=".xlsx,.xls,.xlsm";b.hidden=true;b.addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{const wb=XLSX.read(await f.arrayBuffer(),{type:"array"});supFromWB(wb);W.sup=f.name;if(!SUP.mDesc.size&&!SUP.codPL.size&&!SUP.plNum.size)toast(T().bad);render();}catch(x){toast(T().bad);}});document.body.appendChild(b);}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-wms]");if(!b)return;const v=b.dataset.wms;ensureInputs();
 if(v.startsWith("tool:")){W.tool=v.slice(5);W.res=null;W.filter="all";render();}
 else if(v.startsWith("f:")){W.filter=v.slice(2);render();}
 else if(v==="file")document.getElementById("fwms").click();
 else if(v==="supfile")document.getElementById("fwmss").click();
 else if(v==="supdemo"){W.sup="demo";supDemo();render();}
 else if(v==="sample")runSample();else if(v==="dl")dlSample();else if(v==="exp")exportRes();});
/* registro en la app */
TNAME.wms=T().title;MORE.splice(MORE.indexOf("l3d")+1,0,"wms");
const SUBS={es:"Valida lotes, plantas y caducidad",en:"Validates lots, plants and expiry",de:"Prüft Chargen, Werke und Verfall",pt:"Valida lotes, plantas e validade",fr:"Contrôle lots, usines et péremption",zh:"校验批次、工厂与有效期"};
TILES.push(["wms",T().title,SUBS[LANG]||SUBS.en]);
IC.wms='<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 12h8M8 15h5"/><path d="M15.5 15.5l1.5 1.5 2.5-3"/>';
const st=document.createElement("style");st.textContent=".wmsT td,.wmsT th{padding:4px 8px;border-bottom:1px solid var(--bd)}";document.head&&document.head.appendChild(st);
window.viewWms=viewWms;
window.wmsApi={analizarBY,analizarPrIME,sampleBY,samplePrIME,supDemo,runBYrows,runPrimeAoa};
})();
