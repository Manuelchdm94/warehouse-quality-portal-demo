/* Seguridad: tarjetas STOP y BBS (observación de comportamientos) para centros de distribución.
   Varios sites / extensiones. Todo corre en el dispositivo (localStorage). Datos de ejemplo ficticios. */
(function(){
"use strict";
const DAY=864e5,NOW=Date.now();
const SITES=[{id:"a",n:"Site A"},{id:"b",n:"Site B"},{id:"c",n:"Site C"},{id:"x",n:"Ext. A1"}];
const BHC=[0,0,1,1,2,3,3,4,4,5,6,7];
const LOCP=["P-12 · R-03 · N-2","Z-04","A-07","Q-01","Y-02"];
const TX={
es:{title:"Seguridad: STOP y BBS",sub:"Observaciones de seguridad en el centro de distribución",t1:"Tarjeta STOP",t2:"Lista BBS",t3:"Tablero",t4:"Reconocimientos",site:"Site",all:"Todos",area:"Área",shift:"Turno",lt:"Tipo de ubicación",loc:"Ubicación",kind:"¿Qué viste?",cat:"Categoría",det:"Detalle",detP:"Describe lo que observaste",did:"¿Qué hiciste?",agree:"Acuerdo con la persona o el equipo",agreeP:"Qué se acordó hacer",anon:"No registrar nombres",take:"Tomar foto",up:"Subir foto",ph:"fotos",save:"Guardar tarjeta",ok:"Tarjeta guardada",eCat:"Elige una categoría.",eLoc:"Escribe la ubicación.",eDet:"Escribe un detalle breve.",eKind:"Elige qué viste.",new:"Nueva tarjeta",bt:"Lista de comportamientos BBS",bd:"Marca cada comportamiento que observes. Lo importante es conversar, no castigar.",bs:"Seguro",br:"En riesgo",bn:"N/A",pct:"Comportamiento seguro",fb:"Di retroalimentación en el momento",bsave:"Guardar observación BBS",bok:"Observación BBS guardada",bE:"Marca al menos un comportamiento.",o1:"Tarjetas y observaciones",o2:"Comportamiento seguro",o3:"Actos y condiciones inseguras",o4:"Acciones abiertas",byc:"Inseguras por categoría",trend:"Observaciones por semana",bys:"Comparativo por site",acts:"Acciones abiertas",close:"Cerrar",closed:"Cerrada",csv:"Descargar CSV",reset:"Restablecer datos de ejemplo",rt:"Comportamientos seguros observados",re:"Aún no hay reconocimientos.",tipsT:"Cómo dar retroalimentación",tip1:"Observa y espera a que sea seguro hablar.",tip2:"Reconoce lo que está bien y conversa sobre el riesgo.",tip3:"Acuerda una acción y da seguimiento.",note:"Demo con datos ficticios. Las tarjetas se guardan solo en este dispositivo. El enfoque es preventivo, no punitivo.",p7:"7 días",p30:"30 días",p42:"6 semanas",folio:"Folio",none:"Sin datos",obsN:"obs.",pSafe:"% seguro",sAct:"Abiertas",
 sp:["Usó correctamente el paso peatonal y esperó la señal.","Pidió ayuda para mover una carga pesada.","Señalizó un derrame antes de limpiarlo.","Verificó las calzas antes de abrir la unidad."],
 AR:["Recibo","Almacenamiento","Picking","Embarque","Devoluciones","Patio"],LT:["Rack","Staging o piso","Andén","Cuarentena","Patio"],
 K:["Comportamiento seguro","Acto inseguro","Condición insegura"],
 CT:["Montacargas y equipo móvil","Manejo de cargas","Racks y trabajo en altura","Andenes y unidades","EPP y ropa de trabajo","Orden y pasillos","Ergonomía y distracciones","Emergencias"],
 BH:["Respeta pasos peatonales y cruces con montacargas","Operador usa cinturón y velocidad adecuada","Levanta con técnica o ayuda mecánica","Tarimas estables y bien estibadas","Usa plataforma o escalera adecuada en altura","Calzas y control de la unidad en el andén","Respeta el borde del andén","Usa chaleco y calzado de seguridad","Usa guantes o protección según la tarea","Pasillos libres y derrames señalizados","No usa celular al caminar","Salidas y extintores despejados"],
 DD:["Conversé","Corregí","Detuve la tarea","Avisé al líder","Reconocí"]},
en:{title:"Safety: STOP and BBS",sub:"Safety observations in the distribution center",t1:"STOP card",t2:"BBS checklist",t3:"Dashboard",t4:"Recognition",site:"Site",all:"All",area:"Area",shift:"Shift",lt:"Location type",loc:"Location",kind:"What did you see?",cat:"Category",det:"Details",detP:"Describe what you observed",did:"What did you do?",agree:"Agreement with the person or team",agreeP:"What was agreed",anon:"Don't record names",take:"Take photo",up:"Upload photo",ph:"photos",save:"Save card",ok:"Card saved",eCat:"Choose a category.",eLoc:"Enter the location.",eDet:"Enter a short detail.",eKind:"Choose what you saw.",new:"New card",bt:"BBS behavior checklist",bd:"Mark each behavior you observe. The point is to talk, not to punish.",bs:"Safe",br:"At risk",bn:"N/A",pct:"Safe behavior",fb:"I gave feedback on the spot",bsave:"Save BBS observation",bok:"BBS observation saved",bE:"Mark at least one behavior.",o1:"Cards and observations",o2:"Safe behavior",o3:"Unsafe acts and conditions",o4:"Open actions",byc:"Unsafe by category",trend:"Observations per week",bys:"Site comparison",acts:"Open actions",close:"Close",closed:"Closed",csv:"Download CSV",reset:"Reset sample data",rt:"Safe behaviors observed",re:"No recognition yet.",tipsT:"How to give feedback",tip1:"Observe and wait until it is safe to talk.",tip2:"Recognize what is right and talk about the risk.",tip3:"Agree on an action and follow up.",note:"Demo with fictitious data. Cards are saved only on this device. The approach is preventive, not punitive.",p7:"7 days",p30:"30 days",p42:"6 weeks",folio:"ID",none:"No data",obsN:"obs.",pSafe:"% safe",sAct:"Open",
 sp:["Used the pedestrian crossing correctly and waited for the signal.","Asked for help to move a heavy load.","Marked off a spill before cleaning it.","Checked the wheel chocks before opening the trailer."],
 AR:["Receiving","Storage","Picking","Shipping","Returns","Yard"],LT:["Rack","Staging or floor","Dock","Quarantine","Yard"],
 K:["Safe behavior","Unsafe act","Unsafe condition"],
 CT:["Forklifts and mobile equipment","Load handling","Racks and work at height","Docks and trailers","PPE and work clothing","Housekeeping and aisles","Ergonomics and distractions","Emergencies"],
 BH:["Uses crosswalks and forklift crossings","Operator wears seat belt and keeps safe speed","Lifts with technique or mechanical aid","Pallets are stable and well stacked","Uses proper platform or ladder at height","Wheel chocks and trailer control at the dock","Keeps away from the dock edge","Wears vest and safety shoes","Wears gloves or protection for the task","Aisles clear and spills marked","Does not use phone while walking","Exits and extinguishers are clear"],
 DD:["Talked","Corrected","Stopped the task","Told the lead","Recognized"]},
de:{title:"Sicherheit: STOP und BBS",sub:"Sicherheitsbeobachtungen im Distributionszentrum",t1:"STOP-Karte",t2:"BBS-Liste",t3:"Dashboard",t4:"Anerkennung",site:"Standort",all:"Alle",area:"Bereich",shift:"Schicht",lt:"Platzart",loc:"Platz",kind:"Was hast du gesehen?",cat:"Kategorie",det:"Details",detP:"Beschreibe, was du beobachtet hast",did:"Was hast du getan?",agree:"Vereinbarung mit Person oder Team",agreeP:"Was wurde vereinbart",anon:"Keine Namen erfassen",take:"Foto aufnehmen",up:"Foto hochladen",ph:"Fotos",save:"Karte speichern",ok:"Karte gespeichert",eCat:"Wähle eine Kategorie.",eLoc:"Gib den Platz ein.",eDet:"Gib ein kurzes Detail ein.",eKind:"Wähle, was du gesehen hast.",new:"Neue Karte",bt:"BBS-Verhaltensliste",bd:"Markiere jedes beobachtete Verhalten. Es geht um das Gespräch, nicht um Strafe.",bs:"Sicher",br:"Riskant",bn:"k. A.",pct:"Sicheres Verhalten",fb:"Ich habe sofort Feedback gegeben",bsave:"BBS-Beobachtung speichern",bok:"BBS-Beobachtung gespeichert",bE:"Markiere mindestens ein Verhalten.",o1:"Karten und Beobachtungen",o2:"Sicheres Verhalten",o3:"Unsichere Handlungen und Zustände",o4:"Offene Maßnahmen",byc:"Unsicher nach Kategorie",trend:"Beobachtungen pro Woche",bys:"Standortvergleich",acts:"Offene Maßnahmen",close:"Schließen",closed:"Geschlossen",csv:"CSV herunterladen",reset:"Beispieldaten zurücksetzen",rt:"Beobachtetes sicheres Verhalten",re:"Noch keine Anerkennung.",tipsT:"So gibst du Feedback",tip1:"Beobachte und warte, bis es sicher ist zu sprechen.",tip2:"Erkenne Gutes an und sprich das Risiko an.",tip3:"Vereinbare eine Maßnahme und verfolge sie nach.",note:"Demo mit fiktiven Daten. Karten werden nur auf diesem Gerät gespeichert. Der Ansatz ist vorbeugend, nicht strafend.",p7:"7 Tage",p30:"30 Tage",p42:"6 Wochen",folio:"Nr.",none:"Keine Daten",obsN:"Beob.",pSafe:"% sicher",sAct:"Offen",
 sp:["Hat den Fußgängerweg richtig genutzt und das Signal abgewartet.","Hat um Hilfe für eine schwere Last gebeten.","Hat eine Pfütze abgesichert, bevor er sie aufgewischt hat.","Hat die Unterlegkeile vor dem Öffnen des Fahrzeugs geprüft."],
 AR:["Wareneingang","Lagerung","Kommissionierung","Versand","Retouren","Hof"],LT:["Regal","Bereitstellung oder Boden","Rampe","Quarantäne","Hof"],
 K:["Sicheres Verhalten","Unsichere Handlung","Unsicherer Zustand"],
 CT:["Stapler und mobile Geräte","Lastenhandhabung","Regale und Arbeiten in der Höhe","Rampen und Fahrzeuge","PSA und Arbeitskleidung","Ordnung und Gänge","Ergonomie und Ablenkung","Notfälle"],
 BH:["Nutzt Fußgängerwege und Staplerkreuzungen","Fahrer ist angeschnallt und fährt angepasst","Hebt mit Technik oder Hilfsmittel","Paletten stabil und gut gestapelt","Nutzt passende Plattform oder Leiter in der Höhe","Unterlegkeile und Fahrzeugkontrolle an der Rampe","Hält Abstand zur Rampenkante","Trägt Weste und Sicherheitsschuhe","Trägt Handschuhe oder Schutz je nach Aufgabe","Gänge frei und Pfützen gekennzeichnet","Nutzt kein Handy beim Gehen","Ausgänge und Feuerlöscher frei"],
 DD:["Gesprochen","Korrigiert","Arbeit gestoppt","Leitung informiert","Anerkannt"]},
pt:{title:"Segurança: STOP e BBS",sub:"Observações de segurança no centro de distribuição",t1:"Cartão STOP",t2:"Lista BBS",t3:"Painel",t4:"Reconhecimentos",site:"Site",all:"Todos",area:"Área",shift:"Turno",lt:"Tipo de local",loc:"Local",kind:"O que você viu?",cat:"Categoria",det:"Detalhe",detP:"Descreva o que você observou",did:"O que você fez?",agree:"Acordo com a pessoa ou a equipe",agreeP:"O que foi combinado",anon:"Não registrar nomes",take:"Tirar foto",up:"Enviar foto",ph:"fotos",save:"Salvar cartão",ok:"Cartão salvo",eCat:"Escolha uma categoria.",eLoc:"Digite o local.",eDet:"Digite um detalhe breve.",eKind:"Escolha o que você viu.",new:"Novo cartão",bt:"Lista de comportamentos BBS",bd:"Marque cada comportamento observado. O objetivo é conversar, não punir.",bs:"Seguro",br:"Em risco",bn:"N/A",pct:"Comportamento seguro",fb:"Dei feedback na hora",bsave:"Salvar observação BBS",bok:"Observação BBS salva",bE:"Marque pelo menos um comportamento.",o1:"Cartões e observações",o2:"Comportamento seguro",o3:"Atos e condições inseguras",o4:"Ações abertas",byc:"Inseguras por categoria",trend:"Observações por semana",bys:"Comparativo por site",acts:"Ações abertas",close:"Fechar",closed:"Fechada",csv:"Baixar CSV",reset:"Restaurar dados de exemplo",rt:"Comportamentos seguros observados",re:"Ainda não há reconhecimentos.",tipsT:"Como dar feedback",tip1:"Observe e espere até ser seguro conversar.",tip2:"Reconheça o que está certo e converse sobre o risco.",tip3:"Combine uma ação e acompanhe.",note:"Demo com dados fictícios. Os cartões ficam salvos só neste dispositivo. O enfoque é preventivo, não punitivo.",p7:"7 dias",p30:"30 dias",p42:"6 semanas",folio:"ID",none:"Sem dados",obsN:"obs.",pSafe:"% seguro",sAct:"Abertas",
 sp:["Usou a faixa de pedestres corretamente e esperou o sinal.","Pediu ajuda para mover uma carga pesada.","Sinalizou um derramamento antes de limpar.","Verificou os calços antes de abrir a carreta."],
 AR:["Recebimento","Armazenagem","Picking","Expedição","Devoluções","Pátio"],LT:["Rack","Staging ou piso","Doca","Quarentena","Pátio"],
 K:["Comportamento seguro","Ato inseguro","Condição insegura"],
 CT:["Empilhadeiras e equipamento móvel","Manuseio de cargas","Racks e trabalho em altura","Docas e carretas","EPI e roupa de trabalho","Ordem e corredores","Ergonomia e distrações","Emergências"],
 BH:["Respeita faixas de pedestres e cruzamentos com empilhadeiras","Operador usa cinto e velocidade adequada","Levanta com técnica ou auxílio mecânico","Paletes estáveis e bem empilhados","Usa plataforma ou escada adequada em altura","Calços e controle da carreta na doca","Respeita a borda da doca","Usa colete e calçado de segurança","Usa luvas ou proteção conforme a tarefa","Corredores livres e derramamentos sinalizados","Não usa celular ao caminhar","Saídas e extintores desobstruídos"],
 DD:["Conversei","Corrigi","Parei a tarefa","Avisei o líder","Reconheci"]},
fr:{title:"Sécurité : STOP et BBS",sub:"Observations de sécurité au centre de distribution",t1:"Carte STOP",t2:"Liste BBS",t3:"Tableau de bord",t4:"Reconnaissance",site:"Site",all:"Tous",area:"Zone",shift:"Équipe",lt:"Type d'emplacement",loc:"Emplacement",kind:"Qu'avez-vous vu ?",cat:"Catégorie",det:"Détail",detP:"Décrivez ce que vous avez observé",did:"Qu'avez-vous fait ?",agree:"Accord avec la personne ou l'équipe",agreeP:"Ce qui a été convenu",anon:"Ne pas enregistrer les noms",take:"Prendre une photo",up:"Importer une photo",ph:"photos",save:"Enregistrer la carte",ok:"Carte enregistrée",eCat:"Choisissez une catégorie.",eLoc:"Saisissez l'emplacement.",eDet:"Saisissez un bref détail.",eKind:"Choisissez ce que vous avez vu.",new:"Nouvelle carte",bt:"Liste de comportements BBS",bd:"Cochez chaque comportement observé. Le but est d'échanger, pas de punir.",bs:"Sûr",br:"À risque",bn:"S.O.",pct:"Comportement sûr",fb:"J'ai donné un retour sur le moment",bsave:"Enregistrer l'observation BBS",bok:"Observation BBS enregistrée",bE:"Cochez au moins un comportement.",o1:"Cartes et observations",o2:"Comportement sûr",o3:"Actes et conditions dangereux",o4:"Actions ouvertes",byc:"Dangereux par catégorie",trend:"Observations par semaine",bys:"Comparaison par site",acts:"Actions ouvertes",close:"Clôturer",closed:"Clôturée",csv:"Télécharger le CSV",reset:"Réinitialiser les données d'exemple",rt:"Comportements sûrs observés",re:"Pas encore de reconnaissance.",tipsT:"Comment donner un retour",tip1:"Observez et attendez qu'il soit sûr de parler.",tip2:"Reconnaissez ce qui est bien et parlez du risque.",tip3:"Convenez d'une action et assurez le suivi.",note:"Démo avec des données fictives. Les cartes sont enregistrées uniquement sur cet appareil. L'approche est préventive, pas punitive.",p7:"7 jours",p30:"30 jours",p42:"6 semaines",folio:"N°",none:"Aucune donnée",obsN:"obs.",pSafe:"% sûr",sAct:"Ouvertes",
 sp:["A bien utilisé le passage piéton et attendu le signal.","A demandé de l'aide pour déplacer une charge lourde.","A balisé un déversement avant de le nettoyer.","A vérifié les cales avant d'ouvrir la remorque."],
 AR:["Réception","Stockage","Préparation","Expédition","Retours","Cour"],LT:["Rack","Zone de préparation ou sol","Quai","Quarantaine","Cour"],
 K:["Comportement sûr","Acte dangereux","Condition dangereuse"],
 CT:["Chariots et équipements mobiles","Manutention de charges","Racks et travail en hauteur","Quais et remorques","EPI et tenue de travail","Ordre et allées","Ergonomie et distractions","Urgences"],
 BH:["Respecte les passages piétons et croisements de chariots","Le cariste attache sa ceinture et roule à vitesse adaptée","Soulève avec technique ou aide mécanique","Palettes stables et bien empilées","Utilise une plateforme ou échelle adaptée en hauteur","Cales et contrôle de la remorque au quai","Reste à distance du bord du quai","Porte gilet et chaussures de sécurité","Porte gants ou protection selon la tâche","Allées dégagées et déversements balisés","N'utilise pas le téléphone en marchant","Issues et extincteurs dégagés"],
 DD:["J'ai discuté","J'ai corrigé","J'ai arrêté la tâche","J'ai prévenu le responsable","J'ai reconnu"]},
zh:{title:"安全:STOP 与 BBS",sub:"配送中心的安全观察",t1:"STOP 卡",t2:"BBS 清单",t3:"看板",t4:"表扬",site:"站点",all:"全部",area:"区域",shift:"班次",lt:"位置类型",loc:"位置",kind:"你看到了什么?",cat:"类别",det:"详情",detP:"描述你观察到的情况",did:"你做了什么?",agree:"与当事人或团队的约定",agreeP:"约定了什么",anon:"不记录姓名",take:"拍照",up:"上传照片",ph:"张照片",save:"保存卡片",ok:"卡片已保存",eCat:"请选择类别。",eLoc:"请输入位置。",eDet:"请输入简短说明。",eKind:"请选择所见情况。",new:"新建卡片",bt:"BBS 行为清单",bd:"勾选你观察到的每项行为。重点是沟通,而不是惩罚。",bs:"安全",br:"有风险",bn:"不适用",pct:"安全行为",fb:"我当场做了反馈",bsave:"保存 BBS 观察",bok:"BBS 观察已保存",bE:"请至少勾选一项行为。",o1:"卡片与观察",o2:"安全行为",o3:"不安全行为与状态",o4:"未关闭措施",byc:"按类别的不安全项",trend:"每周观察数",bys:"站点对比",acts:"未关闭措施",close:"关闭",closed:"已关闭",csv:"下载 CSV",reset:"重置示例数据",rt:"观察到的安全行为",re:"暂无表扬。",tipsT:"如何给予反馈",tip1:"先观察,等到可以安全交谈时再开口。",tip2:"肯定做得好的地方,并谈谈风险。",tip3:"约定一项措施并跟进。",note:"演示使用虚构数据。卡片仅保存在本设备上。方式以预防为主,而非惩罚。",p7:"7 天",p30:"30 天",p42:"6 周",folio:"编号",none:"暂无数据",obsN:"次",pSafe:"安全率",sAct:"未关闭",
 sp:["正确使用人行通道并等待信号。","请求协助搬运重物。","在清理前先标示出泄漏区域。","打开车厢前检查了车轮挡块。"],
 AR:["收货","存储","拣货","发货","退货","场院"],LT:["货架","暂存区或地面","月台","隔离区","场院"],
 K:["安全行为","不安全行为","不安全状态"],
 CT:["叉车与移动设备","货物搬运","货架与高处作业","月台与车辆","个人防护与工作服","整洁与通道","人体工学与分心","应急"],
 BH:["遵守人行通道和叉车交叉口规定","叉车司机系安全带并控制车速","用正确方法或机械辅助搬运","托盘稳固且码放良好","高处作业使用合适的平台或梯子","月台上使用挡块并控制车辆","远离月台边缘","穿反光背心和安全鞋","按任务佩戴手套或防护","通道畅通且泄漏已标示","行走时不使用手机","出口和灭火器无遮挡"],
 DD:["进行了交谈","进行了纠正","停止了作业","通知了主管","给予了肯定"]}};
const T=()=>TX[LANG]||TX.en;
const esc2=v=>String(v==null?"":v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pad=(n,l)=>String(n).padStart(l||2,"0");
const fmt=t=>{const d=new Date(t);return pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear();};
/* ---------- datos ---------- */
const KEY="wq:stopbbs:v1";
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function seed(){const r=rng(20261218),pick=a=>a[Math.floor(r()*a.length)],obs=[],bbs=[];
 const wS=["a","a","a","b","b","c","c","x"],ps={a:.88,b:.78,c:.7,x:.82};
 for(let i=0;i<58;i++){const site=pick(wS),u=r(),kind=u<.4?"safe":u<.75?"act":"cond",age=r()*42*DAY,ts=NOW-age,lt=Math.floor(r()*5);
  const unsafe=kind!=="safe";obs.push({id:"S"+pad(i+1,4),ts:ts,site:site,area:Math.floor(r()*6),shift:1+Math.floor(r()*3),lt:lt,loc:LOCP[lt].replace(/\d+/g,m=>pad(1+Math.floor(r()*30))),kind:kind,cat:Math.floor(r()*8),det:"",did:[Math.floor(r()*5)],agree:"",anon:r()<.4,photos:Math.floor(r()*3),sp:Math.floor(r()*4),st:unsafe?(age<14*DAY&&r()<.6?"open":"closed"):"",seed:1});}
 for(let i=0;i<34;i++){const site=pick(wS),items={};BHC.forEach((c,k)=>{const u=r();items[k]=u<.07?"n":(r()<ps[site]?"s":"r");});bbs.push({id:"B"+pad(i+1,4),ts:NOW-r()*42*DAY,site:site,area:Math.floor(r()*6),shift:1+Math.floor(r()*3),items:items,fb:r()<.7});}
 return{obs:obs,bbs:bbs,n:58,nb:34};}
function load(){let d=LS.get(KEY,null);if(!d||!d.obs){d=seed();LS.set(KEY,d);}return d;}
function save(d){LS.set(KEY,d);}
/* ---------- estado de UI ---------- */
const emptyForm=()=>({site:null,area:null,shift:null,lt:null,loc:"",kind:null,cat:null,det:"",did:[],agree:"",anon:false,ph:[]});
const emptyBbs=()=>({site:null,area:null,shift:null,cat:null,items:{},fb:false});
const AC=[[0,1,3,4,5,6,7],[0,1,2,4,5,6,7],[0,1,4,5,6,7],[0,1,3,4,5,6,7],[1,4,5,6,7],[0,3,4,5,7]];
const S={tab:"stop",fs:"all",per:42,rt:"all",form:emptyForm(),bbs:emptyBbs(),err:"",msg:""};
const sName=id=>(SITES.find(s=>s.id===id)||{n:id}).n;
const inPer=(ts)=>NOW-ts<=S.per*DAY;
const siteOk=(s)=>S.fs==="all"||s===S.fs;
/* ---------- piezas ---------- */
const pill=(on,attr,txt)=>`<button type="button" class="sbc ${on?"on":""}" ${attr}>${esc2(txt)}</button>`;
function siteBar(){const t=T();return `<div class="sbs">${pill(S.fs==="all","data-sb=\"fs:all\"",t.all)}${SITES.map(s=>pill(S.fs===s.id,`data-sb="fs:${s.id}"`,s.n)).join("")}</div>`;}
function sel(id,opts,val){return `<select data-sbf="${id}">${opts.map((o,i)=>`<option value="${o[0]}" ${String(o[0])===String(val)?"selected":""}>${esc2(o[1])}</option>`).join("")}</select>`;}
function lbl(x){return `<p class="sbl">${esc2(x)}</p>`;}
function ctx(F,k){const t=T();let h=lbl(t.site)+'<div class="sbw">'+SITES.map(s=>pill(F.site===s.id,'data-sb="set:'+k+':site:'+s.id+'"',s.n)).join("")+'</div>';
 if(F.site){h+=lbl(t.shift)+'<div class="sbw">'+[1,2,3,4].map(n=>pill(F.shift===n,'data-sb="set:'+k+':shift:'+n+'"',FOL.sh(n))).join("")+'</div>';}
 if(F.shift){h+=lbl(t.area)+'<div class="sbw">'+t.AR.map((n,i)=>pill(F.area===i,'data-sb="set:'+k+':area:'+i+'"',n)).join("")+'</div>';}
 return{h:h,ok:F.site&&F.shift&&F.area!=null};}
function viewStop(){const t=T(),F=S.form,x=ctx(F,"form");
 let h='<div class="card"><h2 class="sh"><i>1</i>'+esc2(t.t1)+'</h2>'+x.h;
 const pk=x.ok&&FOL.pOk("stop",F.anon);
 if(x.ok)h+=FOL.pHtml("stop",F.anon)+(pk?"":'<p class="mu" style="font-size:13px;margin:8px 0 0">'+esc2(FOL.ui().eP)+'</p>');
 if(pk){h+=lbl(t.lt)+'<div class="sbw">'+t.LT.map((n,i)=>pill(F.lt===i,'data-sb="lt:'+i+'"',n)).join("")+'</div>';
  if(F.lt!=null)h+=lbl(t.loc)+'<input data-sbf="form.loc" value="'+esc2(F.loc)+'" placeholder="'+esc2(LOCP[F.lt])+'">';}
 if(pk&&F.lt!=null&&F.loc.trim()){const kinds=["safe","act","cond"];
  h+=lbl(t.kind)+'<div class="sbw">'+t.K.map((k,i)=>pill(F.kind===kinds[i],'data-sb="kind:'+kinds[i]+'"',k)).join("")+'</div>';
  if(F.kind)h+=lbl(t.cat)+'<div class="sbw">'+t.CT.map((c,i)=>pill(F.cat===i,'data-sb="cat:'+i+'"',c)).join("")+'</div>';
  if(F.kind&&F.cat!=null){
   h+=lbl(t.det)+'<textarea data-sbf="form.det" rows="3" placeholder="'+esc2(t.detP)+'">'+esc2(F.det)+'</textarea>'
   +lbl(t.did)+'<div class="sbw">'+t.DD.map((c,i)=>pill(F.did.indexOf(i)>=0,'data-sb="did:'+i+'"',c)).join("")+'</div>'
   +lbl(t.agree)+'<input data-sbf="form.agree" value="'+esc2(F.agree)+'" placeholder="'+esc2(t.agreeP)+'">'
   +'<div class="row3" style="margin-top:10px"><button type="button" class="btn" data-sb="take">'+esc2(t.take)+'</button><button type="button" class="btn" data-sb="up">'+esc2(t.up)+'</button></div>'
   +'<div class="sbth">'+F.ph.map(p=>'<img src="'+p.u+'" alt="">').join("")+'</div><p class="mu" style="font-size:12px;margin:4px 0 0">'+F.ph.length+' '+esc2(t.ph)+'</p>'
   +'<p class="sber">'+esc2(S.err)+'</p><button type="button" class="btn pri" style="width:100%" data-sb="savestop">'+esc2(t.save)+'</button>';}}
 if(S.msg)h+='<p class="sbok">'+esc2(S.msg)+'</p>'+pdfBtn();
 return h+'<p class="mu" style="font-size:12px;margin:10px 0 0">'+esc2(t.note)+'</p></div>';}
function pctOf(bb){let s=0,r=0;bb.forEach(b=>{for(const k in b.items){if(b.items[k]==="s")s++;else if(b.items[k]==="r")r++;}});return s+r?Math.round(100*s/(s+r)):null;}
function viewBbs(){const t=T(),B=S.bbs,x=ctx(B,"bbs");let s=0,r=0;for(const k in B.items){if(B.items[k]==="s")s++;else if(B.items[k]==="r")r++;}const p=s+r?Math.round(100*s/(s+r)):null;
 let h='<div class="card"><h2 class="sh"><i>2</i>'+esc2(t.bt)+'</h2><p class="mu" style="font-size:14px;margin:6px 0 4px">'+esc2(t.bd)+'</p>'+x.h;
 const pkb=x.ok&&FOL.pOk("bbs",false);
 if(x.ok)h+=FOL.pHtml("bbs",false)+(pkb?"":'<p class="mu" style="font-size:13px;margin:8px 0 0">'+esc2(FOL.ui().eP)+'</p>');
 if(pkb){const cats=AC[B.area];
  h+=lbl(t.cat)+'<div class="sbw">'+cats.map(c=>{const ids=[];BHC.forEach((cc,i)=>{if(cc===c)ids.push(i);});const done=ids.filter(i=>B.items[i]).length;return pill(B.cat===c,'data-sb="bcat:'+c+'"',t.CT[c]+" · "+done+"/"+ids.length);}).join("")+'</div>';
  if(B.cat!=null){h+='<p class="sbcat">'+esc2(t.CT[B.cat])+'</p>';BHC.forEach((c,i)=>{if(c!==B.cat)return;const v=B.items[i]||"";
   h+='<div class="sbb"><p>'+esc2(t.BH[i])+'</p><div class="sbr"><button type="button" class="'+(v==="s"?"gs":"")+'" data-sb="b:'+i+':s">'+esc2(t.bs)+'</button><button type="button" class="'+(v==="r"?"gr":"")+'" data-sb="b:'+i+':r">'+esc2(t.br)+'</button><button type="button" class="'+(v==="n"?"gn":"")+'" data-sb="b:'+i+':n">'+esc2(t.bn)+'</button></div></div>';});}
  h+='<div class="sbp"><span>'+esc2(t.pct)+'</span><b>'+(p==null?"–":p+"%")+'</b></div>'
  +'<label class="sbck"><input type="checkbox" class="sw" data-sbf="bbs.fb" '+(B.fb?"checked":"")+'><span>'+esc2(t.fb)+'</span></label>'
  +'<p class="sber">'+esc2(S.err)+'</p><button type="button" class="btn pri" style="width:100%" data-sb="savebbs">'+esc2(t.bsave)+'</button>';}
 if(S.msg)h+='<p class="sbok">'+esc2(S.msg)+'</p>'+pdfBtn();
 return h+'</div>';}
function viewDash(){const t=T(),D=load();
 const ob=D.obs.filter(o=>siteOk(o.site)&&inPer(o.ts)),bb=D.bbs.filter(b=>siteOk(b.site)&&inPer(b.ts));
 const uns=ob.filter(o=>o.kind!=="safe"),open=D.obs.filter(o=>siteOk(o.site)&&o.st==="open");const pc=pctOf(bb);
 const kp=(l,v,c)=>`<div class="sbk"><span>${esc2(l)}</span><b ${c?`style="color:${c}"`:""}>${v}</b></div>`;
 let h=`<div class="card"><h2 class="sh"><i>3</i>${esc2(t.t3)}</h2>${siteBar()}
 <div class="sbs" style="margin-top:6px">${[7,30,42].map(p=>pill(S.per===p,`data-sb="per:${p}"`,t["p"+p])).join("")}</div>
 <div class="sbg" style="margin-top:10px">${kp(t.o1,ob.length+bb.length)}${kp(t.o2,pc==null?"–":pc+"%","var(--ok)")}${kp(t.o3,uns.length,"var(--er)")}${kp(t.o4,open.length,"var(--wn)")}</div>`;
 const cat=t.CT.map((c,i)=>[c,uns.filter(o=>o.cat===i).length]),mx=Math.max(1,...cat.map(x=>x[1]));
 h+=`<p class="sbcat">${esc2(t.byc)}</p>${cat.sort((a,b)=>b[1]-a[1]).map(x=>`<div class="sbbar"><span>${esc2(x[0])}</span><div><i style="width:${Math.round(100*x[1]/mx)}%"></i></div><b>${x[1]}</b></div>`).join("")}`;
 const wk=[];for(let w=5;w>=0;w--){const a=NOW-(w+1)*7*DAY,b=NOW-w*7*DAY;wk.push(D.obs.filter(o=>siteOk(o.site)&&o.ts>a&&o.ts<=b).length+D.bbs.filter(o=>siteOk(o.site)&&o.ts>a&&o.ts<=b).length);}
 const wm=Math.max(1,...wk);
 h+=`<p class="sbcat">${esc2(t.trend)}</p><div class="sbtr">${wk.map(v=>`<div><i style="height:${Math.round(100*v/wm)}%"></i><span>${v}</span></div>`).join("")}</div>`;
 h+=`<p class="sbcat">${esc2(t.bys)}</p><div class="sbtb"><div class="sbth2"><span></span><span>${esc2(t.obsN)}</span><span>${esc2(t.pSafe)}</span><span>${esc2(t.sAct)}</span></div>${SITES.map(s=>{const o=D.obs.filter(x=>x.site===s.id&&inPer(x.ts)).length,b=D.bbs.filter(x=>x.site===s.id&&inPer(x.ts)),p=pctOf(b),a=D.obs.filter(x=>x.site===s.id&&x.st==="open").length;return `<div><span>${esc2(s.n)}</span><span>${o+b.length}</span><span>${p==null?"–":p+"%"}</span><span>${a}</span></div>`;}).join("")}</div></div>`;
 h+=`<div class="card"><h2 class="sh"><i>!</i>${esc2(t.acts)}<em>${open.length}</em></h2>${open.length?open.sort((a,b)=>b.ts-a.ts).slice(0,12).map(o=>`<div class="sbac"><div><b>${esc2(FOL.of("STP",o))} · ${esc2(t.CT[o.cat])}</b><p class="mu" style="font-size:12px;margin:2px 0 0">${esc2(sName(o.site))} · ${esc2(t.AR[o.area])} · ${esc2(o.loc)} · ${fmt(o.ts)}</p><p style="font-size:13px;margin:2px 0 0">${esc2(t.K[o.kind==="act"?1:2])}</p></div><button type="button" class="btn" style="min-height:40px;padding:8px 12px;font-size:14px" data-sb="close:${esc2(o.id)}">${esc2(t.close)}</button></div>`).join(""):`<p class="mu">${esc2(t.none)}</p>`}
 <div class="row3"><button type="button" class="btn" data-sb="xls">${esc2(FOL.ui().ex)}</button><button type="button" class="btn" data-sb="reset">${esc2(t.reset)}</button></div></div>`;
 return h;}
function viewRec(){const t=T(),D=load(),L=D.obs.filter(o=>o.kind==="safe"&&siteOk(o.site)).sort((a,b)=>b.ts-a.ts).slice(0,20);
 return `<div class="card"><h2 class="sh"><i>4</i>${esc2(t.rt)}</h2>${siteBar()}
 ${L.length?L.map(o=>`<div class="sbac"><div><b>${esc2(t.CT[o.cat])}</b><p style="font-size:14px;margin:2px 0">${esc2(o.det||t.sp[o.sp%4])}</p><p class="mu" style="font-size:12px;margin:0">${esc2(sName(o.site))} · ${esc2(t.AR[o.area])} · ${fmt(o.ts)}</p></div></div>`).join(""):`<p class="mu" style="margin-top:10px">${esc2(t.re)}</p>`}</div>
 <div class="card"><h2 class="sh"><i>?</i>${esc2(t.tipsT)}</h2><ol class="sbtip"><li>${esc2(t.tip1)}</li><li>${esc2(t.tip2)}</li><li>${esc2(t.tip3)}</li></ol></div>`;}
const CSS=`.sbs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.sbw{display:flex;flex-wrap:wrap;gap:6px}.sbc{font:inherit;font-size:14px;font-weight:600;padding:8px 12px;border-radius:99px;border:0;background:var(--in);color:var(--tx);cursor:pointer}.sbc.on{background:var(--pb);color:#fff}
.sbl{font-size:13px;font-weight:600;color:var(--mu);margin:12px 0 6px}.sbg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sbg .sbl{margin-top:4px}
.sbck{display:flex;align-items:center;gap:10px;margin:14px 0 0;font-size:15px}.sber{color:var(--er);font-size:13px;min-height:18px;margin:8px 0 4px}.sbok{background:var(--okb);color:var(--ok);border-radius:12px;padding:10px 12px;font-weight:600;margin:10px 0 0;font-size:14px}
.sbth{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.sbth img{width:56px;height:56px;object-fit:cover;border-radius:10px}
.sbcat{font-size:13px;font-weight:700;color:var(--ac);margin:16px 0 6px;text-transform:none}.sbb{padding:8px 0;border-top:.5px solid var(--bd)}.sbb p{margin:0 0 6px;font-size:14px}
.sbr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.sbr button{font:inherit;font-size:13px;font-weight:600;border:0;border-radius:10px;padding:8px 4px;background:var(--in);color:var(--tx);cursor:pointer}.sbr .gs{background:var(--ok);color:#fff}.sbr .gr{background:var(--er);color:#fff}.sbr .gn{background:var(--dk);color:#fff}
.sbp{display:flex;justify-content:space-between;align-items:center;background:var(--in);border-radius:12px;padding:12px 14px;margin-top:14px;font-weight:600}.sbp b{font-size:22px}
.sbk{background:var(--in);border-radius:12px;padding:10px 12px}.sbk span{display:block;font-size:12px;color:var(--mu)}.sbk b{font-size:24px}
.sbbar{display:grid;grid-template-columns:120px 1fr 24px;gap:8px;align-items:center;font-size:12px;margin:4px 0}.sbbar div{height:8px;background:var(--in);border-radius:4px;overflow:hidden}.sbbar i{display:block;height:100%;background:var(--er)}.sbbar b{text-align:right}
.sbtr{display:flex;gap:8px;align-items:flex-end;height:90px}.sbtr div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}.sbtr i{display:block;width:100%;background:var(--pb);border-radius:4px 4px 0 0;min-height:2px}.sbtr span{font-size:11px;color:var(--mu)}
.sbtb>div{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:6px;padding:6px 0;border-top:.5px solid var(--bd);font-size:14px}.sbtb .sbth2{border-top:0;font-size:11px;color:var(--mu);font-weight:600}
.sbac{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 0;border-top:.5px solid var(--bd)}.sbtip{margin:8px 0 0;padding-left:20px;font-size:14px;line-height:1.5}`;
function view(){const t=T();
 const tabs=`<div class="seg" style="grid-template-columns:repeat(3,1fr);row-gap:4px">${[["stop",t.t1],["bbs",t.t2],["dash",t.t3],["rec",t.t4],["reg",FOL.ui().reg]].map(x=>`<button type="button" class="${S.tab===x[0]?"on":""}" data-sb="tab:${x[0]}" style="font-size:11px;padding:8px 1px">${esc2(x[1])}</button>`).join("")}</div>`;
 const head=`<div class="card" style="padding:12px 16px"><h2 class="sh" style="margin:0">${esc2(t.title)}</h2><p class="mu" style="margin:4px 0 0;font-size:13px">${esc2(t.sub)}</p>${tabs}</div>`;
 return `<style>${CSS}</style>${head}${S.tab==="stop"?viewStop():S.tab==="bbs"?viewBbs():S.tab==="dash"?viewDash():S.tab==="reg"?viewReg():viewRec()}`;}
/* ---------- acciones ---------- */
function setF(path,val){const[a,k]=path.split(".");const o=a==="form"?S.form:S.bbs;o[k]=(k==="area"||k==="shift"||k==="lt")?+val:val;}
document.addEventListener("input",e=>{const f=e.target.closest("[data-sbf]");if(!f)return;const p=f.dataset.sbf;
 if(f.type==="checkbox"){setF(p,f.checked);if(p==="form.anon")render();return;}
 if(f.tagName==="SELECT"){setF(p,f.value);if(p==="form.lt")render();return;}
 const w=!!S.form.loc.trim();setF(p,f.value);if(p==="form.loc"&&w!==!!S.form.loc.trim()){render();const el=document.querySelector('[data-sbf="form.loc"]');if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length);}catch(_){}}}});
