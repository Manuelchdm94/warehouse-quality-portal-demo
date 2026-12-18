/* Folios, PDF por registro y listas Excel (.xlsx) para Alertas de calidad, tarjetas STOP y sesiones BBS.
   Todo se genera en el dispositivo. Folio: TIPO-SITE-AAMMDD-0001-XX (XX = iniciales de quien registra). */
(function(){
"use strict";
const SC={a:"A",b:"B",c:"C",x:"A1"},pad=(n,l)=>String(n).padStart(l||2,"0");
const L={
es:{day:"Día",crew:"Cuadrilla",obsr:"Quién levanta",obsd:"Persona observada",lead:"Líder directo",boss:"Jefe directo",role:"Puesto",nm:"Nombre",ppl:"Personas involucradas",eP:"Escribe el nombre de la persona observada y de su líder directo.",rpt:"Quién reporta",noN:"No registrar el nombre de la persona observada",eR:"Escribe tu nombre.",mx:"Mixto",gen:"Generado",pg:"Página",by:"Registró",rev:"Revisó",date:"Fecha",time:"Hora",site:"Site",area:"Área",shift:"Turno",loc:"Ubicación",lt:"Tipo de ubicación",st:"Estatus",sev:"Severidad",cls:"Clasificación",mode:"Modo de falla",det:"Detalle",act:"Acción inmediata",ph:"Fotos",due:"Vence",closed:"Cierre",notify:"Notificar a",type:"Tipo",stopT:"Tarjeta STOP",bbsT:"Observación BBS",alqT:"Alerta de calidad",demo:"Demo con datos ficticios",nopic:"fotos de ejemplo (sin imagen)",anon:"Sin nombres",did:"Qué se hizo",agree:"Acuerdo",beh:"Comportamiento",res:"Resultado",pct:"Comportamiento seguro",fb:"Retroalimentación dada",yes:"Sí",no:"No",opn:"Abierta",cld:"Cerrada",prod:"Estatus del producto",stage:"Etapa",fam:"Familia",kind:"Observación",cat:"Categoría",bbsSum:"Resumen",items:"Puntos",pdf:"PDF",xls:"Excel",srch:"Buscar folio o texto",reg:"Registros",all:"Todos",rec:"registros",shown:"Mostrando",of:"de",none:"Sin registros",folio:"Folio",pdfOk:"Folio y PDF listos",sr:"Seguro",rk:"En riesgo",na:"N/A",ex:"Lista Excel",cnt:"Cantidad",by2:"Registrado por",dm:"Demo"},
en:{day:"Day",crew:"Crew",obsr:"Observer",obsd:"Person observed",lead:"Direct leader",boss:"Direct manager",role:"Job title",nm:"Name",ppl:"People involved",eP:"Enter the name of the person observed and of their direct leader.",rpt:"Reported by",noN:"Do not record the observed person's name",eR:"Enter your name.",mx:"Mixed",gen:"Generated",pg:"Page",by:"Logged by",rev:"Reviewed by",date:"Date",time:"Time",site:"Site",area:"Area",shift:"Shift",loc:"Location",lt:"Location type",st:"Status",sev:"Severity",cls:"Classification",mode:"Failure mode",det:"Detail",act:"Immediate action",ph:"Photos",due:"Due",closed:"Closed",notify:"Notify",type:"Type",stopT:"STOP card",bbsT:"BBS observation",alqT:"Quality alert",demo:"Demo with fictitious data",nopic:"sample photos (no image)",anon:"No names",did:"What was done",agree:"Agreement",beh:"Behavior",res:"Result",pct:"Safe behavior",fb:"Feedback given",yes:"Yes",no:"No",opn:"Open",cld:"Closed",prod:"Product status",stage:"Stage",fam:"Family",kind:"Observation",cat:"Category",bbsSum:"Summary",items:"Items",pdf:"PDF",xls:"Excel",srch:"Search folio or text",reg:"Records",all:"All",rec:"records",shown:"Showing",of:"of",none:"No records",folio:"Folio",pdfOk:"Folio and PDF ready",sr:"Safe",rk:"At risk",na:"N/A",ex:"Excel list",cnt:"Quantity",by2:"Logged by",dm:"Demo"},
de:{day:"Tag",crew:"Team",obsr:"Beobachter",obsd:"Beobachtete Person",lead:"Direkter Vorgesetzter",boss:"Direkter Manager",role:"Position",nm:"Name",ppl:"Beteiligte Personen",eP:"Gib den Namen der beobachteten Person und ihres direkten Vorgesetzten ein.",rpt:"Gemeldet von",noN:"Namen der beobachteten Person nicht erfassen",eR:"Gib deinen Namen ein.",mx:"Gemischt",gen:"Erstellt",pg:"Seite",by:"Erfasst von",rev:"Geprüft von",date:"Datum",time:"Uhrzeit",site:"Standort",area:"Bereich",shift:"Schicht",loc:"Platz",lt:"Platzart",st:"Status",sev:"Schweregrad",cls:"Klassifizierung",mode:"Fehlerart",det:"Details",act:"Sofortmaßnahme",ph:"Fotos",due:"Fällig",closed:"Abschluss",notify:"Benachrichtigen",type:"Typ",stopT:"STOP-Karte",bbsT:"BBS-Beobachtung",alqT:"Qualitätsmeldung",demo:"Demo mit fiktiven Daten",nopic:"Beispielfotos (ohne Bild)",anon:"Ohne Namen",did:"Was wurde getan",agree:"Vereinbarung",beh:"Verhalten",res:"Ergebnis",pct:"Sicheres Verhalten",fb:"Rückmeldung gegeben",yes:"Ja",no:"Nein",opn:"Offen",cld:"Geschlossen",prod:"Produktstatus",stage:"Phase",fam:"Gruppe",kind:"Beobachtung",cat:"Kategorie",bbsSum:"Zusammenfassung",items:"Punkte",pdf:"PDF",xls:"Excel",srch:"Folio oder Text suchen",reg:"Einträge",all:"Alle",rec:"Einträge",shown:"Anzeige",of:"von",none:"Keine Einträge",folio:"Folio",pdfOk:"Folio und PDF bereit",sr:"Sicher",rk:"Risiko",na:"k. A.",ex:"Excel-Liste",cnt:"Menge",by2:"Erfasst von",dm:"Demo"},
pt:{day:"Dia",crew:"Equipe",obsr:"Quem registra",obsd:"Pessoa observada",lead:"Líder direto",boss:"Chefe direto",role:"Cargo",nm:"Nome",ppl:"Pessoas envolvidas",eP:"Escreva o nome da pessoa observada e do seu líder direto.",rpt:"Quem reporta",noN:"Não registrar o nome da pessoa observada",eR:"Escreva seu nome.",mx:"Misto",gen:"Gerado",pg:"Página",by:"Registrou",rev:"Revisou",date:"Data",time:"Hora",site:"Site",area:"Área",shift:"Turno",loc:"Local",lt:"Tipo de local",st:"Status",sev:"Severidade",cls:"Classificação",mode:"Modo de falha",det:"Detalhe",act:"Ação imediata",ph:"Fotos",due:"Vence",closed:"Encerramento",notify:"Notificar",type:"Tipo",stopT:"Cartão STOP",bbsT:"Observação BBS",alqT:"Alerta de qualidade",demo:"Demo com dados fictícios",nopic:"fotos de exemplo (sem imagem)",anon:"Sem nomes",did:"O que foi feito",agree:"Acordo",beh:"Comportamento",res:"Resultado",pct:"Comportamento seguro",fb:"Feedback dado",yes:"Sim",no:"Não",opn:"Aberta",cld:"Fechada",prod:"Status do produto",stage:"Etapa",fam:"Família",kind:"Observação",cat:"Categoria",bbsSum:"Resumo",items:"Pontos",pdf:"PDF",xls:"Excel",srch:"Buscar folio ou texto",reg:"Registros",all:"Todos",rec:"registros",shown:"Mostrando",of:"de",none:"Sem registros",folio:"Folio",pdfOk:"Folio e PDF prontos",sr:"Seguro",rk:"Em risco",na:"N/A",ex:"Lista Excel",cnt:"Quantidade",by2:"Registrado por",dm:"Demo"},
fr:{day:"Jour",crew:"Équipe",obsr:"Observateur",obsd:"Personne observée",lead:"Responsable direct",boss:"Chef direct",role:"Poste",nm:"Nom",ppl:"Personnes concernées",eP:"Saisissez le nom de la personne observée et de son responsable direct.",rpt:"Signalé par",noN:"Ne pas enregistrer le nom de la personne observée",eR:"Saisissez votre nom.",mx:"Mixte",gen:"Généré",pg:"Page",by:"Saisi par",rev:"Révisé par",date:"Date",time:"Heure",site:"Site",area:"Zone",shift:"Équipe",loc:"Emplacement",lt:"Type d'emplacement",st:"Statut",sev:"Gravité",cls:"Classification",mode:"Mode de défaillance",det:"Détail",act:"Action immédiate",ph:"Photos",due:"Échéance",closed:"Clôture",notify:"Notifier",type:"Type",stopT:"Carte STOP",bbsT:"Observation BBS",alqT:"Alerte qualité",demo:"Démo avec données fictives",nopic:"photos d'exemple (sans image)",anon:"Sans noms",did:"Ce qui a été fait",agree:"Accord",beh:"Comportement",res:"Résultat",pct:"Comportement sûr",fb:"Retour donné",yes:"Oui",no:"Non",opn:"Ouverte",cld:"Fermée",prod:"Statut du produit",stage:"Étape",fam:"Famille",kind:"Observation",cat:"Catégorie",bbsSum:"Résumé",items:"Points",pdf:"PDF",xls:"Excel",srch:"Rechercher folio ou texte",reg:"Registres",all:"Tous",rec:"registres",shown:"Affichage",of:"sur",none:"Aucun registre",folio:"Folio",pdfOk:"Folio et PDF prêts",sr:"Sûr",rk:"À risque",na:"N/A",ex:"Liste Excel",cnt:"Quantité",by2:"Saisi par",dm:"Démo"},
zh:{day:"日期",crew:"班组",obsr:"观察人",obsd:"被观察人",lead:"直属组长",boss:"直属主管",role:"职位",nm:"姓名",ppl:"相关人员",eP:"请填写被观察人及其直属组长的姓名。",rpt:"上报人",noN:"不记录被观察人姓名",eR:"请填写你的姓名。",mx:"混合",gen:"生成于",pg:"页",by:"记录人",rev:"审核人",date:"日期",time:"时间",site:"站点",area:"区域",shift:"班次",loc:"位置",lt:"位置类型",st:"状态",sev:"严重程度",cls:"分类",mode:"失效模式",det:"详情",act:"即时措施",ph:"照片",due:"到期",closed:"关闭",notify:"通知",type:"类型",stopT:"STOP 卡",bbsT:"BBS 观察",alqT:"质量警报",demo:"演示(虚构数据)",nopic:"示例照片(无图像)",anon:"不记名",did:"已采取的行动",agree:"约定",beh:"行为",res:"结果",pct:"安全行为",fb:"已反馈",yes:"是",no:"否",opn:"未关闭",cld:"已关闭",prod:"产品状态",stage:"阶段",fam:"类别组",kind:"观察",cat:"类别",bbsSum:"摘要",items:"项目",pdf:"PDF",xls:"Excel",srch:"搜索编号或文字",reg:"记录",all:"全部",rec:"条记录",shown:"显示",of:"共",none:"没有记录",folio:"编号",pdfOk:"编号与 PDF 已就绪",sr:"安全",rk:"有风险",na:"不适用",ex:"Excel 清单",cnt:"数量",by2:"记录人",dm:"演示"}};
const lang=()=>(typeof LANG!=="undefined"&&L[LANG])?LANG:"en";
const pdfLang=()=>lang()==="zh"?"en":lang();
const ymd=ts=>{const d=new Date(ts);return pad(d.getFullYear()%100)+pad(d.getMonth()+1)+pad(d.getDate());};
const who=()=>{const m=typeof ME!=="undefined"?ME:null;if(!m||!m.named||m.role==="visitor")return"VI";const i=((m.nombre||"").trim()[0]||"")+((m.apellido||"").trim()[0]||"");return(i||"XX").toUpperCase().replace(/[^A-Z0-9]/g,"X");};
const whoName=()=>{const m=typeof ME!=="undefined"?ME:null;return m&&m.named&&m.role!=="visitor"?((m.nombre||"")+" "+(m.apellido||"")).trim():"";};
function next(type,site,ts){let c={};try{c=JSON.parse(localStorage.getItem("wq:folio:ctr")||"{}");}catch(e){}
 const k=type+"|"+site+"|"+ymd(ts);c[k]=(c[k]||0)+1;try{localStorage.setItem("wq:folio:ctr",JSON.stringify(c));}catch(e){}
 return type+"-"+(SC[site]||String(site).toUpperCase())+"-"+ymd(ts)+"-"+pad(c[k],4)+"-"+who();}
function of(type,r){if(r.f)return r.f;const n=parseInt(String(r.id).replace(/\D/g,""),10)||0;return type+"-"+(SC[r.site]||String(r.site).toUpperCase())+"-"+ymd(r.ts)+"-"+pad(n,4)+"-DM";}
/* fotos: se reducen y se guardan junto al folio */
function shrink(file){return new Promise(res=>{const fr=new FileReader();fr.onerror=()=>res("");fr.onload=()=>{const im=new Image();im.onerror=()=>res(String(fr.result));im.onload=()=>{const M=640,s=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);try{res(c.toDataURL("image/jpeg",.62));}catch(e){res("");}};im.src=String(fr.result);};fr.readAsDataURL(file);});}
function putPh(f,a){const arr=a.filter(p=>p&&p.d);if(!arr.length)return true;try{localStorage.setItem("wq:ph:"+f,JSON.stringify(arr));return true;}catch(e){return false;}}
function getPh(f){try{return JSON.parse(localStorage.getItem("wq:ph:"+f)||"[]");}catch(e){return[];}}
const fdt=ts=>{const d=new Date(ts);return pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear();};
const ftm=ts=>{const d=new Date(ts);return pad(d.getHours())+":"+pad(d.getMinutes());};
const asc=s=>String(s==null?"":s).replace(/[^\u0009\u000a\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u20ac]/g,"?");
/* ---------- PDF ---------- */
/* spec: {folio,title,status,rows:[[label,value]],blocks:[[title,text]],table:{head:[a,b],rows:[[a,b,color]]},photos:[{d,t}],nph:n,sign:[labels],file} */
async function pdf(spec){const J=window.jspdf&&window.jspdf.jsPDF;if(!J){if(typeof toast==="function")toast("PDF: library not loaded");return;}
 const l=L[pdfLang()],d=new J({unit:"mm",format:"a4"}),W=210,H=297,M=15,CW=W-2*M,PUR=[107,79,168],GR=[110,102,99],now=new Date();
 let y=0;const page=()=>{d.setFillColor(...PUR);d.rect(0,0,W,24,"F");d.setTextColor(255,255,255);d.setFont("helvetica","bold");d.setFontSize(10);d.text("Logistics Control",M,10);d.setFontSize(15);d.text(asc(spec.title),M,19);d.setFont("helvetica","normal");d.setFontSize(9);d.text(asc(l.dm),W-M,10,{align:"right"});y=32;};
 const need=h=>{if(y+h>H-18){d.addPage();page();}};
 page();
 d.setTextColor(35,31,30);d.setFont("courier","bold");d.setFontSize(17);d.text(asc(spec.folio),M,y);
 if(spec.status){d.setFont("helvetica","bold");d.setFontSize(10);d.setTextColor(...PUR);d.text(asc(spec.status),W-M,y,{align:"right"});}
 y+=4;d.setDrawColor(222,216,210);d.line(M,y,W-M,y);y+=6;
 (spec.rows||[]).forEach(r=>{if(r[1]===""||r[1]==null)return;const v=d.splitTextToSize(asc(r[1]),CW-48);need(v.length*5+3);d.setFont("helvetica","normal");d.setFontSize(8.5);d.setTextColor(...GR);d.text(asc(r[0]).toUpperCase(),M,y);d.setFontSize(10.5);d.setTextColor(35,31,30);d.text(v,M+48,y);y+=v.length*5+2.5;});
 (spec.blocks||[]).forEach(b=>{if(!b[1])return;const v=d.splitTextToSize(asc(b[1]),CW);need(v.length*5+12);y+=3;d.setFont("helvetica","bold");d.setFontSize(9);d.setTextColor(...PUR);d.text(asc(b[0]).toUpperCase(),M,y);y+=5;d.setFont("helvetica","normal");d.setFontSize(10.5);d.setTextColor(35,31,30);d.text(v,M,y);y+=v.length*5+2;});
 if(spec.table){const T=spec.table;y+=4;need(14);d.setFont("helvetica","bold");d.setFontSize(9);d.setFillColor(239,234,228);d.rect(M,y-4.5,CW,7,"F");d.setTextColor(...GR);d.text(asc(T.head[0]).toUpperCase(),M+2,y);d.text(asc(T.head[1]).toUpperCase(),W-M-2,y,{align:"right"});y+=6;
  T.rows.forEach(r=>{if(r[3]){need(12);y+=2;d.setFont("helvetica","bold");d.setFontSize(9);d.setTextColor(...PUR);d.text(asc(r[3]),M+2,y);y+=5;}const v=d.splitTextToSize(asc(r[0]),CW-40);need(v.length*5+3);d.setFont("helvetica","normal");d.setFontSize(10);d.setTextColor(35,31,30);d.text(v,M+2,y);d.setFont("helvetica","bold");d.setTextColor(...(r[2]||[35,31,30]));d.text(asc(r[1]),W-M-2,y,{align:"right"});d.setDrawColor(230,225,220);d.line(M,y+v.length*5-2.2,W-M,y+v.length*5-2.2);y+=v.length*5+1.5;});}
 const ph=(spec.photos||[]).filter(p=>p&&p.d);
 if(ph.length||spec.nph){need(16);y+=4;d.setFont("helvetica","bold");d.setFontSize(9);d.setTextColor(...PUR);d.text(asc(l.ph).toUpperCase()+" ("+(ph.length||spec.nph)+")",M,y);y+=5;
  if(!ph.length){d.setFont("helvetica","italic");d.setFontSize(9.5);d.setTextColor(...GR);d.text(asc(spec.nph+" "+l.nopic),M,y);y+=6;}
  else{const w=(CW-6)/2;let x=0;for(let i=0;i<ph.length;i++){let h=w*.75;try{const pr=d.getImageProperties(ph[i].d);h=Math.min(w*pr.height/pr.width,95);}catch(e){}
   if(x===0)need(h+8);try{d.addImage(ph[i].d,"JPEG",M+x*(w+6),y,w,h);}catch(e){}d.setFont("helvetica","normal");d.setFontSize(8);d.setTextColor(...GR);d.text(asc(ph[i].t||""),M+x*(w+6),y+h+3.5);
   if(x===1||i===ph.length-1){y+=h+8;x=0;}else x=1;}}}
 if(spec.sign){need(30);y+=14;const n=spec.sign.length,w=(CW-(n-1)*10)/n;spec.sign.forEach((s,i)=>{const x=M+i*(w+10);d.setDrawColor(150,142,138);d.line(x,y,x+w,y);d.setFont("helvetica","normal");d.setFontSize(8.5);d.setTextColor(...GR);d.text(asc(s),x,y+4);});}
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFont("helvetica","normal");d.setFontSize(8);d.setTextColor(...GR);d.text(asc(spec.folio+"  |  "+l.gen+" "+fdt(now)+" "+ftm(now)+"  |  "+l.demo),M,H-8);d.text(asc(l.pg+" "+i+"/"+n),W-M,H-8,{align:"right"});}
 const name=String(spec.folio).replace(/[^A-Za-z0-9_.-]/g,"_")+".pdf",blob=d.output("blob");
 if(typeof saveBlob==="function")await saveBlob(name,blob);else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();}
 return name;}
