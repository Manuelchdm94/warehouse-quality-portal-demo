/* Alertas de calidad para centros de distribución: clasificación en dos niveles, modo de falla con valores por defecto,
   campos según el modo, ubicación estructurada, fotos, ciclo de vida y tablero. Datos de ejemplo ficticios (localStorage). */
(function(){
"use strict";
const DAY=864e5,NOW=Date.now();
const SITES=[{id:"a",n:"Site A"},{id:"b",n:"Site B"},{id:"c",n:"Site C"},{id:"x",n:"Ext. A1"}];
const FAMC=[[0,1],[2],[3,4],[5,6,7,8],[9]];
const CF=[0,0,1,2,2,3,3,3,3,4];
const MODES=[[0,1,1],[0,0,0],[0,1,0],[0,2,2],[1,0,0],[1,1,1],[1,1,1],[1,2,2],[2,0,0],[2,1,0],[2,1,1],[3,1,0],[3,2,2],[3,0,0],[4,1,2],[4,0,0],[5,2,2],[5,1,1],[6,1,0],[6,0,0],[7,2,0],[7,1,0],[8,1,0],[8,0,0],[9,2,2],[9,1,1]];
const RANGE={16:[2,8,"°C"],17:[30,60,"%"]};
const SLA=[7,3,1];
const TX={
es:{title:"Alertas de calidad",sub:"Reporta hallazgos con clasificación, modo y ubicación",t1:"Nueva alerta",t2:"Alertas",t3:"Tablero",site:"Site",all:"Todos",fam:"Familia",cls:"Clasificación",mode:"Modo de falla",oth:"Otro",othP:"Describe el hallazgo",sev:"Severidad",est:"Estatus del producto",loc:"Ubicación",prev:"Usar la ubicación anterior",det:"Detalle",detP:"Qué pasó y qué viste",act:"Acción inmediata",actP:"Qué hiciste para contener",take:"Tomar foto",up:"Subir foto",ph:"fotos",stamp:"Cada foto lleva fecha y hora automáticas.",notify:"Se avisará a",save:"Guardar alerta",ok:"Alerta guardada",eCls:"Elige una clasificación.",eMode:"Elige el modo de falla.",eOth:"Describe el hallazgo.",eLoc:"Completa la ubicación.",ePh:"Una alerta crítica necesita al menos una foto.",eV:"Escribe el valor medido.",eF:"Completa los campos del modo.",new:"Nueva alerta",adv:"Avanzar etapa",due:"Vence",over:"Vencida",o1:"Abiertas",o2:"Críticas abiertas",o3:"Cierre promedio",o4:"Vencidas",d:"d",byc:"Alertas por clasificación (30 días)",rep:"Reincidencia por ubicación",bys:"Comparativo por site",csv:"Descargar CSV",reset:"Restablecer datos de ejemplo",none:"Sin datos",flt:"Ver",fo:"Abiertas",fa:"Todas",val:"Valor medido",rg:"Rango",out:"Fuera de rango",inr:"Dentro de rango",asset:"Número de activo (trampa o lámpara)",code:"Código",lot:"Lote",qty:"Cantidad",unit:"Unidad (ECO)",line:"Línea transportista",note:"Demo con datos ficticios. Se guarda solo en este dispositivo. Para trabajar sin internet, en la versión final las alertas se enviarían al reconectar.",obsN:"alertas",cl:"Cerradas",
 FA:["Producto","Almacén y ubicaciones","Sistema y datos","Instalaciones y ambiente","Transporte"],
 NT:["QA y Operaciones","Operaciones e Inventarios","Inventarios y Master Data","Mantenimiento y EHS","Embarques y QA"],
 CL:["Producto","Etiquetado","Almacenamiento","Inventario","Master data","Control ambiental","Control de plagas","Infraestructura","Orden y limpieza","Transporte"],
 MD:["Producto mojado","Caja colapsada","Tarima ladeada","Sustracción","Etiqueta dañada","Etiqueta sin información","Lote ilegible","Mal etiquetado","Tarima sobre pasillo","Sectorización incorrecta","Tarima dañada","Diferencia en estiba","Mezcla de lotes","Ubicación sin inventario","Código sin alta","Datos incorrectos","Temperatura fuera de rango","Humedad alta","Trampa con captura","Trampa faltante","Rack dañado","Puerta no cierra","Derrame sin señalizar","Residuos de madera","Unidad sin sello","Unidad sucia"],
 SV:["Menor","Mayor","Crítica"],ES:["Sin cambio","Calidad (Q)","Bloqueado (B)"],ST:["Abierta","En revisión","Contención","Cerrada"],
 LT:["Rack","Staging o piso","Andén","Cuarentena","Patio"],LF:[["Pasillo","Rack","Nivel"],["Zona"],["Andén"],["Zona"],["Cajón"]]},
en:{title:"Quality alerts",sub:"Report findings with classification, failure mode and location",t1:"New alert",t2:"Alerts",t3:"Dashboard",site:"Site",all:"All",fam:"Family",cls:"Classification",mode:"Failure mode",oth:"Other",othP:"Describe the finding",sev:"Severity",est:"Product status",loc:"Location",prev:"Use the previous location",det:"Details",detP:"What happened and what you saw",act:"Immediate action",actP:"What you did to contain it",take:"Take photo",up:"Upload photo",ph:"photos",stamp:"Each photo gets an automatic date and time.",notify:"Will notify",save:"Save alert",ok:"Alert saved",eCls:"Choose a classification.",eMode:"Choose the failure mode.",eOth:"Describe the finding.",eLoc:"Complete the location.",ePh:"A critical alert needs at least one photo.",eV:"Enter the measured value.",eF:"Complete the mode fields.",new:"New alert",adv:"Advance stage",due:"Due",over:"Overdue",o1:"Open",o2:"Critical open",o3:"Avg. closing time",o4:"Overdue",d:"d",byc:"Alerts by classification (30 days)",rep:"Repeats by location",bys:"Site comparison",csv:"Download CSV",reset:"Reset sample data",none:"No data",flt:"Show",fo:"Open",fa:"All",val:"Measured value",rg:"Range",out:"Out of range",inr:"Within range",asset:"Asset number (trap or lamp)",code:"Code",lot:"Lot",qty:"Quantity",unit:"Unit (ECO)",line:"Carrier",note:"Demo with fictitious data. Saved only on this device. For offline work, the final version would send alerts when back online.",obsN:"alerts",cl:"Closed",
 FA:["Product","Storage and locations","Systems and data","Facilities and environment","Transport"],
 NT:["QA and Operations","Operations and Inventory","Inventory and Master Data","Maintenance and EHS","Shipping and QA"],
 CL:["Product","Labeling","Storage","Inventory","Master data","Environmental control","Pest control","Infrastructure","Housekeeping","Transport"],
 MD:["Wet product","Collapsed box","Leaning pallet","Pilferage","Damaged label","Label without information","Illegible lot","Wrong label","Pallet in aisle","Wrong slotting","Damaged pallet","Pallet count difference","Mixed lots","Location without inventory","Code not created","Incorrect data","Temperature out of range","High humidity","Trap with catch","Missing trap","Damaged rack","Door does not close","Unmarked spill","Wood debris","Trailer without seal","Dirty trailer"],
 SV:["Minor","Major","Critical"],ES:["No change","Quality (Q)","Blocked (B)"],ST:["Open","In review","Containment","Closed"],
 LT:["Rack","Staging or floor","Dock","Quarantine","Yard"],LF:[["Aisle","Rack","Level"],["Zone"],["Dock"],["Zone"],["Bay"]]},
de:{title:"Qualitätsmeldungen",sub:"Feststellungen mit Klassifizierung, Fehlerart und Platz melden",t1:"Neue Meldung",t2:"Meldungen",t3:"Dashboard",site:"Standort",all:"Alle",fam:"Familie",cls:"Klassifizierung",mode:"Fehlerart",oth:"Sonstiges",othP:"Beschreibe die Feststellung",sev:"Schweregrad",est:"Produktstatus",loc:"Platz",prev:"Vorherigen Platz verwenden",det:"Details",detP:"Was passiert ist und was du gesehen hast",act:"Sofortmaßnahme",actP:"Was du zur Eindämmung getan hast",take:"Foto aufnehmen",up:"Foto hochladen",ph:"Fotos",stamp:"Jedes Foto erhält automatisch Datum und Uhrzeit.",notify:"Benachrichtigt wird",save:"Meldung speichern",ok:"Meldung gespeichert",eCls:"Wähle eine Klassifizierung.",eMode:"Wähle die Fehlerart.",eOth:"Beschreibe die Feststellung.",eLoc:"Vervollständige den Platz.",ePh:"Eine kritische Meldung braucht mindestens ein Foto.",eV:"Gib den Messwert ein.",eF:"Fülle die Felder zur Fehlerart aus.",new:"Neue Meldung",adv:"Nächste Stufe",due:"Fällig",over:"Überfällig",o1:"Offen",o2:"Kritisch offen",o3:"Ø Schließzeit",o4:"Überfällig",d:"T",byc:"Meldungen nach Klassifizierung (30 Tage)",rep:"Wiederholungen je Platz",bys:"Standortvergleich",csv:"CSV herunterladen",reset:"Beispieldaten zurücksetzen",none:"Keine Daten",flt:"Anzeigen",fo:"Offen",fa:"Alle",val:"Messwert",rg:"Bereich",out:"Außerhalb des Bereichs",inr:"Im Bereich",asset:"Anlagennummer (Falle oder Lampe)",code:"Code",lot:"Charge",qty:"Menge",unit:"Einheit (ECO)",line:"Spedition",note:"Demo mit fiktiven Daten. Nur auf diesem Gerät gespeichert. Für Offline-Arbeit würde die Endversion Meldungen bei Verbindung senden.",obsN:"Meldungen",cl:"Geschlossen",
 FA:["Produkt","Lager und Plätze","Systeme und Daten","Anlagen und Umgebung","Transport"],
 NT:["QS und Betrieb","Betrieb und Bestand","Bestand und Stammdaten","Instandhaltung und EHS","Versand und QS"],
 CL:["Produkt","Kennzeichnung","Lagerung","Bestand","Stammdaten","Umgebungskontrolle","Schädlingskontrolle","Infrastruktur","Ordnung und Sauberkeit","Transport"],
 MD:["Nasses Produkt","Eingestürzter Karton","Schiefe Palette","Diebstahl","Beschädigtes Etikett","Etikett ohne Angaben","Unleserliche Charge","Falsches Etikett","Palette im Gang","Falsche Zuordnung","Beschädigte Palette","Bestandsdifferenz","Gemischte Chargen","Platz ohne Bestand","Code nicht angelegt","Falsche Daten","Temperatur außerhalb des Bereichs","Hohe Luftfeuchte","Falle mit Fang","Fehlende Falle","Beschädigtes Regal","Tür schließt nicht","Nicht markierte Pfütze","Holzreste","Fahrzeug ohne Siegel","Verschmutztes Fahrzeug"],
 SV:["Gering","Erheblich","Kritisch"],ES:["Keine Änderung","Qualität (Q)","Gesperrt (B)"],ST:["Offen","In Prüfung","Eindämmung","Geschlossen"],
 LT:["Regal","Bereitstellung oder Boden","Rampe","Quarantäne","Hof"],LF:[["Gang","Regal","Ebene"],["Zone"],["Rampe"],["Zone"],["Stellplatz"]]},
pt:{title:"Alertas de qualidade",sub:"Registre achados com classificação, modo de falha e local",t1:"Novo alerta",t2:"Alertas",t3:"Painel",site:"Site",all:"Todos",fam:"Família",cls:"Classificação",mode:"Modo de falha",oth:"Outro",othP:"Descreva o achado",sev:"Severidade",est:"Status do produto",loc:"Local",prev:"Usar o local anterior",det:"Detalhe",detP:"O que aconteceu e o que você viu",act:"Ação imediata",actP:"O que você fez para conter",take:"Tirar foto",up:"Enviar foto",ph:"fotos",stamp:"Cada foto leva data e hora automáticas.",notify:"Será avisado",save:"Salvar alerta",ok:"Alerta salvo",eCls:"Escolha uma classificação.",eMode:"Escolha o modo de falha.",eOth:"Descreva o achado.",eLoc:"Complete o local.",ePh:"Um alerta crítico precisa de pelo menos uma foto.",eV:"Digite o valor medido.",eF:"Complete os campos do modo.",new:"Novo alerta",adv:"Avançar etapa",due:"Vence",over:"Vencido",o1:"Abertos",o2:"Críticos abertos",o3:"Fechamento médio",o4:"Vencidos",d:"d",byc:"Alertas por classificação (30 dias)",rep:"Reincidência por local",bys:"Comparativo por site",csv:"Baixar CSV",reset:"Restaurar dados de exemplo",none:"Sem dados",flt:"Ver",fo:"Abertos",fa:"Todos",val:"Valor medido",rg:"Faixa",out:"Fora da faixa",inr:"Dentro da faixa",asset:"Número do ativo (armadilha ou lâmpada)",code:"Código",lot:"Lote",qty:"Quantidade",unit:"Unidade (ECO)",line:"Transportadora",note:"Demo com dados fictícios. Salvo só neste dispositivo. Para trabalhar sem internet, na versão final os alertas seriam enviados ao reconectar.",obsN:"alertas",cl:"Fechados",
 FA:["Produto","Armazém e locais","Sistema e dados","Instalações e ambiente","Transporte"],
 NT:["QA e Operações","Operações e Inventário","Inventário e Master Data","Manutenção e EHS","Expedição e QA"],
 CL:["Produto","Etiquetagem","Armazenagem","Inventário","Master data","Controle ambiental","Controle de pragas","Infraestrutura","Ordem e limpeza","Transporte"],
 MD:["Produto molhado","Caixa colapsada","Palete inclinado","Subtração","Etiqueta danificada","Etiqueta sem informação","Lote ilegível","Etiqueta errada","Palete no corredor","Setorização incorreta","Palete danificado","Diferença na estiva","Mistura de lotes","Local sem inventário","Código sem cadastro","Dados incorretos","Temperatura fora da faixa","Umidade alta","Armadilha com captura","Armadilha ausente","Rack danificado","Porta não fecha","Derramamento sem sinalização","Resíduos de madeira","Carreta sem lacre","Carreta suja"],
 SV:["Menor","Maior","Crítica"],ES:["Sem mudança","Qualidade (Q)","Bloqueado (B)"],ST:["Aberto","Em revisão","Contenção","Fechado"],
 LT:["Rack","Staging ou piso","Doca","Quarentena","Pátio"],LF:[["Corredor","Rack","Nível"],["Zona"],["Doca"],["Zona"],["Vaga"]]},
fr:{title:"Alertes qualité",sub:"Signalez des constats avec classification, mode de défaillance et emplacement",t1:"Nouvelle alerte",t2:"Alertes",t3:"Tableau de bord",site:"Site",all:"Tous",fam:"Famille",cls:"Classification",mode:"Mode de défaillance",oth:"Autre",othP:"Décrivez le constat",sev:"Gravité",est:"Statut du produit",loc:"Emplacement",prev:"Utiliser l'emplacement précédent",det:"Détail",detP:"Ce qui s'est passé et ce que vous avez vu",act:"Action immédiate",actP:"Ce que vous avez fait pour contenir",take:"Prendre une photo",up:"Importer une photo",ph:"photos",stamp:"Chaque photo porte la date et l'heure automatiquement.",notify:"Sera prévenu",save:"Enregistrer l'alerte",ok:"Alerte enregistrée",eCls:"Choisissez une classification.",eMode:"Choisissez le mode de défaillance.",eOth:"Décrivez le constat.",eLoc:"Complétez l'emplacement.",ePh:"Une alerte critique nécessite au moins une photo.",eV:"Saisissez la valeur mesurée.",eF:"Complétez les champs du mode.",new:"Nouvelle alerte",adv:"Étape suivante",due:"Échéance",over:"En retard",o1:"Ouvertes",o2:"Critiques ouvertes",o3:"Clôture moyenne",o4:"En retard",d:"j",byc:"Alertes par classification (30 jours)",rep:"Récurrences par emplacement",bys:"Comparaison par site",csv:"Télécharger le CSV",reset:"Réinitialiser les données d'exemple",none:"Aucune donnée",flt:"Voir",fo:"Ouvertes",fa:"Toutes",val:"Valeur mesurée",rg:"Plage",out:"Hors plage",inr:"Dans la plage",asset:"Numéro d'actif (piège ou lampe)",code:"Code",lot:"Lot",qty:"Quantité",unit:"Unité (ECO)",line:"Transporteur",note:"Démo avec des données fictives. Enregistré uniquement sur cet appareil. Hors ligne, la version finale enverrait les alertes à la reconnexion.",obsN:"alertes",cl:"Clôturées",
 FA:["Produit","Stockage et emplacements","Systèmes et données","Installations et environnement","Transport"],
 NT:["QA et Opérations","Opérations et Inventaire","Inventaire et Données de base","Maintenance et EHS","Expédition et QA"],
 CL:["Produit","Étiquetage","Stockage","Inventaire","Données de base","Contrôle environnemental","Lutte antiparasitaire","Infrastructure","Ordre et propreté","Transport"],
 MD:["Produit mouillé","Carton affaissé","Palette penchée","Vol","Étiquette endommagée","Étiquette sans information","Lot illisible","Mauvaise étiquette","Palette dans l'allée","Sectorisation incorrecte","Palette endommagée","Écart de palette","Mélange de lots","Emplacement sans stock","Code non créé","Données incorrectes","Température hors plage","Humidité élevée","Piège avec capture","Piège manquant","Rack endommagé","La porte ne ferme pas","Déversement non balisé","Débris de bois","Remorque sans scellé","Remorque sale"],
 SV:["Mineure","Majeure","Critique"],ES:["Sans changement","Qualité (Q)","Bloqué (B)"],ST:["Ouverte","En revue","Confinement","Clôturée"],
 LT:["Rack","Zone de préparation ou sol","Quai","Quarantaine","Cour"],LF:[["Allée","Rack","Niveau"],["Zone"],["Quai"],["Zone"],["Emplacement"]]},
zh:{title:"质量警报",sub:"按分类、失效模式和位置上报发现",t1:"新建警报",t2:"警报",t3:"看板",site:"站点",all:"全部",fam:"类别组",cls:"分类",mode:"失效模式",oth:"其他",othP:"描述发现的问题",sev:"严重程度",est:"产品状态",loc:"位置",prev:"使用上一个位置",det:"详情",detP:"发生了什么、你看到了什么",act:"即时措施",actP:"你做了什么来控制",take:"拍照",up:"上传照片",ph:"张照片",stamp:"每张照片自动带有日期和时间。",notify:"将通知",save:"保存警报",ok:"警报已保存",eCls:"请选择分类。",eMode:"请选择失效模式。",eOth:"请描述发现的问题。",eLoc:"请填写完整位置。",ePh:"严重警报至少需要一张照片。",eV:"请输入测量值。",eF:"请填写该模式的字段。",new:"新建警报",adv:"进入下一阶段",due:"到期",over:"已逾期",o1:"未关闭",o2:"未关闭的严重项",o3:"平均关闭时间",o4:"逾期",d:"天",byc:"按分类的警报(30 天)",rep:"各位置重复次数",bys:"站点对比",csv:"下载 CSV",reset:"重置示例数据",none:"暂无数据",flt:"查看",fo:"未关闭",fa:"全部",val:"测量值",rg:"范围",out:"超出范围",inr:"在范围内",asset:"设备编号(诱捕器或灯)",code:"编码",lot:"批次",qty:"数量",unit:"车辆编号(ECO)",line:"承运商",note:"演示使用虚构数据,仅保存在本设备上。离线时,正式版会在恢复联网后发送警报。",obsN:"条",cl:"已关闭",
 FA:["产品","仓库与位置","系统与数据","设施与环境","运输"],
 NT:["质量与运营","运营与库存","库存与主数据","维护与 EHS","发运与质量"],
 CL:["产品","标签","存储","库存","主数据","环境控制","虫害控制","基础设施","整洁与清洁","运输"],
 MD:["产品受潮","纸箱塌陷","托盘倾斜","盗失","标签破损","标签缺少信息","批号无法辨认","标签错误","托盘占用通道","分区错误","托盘损坏","托盘数量差异","批次混放","位置无库存","编码未建立","数据错误","温度超出范围","湿度过高","诱捕器有捕获","诱捕器缺失","货架损坏","门无法关闭","泄漏未标示","木屑杂物","车辆无封条","车辆不洁"],
 SV:["轻微","较重","严重"],ES:["不变","质检(Q)","冻结(B)"],ST:["未处理","审核中","遏制中","已关闭"],
 LT:["货架","暂存区或地面","月台","隔离区","场院"],LF:[["通道","货架","层"],["区域"],["月台"],["区域"],["车位"]]}};
const T=()=>TX[LANG]||TX.en;
const esc2=v=>String(v==null?"":v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pad=(n,l)=>String(n).padStart(l||2,"0");
const fmt=t=>{const d=new Date(t);return pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear();};
const sName=id=>(SITES.find(s=>s.id===id)||{n:id}).n;
const LP=["P","Z","A","Q","Y"];
function locStr(lt,f){return lt===0?"P"+f[0]+"-R"+f[1]+"-N"+f[2]:LP[lt]+"-"+f[0];}
/* ---------- datos ---------- */
const KEY="wq:alertas:v1";
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function seed(){const r=rng(1218),pick=a=>a[Math.floor(r()*a.length)],L=[],hot=[[0,[12,3,2]],[0,[4,11,1]],[2,[7]]];
 for(let i=0;i<44;i++){const m=Math.floor(r()*26),md=MODES[m],age=r()*40*DAY,ts=NOW-age,site=pick(["a","a","a","b","b","c","c","x"]);
  let lt=Math.floor(r()*5),f=lt===0?[1+Math.floor(r()*20),1+Math.floor(r()*30),1+Math.floor(r()*4)]:[1+Math.floor(r()*30)];
  if(i%7===0){const h=hot[i%3];lt=h[0];f=h[1].slice();}
  const sv=md[1],life=r(),st=age>12*DAY?(life<.8?3:2):age>4*DAY?(life<.5?3:life<.8?2:1):(life<.3?1:life<.5?2:0);
  const cl=st===3?ts+(0.5+r()*(sv===2?1.5:sv===1?4:8))*DAY:0;
  L.push({id:"AQ-"+pad(i+1,4),ts:ts,site:site,cls:md[0],mode:m,oth:"",sev:sv,est:md[2],lt:lt,loc:locStr(lt,f),det:"",act:"",ph:1+Math.floor(r()*3),st:st,cl:cl,x:{},seed:1});}
 return{al:L,n:44};}
function load(){let d=LS.get(KEY,null);if(!d||!d.al){d=seed();LS.set(KEY,d);}return d;}
function save(d){LS.set(KEY,d);}
/* ---------- estado ---------- */
const emptyF=()=>({site:null,sh:null,fam:null,cls:null,mode:null,oth:"",sev:1,est:0,lt:null,lf:["","",""],det:"",act:"",ph:[],x:{}});
const S={tab:"new",fs:"all",flt:"o",f:emptyF(),err:"",msg:"",last:null};
const siteOk=s=>S.fs==="all"||s===S.fs;
const dueOf=a=>a.ts+SLA[a.sev]*DAY;
const pill=(on,attr,txt)=>`<button type="button" class="aqc ${on?"on":""}" ${attr}>${esc2(txt)}</button>`;
const lbl=x=>`<p class="aql">${esc2(x)}</p>`;
function siteBar(){const t=T();return `<div class="aqw">${pill(S.fs==="all",'data-aq="fs:all"',t.all)}${SITES.map(s=>pill(S.fs===s.id,`data-aq="fs:${s.id}"`,s.n)).join("")}</div>`;}
function stepper(st,t){return `<div class="aqst">${t.ST.map((n,i)=>`<span class="${i<st?"d":i===st?"a":""}">${esc2(n)}</span>`).join("")}</div>`;}
function extra(F,t){const c=F.cls,m=F.mode;let h="";
 const inp=(k,l,ph,ty)=>`<div>${lbl(l)}<input data-aqf="x.${k}" ${ty?`type="${ty}" inputmode="decimal"`:""} value="${esc2(F.x[k]||"")}" placeholder="${esc2(ph||"")}"></div>`;
 if(c===5&&RANGE[m]){const R=RANGE[m],v=parseFloat(F.x.v),has=F.x.v!==undefined&&F.x.v!==""&&!isNaN(v),out=has&&(v<R[0]||v>R[1]);
  h=`<div class="aqx"><div class="aqg">${inp("v",t.val+" ("+R[2]+")","","number")}<div>${lbl(t.rg)}<div class="aqrg">${R[0]}–${R[1]} ${R[2]}</div></div></div>${has?`<p class="aqfl ${out?"bad":"good"}">${esc2(out?t.out:t.inr)}</p>`:""}</div>`;}
 else if(c===6)h=`<div class="aqx">${inp("as",t.asset,"T-014")}</div>`;
 else if(c===3)h=`<div class="aqx"><div class="aqg">${inp("code",t.code,"80910011")}${inp("lot",t.lot,"L2641")}</div>${inp("qty",t.qty,"24","number")}</div>`;
 else if(c===9)h=`<div class="aqx"><div class="aqg">${inp("eco",t.unit,"ECO-102")}${inp("line",t.line,"")}</div></div>`;
 return h;}
function viewNew(){const t=T(),F=S.f;
 let h='<div class="card"><h2 class="sh"><i>1</i>'+esc2(t.t1)+'</h2><p class="aqfo">AQ-'+pad((load().n||0)+1,4)+'</p>'
 +lbl(t.site)+'<div class="aqw">'+SITES.map(s=>pill(F.site===s.id,'data-aq="site:'+s.id+'"',s.n)).join("")+'</div>';
 if(F.site)h+=lbl(FOL.ui().shift)+'<div class="aqw">'+[1,2,3,4].map(n=>pill(F.sh===n,'data-aq="sh:'+n+'"',FOL.sh(n))).join("")+'</div>';
 if(F.site&&F.sh)h+=FOL.pHtml("alq")+lbl(t.fam)+'<div class="aqw">'+t.FA.map((n,i)=>pill(F.fam===i,'data-aq="fam:'+i+'"',n)).join("")+'</div>';
 if(F.fam!=null)h+=lbl(t.cls)+'<div class="aqw">'+FAMC[F.fam].map(c=>pill(F.cls===c,'data-aq="cls:'+c+'"',t.CL[c])).join("")+'</div>';
 if(F.cls!=null){const ms=[];MODES.forEach((m,i)=>{if(m[0]===F.cls)ms.push(i);});
  h+=lbl(t.mode)+'<div class="aqw">'+ms.map(i=>pill(F.mode===i,'data-aq="mode:'+i+'"',t.MD[i])).join("")+pill(F.mode===-1,'data-aq="mode:-1"',t.oth)+'</div>';
  if(F.mode===-1)h+='<input data-aqf="oth" value="'+esc2(F.oth)+'" placeholder="'+esc2(t.othP)+'" style="margin-top:8px">';
  if(F.mode!=null)h+=extra(F,t);}
 if(F.mode!=null){
  h+=lbl(t.sev)+'<div class="aqw">'+t.SV.map((n,i)=>pill(F.sev===i,'data-aq="sev:'+i+'"',n)).join("")+'</div>'
  +lbl(t.est)+'<div class="aqw">'+t.ES.map((n,i)=>pill(F.est===i,'data-aq="est:'+i+'"',n)).join("")+'</div>'
  +lbl(t.loc)+'<div class="aqw">'+t.LT.map((n,i)=>pill(F.lt===i,'data-aq="lt:'+i+'"',n)).join("")+'</div>';
  if(F.lt==null&&S.last)h+='<button type="button" class="btn" style="margin-top:8px;min-height:40px;padding:8px 12px;font-size:14px" data-aq="prevloc">'+esc2(t.prev)+' · '+esc2(S.last.loc)+'</button>';
  if(F.lt!=null){const n=F.lt===0?3:1;h+='<div class="aqg3" style="margin-top:8px">'+t.LF[F.lt].map((nm,i)=>'<div>'+lbl(nm)+'<input data-aqf="lf.'+i+'" inputmode="numeric" value="'+esc2(F.lf[i]||"")+'"></div>').join("")+'</div>';
   if(S.last&&F.lf.slice(0,n).every(x=>!String(x).trim()))h+='<button type="button" class="btn" style="margin-top:8px;min-height:40px;padding:8px 12px;font-size:14px" data-aq="prevloc">'+esc2(t.prev)+' · '+esc2(S.last.loc)+'</button>';
   if(F.lf.slice(0,n).every(x=>String(x).trim())){
    h+=lbl(t.det)+'<textarea data-aqf="det" rows="3" placeholder="'+esc2(t.detP)+'">'+esc2(F.det)+'</textarea>'
    +lbl(t.act)+'<input data-aqf="act" value="'+esc2(F.act)+'" placeholder="'+esc2(t.actP)+'">'
    +'<div class="row3" style="margin-top:10px"><button type="button" class="btn" data-aq="take">'+esc2(t.take)+'</button><button type="button" class="btn" data-aq="up">'+esc2(t.up)+'</button></div>'
    +'<div class="aqth">'+F.ph.map(p=>'<figure><img src="'+p.u+'" alt=""><figcaption>'+esc2(p.t)+'</figcaption></figure>').join("")+'</div><p class="mu" style="font-size:12px;margin:4px 0 0">'+F.ph.length+' '+esc2(t.ph)+' · '+esc2(t.stamp)+'</p>'
    +'<p class="mu" style="font-size:13px;margin:12px 0 0">'+esc2(t.notify)+': <b>'+esc2(t.NT[F.fam])+'</b></p>'
    +'<p class="aqer">'+esc2(S.err)+'</p><button type="button" class="btn pri" style="width:100%" data-aq="save">'+esc2(t.save)+'</button>';}}}
 else h+='<p class="aqer">'+esc2(S.err)+'</p>';
 if(S.msg)h+='<p class="aqok">'+esc2(S.msg)+'</p>'+(S.lastId?'<button type="button" class="btn" style="width:100%;margin-top:8px" data-aq="pdf:'+esc2(S.lastId)+'">'+esc2(FOL.ui().pdf)+'</button>':'');
 return h+'<p class="mu" style="font-size:12px;margin:10px 0 0">'+esc2(t.note)+'</p></div>';}
function card(a,t,adv){const od=a.st<3&&Date.now()>dueOf(a);
 return `<div class="aqac"><div class="aqh"><b>${esc2(FOL.of("ALQ",a))} · ${esc2(a.mode>=0?t.MD[a.mode]:(a.oth||t.oth))}</b><span class="aqbd s${a.sev}">${esc2(t.SV[a.sev])}</span></div>
 <p class="mu" style="font-size:12px;margin:2px 0 0">${esc2(t.CL[a.cls])} · ${esc2(a.on?a.on+(a.op?" ("+a.op+")":"")+" · ":"")}${esc2(sName(a.site))}${a.sh?" · "+esc2(FOL.ui().shift)+" "+esc2(FOL.sh(a.sh)):""} · ${esc2(a.loc)} · ${esc2(FOL.dd(a.day,a.ts))}</p>
 ${a.est?`<p style="font-size:12px;margin:2px 0 0">${esc2(t.ES[a.est])}</p>`:""}
 ${stepper(a.st,t)}
 ${a.st<3?`<div class="aqrow"><span class="aqbd ${od?"s2":"s0"}">${esc2(od?t.over:t.due+" "+fmt(dueOf(a)))}</span><button type="button" class="btn" style="min-height:40px;padding:8px 12px;font-size:14px" data-aq="pdf:${esc2(a.id)}">${esc2(FOL.ui().pdf)}</button><button type="button" class="btn" style="min-height:40px;padding:8px 12px;font-size:14px" data-aq="adv:${esc2(a.id)}">${esc2(t.adv)}</button></div>`:`<div class="aqrow" style="justify-content:flex-end"><button type="button" class="btn" style="min-height:40px;padding:8px 12px;font-size:14px" data-aq="pdf:${esc2(a.id)}">${esc2(FOL.ui().pdf)}</button></div>`}</div>`;}
const nmOf=(a,t)=>a.mode>=0?t.MD[a.mode]:(a.oth||t.oth);
function listAl(){const t=T(),D=load(),q=(FOL.Q.alq||"").trim().toLowerCase();let L=D.al.filter(a=>siteOk(a.site));if(S.flt==="o")L=L.filter(a=>a.st<3);
 if(q)L=L.filter(a=>[FOL.of("ALQ",a),a.loc,nmOf(a,t),t.CL[a.cls],a.det,a.act,sName(a.site),a.on,a.op].join(" ").toLowerCase().indexOf(q)>=0);return L.sort((a,b)=>b.ts-a.ts);}
function viewList(){const t=T(),u=FOL.ui(),L=listAl();
 return `<div class="card"><h2 class="sh"><i>2</i>${esc2(t.t2)}<em>${L.length}</em></h2>${siteBar()}<div class="aqw" style="margin-top:6px">${pill(S.flt==="o",'data-aq="flt:o"',t.fo)}${pill(S.flt==="a",'data-aq="flt:a"',t.fa)}</div>
 <div class="aqrow" style="margin-top:10px"><input data-fq="alq" value="${esc2(FOL.Q.alq||"")}" placeholder="${esc2(u.srch)}" style="flex:1"><button type="button" class="btn" style="min-height:44px;padding:8px 12px;font-size:14px" data-aq="xls">${esc2(u.xls)} (${L.length})</button></div>
 ${L.length?L.slice(0,25).map(a=>card(a,t)).join(""):`<p class="mu" style="margin-top:10px">${esc2(t.none)}</p>`}</div>`;}
function viewDash(){const t=T(),D=load(),A=D.al.filter(a=>siteOk(a.site)),open=A.filter(a=>a.st<3),crit=open.filter(a=>a.sev===2),over=open.filter(a=>Date.now()>dueOf(a));
 const cl=A.filter(a=>a.st===3&&a.cl),avg=cl.length?(cl.reduce((s,a)=>s+(a.cl-a.ts),0)/cl.length/DAY):null;
 const kp=(l,v,c)=>`<div class="aqk"><span>${esc2(l)}</span><b ${c?`style="color:${c}"`:""}>${v}</b></div>`;
 let h=`<div class="card"><h2 class="sh"><i>3</i>${esc2(t.t3)}</h2>${siteBar()}<div class="aqg" style="margin-top:10px">${kp(t.o1,open.length)}${kp(t.o2,crit.length,"var(--er)")}${kp(t.o3,avg==null?"–":avg.toFixed(1)+" "+t.d)}${kp(t.o4,over.length,"var(--wn)")}</div>`;
 const r30=A.filter(a=>NOW-a.ts<=30*DAY),by=t.CL.map((n,i)=>[n,r30.filter(a=>a.cls===i).length]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,by[0][1]);
 h+=`<p class="aqcat">${esc2(t.byc)}</p>${by.filter(x=>x[1]).map(x=>`<div class="aqbar"><span>${esc2(x[0])}</span><div><i style="width:${Math.round(100*x[1]/mx)}%"></i></div><b>${x[1]}</b></div>`).join("")}`;
 const rp={};A.forEach(a=>{const k=sName(a.site)+" · "+a.loc;rp[k]=(rp[k]||0)+1;});const rl=Object.entries(rp).filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,5);
 h+=`<p class="aqcat">${esc2(t.rep)}</p>${rl.length?rl.map(x=>`<div class="aqrr"><span>${esc2(x[0])}</span><span class="aqbd ${x[1]>=3?"s2":"s1"}">${x[1]}</span></div>`).join(""):`<p class="mu">${esc2(t.none)}</p>`}`;
 h+=`<p class="aqcat">${esc2(t.bys)}</p><div class="aqtb"><div class="aqt0"><span></span><span>${esc2(t.obsN)}</span><span>${esc2(t.o1)}</span><span>${esc2(t.o2)}</span></div>${SITES.map(s=>{const x=D.al.filter(a=>a.site===s.id),o=x.filter(a=>a.st<3);return `<div><span>${esc2(s.n)}</span><span>${x.length}</span><span>${o.length}</span><span>${o.filter(a=>a.sev===2).length}</span></div>`;}).join("")}</div>
 <div class="row3"><button type="button" class="btn" data-aq="xls">${esc2(FOL.ui().ex)}</button><button type="button" class="btn" data-aq="reset">${esc2(t.reset)}</button></div></div>`;
 return h;}
const CSS=`.aqw{display:flex;flex-wrap:wrap;gap:6px}.aqc{font:inherit;font-size:14px;font-weight:600;padding:8px 12px;border-radius:99px;border:0;background:var(--in);color:var(--tx);cursor:pointer}.aqc.on{background:var(--pb);color:#fff}
.aql{font-size:13px;font-weight:600;color:var(--mu);margin:12px 0 6px}.aqfo{font-family:ui-monospace,monospace;font-size:13px;color:var(--ac);margin:2px 0 0}.aqg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.aqg3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.aqg3 .aql,.aqg .aql{margin-top:4px}
.aqx{background:var(--acb);border-radius:12px;padding:8px 12px 12px;margin-top:10px}.aqrg{background:var(--in);border-radius:12px;padding:12px 14px;font-size:17px}.aqfl{font-weight:700;font-size:13px;margin:8px 0 0}.aqfl.bad{color:var(--er)}.aqfl.good{color:var(--ok)}
.aqer{color:var(--er);font-size:13px;min-height:18px;margin:8px 0 4px}.aqok{background:var(--okb);color:var(--ok);border-radius:12px;padding:10px 12px;font-weight:600;margin:10px 0 0;font-size:14px}
.aqth{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.aqth figure{margin:0;width:78px}.aqth img{width:78px;height:58px;object-fit:cover;border-radius:10px}.aqth figcaption{font-size:10px;color:var(--mu);line-height:1.2}
.aqac{border-top:.5px solid var(--bd);padding:12px 0}.aqh{display:flex;justify-content:space-between;gap:8px;align-items:flex-start;font-size:14px}.aqbd{font-size:11px;font-weight:700;padding:3px 8px;border-radius:99px;white-space:nowrap}.aqbd.s0{background:var(--in);color:var(--tx)}.aqbd.s1{background:var(--wnb);color:var(--wn)}.aqbd.s2{background:var(--erb);color:var(--er)}
.aqrow{display:flex;justify-content:space-between;align-items:center;margin-top:8px}.aqst{display:flex;margin:8px 0 2px}.aqst span{flex:1;text-align:center;font-size:10px;color:var(--mu);position:relative;padding-top:14px}.aqst span:before{content:"";position:absolute;top:1px;left:50%;width:9px;height:9px;border-radius:50%;background:var(--bd);transform:translateX(-50%)}.aqst span.d:before{background:var(--ok)}.aqst span.a:before{background:var(--pb);box-shadow:0 0 0 3px var(--acs)}.aqst span.a{color:var(--tx);font-weight:700}
.aqk{background:var(--in);border-radius:12px;padding:10px 12px}.aqk span{display:block;font-size:12px;color:var(--mu)}.aqk b{font-size:24px}.aqcat{font-size:13px;font-weight:700;color:var(--ac);margin:16px 0 6px}
.aqbar{display:grid;grid-template-columns:120px 1fr 24px;gap:8px;align-items:center;font-size:12px;margin:4px 0}.aqbar div{height:8px;background:var(--in);border-radius:4px;overflow:hidden}.aqbar i{display:block;height:100%;background:var(--pb)}.aqbar b{text-align:right}
.aqrr{display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-top:.5px solid var(--bd);font-size:14px}.aqtb>div{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:6px;padding:6px 0;border-top:.5px solid var(--bd);font-size:14px}.aqtb .aqt0{border-top:0;font-size:11px;color:var(--mu);font-weight:600}`;
function view(){const t=T();
 const tabs=`<div class="seg" style="grid-template-columns:repeat(3,1fr)">${[["new",t.t1],["list",t.t2],["dash",t.t3]].map(x=>`<button type="button" class="${S.tab===x[0]?"on":""}" data-aq="tab:${x[0]}">${esc2(x[1])}</button>`).join("")}</div>`;
 return `<style>${CSS}</style><div class="card" style="padding:12px 16px"><h2 class="sh" style="margin:0">${esc2(t.title)}</h2><p class="mu" style="margin:4px 0 0;font-size:13px">${esc2(t.sub)}</p>${tabs}</div>${S.tab==="new"?viewNew():S.tab==="list"?viewList():viewDash()}`;}
/* ---------- acciones ---------- */
function setF(p,v){const F=S.f,a=p.split(".");if(a.length===2)F[a[0]][a[1]]=v;else F[p]=v;}
const locDone=F=>F.lt!=null&&F.lf.slice(0,F.lt===0?3:1).every(x=>String(x).trim());
document.addEventListener("input",e=>{const f=e.target.closest("[data-aqf]");if(!f)return;const p=f.dataset.aqf,w=locDone(S.f);setF(p,f.value);
 if(p==="x.v"||(p.indexOf("lf.")===0&&w!==locDone(S.f))){const pos=f.selectionStart;render();const el=document.querySelector('[data-aqf="'+p+'"]');if(el){el.focus();try{el.setSelectionRange(pos,pos);}catch(_){}}}});
function addPhoto(cap){const i=document.createElement("input");i.type="file";i.accept="image/*";if(cap)i.setAttribute("capture","environment");i.onchange=async()=>{const f=i.files&&i.files[0];if(f){const d=new Date();let u=await FOL.shrink(f);if(!u){try{u=URL.createObjectURL(f);}catch(_){}}S.f.ph.push({u:u,t:fmt(d)+" "+pad(d.getHours())+":"+pad(d.getMinutes())});render();}};i.click();}
function csv(){const t=T(),D=load(),q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
 const rows=[["id","fecha","site","clasificacion","modo","severidad","estatus_producto","ubicacion","etapa","vence"]].concat(D.al.map(a=>[a.id,fmt(a.ts),sName(a.site),t.CL[a.cls],a.mode>=0?t.MD[a.mode]:a.oth,t.SV[a.sev],t.ES[a.est],a.loc,t.ST[a.st],fmt(dueOf(a))]));
 const b=new Blob(["\ufeff"+rows.map(r=>r.map(q).join(",")).join("\n")],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="alertas-calidad.csv";document.body.appendChild(a);a.click();a.remove();}
function xlsAl(){const t=T(),u=FOL.ui(),L=S.tab==="list"?listAl():load().al.filter(a=>siteOk(a.site)).sort((a,b)=>b.ts-a.ts);
 const ex=a=>{const x=a.x||{},o=[];if(x.v!==undefined&&x.v!=="")o.push((RANGE[a.mode]?RANGE[a.mode][2]+": ":"")+x.v);if(x.as)o.push(t.asset+": "+x.as);if(x.code)o.push(t.code+": "+x.code);if(x.lot)o.push(t.lot+": "+x.lot);if(x.qty)o.push(t.qty+": "+x.qty);if(x.eco)o.push(t.unit+": "+x.eco);if(x.line)o.push(t.line+": "+x.line);return o.join(" | ");};
 const rows=[[u.folio,u.date+" / "+u.time,u.site,u.shift,u.fam,u.cls,u.mode,u.sev,u.prod,u.loc,"Datos",u.det,u.act,u.stage,u.due,u.closed,u.ph,u.by2,u.day,u.role]].concat(L.map(a=>{const fam=FAMC.findIndex(g=>g.indexOf(a.cls)>=0);return[FOL.of("ALQ",a),new Date(a.ts),sName(a.site),FOL.sh(a.sh),t.FA[fam],t.CL[a.cls],nmOf(a,t),t.SV[a.sev],t.ES[a.est]||"",a.loc,ex(a),a.det||"",a.act||"",t.ST[a.st],new Date(dueOf(a)),a.cl?new Date(a.cl):"",a.ph||0,a.by||"Demo",FOL.dd(a.day,a.ts),a.op||""];}));
 rows[0][10]={es:"Datos adicionales",en:"Extra data",de:"Zusatzdaten",pt:"Dados adicionais",fr:"Données supplémentaires",zh:"附加数据"}[FOL.lang()];
 FOL.xlsx("Alertas_calidad_"+FOL.ymd(Date.now()),[{n:t.title,rows:rows}]);}
function pdfAl(id){const D=load(),a=D.al.find(x=>x.id===id);if(!a)return;const pl=FOL.pdfLang(),t=TX[pl]||TX.en,l=FOL.L[pl],f=FOL.of("ALQ",a),x=a.x||{},fam=FAMC.findIndex(g=>g.indexOf(a.cls)>=0),rows=[];
 rows.push([l.cls,t.CL[a.cls]],[l.mode,nmOf(a,t)],[l.sev,t.SV[a.sev]]);if(a.est)rows.push([l.prod,t.ES[a.est]]);
 rows.push([l.site,sName(a.site)],[l.shift,FOL.sh(a.sh,pl)],[l.loc,a.loc],[l.day,FOL.dd(a.day,a.ts)],[l.time,FOL.ftm(a.ts)]);
 if(x.v!==undefined&&x.v!==""&&RANGE[a.mode])rows.push([t.val,x.v+" "+RANGE[a.mode][2]+" ("+t.rg+" "+RANGE[a.mode][0]+"-"+RANGE[a.mode][1]+")"]);
 if(x.as)rows.push([t.asset,x.as]);if(x.code)rows.push([t.code,x.code]);if(x.lot)rows.push([t.lot,x.lot]);if(x.qty)rows.push([t.qty,x.qty]);if(x.eco)rows.push([t.unit,x.eco]);if(x.line)rows.push([t.line,x.line]);
 rows.push([l.stage,t.ST[a.st]],[l.due,fmt(dueOf(a))]);if(a.cl)rows.push([l.closed,fmt(a.cl)]);rows.push([l.rpt,FOL.who2(a.on,a.op)||a.by||"Demo"],[l.notify,t.NT[fam]||""]);
 FOL.pdf({folio:f,title:l.alqT,status:t.ST[a.st],rows:rows,blocks:[[l.det,a.det],[l.act,a.act]],photos:FOL.getPh(f),nph:a.ph||0,sign:[l.rpt,l.rev]});}
document.addEventListener("click",e=>{const b=e.target.closest("[data-aq]");if(!b)return;const v=b.dataset.aq.split(":"),t=T(),F=S.f;
 if(v[0]==="tab"){S.tab=v[1];S.err="";S.msg="";}
 else if(v[0]==="fs")S.fs=v[1];
 else if(v[0]==="flt")S.flt=v[1];
 else if(v[0]==="site"){F.site=v[1];S.msg="";}
 else if(v[0]==="sh"){F.sh=+v[1];S.msg="";}
 else if(v[0]==="fam"){F.fam=+v[1];F.cls=null;F.mode=null;F.x={};S.err="";}
 else if(v[0]==="cls"){F.cls=+v[1];F.mode=null;F.x={};S.err="";}
 else if(v[0]==="mode"){const m=+v[1];F.mode=m;F.x={};if(m>=0){F.sev=MODES[m][1];F.est=MODES[m][2];}S.err="";}
 else if(v[0]==="sev")F.sev=+v[1];
 else if(v[0]==="est")F.est=+v[1];
 else if(v[0]==="lt"){F.lt=+v[1];F.lf=["","",""];}
 else if(v[0]==="prevloc"&&S.last){F.lt=S.last.lt;F.lf=S.last.lf.slice();}
 else if(v[0]==="take"){addPhoto(true);return;}
 else if(v[0]==="up"){addPhoto(false);return;}
 else if(v[0]==="save"){const n=F.lt===0?3:1;
  if(FOL.pErr("alq"))S.err=FOL.pErr("alq");else if(F.cls==null)S.err=t.eCls;else if(F.mode==null)S.err=t.eMode;else if(F.mode===-1&&!F.oth.trim())S.err=t.eOth;
  else if(F.cls===5&&RANGE[F.mode]&&isNaN(parseFloat(F.x.v)))S.err=t.eV;
  else if(F.cls===6&&!(F.x.as||"").trim())S.err=t.eF;else if(F.cls===3&&!((F.x.code||"").trim()&&(F.x.lot||"").trim()))S.err=t.eF;else if(F.cls===9&&!((F.x.eco||"").trim()))S.err=t.eF;
  else if(F.lf.slice(0,n).some(x=>!String(x).trim()))S.err=t.eLoc;
  else if(F.sev===2&&F.ph.length===0)S.err=t.ePh;
  else{const D=load();D.n=(D.n||0)+1;const id="AQ-"+pad(D.n,4),fo=FOL.next("ALQ",F.site,Date.now()),loc=locStr(F.lt,F.lf.map(x=>String(x).trim()));
   D.al.push({id:id,ts:Date.now(),site:F.site,cls:F.cls,mode:F.mode,oth:F.oth.trim(),sev:F.sev,est:F.est,lt:F.lt,loc:loc,det:F.det.trim(),act:F.act.trim(),ph:F.ph.length,st:0,cl:0,x:Object.assign({},F.x),f:fo,sh:F.sh,day:FOL.pGet("alq").day,on:FOL.pGet("alq").on.trim(),op:FOL.pGet("alq").op.trim(),by:FOL.pGet("alq").on.trim()||FOL.whoName()});save(D);FOL.putPh(fo,F.ph.map(p=>({d:/^data:/.test(p.u)?p.u:"",t:p.t})));S.lastId=id;
   S.last={lt:F.lt,lf:F.lf.slice(),loc:loc};FOL.pReset("alq");S.msg=t.ok+" · "+FOL.ui().folio+" "+fo;S.err="";S.f=Object.assign(emptyF(),{site:F.site,sh:F.sh});}}
 else if(v[0]==="adv"){const D=load(),a=D.al.find(x=>x.id===v[1]);if(a&&a.st<3){a.st++;if(a.st===3)a.cl=Date.now();save(D);}}
 else if(v[0]==="xls"){xlsAl();return;}
 else if(v[0]==="pdf"){pdfAl(v[1]);return;}
 else if(v[0]==="reset"){save(seed());}
 render();});
/* ---------- registro ---------- */
const NAME={es:"Alertas de calidad",en:"Quality alerts",de:"Qualitätsmeldungen",pt:"Alertas de qualidade",fr:"Alertes qualité",zh:"质量警报"};
TNAME.alq=(NAME[LANG]||NAME.en);
if(MORE.indexOf("alq")<0)MORE.splice(Math.max(0,MORE.indexOf("wms")+1),0,"alq");
if(!TILES.some(x=>x[0]==="alq"))TILES.push(["alq",T().title,T().sub]);
IC.alq='<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17v.01"/>';
window.viewAlq=view;
window.alqApi={seed:seed,load:load};
})();
