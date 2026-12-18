/* Acceso con Face ID, huella o Windows Hello (WebAuthn / passkeys).
   El dispositivo verifica a la persona; la cara o la huella nunca llegan a la app ni a ningún servidor.
   Es un desbloqueo cómodo en este dispositivo: la sesión se sigue revisando contra el servidor de acceso (suspensión, dispositivos). */
(function(){
"use strict";
const TX={
es:{t:"Acceso con Face ID o huella",d:"Entra con la biometría de este dispositivo. Tu cara o huella no sale del dispositivo ni se envía a ningún servidor.",on:"Activar en este dispositivo",off:"Desactivar",enter:"Entrar con Face ID o huella",okOn:"Acceso biométrico activado.",okOff:"Acceso biométrico desactivado.",err:"No se pudo verificar. Intenta de nuevo o entra con tu código.",na:"Este dispositivo o navegador no admite Face ID, huella o Windows Hello.",note:"Es un desbloqueo cómodo en este dispositivo. Tu acceso sigue sujeto a la verificación y a la suspensión del administrador.",need:"Entra primero con tu nombre y código para activarlo.",st:"Activado en este dispositivo"},
en:{t:"Face ID or fingerprint sign-in",d:"Sign in with this device's biometrics. Your face or fingerprint never leaves the device and is not sent to any server.",on:"Turn on for this device",off:"Turn off",enter:"Sign in with Face ID or fingerprint",okOn:"Biometric sign-in turned on.",okOff:"Biometric sign-in turned off.",err:"Could not verify. Try again or sign in with your code.",na:"This device or browser does not support Face ID, fingerprint or Windows Hello.",note:"This is a convenient unlock on this device. Your access is still subject to the administrator's checks and suspension.",need:"Sign in first with your name and code to turn it on.",st:"On for this device"},
de:{t:"Anmeldung mit Face ID oder Fingerabdruck",d:"Melde dich mit der Biometrie dieses Geräts an. Dein Gesicht oder Fingerabdruck verlässt das Gerät nie und wird an keinen Server gesendet.",on:"Für dieses Gerät aktivieren",off:"Deaktivieren",enter:"Mit Face ID oder Fingerabdruck anmelden",okOn:"Biometrische Anmeldung aktiviert.",okOff:"Biometrische Anmeldung deaktiviert.",err:"Überprüfung fehlgeschlagen. Versuche es erneut oder melde dich mit deinem Code an.",na:"Dieses Gerät oder dieser Browser unterstützt kein Face ID, keinen Fingerabdruck und kein Windows Hello.",note:"Ein bequemes Entsperren auf diesem Gerät. Dein Zugang unterliegt weiterhin der Prüfung und Sperrung durch den Administrator.",need:"Melde dich zuerst mit Name und Code an, um es zu aktivieren.",st:"Für dieses Gerät aktiv"},
pt:{t:"Acesso com Face ID ou digital",d:"Entre com a biometria deste dispositivo. Seu rosto ou digital não sai do dispositivo nem é enviado a nenhum servidor.",on:"Ativar neste dispositivo",off:"Desativar",enter:"Entrar com Face ID ou digital",okOn:"Acesso biométrico ativado.",okOff:"Acesso biométrico desativado.",err:"Não foi possível verificar. Tente de novo ou entre com seu código.",na:"Este dispositivo ou navegador não suporta Face ID, digital ou Windows Hello.",note:"É um desbloqueio prático neste dispositivo. Seu acesso continua sujeito à verificação e à suspensão pelo administrador.",need:"Entre primeiro com seu nome e código para ativar.",st:"Ativado neste dispositivo"},
fr:{t:"Connexion par Face ID ou empreinte",d:"Connectez-vous avec la biométrie de cet appareil. Votre visage ou votre empreinte ne quitte jamais l'appareil et n'est envoyé à aucun serveur.",on:"Activer sur cet appareil",off:"Désactiver",enter:"Se connecter avec Face ID ou empreinte",okOn:"Connexion biométrique activée.",okOff:"Connexion biométrique désactivée.",err:"Vérification impossible. Réessayez ou connectez-vous avec votre code.",na:"Cet appareil ou ce navigateur ne prend pas en charge Face ID, l'empreinte ou Windows Hello.",note:"C'est un déverrouillage pratique sur cet appareil. Votre accès reste soumis à la vérification et à la suspension par l'administrateur.",need:"Connectez-vous d'abord avec votre nom et votre code pour l'activer.",st:"Activé sur cet appareil"},
zh:{t:"面容 ID 或指纹登录",d:"使用此设备的生物识别登录。你的面部或指纹不会离开设备,也不会发送到任何服务器。",on:"在此设备上启用",off:"关闭",enter:"使用面容 ID 或指纹登录",okOn:"生物识别登录已启用。",okOff:"生物识别登录已关闭。",err:"验证失败。请重试,或使用你的代码登录。",na:"此设备或浏览器不支持面容 ID、指纹或 Windows Hello。",note:"这是此设备上的便捷解锁。你的访问仍受管理员的验证和暂停控制。",need:"请先用姓名和代码登录,再启用。",st:"已在此设备启用"}};
const T=()=>TX[LANG]||TX.en,e2=v=>String(v==null?"":v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const b64=b=>{let s="";new Uint8Array(b).forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");};
const ub64=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};
const SUP=()=>!!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext);
const B={msg:"",bad:false};
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const ICON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:8px;flex:none"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 10v1M15 10v1M12 10v3h-1"/><path d="M9 16c1.7 1.2 4.3 1.2 6 0"/></svg>';
async function reg(){const t=T(),s=LS.get("wq:session",null);
 if(!SUP()){B.msg=t.na;B.bad=true;return;}
 if(!s||!s.fb){B.msg=t.need;B.bad=true;return;}
 try{const nm=(s.n||"")+" "+(s.a||""),c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:"Logistics Control"},user:{id:rnd(16),name:nm.trim()||"user",displayName:nm.trim()||"user"},
  pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},timeout:60000,attestation:"none"}});
  LS.set("wq:pk",{cid:b64(c.rawId),s:s,at:Date.now()});B.msg=t.okOn;B.bad=false;
 }catch(e){B.msg=t.err;B.bad=true;}}