/* ---------- Excel ---------- */
function xlsx(file,sheets){if(typeof XLSX==="undefined"){if(typeof toast==="function")toast("Excel: library not loaded");return;}
 const wb=XLSX.utils.book_new();
 sheets.forEach(s=>{const ws=XLSX.utils.aoa_to_sheet(s.rows,{cellDates:true});
  const rg=XLSX.utils.decode_range(ws["!ref"]||"A1:A1");
  for(let r=1;r<=rg.e.r;r++)for(let c=0;c<=rg.e.c;c++){const a=XLSX.utils.encode_cell({r:r,c:c}),x=ws[a];if(x&&x.t==="d")x.z="dd/mm/yyyy hh:mm";}
  ws["!cols"]=s.rows[0].map((h,i)=>{let m=String(h).length;s.rows.slice(1,80).forEach(r=>{const v=r[i];const n=v instanceof Date?16:String(v==null?"":v).length;if(n>m)m=n;});return{wch:Math.min(46,Math.max(10,m+2))};});
  if(s.rows.length>1)ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:0,c:0},e:{r:rg.e.r,c:rg.e.c}})};
  XLSX.utils.book_append_sheet(wb,ws,String(s.n).replace(/[\\/?*\[\]:]/g,"").slice(0,31));});
 const out=XLSX.write(wb,{bookType:"xlsx",type:"array",cellDates:true});
 const blob=new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),name=file.replace(/[^A-Za-z0-9_.-]/g,"_")+".xlsx";
 if(typeof saveBlob==="function")saveBlob(name,blob);else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();}}
