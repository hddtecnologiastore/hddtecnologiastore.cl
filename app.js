"use strict";
/* HDD V2 — JS poder total: efectos + seguridad (esc + validación). Sin secretos. */
(function(){
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2600)}
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* i18n ES/EN - default es */
var I18N={
es:{
"nav.home":"Inicio","nav.services":"Servicios","nav.about":"Nosotros","nav.process":"Proceso","nav.reviews":"Reseñas","nav.contact":"Contacto",
"hero.badge":"SERVICIO PREMIUM \u00b7 GARANT\u00cdA REAL \u00b7 20 A\u00d1OS DE EXPERIENCIA",
"hero.title":"Servicio t\u00e9cnico<br><span class=\"grad\">en computaci\u00f3n,</span><br>con <span id=\"typing\" class=\"typing\">garant\u00eda real</span>",
"hero.lead":"Servicio T\u00e9cnico Especializado en Laptops y Equipos de C\u00f3mputo<br>Diagn\u00f3stico preciso, mantenimiento preventivo y reparaci\u00f3n con garant\u00eda por escrito. Respaldado por m\u00e1s de 1.435 trabajos realizados en Santiago y un \u00edndice de efectividad superior al 99%.",
"hero.cta1":"Agendar diagn\u00f3stico","hero.cta2":"Ver servicios",
"hero.trust1":"\u2605 5.0 Google","hero.trust2":"\uD83D\uDEE1 Garant\u00eda real","hero.trust3":"\u26A1 Diagn\u00f3stico honesto",
"hero.kpi1":"Trabajos","hero.kpi2":"A\u00f1os de experiencia","hero.kpi3":"Satisfacci\u00f3n",
"hero.cardTag":"\u25CF CONFIANZA VERIFICADA \u00b7 EN VIVO","hero.today":"hoy \u00b7 \u00d1u\u00f1oa",
"hero.available":"Disponible hoy en \u00d1u\u00f1oa","hero.cardResp":"Respuesta <10 min",
"hero.cardDesc":"Atenci\u00f3n directa con el Ing. Alejandro \u2014 sin intermediarios. Coordinas por WhatsApp y recibes diagn\u00f3stico honesto antes de reparar.",
"hero.google":"Ver ficha Google 5.0 \u2192",
"hero.foot1k":"RESPUESTA","hero.foot1v":"\u25CF <10 min","hero.foot2k":"DIAGN\u00d3STICO","hero.foot2v":"Honesto","hero.foot3k":"GARANT\u00cdA","hero.foot3v":"Real",
"hero.pill1":"\u2714 Diagn\u00f3stico honesto","hero.pill2":"\u2714 Todas las marcas","hero.pill3":"\u2714 Atenci\u00f3n personalizada",
"hero.marquee":"TODAS LAS MARCAS \u00b7 DIAGN\u00d3STICO HONESTO \u00b7 GARANT\u00cdA REAL \u00b7 \u00d1U\u00d1OA \u00b7 SANTIAGO \u00b7\u00a0",
"services.kick":"SERVICIOS","services.title":"Mantenimiento Y Reparación <span class=\"grad\">De Notebooks</span>","services.sub":"Precios claros desde el inicio, diagnóstico honesto y garantía real en cada trabajo.",
"services.f1price":"<small>desde</small>$35.000","services.f1h":"Mantención Notebook De Oficina","services.f1p":"Para equipos de trabajo y estudio. Recupera el rendimiento y evita el sobrecalentamiento.","services.f1c1":"Limpieza profunda + cambio de pasta térmica","services.f1c2":"Diagnóstico completo del equipo","services.f1c3":"Garantía sobre el trabajo realizado","services.f1btn":"Solicitar Mantención →",
"services.f2price":"<small>desde</small>$45.000","services.f2h":"Mantención Notebook Gamer","services.f2p":"Para alto rendimiento: control de temperaturas y estabilidad máxima en gaming y diseño.","services.f2c1":"Pasta térmica premium y control térmico","services.f2c2":"Limpieza de ventiladores y disipadores","services.f2c3":"Optimización de rendimiento","services.f2btn":"Solicitar Mantención →",
"services.rtitle":"Reparaciones Y Upgrades","services.rtag":"Precio a consultar según modelo",
"services.r1h":"Cambio De Pantalla","services.r1s":"Notebooks","services.r1a":"Consultar →",
"services.r2h":"Reparación De Bisagras","services.r2s":"Notebooks","services.r2a":"Consultar →",
"services.r3h":"Cambio De Tapas / Carcasa","services.r3s":"Notebooks","services.r3a":"Consultar →",
"services.r4h":"Cambio De Teclados","services.r4s":"Notebooks","services.r4a":"Consultar →",
"services.r5h":"Baño Químico","services.r5s":"Limpieza a fondo","services.r5a":"Consultar →",
"services.r6h":"Baterías","services.r6s":"Cambio y reemplazo","services.r6a":"Consultar →",
"services.r7h":"Upgrade RAM O SSD","services.r7s":"Más velocidad y espacio","services.r7a":"Consultar →",
"services.r8h":"¿No Ves Tu Problema?","services.r8s":"Cuéntamelo por WhatsApp","services.r8a":"Escribir →",
"services.etitle":"Atención A Empresas","services.ep":"Contrato mensual de soporte en software y hardware, con atención prioritaria. <span class=\"desde\">Planes a consultar según equipos.</span>","services.ebtn":"Cotizar Plan →",
"process.title":"C\u00f3mo solicitar <span class=\"grad\">el servicio</span>","process.sub":"Completa el formulario y te contactamos por WhatsApp.",
"process.s1h":"Cu\u00e9ntame","process.s1p":"Nombre, tel\u00e9fono y descripci\u00f3n del problema en el formulario.",
"process.s2h":"Se abre WhatsApp","process.s2p":"Tu mensaje llega directo al Ing. Alejandro Casanova.",
"process.s3h":"Diagn\u00f3stico","process.s3p":"Revisi\u00f3n y presupuesto claro antes de reparar.",
"process.s4h":"Garant\u00eda real","process.s4p":"Atenci\u00f3n personalizada y garant\u00eda.",
"social.kick":"CONTENIDO REAL","social.title":"El taller, <span class=\"grad\">d\u00eda a d\u00eda</span>","social.sub":"S\u00edguenos en Instagram y TikTok para ver trabajos y tips t\u00e9cnicos.",
"social.igDesc":"Trabajos y detr\u00e1s de escena","social.tkDesc":"Tips r\u00e1pidos y urgencias",
"about.kick":"NOSOTROS","about.name":"Ing. Alejandro <span class=\"grad\">Casanova</span>","about.role":"Due\u00f1o & T\u00e9cnico Principal \u2014 20 A\u00f1os de Experiencia","about.desc":"Ingeniero en Sistemas con dos d\u00e9cadas en reparaci\u00f3n, mantenimiento y soporte. Fund\u00f3 HDD Tecnolog\u00eda Store en 2019 en Chile, para un servicio honesto, con garant\u00eda real y atenci\u00f3n personalizada. M\u00e1s de <b>1.435 trabajos realizados</b> en Santiago.","about.quote":"\u201cAtenci\u00f3n, servicio y soluci\u00f3n. Eso es lo que ofrezco. Nada menos.\u201d","about.cta1":"Hablar con Alejandro","about.cta2":"Ver rese\u00f1as Google",
"about.badge1":"\u25CF Disponible hoy","about.badge2":"Taller \u00b7 \u00d1u\u00f1oa","about.cardRole":"Due\u00f1o y T\u00e9cnico Principal","about.s1":"a\u00f1os de experiencia","about.s2":"trabajos","about.s3":"\u00e9xito",
"reviews.kick":"PRUEBA SOCIAL","reviews.title":"Lo que dicen <span class=\"grad\">mis clientes</span>","reviews.sub":"Google 5.0 verificado \u00b7 142 rese\u00f1as de 1.435 trabajos realizados. <a target=\"_blank\" rel=\"noopener\" href=\"https://search.google.com/local/reviews?placeid=ChIJC6Bso6XPYpYRk9egCQTftUE\">Ver todas en Google \u2192</a>","reviews.gbtn":"Ver reseñas en Google","reviews.ctaText":"¿Ya confiaste tu equipo? Súmate en Google.","reviews.ctaBtn":"Dejar reseña en Google →",
"contact.kick":"CONTACTO","contact.title":"Hablemos de <span class=\"grad\">tu equipo</span>","contact.sub":"Coordinamos directamente por WhatsApp con Alejandro.",
"contact.c1p":"Servicio t\u00e9cnico con garant\u00eda real y atenci\u00f3n personalizada.","contact.wa":"WhatsApp directo",
"contact.c2h":"Servicios","contact.s1":"Reparaci\u00f3n de PCs","contact.s2":"Mantenimiento","contact.s3":"Contrato empresas","contact.s4":"Soporte T\u00e9cnico",
"contact.c3h":"Ubicaci\u00f3n","contact.c3p":"Atenci\u00f3n coordinada por WhatsApp con Alejandro","contact.how":"Te indico c\u00f3mo llegar \u2192",
"float.tip":"Escr\u00edbeme ahora",
"modal.svcTitle":"Solicita tu servicio","modal.svcSub":"Te abro WhatsApp con tu mensaje listo. Sin cuentas, sin espera.",
"modal.svcName":"Nombre","modal.svcPhone":"Tel\u00e9fono","modal.svcService":"Servicio","modal.svcOpt1":"Diagn\u00f3stico general","modal.svcOpt2":"Reparaci\u00f3n de PCs","modal.svcOpt3":"Mantenimiento","modal.svcOpt4":"Soporte T\u00e9cnico","modal.svcOpt5":"Reparaci\u00f3n f\u00edsica","modal.svcOpt7":"Mantención Notebook De Oficina","modal.svcOpt8":"Mantención Notebook Gamer",
"modal.svcMsg":"Describe el problema","modal.svcLegal":"Al enviar aceptas <a href=\"privacidad.html\">privacidad</a> y <a href=\"terminos.html\">t\u00e9rminos</a>.","modal.svcBtn":"Enviar por WhatsApp \u2192",
"modal.bizTitle":"Contrato mensual empresas","modal.bizSub":"Cotizaci\u00f3n con RUT validado (m\u00f3dulo 11). Te llega lista a WhatsApp.",
"modal.bizName":"Empresa","modal.bizCom":"Comuna","modal.bizPer":"Per\u00edodo","modal.bizPer1":"3 meses","modal.bizPer2":"6 meses","modal.bizPer3":"1 a\u00f1o","modal.bizMsg":"Qu\u00e9 necesitan","modal.bizLegal":"Al cotizar aceptas <a href=\"privacidad.html\">privacidad</a> y <a href=\"terminos.html\">t\u00e9rminos</a>.","modal.bizBtn":"Cotizar por WhatsApp \u2192",
"booking.title":"Agendar revisi\u00f3n","booking.sub":"Selecciona fecha y hora. Te confirmamos por WhatsApp.",
"booking.name":"Nombre","booking.last":"Apellido",
"booking.phone":"Tel\u00e9fono",
"booking.date":"Fecha",
"booking.time":"Hora",
"booking.service":"Servicio",
"booking.svc1":"Revisi\u00f3n \u2014 $10.000",
"booking.svc2":"Diagn\u00f3stico \u2014 $15.000",
"booking.svc3":"Mantenimiento \u2014 $25.000",
"booking.legal":"Al agendar aceptas <a href=\"privacidad.html\">privacidad</a> y <a href=\"terminos.html\">t\u00e9rminos</a>.",
"booking.btn":"Agendar por WhatsApp \u2192",
"cookie.text":"Usamos cookies propias, Google Analytics y Microsoft Clarity para mejorar tu experiencia y medir el tr\u00e1fico. Al continuar, aceptas su uso. <a href=\"privacidad.html\">M\u00e1s informaci\u00f3n sobre privacidad</a>.",
"cookie.ok":"Entendido"
},
en:{
"nav.home":"Home","nav.services":"Services","nav.about":"About","nav.process":"Process","nav.reviews":"Reviews","nav.contact":"Contact",
"hero.badge":"PREMIUM SERVICE \u00b7 REAL WARRANTY \u00b7 20 YEARS EXPERIENCE",
"hero.title":"Technical service<br><span class=\"grad\">for computers,</span><br>with <span id=\"typing\" class=\"typing\">real warranty</span>",
"hero.lead":"Specialized Technical Service for Laptops and Computers<br>Accurate diagnostics, preventive maintenance and repair with written warranty. Backed by over 1,435 completed jobs in Santiago with over 99% success rate.",
"hero.cta1":"Book diagnosis","hero.cta2":"View services",
"hero.trust1":"\u2605 5.0 Google","hero.trust2":"\uD83D\uDEE1 Real warranty","hero.trust3":"\u26A1 Honest diagnosis",
"hero.kpi1":"Jobs","hero.kpi2":"Years of experience","hero.kpi3":"Satisfaction",
"hero.cardTag":"\u25CF VERIFIED TRUST \u00b7 LIVE","hero.today":"today \u00b7 \u00d1u\u00f1oa",
"hero.available":"Available today in \u00d1u\u00f1oa","hero.cardResp":"Reply <10 min",
"hero.cardDesc":"Direct service with Eng. Alejandro \u2014 no middlemen. Coordinate via WhatsApp and get an honest diagnosis before any repair.",
"hero.google":"View Google profile 5.0 \u2192",
"hero.foot1k":"RESPONSE","hero.foot1v":"\u25CF <10 min","hero.foot2k":"DIAGNOSIS","hero.foot2v":"Honest","hero.foot3k":"WARRANTY","hero.foot3v":"Real",
"hero.pill1":"\u2714 Honest diagnosis","hero.pill2":"\u2714 All brands","hero.pill3":"\u2714 Personalized service",
"hero.marquee":"ALL BRANDS \u00b7 HONEST DIAGNOSIS \u00b7 REAL WARRANTY \u00b7 \u00d1U\u00d1OA \u00b7 SANTIAGO \u00b7\u00a0",
"services.kick":"SERVICES","services.title":"Notebook Maintenance And <span class=\"grad\">Repairs</span>","services.sub":"Clear prices from the start, honest diagnosis and real warranty on every job.",
"services.f1price":"<small>from</small>$35.000","services.f1h":"Office Notebook Maintenance","services.f1p":"For work and study devices. Restore performance and prevent overheating.","services.f1c1":"Deep cleaning + thermal paste replacement","services.f1c2":"Full device diagnosis","services.f1c3":"Warranty on the work performed","services.f1btn":"Request Maintenance →",
"services.f2price":"<small>from</small>$45.000","services.f2h":"Gaming Notebook Maintenance","services.f2p":"For high performance: temperature control and maximum stability for gaming and design.","services.f2c1":"Premium thermal paste and temperature control","services.f2c2":"Fan and heatsink cleaning","services.f2c3":"Performance optimization","services.f2btn":"Request Maintenance →",
"services.rtitle":"Repairs And Upgrades","services.rtag":"Price On Request",
"services.r1h":"Screen Replacement","services.r1s":"Notebooks","services.r1a":"Get quote →",
"services.r2h":"Hinge Repair","services.r2s":"Notebooks","services.r2a":"Get quote →",
"services.r3h":"Cover / Case Replacement","services.r3s":"Notebooks","services.r3a":"Get quote →",
"services.r4h":"Keyboard Replacement","services.r4s":"Notebooks","services.r4a":"Get quote →",
"services.r5h":"Chemical Deep Clean","services.r5s":"Deep cleaning","services.r5a":"Get quote →",
"services.r6h":"Batteries","services.r6s":"Replacement","services.r6a":"Get quote →",
"services.r7h":"RAM Or SSD Upgrade","services.r7s":"More speed and space","services.r7a":"Get quote →",
"services.r8h":"Don't See Your Problem?","services.r8s":"Tell me on WhatsApp","services.r8a":"Message →",
"services.etitle":"Business Services","services.ep":"Monthly software and hardware support contract with priority service. <span class=\"desde\">Plans to quote by equipment.</span>","services.ebtn":"Get Quote →",
"process.title":"How to request <span class=\"grad\">the service</span>","process.sub":"Fill the form and we contact you via WhatsApp.",
"process.s1h":"Tell me","process.s1p":"Name, phone and problem description in the form.",
"process.s2h":"WhatsApp opens","process.s2p":"Your message goes directly to Eng. Alejandro Casanova.",
"process.s3h":"Diagnosis","process.s3p":"Review and clear quote before repair.",
"process.s4h":"Real warranty","process.s4p":"Personalized care and warranty.",
"social.kick":"REAL CONTENT","social.title":"The workshop, <span class=\"grad\">day by day</span>","social.sub":"Follow us on Instagram and TikTok for jobs and tech tips.",
"social.igDesc":"Jobs and behind the scenes","social.tkDesc":"Quick tips and emergencies",
"about.kick":"ABOUT US","about.name":"Eng. Alejandro <span class=\"grad\">Casanova</span>","about.role":"Owner & Lead Technician \u2014 20 Years Experience","about.desc":"Systems Engineer with two decades in repair, maintenance and support. Founded HDD Tecnolog\u00eda Store in 2019 in Chile, for honest service with real warranty and personalized attention. Over <b>1,435 completed jobs</b> in Santiago.","about.quote":"\u201cCare, service and solution. That\u2019s what I offer. Nothing less.\u201d","about.cta1":"Talk to Alejandro","about.cta2":"View Google reviews",
"about.badge1":"\u25CF Available today","about.badge2":"Workshop \u00b7 \u00d1u\u00f1oa","about.cardRole":"Owner & Lead Technician","about.s1":"years of experience","about.s2":"jobs","about.s3":"success",
"reviews.kick":"SOCIAL PROOF","reviews.title":"What <span class=\"grad\">my clients</span> say","reviews.sub":"Verified Google 5.0 \u00b7 142 reviews from 1,435 completed jobs. <a target=\"_blank\" rel=\"noopener\" href=\"https://search.google.com/local/reviews?placeid=ChIJC6Bso6XPYpYRk9egCQTftUE\">View all on Google \u2192</a>","reviews.gbtn":"See reviews on Google","reviews.ctaText":"Already trusted us with your device? Join us on Google.","reviews.ctaBtn":"Leave a review on Google →",
"contact.kick":"CONTACT","contact.title":"Let\u2019s talk about <span class=\"grad\">your device</span>","contact.sub":"We coordinate directly via WhatsApp with Alejandro.",
"contact.c1p":"Technical service with real warranty and personalized attention.","contact.wa":"Direct WhatsApp",
"contact.c2h":"Services","contact.s1":"PC Repair","contact.s2":"Maintenance","contact.s3":"Business plan","contact.s4":"Technical Support",
"contact.c3h":"Location","contact.c3p":"Care coordinated via WhatsApp with Alejandro","contact.how":"Get directions \u2192",
"float.tip":"Message me now",
"modal.svcTitle":"Request your service","modal.svcSub":"I open WhatsApp with your ready message. No accounts, no waiting.",
"modal.svcName":"Name","modal.svcPhone":"Phone","modal.svcService":"Service","modal.svcOpt1":"General diagnosis","modal.svcOpt2":"PC Repair","modal.svcOpt3":"Maintenance","modal.svcOpt4":"Technical Support","modal.svcOpt5":"Physical repair","modal.svcOpt7":"Office Notebook Maintenance","modal.svcOpt8":"Gaming Notebook Maintenance",
"modal.svcMsg":"Describe the issue","modal.svcLegal":"By sending you accept <a href=\"privacidad.html\">privacy</a> and <a href=\"terminos.html\">terms</a>.","modal.svcBtn":"Send via WhatsApp \u2192",
"modal.bizTitle":"Monthly business contract","modal.bizSub":"Quote with validated RUT (mod 11). Sent ready to WhatsApp.",
"modal.bizName":"Company","modal.bizCom":"District","modal.bizPer":"Period","modal.bizPer1":"3 months","modal.bizPer2":"6 months","modal.bizPer3":"1 year","modal.bizMsg":"What do you need","modal.bizLegal":"By quoting you accept <a href=\"privacidad.html\">privacy</a> and <a href=\"terminos.html\">terms</a>.","modal.bizBtn":"Quote via WhatsApp \u2192",
"booking.title":"Book inspection","booking.sub":"Pick a date and time. We confirm via WhatsApp.",
"booking.name":"First name","booking.last":"Last name",
"booking.phone":"Phone",
"booking.date":"Date",
"booking.time":"Time",
"booking.service":"Service",
"booking.svc1":"Inspection — $10.000",
"booking.svc2":"Diagnosis — $15.000",
"booking.svc3":"Maintenance — $25.000",
"booking.legal":"By booking you accept <a href=\"privacidad.html\">privacy</a> and <a href=\"terminos.html\">terms</a>.",
"booking.btn":"Book via WhatsApp \u2192",
"cookie.text":"We use our own, Google Analytics and Microsoft Clarity cookies to improve your experience and measure traffic. By continuing, you accept their use. <a href=\"privacidad.html\">Learn more about privacy</a>.",
"cookie.ok":"Got it"
}
};
var curLang="es";try{curLang=localStorage.getItem("hdd_lang")||"es"}catch(e){}
function applyLang(l){
 curLang=l;try{localStorage.setItem("hdd_lang",l)}catch(e){}
 document.documentElement.lang=l;
 $$("[data-i18n]").forEach(function(el){
  var k=el.getAttribute("data-i18n");var v=I18N[l]&&I18N[l][k];if(v==null)return;
  if(k==="hero.title"||k==="services.title"||k==="process.title"||k==="social.title"||k==="about.name"||k==="reviews.title"||k==="contact.title"||k==="hero.marquee"||k==="about.desc"||k.indexOf("Legal")>=0){
   el.innerHTML=v;
  } else {
   var hasHTML=/<[a-z]/i.test(v);if(hasHTML)el.innerHTML=v;else el.textContent=v;
  }
 });
 var mq=$("#mq");if(mq&&I18N[l]["hero.marquee"]){mq.textContent=I18N[l]["hero.marquee"]+I18N[l]["hero.marquee"]}
 $$(".lang-btn").forEach(function(b){var a=b.getAttribute("data-lang")===l;b.classList.toggle("active",a);b.setAttribute("aria-pressed",a?"true":"false")});
 window.HDD_LANG=l;
 try{window.dispatchEvent(new CustomEvent("hdd:lang",{detail:l}))}catch(e){}
 var typingWords=l==="en"?["real warranty","honest diagnosis","personalized service"]:["garant\u00eda real","diagn\u00f3stico honesto","atenci\u00f3n personalizada"];
 var typEl=$("#typing");if(typEl)typEl.setAttribute("data-words",typingWords.join("|"));
 document.title=l==="en"?"Computer & Cell Phone Repair in Santiago | HDD Technology Store":"Servicio T\u00e9cnico de Computaci\u00f3n y Celulares en \u00d1u\u00f1oa | HDD Tecnolog\u00eda Store";
}
function initLang(){applyLang(curLang);$$(".lang-btn").forEach(function(b){b.addEventListener("click",function(){applyLang(b.getAttribute("data-lang"))})})}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",initLang)}else{initLang()}
window.HDD_I18N=I18N;window.HDD_applyLang=applyLang;
/* Preloader (solo home) */
var pre=$("#preloader"),pf=$("#preFill"),pt=$("#preTxt"),p=0;
if(pre&&!reduced){var iv=setInterval(function(){p=Math.min(100,p+Math.random()*22);if(pf)pf.style.width=p+"%";if(pt)pt.textContent="Iniciando sistema… "+Math.floor(p)+"%";if(p>=100){clearInterval(iv);pre.classList.add("done");setTimeout(function(){pre.remove()},500)}},140)}
else if(pre){pre.classList.add("done");setTimeout(function(){pre.remove()},100)}
/* Progreso scroll + header */
var bar=$("#progress"),topBtn=$("#top");
function onScroll(){var h=document.documentElement;var sc=h.scrollTop/(h.scrollHeight-h.clientHeight||1);if(bar)bar.style.width=(sc*100)+"%";if(topBtn)topBtn.classList.toggle("show",h.scrollTop>600)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if(topBtn)topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"})});
/* Nav móvil */
var burger=$("#burger"),nav=$("#nav");
if(burger&&nav)burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o?"true":"false")});
$$("#nav a").forEach(function(a){a.addEventListener("click",function(){if(nav)nav.classList.remove("open")})});
/* Reveal IO */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
$$("[data-reveal]").forEach(function(el){el.classList.add("reveal");io.observe(el)});
/* Cursor glow */
var cur=$("#cursor");
if(cur&&window.matchMedia("(pointer:fine)").matches){window.addEventListener("mousemove",function(e){cur.style.left=e.clientX+"px";cur.style.top=e.clientY+"px"},{passive:true});$$("a,button,.svc,.p-card").forEach(function(el){el.addEventListener("mouseenter",function(){cur.classList.add("big")});el.addEventListener("mouseleave",function(){cur.classList.remove("big")})})}
else if(cur){cur.style.display="none"}
/* Canvas red tecnológica */
(function(){var c=$("#net");if(!c||reduced)return;var x=c.getContext("2d"),pts=[],W,H;function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();window.addEventListener("resize",rs);for(var i=0;i<70;i++)pts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4});(function loop(){x.clearRect(0,0,W,H);pts.forEach(function(a){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;x.fillStyle="rgba(56,189,248,.7)";x.beginPath();x.arc(a.x,a.y,1.4,0,7);x.fill()});for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<13000){x.strokeStyle="rgba(56,189,248,"+(0.16*(1-d/13000))+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}requestAnimationFrame(loop)})()})();
/* Typing hero - lang aware */
(function(){function getEl(){return document.getElementById("typing")}var el=getEl();if(!el)return;function getW(){var L="es";try{L=localStorage.getItem("hdd_lang")||"es"}catch(e){}return L==="en"?["real warranty","honest diagnosis","personalized service"]:["garant\u00eda real","diagn\u00f3stico honesto","atenci\u00f3n personalizada"];}var w=getW(),i=0,j=0,del=false;function t(){var cur=getEl();if(!cur)return;var s=w[i];if(!del){j++;cur.textContent=s.slice(0,j);if(j===s.length){del=true;setTimeout(t,1300);return}}else{j--;cur.textContent=s.slice(0,j);if(j===0){del=false;i=(i+1)%w.length;w=getW()}}setTimeout(t,del?45:110)}if(!reduced)t();else el.textContent=w[0];window.addEventListener("hdd:lang",function(e){w=e.detail==="en"?["real warranty","honest diagnosis","personalized service"]:["garant\u00eda real","diagn\u00f3stico honesto","atenci\u00f3n personalizada"];j=0;del=false;i=0})})();
/* Terminal fake */
(function(){var box=$("#termLines");if(!box)return;var lines=["> diagnóstico y reparación… OK","> limpieza + pasta térmica CPU/GPU","> todas las marcas","> batería: informar estado real","> coordinación por WhatsApp"];var k=0;function n(){if(k>=lines.length)return;var d=document.createElement("div");d.className="ln";d.textContent=lines[k++];box.appendChild(d);setTimeout(n,reduced?0:650)}n()})();
/* Tilt */
(function(){var card=$("#tiltCard");if(!card||reduced||!window.matchMedia("(pointer:fine)").matches)return;card.addEventListener("mousemove",function(e){var r=card.getBoundingClientRect(),rx=((e.clientY-r.top)/r.height-.5)*-10,ry=((e.clientX-r.left)/r.width-.5)*12;card.style.transform="perspective(900px) rotateX("+rx+"deg) rotateY("+ry+"deg)"});card.addEventListener("mouseleave",function(){card.style.transform=""})})();
/* Contadores */
(function(){var els=$$("[data-count]");if(!els.length)return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);var el=e.target,end=parseInt(el.getAttribute("data-count"),10),suf=el.getAttribute("data-suffix")||"",t0=null;function st(t){if(!t0)t0=t;var pr=Math.min(1,(t-t0)/1400),v=Math.floor(end*(pr<.5?2*pr*pr:1-Math.pow(-2*pr+2,2)/2));el.textContent=v.toLocaleString("es-CL")+suf;if(pr<1)requestAnimationFrame(st)}if(reduced)el.textContent=end.toLocaleString("es-CL")+suf;else requestAnimationFrame(st)})},{threshold:.4});els.forEach(function(el){o.observe(el)})})();
/* Marquee duplicado */
(function(){var m=$("#mq");if(m)m.textContent=m.textContent+m.textContent})();
/* Reviews carousel activo: autoplay + swipe + loop (sin API key, datos locales) */
(function(){var tr=$("#revTrack");if(!tr||!window.HDD_REVIEWS)return;var dots=$("#revDots"),count=$("#revCount"),prev=$("#revPrev"),next=$("#revNext"),box=$("#revBox"),gm=window.HDD_GMAPS||"#resenas",reviewUrl=window.HDD_GOOGLE_REVIEW||gm;
var slides=window.HDD_REVIEWS.map(function(r){return '<article class="rev"><div class="rev-stars">★★★★★</div><p>“'+esc(r.t)+'”</p><footer><span class="rev-av">'+esc(r.n.charAt(0))+'</span><span><b>'+esc(r.n)+'</b><small>'+esc(r.d)+'</small></span></footer></article>'}).join("");
slides+='<article class="rev rev-cta"><div class="rev-stars">★★★★★</div><p data-i18n="reviews.ctaText">¿Ya confiaste tu equipo? Súmate en Google.</p><footer><a class="btn primary" target="_blank" rel="noopener" href="'+reviewUrl+'" data-i18n="reviews.ctaBtn">Dejar reseña en Google →</a></footer></article>';
tr.innerHTML=slides;var total=window.HDD_REVIEWS.length+1,idx=0,timer=null,DUR=4500;
function paint(){tr.style.transform="translateX(-"+(idx*100)+"%)";var ds=dots.children;for(var i=0;i<ds.length;i++){ds[i].className=i===idx?"on":"";if(i===idx&&!reduced){var f=ds[i].querySelector("i");if(f){f.style.animation="none";void f.offsetWidth;f.style.animation=""}}}if(count)count.textContent=(idx+1)+" / "+total;tr.setAttribute("aria-live","polite")}
function buildDots(){dots.innerHTML="";for(var i=0;i<total;i++){var d=document.createElement("button");d.setAttribute("aria-label","Ir a reseña "+(i+1));d.innerHTML="<i></i>";(function(k){d.addEventListener("click",function(){go(k);restart()})})(i);dots.appendChild(d)}}
function go(n){idx=((n%total)+total)%total;paint()}
function restart(){stop();if(!reduced)timer=setInterval(function(){go(idx+1)},DUR)}
function stop(){if(timer){clearInterval(timer);timer=null}}
buildDots();paint();restart();
if(next)next.addEventListener("click",function(){go(idx+1);restart()});
if(prev)prev.addEventListener("click",function(){go(idx-1);restart()});
if(box){box.addEventListener("mouseenter",stop);box.addEventListener("mouseleave",restart);box.addEventListener("focusin",stop);box.addEventListener("focusout",restart);
var sx=0;box.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;stop()},{passive:true});
box.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(idx+(dx<0?1:-1));restart()},{passive:true});}
document.addEventListener("keydown",function(e){if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;var r=box?box.getBoundingClientRect():null;if(r&&r.top<innerHeight&&r.bottom>0){go(idx+(e.key==="ArrowRight"?1:-1));restart()}});})();
/* Hero mini carousel: 6 reseñas en la ventana en vivo */
(function(){var tr=$("#heroRevTrack");if(!tr||!window.HDD_REVIEWS)return;var dots=$("#heroRevDots");var idx=0,timer=null,DUR=2800;tr.innerHTML=window.HDD_REVIEWS.map(function(r){return '<div style="min-width:100%;min-height:80px;padding:14px;display:flex;gap:10px;align-items:center;box-sizing:border-box;background:rgba(56,189,248,.04);border-bottom:1px solid rgba(96,165,250,.18)"><span class="rev-av" style="width:36px;height:36px;font-size:14px;flex-shrink:0">'+esc(r.n.charAt(0))+'</span><span style="flex:1"><b style="font-size:12px;display:block;color:#e8eefc">'+esc(r.n)+'</b><small style="font-size:11px;color:var(--mut);line-height:1.3;display:block">“'+esc(r.t)+'”</small><small style="font-size:10px;color:var(--gold)">★★★★★ · '+esc(r.d)+'</small></span></div>'}).join("");var total=window.HDD_REVIEWS.length;function paint(){tr.style.transform="translateX(-"+(idx*100)+"%)";if(dots){var ds=dots.children;for(var i=0;i<ds.length;i++){if(i===idx)ds[i].classList.add("on");else ds[i].classList.remove("on")}}}function buildDots(){if(!dots)return;dots.innerHTML="";for(var i=0;i<total;i++){var d=document.createElement("button");d.className="rev-dot";d.setAttribute("aria-label","Ver reseña "+(i+1)+" de "+total);(function(k){d.addEventListener("click",function(){idx=k;paint();restart()})})(i);dots.appendChild(d)}}function go(n){idx=((n%total)+total)%total;paint()}function restart(){stop();if(!reduced)timer=setInterval(function(){go(idx+1)},DUR)}function stop(){if(timer){clearInterval(timer);timer=null}}buildDots();paint();restart();var card=$("#tiltCard");if(card){card.addEventListener("mouseenter",stop);card.addEventListener("mouseleave",restart)}})();
/* Clics de WhatsApp → dataLayer (medición vía Google Tag Manager) */
window.ADS_CONV_ID=""; /* se rellena con el ID real de Ads: AW-XXXXXXXXX/etiqueta */
document.addEventListener("click",function(e){
  var a=e.target.closest('a[href*="wa.me"]');
  if(!a)return;
  var label="whatsapp_click";
  if(a.classList.contains("wa-float"))label="whatsapp_float";
  else if(a.classList.contains("wa-mini"))label="whatsapp_header";
  else if(a.closest("#contacto"))label="whatsapp_footer";
  else if(a.closest(".svc,.sv2-rep,.sv2-dest"))label="whatsapp_service";
  window.dataLayer=window.dataLayer||[];
  var eventName=a.href.indexOf("56949468529")!==-1?"whatsapp_click_cel":"whatsapp_click";
  window.dataLayer.push({event:eventName,contact_type:label,event_category:"contact",event_label:label});
  if(window.ADS_CONV_ID){window.dataLayer.push({event:"ads_conversion",send_to:window.ADS_CONV_ID,value:1,currency:"CLP"})}
});
/* Clics de llamada -> dataLayer */
document.addEventListener("click",function(e){var a=e.target.closest('a[href^="tel:"]');if(!a)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"call_click",contact_type:"telefono",event_category:"contact"})});
/* Modales */
function focusables(m){return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',m).filter(function(el){return el.offsetParent!==null})}
function openM(id){var m=document.getElementById(id);if(!m)return;m._prev=document.activeElement;m.classList.add("open");m.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";var f=focusables(m);var first=f.filter(function(el){return /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)})[0]||f[0];if(first)setTimeout(function(){first.focus()},30)}
function closeM(m){if(!m)return;m.classList.remove("open");m.setAttribute("aria-hidden","true");document.body.style.overflow="";var p=m._prev;if(p&&document.contains(p)){try{p.focus()}catch(e){}}}
$$("[data-open]").forEach(function(b){b.addEventListener("click",function(){var id=b.getAttribute("data-open");if(b.getAttribute("data-svc")){var s=$("#svcType");if(s)s.value=b.getAttribute("data-svc")}openM(id)})});
$$(".ov").forEach(function(m){m.addEventListener("click",function(e){if(e.target===m)closeM(m)})});$$("[data-close]").forEach(function(b){b.addEventListener("click",function(){closeM(b.closest(".ov"))})});
document.addEventListener("keydown",function(e){if(e.key==="Escape")$$(".ov.open").forEach(closeM);if(e.key!=="Tab")return;var m=$(".ov.open");if(!m)return;var f=focusables(m);if(!f.length)return;var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
/* Cookies: solo técnicas, banner mínimo */
(function(){var bar=$("#cookieBar"),ok=$("#cookieOk");if(!bar||!ok)return;try{if(localStorage.getItem("hdd_cookie")==="1"){return}bar.classList.add("show");ok.addEventListener("click",function(){localStorage.setItem("hdd_cookie","1");bar.classList.remove("show")})}catch(e){}})();
/* Form servicio → WhatsApp */
var sf=$("#svcForm");
if(sf)sf.addEventListener("submit",function(e){e.preventDefault();var err=$("#svcErr");err.hidden=true;var n=$("#svcName").value.trim(),ph=$("#svcPhone").value.replace(/\D/g,""),ty=$("#svcType").value,ms=$("#svcMsg").value.trim();
if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{2,60}$/.test(n)){err.textContent="Nombre inválido (solo letras, 2-60).";err.hidden=false;return}
if(!/^9\d{8}$/.test(ph)){err.textContent="Teléfono inválido: debe ser 9 + 8 dígitos (ej: 961991725).";err.hidden=false;return}
if(ms.length<4||ms.length>300||/[<>]/.test(ms)){err.textContent="Describe el problema (4-300, sin < >).";err.hidden=false;return}
var h=new Date().getHours(),sa=h>=6&&h<13?"Buenos días":h>=13&&h<20?"Buenas tardes":"Buenas noches";
var url="https://wa.me/"+window.HDD_WA+"?text="+encodeURIComponent(sa+", soy "+n+". Contacto: +56 "+ph+". Servicio: "+ty+". Detalle: "+ms);
window.open(url,"_blank");toast("Abriendo WhatsApp con tu solicitud…");closeM($("#serviceModal"));sf.reset()});
/* Agendamiento → WhatsApp negocio + confirmación cliente */
var bkf=$("#bookingForm");
var bkDate=$("#bkDate"),bkTime=$("#bkTime"),bkPhone=$("#bkPhone");
function pad(n){return n<10?"0"+n:""+n}
function loadTimes(){
  if(!bkTime)return;
  var d=bkDate?bkDate.value:"";
  var day=d?new Date(d+"T00:00:00").getDay():1;
  var times=[];
  if(day>=1&&day<=5){for(var h=11;h<=19;h++){times.push(pad(h)+":00");if(h<19)times.push(pad(h)+":30")}times.push("19:30")}
  else if(day===6){for(var h=11;h<=15;h++){times.push(pad(h)+":00");if(h<15)times.push(pad(h)+":30")}times.push("16:00")}
  else{times.push("—")}
  bkTime.innerHTML=times.map(function(t){return "<option>"+t+"</option>"}).join("");
}
function setMinDate(){
  if(!bkDate)return;
  var t=new Date();t.setDate(t.getDate()+1);
  bkDate.min=t.getFullYear()+"-"+pad(t.getMonth()+1)+"-"+pad(t.getDate());
}
function blockSundays(){
  if(!bkDate)return;
  bkDate.addEventListener("change",function(){
    var d=bkDate.value;if(!d)return;
    var day=new Date(d+"T00:00:00").getDay();
    if(day===0){bkDate.value="";var err=$("#bkErr");if(err){err.textContent="No se atiende domingos. Elige otro día.";err.hidden=false}return}
    loadTimes();
  });
}
function formatPhone(){
  if(!bkPhone)return;
  bkPhone.addEventListener("input",function(){
    var v=bkPhone.value.replace(/\D/g,"").slice(0,8);
    if(v.length>4)v=v.slice(0,4)+" "+v.slice(4);
    bkPhone.value=v;
  });
}
if(bkf){
  setMinDate();loadTimes();blockSundays();formatPhone();
  bkf.addEventListener("submit",function(e){e.preventDefault();
    var err=$("#bkErr");err.hidden=true;
    var n=$("#bkName").value.trim(),l=$("#bkLast").value.trim(),ph=$("#bkPhone").value.replace(/\D/g,""),dt=$("#bkDate").value,tm=$("#bkTime").value,sv=$("#bkService").value;
    if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{2,60}$/.test(n)){err.textContent="Nombre inválido (solo letras, 2-60).";err.hidden=false;return}
    if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{2,60}$/.test(l)){err.textContent="Apellido inválido (solo letras, 2-60).";err.hidden=false;return}
    if(!/^\d{8}$/.test(ph)){err.textContent="Teléfono inválido: ingresa 8 dígitos (ej: 1234 5678).";err.hidden=false;return}
    if(!dt){err.textContent="Selecciona una fecha.";err.hidden=false;return}
    var day=new Date(dt+"T00:00:00").getDay();
    if(day===0){err.textContent="No se atiende domingos. Elige otro día.";err.hidden=false;return}
    if(!tm||tm==="—"){err.textContent="Selecciona una hora.";err.hidden=false;return}
    var h=new Date().getHours(),sa=h>=6&&h<13?"Buenos días":h>=13&&h<20?"Buenas tardes":"Buenas noches";
    var msg="*NUEVO AGENDAMIENTO*%0A%0A*Nombre:* "+encodeURIComponent(n+" "+l)+"%0A*Teléfono:* +56 9 "+encodeURIComponent(ph)+"%0A*Fecha:* "+encodeURIComponent(dt)+"%0A*Hora:* "+encodeURIComponent(tm)+"%0A*Servicio:* "+encodeURIComponent(sv)+"%0A%0A_Enviado desde la web_";
    var url="https://wa.me/"+window.HDD_WA+"?text="+msg;
    window.open(url,"_blank");
    toast("Abriendo WhatsApp con tu agendamiento…");
    closeM($("#bookingModal"));bkf.reset();loadTimes();
  });
}
/* RUT + empresas */
function vRut(r){r=r.replace(/\./g,"").replace(/-/g,"").trim().toUpperCase();if(!/^[0-9]+[0-9K]$/.test(r))return false;var c=r.slice(0,-1),d=r.slice(-1),s=0,m=2;for(var i=c.length-1;i>=0;i--){s+=parseInt(c[i],10)*m;m=m<7?m+1:2}var e=11-(s%11);var ch=e===11?"0":e===10?"K":String(e);return ch===d}
function fRut(r){r=r.replace(/[^0-9kK]/g,"").toUpperCase();if(r.length<=1)return r;var c=r.slice(0,-1),d=r.slice(-1),o="";for(var i=c.length-1,j=0;i>=0;i--,j++){if(j>0&&j%3===0)o="."+o;o=c[i]+o}return o+"-"+d}
var br=$("#bizRut");if(br)br.addEventListener("input",function(){br.value=fRut(br.value)});
var bf=$("#bizForm");
if(bf)bf.addEventListener("submit",function(e){e.preventDefault();var err=$("#bizErr");err.hidden=true;var n=$("#bizName").value.trim(),r=$("#bizRut").value.trim(),co=$("#bizCom").value.trim(),pe=$("#bizPer").value,ms=$("#bizMsg").value.trim();
if(n.length<2||/[<>]/.test(n)){err.textContent="Empresa inválida.";err.hidden=false;return}
if(!vRut(r)){err.textContent="RUT inválido (ej: 12.345.678-5).";err.hidden=false;return}
if(co.length<2||/[<>]/.test(co)){err.textContent="Comuna inválida.";err.hidden=false;return}
if(ms.length<4||/[<>]/.test(ms)){err.textContent="Describe el servicio (4+, sin < >).";err.hidden=false;return}
var msg="Hola, quiero cotizar plan empresas.%0A%0AEmpresa: "+encodeURIComponent(n)+"%0ARUT: "+encodeURIComponent(r)+"%0AComuna: "+encodeURIComponent(co)+"%0APeríodo: "+encodeURIComponent(pe)+"%0ADetalle: "+encodeURIComponent(ms);
window.open("https://wa.me/"+window.HDD_WA+"?text="+msg,"_blank");toast("Cotización lista en WhatsApp…");closeM($("#bizModal"));bf.reset()});
})();