document.addEventListener("change",e=>{const f=e.target.closest("[data-sbf]");if(f&&f.type==="checkbox"){const w=S.form.anon;setF(f.dataset.sbf,f.checked);if(f.dataset.sbf==="form.anon"&&w!==S.form.anon)render();}});
function addPhoto(cap){const i=document.createElement("input");i.type="file";i.accept="image/*";if(cap)i.setAttribute("capture","environment");i.onchange=async()=>{const f=i.files&&i.files[0];if(f){let u=await FOL.shrink(f);if(!u){try{u=URL.createObjectURL(f);}catch(e){}}const d=new Date();S.form.ph.push({u:u,t:pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear()+" "+pad(d.getHours())+":"+pad(d.getMinutes())});render();}};i.click();}
function csv(){const t=T(),D=load(),q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
 const rows=[["id","fecha","site","area","turno","ubicacion","tipo","categoria","detalle","estatus"]].concat(D.obs.map(o=>[o.id,fmt(o.ts),sName(o.site),T().AR[o.area],o.shift,o.loc,T().K[{safe:0,act:1,cond:2}[o.kind]],T().CT[o.cat],o.det,o.st]));
 const b=new Blob(["\ufeff"+rows.map(r=>r.map(q).join(",")).join("\n")],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="stop-bbs.csv";document.body.appendChild(a);a.click();a.remove();}

const pf=(m,anon)=>{const o=FOL.pGet(m);return{by:o.on.trim()||FOL.whoName(),day:o.day,crew:o.crew.trim(),on:o.on.trim(),op:o.op.trim(),pn:anon?"":o.pn.trim(),pp:anon?"":o.pp.trim(),ln:o.ln.trim(),lp:o.lp.trim(),jn:o.jn.trim(),jp:o.jp.trim()};};
const kT=o=>({safe:0,act:1,cond:2}[o.kind]);
function pdfBtn(){const u=FOL.ui();return S.lastF?'<button type="button" class="btn" style="width:100%;margin-top:8px" data-sb="pdf:'+S.lastF.k+':'+esc2(S.lastF.id)+'">'+esc2(u.pdf)+'</button>':"";}
function recs(){const t=T(),D=load(),q=(FOL.Q.stop||"").trim().toLowerCase(),R=[];
 if(S.rt!=="bbs")D.obs.forEach(o=>{if(siteOk(o.site))R.push({k:"obs",r:o,ts:o.ts,f:FOL.of("STP",o),x:[t.CT[o.cat],o.loc,o.det,t.K[kT(o)],t.AR[o.area],o.on,o.pn,o.ln,o.jn,o.crew].join(" ")});});
 if(S.rt!=="stop")D.bbs.forEach(b=>{if(siteOk(b.site))R.push({k:"bbs",r:b,ts:b.ts,f:FOL.of("BBS",b),x:[t.AR[b.area],b.on,b.pn,b.ln,b.jn,b.crew].join(" ")});});
 return R.filter(x=>!q||(x.f+" "+x.x+" "+sName(x.r.site)).toLowerCase().indexOf(q)>=0).sort((a,b)=>b.ts-a.ts);}
function viewReg(){const t=T(),u=FOL.ui(),R=recs(),F=Math.min(R.length,30);
 let h='<div class="card"><h2 class="sh"><i>5</i>'+esc2(u.reg)+'<em>'+R.length+'</em></h2>'+siteBar()
 +'<div class="sbs">'+pill(S.rt==="all",'data-sb="rt:all"',u.all)+pill(S.rt==="stop",'data-sb="rt:stop"',u.stopT)+pill(S.rt==="bbs",'data-sb="rt:bbs"',"BBS")+'</div>'
 +'<div class="sbac" style="border:0;padding:10px 0 4px"><input data-fq="stop" value="'+esc2(FOL.Q.stop||"")+'" placeholder="'+esc2(u.srch)+'" style="flex:1"><button type="button" class="btn" style="min-height:44px;padding:8px 12px;font-size:14px" data-sb="xls">'+esc2(u.xls)+' ('+R.length+')</button></div>';
 if(!R.length)return h+'<p class="mu">'+esc2(u.none)+'</p></div>';
 h+=R.slice(0,30).map(x=>{const o=x.r,bb=x.k==="bbs",p=bb?pctOf([o]):null,st=bb?(p==null?"":p+" "+t.pSafe.toLowerCase()):(o.kind==="safe"?t.K[0]:(o.st==="open"?u.opn:u.cld));
  return '<div class="sbac"><div><b style="font-family:ui-monospace,Menlo,monospace;font-size:13px">'+esc2(x.f)+'</b><p style="font-size:13px;margin:2px 0 0">'+esc2(bb?u.bbsT:t.CT[o.cat])+(st?' · '+esc2(st):'')+'</p><p class="mu" style="font-size:12px;margin:2px 0 0">'+esc2(sName(o.site))+' · '+esc2(t.AR[o.area])+(bb?'':' · '+esc2(o.loc))+' · '+fmt(o.ts)+'</p></div><button type="button" class="btn" style="min-height:40px;padding:8px 12px;font-size:14px" data-sb="pdf:'+x.k+':'+esc2(o.id)+'">'+esc2(u.pdf)+'</button></div>';}).join("");
 if(R.length>F)h+='<p class="mu" style="font-size:12px;margin:8px 0 0">'+esc2(u.shown)+' '+F+' '+esc2(u.of)+' '+R.length+'. '+esc2(u.xls)+'.</p>';
 return h+'</div>';}
const PH=u=>[u.day,u.crew,u.obsr,u.role,u.obsd,u.role,u.lead,u.role,u.boss,u.role];
const PV=o=>[FOL.dd(o.day,o.ts),o.crew||"",o.on||"",o.op||"",o.pn||"",o.pp||"",o.ln||"",o.lp||"",o.jn||"",o.jp||""];
function xlsAll(){const t=T(),u=FOL.ui(),R=recs(),O=R.filter(x=>x.k==="obs").map(x=>x.r),B=R.filter(x=>x.k==="bbs").map(x=>x.r),dt=o=>new Date(o.ts);
 const sh1=[[u.folio,u.date+" / "+u.time,u.site,u.area,u.shift,u.lt,u.loc,u.kind,u.cat,u.det,u.did,u.agree,u.st,u.ph,u.by2].concat(PH(u))].concat(O.map(o=>[FOL.of("STP",o),dt(o),sName(o.site),t.AR[o.area],FOL.sh(o.shift),t.LT[o.lt]||"",o.loc,t.K[kT(o)],t.CT[o.cat],o.det||"",(o.did||[]).map(i=>t.DD[i]).join(", "),o.agree||"",o.kind==="safe"?"":(o.st==="open"?u.opn:u.cld),o.photos||0,o.anon?u.anon:(o.by||"Demo")].concat(PV(o))));
 const sh2=[[u.folio,u.date+" / "+u.time,u.site,u.area,u.shift,t.bs,t.br,t.bn,t.pSafe,u.fb,u.by2].concat(PH(u))].concat(B.map(b=>{let s=0,r=0,n=0;for(const k in b.items){if(b.items[k]==="s")s++;else if(b.items[k]==="r")r++;else if(b.items[k]==="n")n++;}return[FOL.of("BBS",b),dt(b),sName(b.site),t.AR[b.area],FOL.sh(b.shift),s,r,n,s+r?Math.round(100*s/(s+r))/100:"",b.fb?u.yes:u.no,b.by||"Demo"].concat(PV(b));}));
 const sh3=[[u.folio,u.cat,u.beh,u.res]];B.forEach(b=>{BHC.forEach((c,i)=>{const v=b.items[i];if(v)sh3.push([FOL.of("BBS",b),t.CT[c],t.BH[i],v==="s"?t.bs:v==="r"?t.br:t.bn]);});});
 FOL.xlsx("STOP_BBS_"+FOL.ymd(Date.now()),[{n:"STOP",rows:sh1},{n:"BBS",rows:sh2},{n:"BBS "+u.items,rows:sh3}]);}
const PR=(o,l)=>[[l.day,FOL.dd(o.day,o.ts)],[l.time,FOL.ftm(o.ts)],[l.crew,o.crew||""],[l.obsr,FOL.who2(o.on,o.op)||o.by||"Demo"],[l.obsd,o.anon?l.anon:FOL.who2(o.pn,o.pp)],[l.lead,FOL.who2(o.ln,o.lp)],[l.boss,FOL.who2(o.jn,o.jp)]];
function pdfRec(k,id){const D=load(),pl=FOL.pdfLang(),t=TX[pl]||TX.en,l=FOL.L[pl];
 if(k==="obs"){const o=D.obs.find(x=>x.id===id);if(!o)return;const f=FOL.of("STP",o),d=new Date(o.ts);
  FOL.pdf({folio:f,title:l.stopT,status:o.kind==="safe"?t.K[0]:(o.st==="open"?l.opn:l.cld),rows:[[l.kind,t.K[kT(o)]],[l.cat,t.CT[o.cat]],[l.site,sName(o.site)],[l.area,t.AR[o.area]],[l.shift,FOL.sh(o.shift,pl)],[l.lt,t.LT[o.lt]||""],[l.loc,o.loc],[l.did,(o.did||[]).map(i=>t.DD[i]).join(", ")]].concat(PR(o,l)),
   blocks:[[l.det,o.det||(o.kind==="safe"?t.sp[(o.sp||0)%4]:"")],[l.agree,o.agree]],photos:FOL.getPh(f),nph:o.photos||0,sign:[l.obsr,l.obsd,l.lead]});}
 else{const b=D.bbs.find(x=>x.id===id);if(!b)return;const f=FOL.of("BBS",b),d=new Date(b.ts),p=pctOf([b]);let first=-1;const rows=[];
  BHC.forEach((c,i)=>{const v=b.items[i];if(!v)return;rows.push([t.BH[i],v==="s"?t.bs:v==="r"?t.br:t.bn,v==="s"?[30,130,76]:v==="r"?[200,50,50]:[110,102,99],c!==first?t.CT[c]:""]);first=c;});
  FOL.pdf({folio:f,title:l.bbsT,status:p==null?"":p+"% "+l.pct.toLowerCase(),rows:[[l.site,sName(b.site)],[l.area,t.AR[b.area]],[l.shift,FOL.sh(b.shift,pl)],[l.pct,p==null?"":p+"%"],[l.fb,b.fb?l.yes:l.no]].concat(PR(b,l)),table:{head:[l.beh,l.res],rows:rows},sign:[l.obsr,l.obsd,l.lead]});}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-sb]");if(!b)return;const v=b.dataset.sb.split(":"),t=T();
 if(v[0]==="tab"){S.tab=v[1];S.err="";S.msg="";}
 else if(v[0]==="fs")S.fs=v[1];
 else if(v[0]==="per")S.per=+v[1];
 else if(v[0]==="set"){const o=v[1]==="form"?S.form:S.bbs;const f=v[2];if(f==="site"){if(o.site!==v[3]){o.site=v[3];}}else{o[f]=+v[3];}if(f==="area"&&v[1]==="bbs")o.cat=null;S.err="";S.msg="";}
 else if(v[0]==="lt"){S.form.lt=+v[1];}
 else if(v[0]==="bcat"){S.bbs.cat=S.bbs.cat===+v[1]?null:+v[1];}
 else if(v[0]==="kind")S.form.kind=v[1];
 else if(v[0]==="cat")S.form.cat=+v[1];
 else if(v[0]==="did"){const i=+v[1],a=S.form.did,k=a.indexOf(i);if(k>=0)a.splice(k,1);else a.push(i);}
 else if(v[0]==="take"){addPhoto(true);return;}
 else if(v[0]==="up"){addPhoto(false);return;}
 else if(v[0]==="b"){const i=+v[1];S.bbs.items[i]=S.bbs.items[i]===v[2]?"":v[2];}
 else if(v[0]==="savestop"){const F=S.form;
  if(FOL.pErr("stop",F.anon))S.err=FOL.pErr("stop",F.anon);else if(!F.kind)S.err=t.eKind;else if(F.cat==null)S.err=t.eCat;else if(!F.loc.trim())S.err=t.eLoc;else if(F.kind!=="safe"&&!F.det.trim())S.err=t.eDet;
  else{const D=load();D.n=(D.n||0)+1;const id="S"+pad(D.n,4),fo=FOL.next("STP",F.site,Date.now());D.obs.push(Object.assign(pf("stop",F.anon),{f:fo,id:id,ts:Date.now(),site:F.site,area:F.area,shift:F.shift,lt:F.lt,loc:F.loc.trim(),kind:F.kind,cat:F.cat,det:F.det.trim(),did:F.did.slice(),agree:F.agree.trim(),anon:F.anon,photos:F.ph.length,sp:0,st:F.kind==="safe"?"":"open"}));save(D);FOL.pReset("stop");FOL.putPh(fo,F.ph.map(p=>({d:/^data:/.test(p.u)?p.u:"",t:p.t})));S.lastF={k:"obs",id:id};S.msg=t.ok+" · "+t.folio+" "+fo;S.err="";const keep={site:F.site,area:F.area,shift:F.shift,lt:F.lt};S.form=Object.assign(emptyForm(),keep);}}
 else if(v[0]==="savebbs"){const B=S.bbs;if(FOL.pErr("bbs",false))S.err=FOL.pErr("bbs",false);else if(!Object.keys(B.items).some(k=>B.items[k]))S.err=t.bE;else{const D=load();D.nb=(D.nb||0)+1;const fo=FOL.next("BBS",B.site,Date.now());D.bbs.push(Object.assign(pf("bbs",false),{f:fo,id:"B"+pad(D.nb,4),ts:Date.now(),site:B.site,area:B.area,shift:B.shift,items:Object.assign({},B.items),fb:B.fb}));save(D);FOL.pReset("bbs");S.lastF={k:"bbs",id:"B"+pad(D.nb,4)};S.msg=t.bok+" · "+t.folio+" "+fo;S.err="";S.bbs=Object.assign(emptyBbs(),{site:B.site,area:B.area,shift:B.shift});}}
 else if(v[0]==="close"){const D=load(),o=D.obs.find(x=>x.id===v[1]);if(o){o.st="closed";save(D);}}
 else if(v[0]==="xls"){xlsAll();return;}
 else if(v[0]==="pdf"){pdfRec(v[1],v[2]);return;}
 else if(v[0]==="rt")S.rt=v[1];
 else if(v[0]==="reset"){save(seed());}
 render();});
/* ---------- registro en la app ---------- */
const NAME={es:"Seguridad: STOP y BBS",en:"Safety: STOP and BBS",de:"Sicherheit: STOP und BBS",pt:"Segurança: STOP e BBS",fr:"Sécurité : STOP et BBS",zh:"安全:STOP 与 BBS"};
TNAME.stop=(NAME[LANG]||NAME.en);
if(MORE.indexOf("stop")<0)MORE.splice(Math.max(0,MORE.indexOf("wms")+1),0,"stop");
if(!TILES.some(x=>x[0]==="stop"))TILES.push(["stop",T().title,T().sub]);
IC.stop='<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>';
window.viewStop=view;
window.stopApi={seed:seed,load:load};
})();