/* búsqueda compartida */
const Q={};
document.addEventListener("input",e=>{const f=e.target.closest("[data-fq]");if(!f)return;Q[f.dataset.fq]=f.value;const p=f.selectionStart;if(typeof render==="function")render();const el=document.querySelector('[data-fq="'+f.dataset.fq+'"]');if(el){el.focus();try{el.setSelectionRange(p,p);}catch(_){}}});

/* ---------- personas, cuadrilla y día (compartido) ---------- */
const P={};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());};
const lsg=k=>{try{return localStorage.getItem(k)||"";}catch(e){return"";}};
function pGet(m){if(!P[m])P[m]={day:today(),crew:"",on:whoName(),op:lsg("wq:puesto"),pn:"",pp:"",ln:"",lp:"",jn:"",jp:"",_a:false};return P[m];}
function pReset(m){const o=pGet(m);P[m]=Object.assign({},o,{day:today(),pn:"",pp:""});}
const pOk=(m,anon)=>{const o=pGet(m);return m==="alq"?!!o.on.trim():!!(o.ln.trim()&&(anon||o.pn.trim()));};
const pErr=(m,anon)=>{const o=pGet(m),u=ui();if(!o.on.trim())return u.eR;return pOk(m,anon)?"":u.eP;};
const dd=(day,ts)=>{if(day&&/^\d{4}-\d\d-\d\d$/.test(day))return day.slice(8)+"/"+day.slice(5,7)+"/"+day.slice(0,4);return fdt(ts);};
const who2=(n,p)=>(n||"")+(n&&p?" ("+p+")":p&&!n?p:"");
function pHtml(m,anon){const o=pGet(m),u=ui(),q=x=>String(x==null?"":x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));o._a=!!anon;
 const inp=(k,ph)=>'<input data-fp="'+m+':'+k+'" value="'+q(o[k])+'" placeholder="'+q(ph)+'" autocomplete="off" autocapitalize="words">';
 const pair=(t,kn,kp,extra)=>'<p class="fpl">'+q(t)+'</p><div class="fpg">'+inp(kn,u.nm)+inp(kp,u.role)+'</div>'+(extra||"");
 let h='<style>.fpl{font-size:13px;font-weight:600;color:var(--mu);margin:12px 0 6px}.fpg{display:grid;grid-template-columns:1fr 1fr;gap:8px}</style>';
 h+='<p class="fpl">'+q(u.day)+'</p><input type="date" data-fp="'+m+':day" value="'+q(o.day)+'" max="'+today()+'" style="width:100%">';
 if(m!=="alq")h+='<p class="fpl">'+q(u.crew)+'</p>'+inp("crew",u.crew);
 h+=pair(m==="alq"?u.rpt:u.obsr,"on","op");
 if(m!=="alq"){
  if(m==="stop")h+='<p class="fpl">'+q(u.obsd)+'</p>'+(anon?'<p class="mu" style="font-size:13px;margin:0 0 6px">'+q(u.noN)+'</p>':'<div class="fpg">'+inp("pn",u.nm)+inp("pp",u.role)+'</div>')+'<label class="sbck" style="margin:8px 0 0"><input type="checkbox" class="sw" data-sbf="form.anon" '+(anon?"checked":"")+'><span>'+q(u.noN)+'</span></label>';
  else h+=pair(u.obsd,"pn","pp");
  h+=pair(u.lead,"ln","lp")+pair(u.boss,"jn","jp");}
 return h;}
document.addEventListener("input",e=>{const f=e.target.closest("[data-fp]");if(!f)return;const a=f.dataset.fp.split(":"),m=a[0],k=a[1],o=pGet(m),w=pOk(m,o._a);o[k]=f.value;if(k==="op"){try{localStorage.setItem("wq:puesto",f.value);}catch(_){}}
 if(w!==pOk(m,o._a)&&typeof render==="function"){const pos=f.selectionStart;render();const el=document.querySelector('[data-fp="'+f.dataset.fp+'"]');if(el){el.focus();try{el.setSelectionRange(pos,pos);}catch(_){}}}});
const ui=()=>L[lang()];
const sh=(n,l)=>n==null||n===""?"":(+n===4||n==="M"?L[l||lang()].mx:String(n));
window.FOL={L:L,ui:ui,lang:lang,pdfLang:pdfLang,next:next,of:of,who:who,whoName:whoName,shrink:shrink,putPh:putPh,getPh:getPh,fdt:fdt,ftm:ftm,pdf:pdf,xlsx:xlsx,sh:sh,P:P,pGet:pGet,pReset:pReset,pOk:pOk,pErr:pErr,pHtml:pHtml,dd:dd,who2:who2,Q:Q,ymd:ymd};
})();