async function unlock(){const t=T(),p=LS.get("wq:pk",null);if(!p)return;
 try{await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:"public-key",id:ub64(p.cid),transports:["internal"]}],userVerification:"required",timeout:60000}});
  LS.set("wq:session",Object.assign({},p.s,{t:Date.now()}));window.boot();
 }catch(e){if(typeof authErr==="function")authErr(t.err);}}
function card(){if(typeof ME==="undefined"||!ME||!ME.named)return"";const t=T(),p=LS.get("wq:pk",null),sup=SUP();
 return '<div class="card"><h2 class="sh">'+e2(t.t)+'</h2><p class="mu" style="margin:6px 0 12px;font-size:14px">'+e2(t.d)+'</p>'
 +(p?'<p style="color:var(--ok);font-weight:600;font-size:14px;margin:0 0 10px">'+e2(t.st)+'</p><button type="button" class="btn" style="width:100%" data-bio="off">'+e2(t.off)+'</button>'
   :sup?'<button type="button" class="btn pri" style="width:100%" data-bio="on">'+ICON+e2(t.on)+'</button>':'<p class="mu" style="font-size:14px">'+e2(t.na)+'</p>')
 +(B.msg?'<p style="font-size:14px;margin:10px 0 0;color:'+(B.bad?"var(--er)":"var(--ok)")+'">'+e2(B.msg)+'</p>':"")
 +'<p class="mu" style="font-size:12px;margin:10px 0 0">'+e2(t.note)+'</p></div>';}
const vp=window.viewPerfil;
window.viewPerfil=function(){let h=vp();const c=card();if(!c)return h;
 const i=h.lastIndexOf('<div class="card"><button type="button" class="btn" style="width:100%" data-ua="logout">');return i<0?h+c:h.slice(0,i)+c+h.slice(i);};
const eb=window.enterBlock;
window.enterBlock=function(){const p=LS.get("wq:pk",null),t=T();
 const b=(p&&SUP())?'<button type="button" class="btn" data-bio="enter" style="width:100%;margin-bottom:10px;display:flex;align-items:center;justify-content:center">'+ICON+e2(t.enter)+'</button>':"";
 return b+(eb?eb():"");};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-bio]");if(!b)return;const a=b.dataset.bio;
 if(a==="enter"){await unlock();return;}
 if(a==="on"){B.msg="";await reg();}
 else if(a==="off"){LS.set("wq:pk",null);B.msg=T().okOff;B.bad=false;}
 const y=window.scrollY;render();window.scrollTo(0,y);});
window.bioApi={unlock:unlock,reg:reg};
})();
