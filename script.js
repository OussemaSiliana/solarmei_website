/* SolarMei — interactions du site : traductions FR/EN/AR, navigation, formulaires */

/* ===== Envoi des formulaires =====
 * Clé Web3Forms (créée sur web3forms.com avec contact@solarmei.com).
 * Tant qu'elle est vide, les formulaires ouvrent la messagerie du visiteur (solution de secours).
 * Cette clé est publique par nature : elle peut figurer dans le code. */
const WEB3FORMS_KEY = 'e22a79d3-c075-4c37-a3cf-6c20f2a30d45';
const SM_EMAIL = 'contact@solarmei.com';

const I18N = {
fr:{
 "nav.gamme":"La gamme","nav.how":"Comment ça marche","nav.app":"Suivi","nav.pro":"Installateurs","nav.faq":"FAQ","nav.cta":"Demander mon devis",
 "hero.alt":"Panneaux solaires sous un ciel dégagé",
 "hero.eyebrow":"Batteries solaires · Tunisie",
 "hero.title":"Quand le courant coupe, l'essentiel continue.",
 "hero.lead":"Une batterie et un onduleur choisis pour votre maison, posés par un installateur agréé. SolarMei dépose le dossier STEG pour vous. Prix écrit, pays d'usine et garantie indiqués sur le devis.",
 "hero.cta1":"Demander mon devis","hero.cta2":"Voir la gamme",
 "eng.eyebrow":"Nos engagements","eng.title":"Trois engagements.",
 "eng.1.t":"Les coupures du soir","eng.1.p":"Les coupures arrivent souvent le soir : la batterie garde vos circuits secourus (frigo, éclairage, box, ventilateur, TV).",
 "eng.2.t":"Le dossier STEG, c'est nous","eng.2.p":"SolarMei prépare et dépose le dossier STEG.",
 "eng.3.t":"Rien de caché","eng.3.p":"Même prix pour tous, pays de fabrication et garantie écrits sur le devis.",
 "resa.p":"Réservez dès maintenant votre étude pour une pose avant l'été 2027.","resa.btn":"Réserver mon étude",
 "show.eyebrow":"En situation","show.title":"Le soleil le jour, la batterie le soir.",
 "show.c1":"Panneaux solaires · production de jour","show.c2":"Toiture résidentielle et commerce",
 "how.eyebrow":"Comment ça marche","how.title":"Quatre étapes, un seul interlocuteur.",
 "how.1.t":"Devis gratuit","how.1.p":"On calcule avec votre facture STEG et les appareils à secourir.",
 "how.2.t":"Dossier STEG déposé par SolarMei","how.2.p":"Nous préparons le dossier et le déposons pour vous.",
 "how.3.t":"Pose par un installateur agréé partenaire","how.3.p":"Panneaux homologués ANME, onduleur et batterie posés chez vous.",
 "how.4.t":"Suivi sur téléphone","how.4.p":"Avec l'application du fabricant.",
 "app.eyebrow":"Suivi","app.title":"Votre installation, sur votre téléphone.",
 "app.lead":"Suivez votre production et votre batterie sur votre téléphone, avec l'application du fabricant.",
 "app.f1.t":"Production solaire","app.f1.p":"Ce que vos panneaux produisent pendant la journée.",
 "app.f2.t":"Niveau de batterie","app.f2.p":"Ce qui reste en réserve pour la coupure du soir.",
 "markets.eyebrow":"Où","markets.title":"La Tunisie d'abord.",
 "m.tn.t":"Grand Tunis","m.tn.p":"Nous commençons par le Grand Tunis, avec des installateurs agréés partenaires.",
 "m.med.t":"Demain","m.med.p":"Le Maghreb et la Méditerranée.",
 "pro.eyebrow":"Installateurs","pro.title":"Vous posez du solaire dans le Grand Tunis ?",
 "pro.p":"Devenez installateur partenaire : matériel documenté, dossier STEG préparé, formation et appui technique.",
 "pro.btn":"Devenir partenaire",
 "faq.eyebrow":"Questions fréquentes","faq.title":"Ce qu'on nous demande le plus.",
 "faq.q1":"La maison entière reste-t-elle alimentée ?","faq.a1":"Non : les circuits secourus choisis avec vous (frigo, lumières, box…). On les définit au devis.",
 "faq.q2":"Puis-je faire tourner la clim toute la nuit ?","faq.a2":"Pas avec 5 kWh. Avec 16 kWh, une clim inverter plusieurs heures selon son modèle : on le calcule avec vous.",
 "faq.q3":"Et la garantie ?","faq.a3":"Celle du fabricant, écrite sur le devis pour chaque référence ; SolarMei est votre interlocuteur.",
 "faq.q4":"Faut-il l'accord de la STEG ?","faq.a4":"Oui pour un onduleur raccordé au réseau : SolarMei dépose le dossier.",
 "faq.q5":"Les prix ?","faq.a5":"Sur devis, le même pour tous, écrit avant toute commande.",
 "cta.title":"Demandez votre devis.",
 "cta.p":"On calcule avec votre facture STEG : dites-nous vos appareils et vos coupures, nous vous rappelons.",
 "f.nom":"Nom","f.tel":"Téléphone (+216)","f.email":"E-mail (facultatif)","f.gouv":"Gouvernorat","f.gouvPh":"Choisir…",
 "f.besoin":"Votre besoin","f.msg":"Message","f.send":"Demander mon devis","f.sending":"Envoi…",
 "b.soir":"Coupures du soir","b.clim":"La clim aussi le soir","b.prise":"Batterie sur prise","b.pro":"Installateur partenaire","b.commerce":"Commerce ou bureau","b.nsp":"Je ne sais pas",
 "f.ok":"Merci, votre demande est envoyée.",
 "f.mailto":"Votre messagerie s'ouvre avec la demande prête : il reste à l'envoyer. Sinon, écrivez à contact@solarmei.com.",
 "f.err":"L'envoi n'a pas abouti. Écrivez-nous à contact@solarmei.com.",
 "ft.tag":"Batteries solaires pour la maison, en Tunisie. Plug into the sun.",
 "ft.h1":"La gamme","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei · Tunisie","ft.mentions":"Mentions légales","ft.privacy":"Confidentialité",
 "ft.note":"Prix sur devis, le même pour tous. Autonomie réelle selon vos appareils : on la calcule avec vous."
},
en:{
 "nav.gamme":"The range","nav.how":"How it works","nav.app":"Monitoring","nav.pro":"Installers","nav.faq":"FAQ","nav.cta":"Get my quote",
 "hero.alt":"Solar panels under a clear sky",
 "hero.eyebrow":"Solar batteries · Tunisia",
 "hero.title":"When the power cuts, the essentials keep running.",
 "hero.lead":"A battery and an inverter chosen for your home, fitted by an approved installer. SolarMei files the STEG application for you. Written price, factory country and warranty stated on the quote.",
 "hero.cta1":"Get my quote","hero.cta2":"See the range",
 "eng.eyebrow":"Our commitments","eng.title":"Three commitments.",
 "eng.1.t":"Evening outages","eng.1.p":"Outages often come in the evening: the battery keeps your backed-up circuits running (fridge, lighting, router, fan, TV).",
 "eng.2.t":"We handle the STEG file","eng.2.p":"SolarMei prepares and files the STEG application.",
 "eng.3.t":"Nothing hidden","eng.3.p":"Same price for everyone; country of manufacture and warranty written on the quote.",
 "resa.p":"Book your assessment now for an installation before summer 2027.","resa.btn":"Book my assessment",
 "show.eyebrow":"In context","show.title":"The sun by day, the battery by night.",
 "show.c1":"Solar panels · daytime production","show.c2":"Residential and business rooftops",
 "how.eyebrow":"How it works","how.title":"Four steps, one point of contact.",
 "how.1.t":"Free quote","how.1.p":"We work it out from your STEG bill and the appliances to back up.",
 "how.2.t":"STEG file submitted by SolarMei","how.2.p":"We prepare the application and file it for you.",
 "how.3.t":"Installed by an approved partner installer","how.3.p":"ANME-approved panels, inverter and battery fitted at your home.",
 "how.4.t":"Monitoring on your phone","how.4.p":"With the manufacturer's app.",
 "app.eyebrow":"Monitoring","app.title":"Your system, on your phone.",
 "app.lead":"Track your production and your battery on your phone, with the manufacturer's app.",
 "app.f1.t":"Solar production","app.f1.p":"What your panels produce during the day.",
 "app.f2.t":"Battery level","app.f2.p":"What is left in reserve for the evening outage.",
 "markets.eyebrow":"Where","markets.title":"Tunisia first.",
 "m.tn.t":"Greater Tunis","m.tn.p":"We are starting with Greater Tunis, with approved partner installers.",
 "m.med.t":"Tomorrow","m.med.p":"The Maghreb and the Mediterranean.",
 "pro.eyebrow":"Installers","pro.title":"Do you install solar in Greater Tunis?",
 "pro.p":"Become a partner installer: documented equipment, STEG file prepared, training and technical support.",
 "pro.btn":"Become a partner",
 "faq.eyebrow":"Frequently asked","faq.title":"What we're asked most.",
 "faq.q1":"Does the whole house stay powered?","faq.a1":"No: the backed-up circuits chosen with you (fridge, lights, router…). We define them in the quote.",
 "faq.q2":"Can I run the air conditioning all night?","faq.a2":"Not with 5 kWh. With 16 kWh, an inverter air conditioner for several hours depending on its model: we work it out with you.",
 "faq.q3":"What about the warranty?","faq.a3":"The manufacturer's, written on the quote for each item; SolarMei is your point of contact.",
 "faq.q4":"Do I need STEG approval?","faq.a4":"Yes, for a grid-connected inverter: SolarMei files the application.",
 "faq.q5":"What about prices?","faq.a5":"On quotation, the same for everyone, written down before any order.",
 "cta.title":"Request your quote.",
 "cta.p":"We work it out from your STEG bill: tell us your appliances and your outages, and we will call you back.",
 "f.nom":"Name","f.tel":"Phone (+216)","f.email":"Email (optional)","f.gouv":"Governorate","f.gouvPh":"Choose…",
 "f.besoin":"What you need","f.msg":"Message","f.send":"Get my quote","f.sending":"Sending…",
 "b.soir":"Evening outages","b.clim":"Air conditioning in the evening too","b.prise":"Plug-in battery","b.pro":"Partner installer","b.commerce":"Shop or office","b.nsp":"Not sure yet",
 "f.ok":"Thank you, your request has been sent.",
 "f.mailto":"Your email app is opening with the request ready: you just need to send it. Otherwise, write to contact@solarmei.com.",
 "f.err":"Sending failed. Please write to contact@solarmei.com.",
 "ft.tag":"Solar batteries for the home, in Tunisia. Plug into the sun.",
 "ft.h1":"The range","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei · Tunisia","ft.mentions":"Legal notice","ft.privacy":"Privacy",
 "ft.note":"Prices on quotation, the same for everyone. Actual backup time depends on your appliances: we work it out with you."
},
ar:{
 "nav.gamme":"المنتوجات","nav.how":"كيفاش تمشي","nav.app":"المتابعة","nav.pro":"المركّبين","nav.faq":"أسئلة","nav.cta":"أطلب الدوفي متاعي",
 "hero.alt":"ألواح شمسية تحت سماء صافية",
 "hero.eyebrow":"باتريات شمسية · تونس",
 "hero.title":"كي يقصّ الضو، الضروري يكمّل يخدم.",
 "hero.lead":"باتري وأوندولور مختارين على قياس دارك، يركّبهم تقني مرخّص. SolarMei تحضّر ملف الستاغ وتحطّو في بلاصتك. السوم مكتوب، وبلاد المصنع والضمان مكتوبين في الدوفي.",
 "hero.cta1":"أطلب الدوفي متاعي","hero.cta2":"شوف المنتوجات",
 "eng.eyebrow":"التزاماتنا","eng.title":"ثلاثة التزامات.",
 "eng.1.t":"القصّان متاع الليل","eng.1.p":"الضو ياسر مرات يقصّ في الليل: الباتري تخلّي الدوائر المؤمّنة متاعك تخدم (الفريجيدار، الضو، البوكس، الفنتيلاتور، التلفزة).",
 "eng.2.t":"ملف الستاغ علينا","eng.2.p":"SolarMei تحضّر ملف الستاغ وتحطّو.",
 "eng.3.t":"حتى شي مخبّي","eng.3.p":"نفس السوم للناس الكل، وبلاد التصنيع والضمان مكتوبين في الدوفي.",
 "resa.p":"احجز الدراسة متاعك من توّا باش تركّب قبل صيف 2027.","resa.btn":"احجز الدراسة متاعي",
 "show.eyebrow":"على الطبيعة","show.title":"الشمس في النهار، والباتري في الليل.",
 "show.c1":"ألواح شمسية · إنتاج النهار","show.c2":"سطوح ديار ومحلات",
 "how.eyebrow":"كيفاش تمشي","how.title":"أربع مراحل، ومخاطب واحد.",
 "how.1.t":"دوفي بلاش","how.1.p":"نحسبو بفاتورة الستاغ متاعك والأجهزة اللي تحب تؤمّنها.",
 "how.2.t":"ملف الستاغ تحطّو SolarMei","how.2.p":"نحضّرو الملف ونحطّوه في بلاصتك.",
 "how.3.t":"التركيب عند تقني مرخّص شريك","how.3.p":"ألواح مصادق عليها من ANME، والأوندولور والباتري يتركّبو عندك.",
 "how.4.t":"المتابعة من التليفون","how.4.p":"بالأبليكاسيون متاع الصانع.",
 "app.eyebrow":"المتابعة","app.title":"التركيبة متاعك، في التليفون متاعك.",
 "app.lead":"تابع الإنتاج والباتري متاعك من التليفون، بالأبليكاسيون متاع الصانع.",
 "app.f1.t":"الإنتاج الشمسي","app.f1.p":"قدّاش تنتج الألواح متاعك في النهار.",
 "app.f2.t":"شحن الباتري","app.f2.p":"قدّاش باقي في الباتري للقصّة متاع الليل.",
 "markets.eyebrow":"وين","markets.title":"تونس قبل كل شي.",
 "m.tn.t":"تونس الكبرى","m.tn.p":"نبداو بتونس الكبرى، مع تقنيين مرخّصين شركاء.",
 "m.med.t":"غدوة","m.med.p":"المغرب العربي والمتوسط.",
 "pro.eyebrow":"المركّبين","pro.title":"تركّب في الشمسي في تونس الكبرى؟",
 "pro.p":"ولّي مركّب شريك: معدّات موثّقة، ملف الستاغ حاضر، تكوين ومساندة تقنية.",
 "pro.btn":"ولّي شريك",
 "faq.eyebrow":"أسئلة متكررة","faq.title":"أكثر حاجة يسألونا عليها.",
 "faq.q1":"الدار الكل تبقى فيها الضو؟","faq.a1":"لا: كان الدوائر المؤمّنة اللي نختاروها معاك (الفريجيدار، الضو، البوكس…). نحدّدوها في الدوفي.",
 "faq.q2":"نجّم نخدّم المكيف الليل الكل؟","faq.a2":"موش بـ5 كيلوواط ساعة. بـ16 كيلوواط ساعة، مكيف إنفرتر برشة سوايع على حساب الموديل متاعو: نحسبوها معاك.",
 "faq.q3":"والضمان؟","faq.a3":"ضمان الصانع، مكتوب في الدوفي على كل مرجع؛ وSolarMei هي المخاطب متاعك.",
 "faq.q4":"يلزم موافقة الستاغ؟","faq.a4":"إيه، للأوندولور المربوط بالشبكة: SolarMei تحطّ الملف.",
 "faq.q5":"والأسوام؟","faq.a5":"بالدوفي، نفس السوم للناس الكل، مكتوب قبل أي كوموند.",
 "cta.title":"أطلب الدوفي متاعك.",
 "cta.p":"نحسبو بفاتورة الستاغ متاعك: قلّنا شنوّة الأجهزة متاعك وقدّاش يقصّ عليك الضو، ونعاودو نكلموك.",
 "f.nom":"الاسم","f.tel":"التليفون (216+)","f.email":"الإيميل (اختياري)","f.gouv":"الولاية","f.gouvPh":"اختار…",
 "f.besoin":"شنوّة تحتاج","f.msg":"رسالة","f.send":"أطلب الدوفي متاعي","f.sending":"قاعد يتبعث…",
 "b.soir":"القصّان متاع الليل","b.clim":"حتى المكيف في الليل","b.prise":"باتري على البريز","b.pro":"مركّب شريك","b.commerce":"محل ولا مكتب","b.nsp":"ما نعرفش",
 "f.ok":"يعيشك، الطلب متاعك تبعث.",
 "f.mailto":"الميساجري متاعك تتحلّ والطلب حاضر: باقي كان تبعثو. وإلا اكتبلنا على contact@solarmei.com.",
 "f.err":"الطلب ما تبعثش. اكتبلنا على contact@solarmei.com.",
 "ft.tag":"باتريات شمسية للديار، في تونس. Plug into the sun.",
 "ft.h1":"المنتوجات","ft.h2":"SolarMei","ft.h3":"اتصل بينا",
 "ft.legal":"© 2026 SolarMei · تونس","ft.mentions":"المعطيات القانونية","ft.privacy":"الخصوصية",
 "ft.note":"الأسوام بالدوفي، نفس السوم للناس الكل. قدّاش تشدّ الباتري يتبع الأجهزة متاعك: نحسبوها معاك."
}};

/* Gouvernorats : valeur envoyée en français, libellé affiché selon la langue */
const GOUVS = [['Ariana','أريانة'],['Béja','باجة'],['Ben Arous','بن عروس'],['Bizerte','بنزرت'],['Gabès','قابس'],['Gafsa','قفصة'],['Jendouba','جندوبة'],['Kairouan','القيروان'],['Kasserine','القصرين'],['Kébili','قبلي'],['Le Kef','الكاف'],['Mahdia','المهدية'],['La Manouba','منوبة'],['Médenine','مدنين'],['Monastir','المنستير'],['Nabeul','نابل'],['Sfax','صفاقس'],['Sidi Bouzid','سيدي بوزيد'],['Siliana','سليانة'],['Sousse','سوسة'],['Tataouine','تطاوين'],['Tozeur','توزر'],['Tunis','تونس'],['Zaghouan','زغوان']];

let lang = 'fr';
function T(k){ const d = I18N[lang]; return (d[k] !== undefined) ? d[k] : I18N.fr[k]; }

function smFillGouvs(){
  document.querySelectorAll('select.sel-gouv').forEach(sel => {
    const cur = sel.value;
    sel.innerHTML = '';
    const ph = new Option(T('f.gouvPh'), ''); ph.disabled = true; sel.add(ph);
    GOUVS.forEach(([fr, ar]) => sel.add(new Option(lang === 'ar' ? ar : fr, fr)));
    sel.value = cur || '';
  });
}

function applyLang(l){
  lang = I18N[l] ? l : 'fr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = T(el.getAttribute('data-i18n')); if(v !== undefined) el.textContent = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = T(el.getAttribute('data-i18n-alt')); if(v !== undefined) el.alt = v; });
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  document.documentElement.lang = lang === 'ar' ? 'ar-TN' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  smFillGouvs();
  document.querySelectorAll('.form-ok').forEach(el => { el.textContent = ''; el.className = el.className.replace(/\s?is-(ok|err|info)/g, ''); });
  document.dispatchEvent(new CustomEvent('smlang', {detail: lang}));
}

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
document.getElementById('burger').addEventListener('click', () => document.getElementById('navlinks').classList.toggle('open'));
document.querySelectorAll('#navlinks a').forEach(a => a.addEventListener('click', () => document.getElementById('navlinks').classList.remove('open')));
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* Préselectionne « Votre besoin » dans le formulaire de devis (ex. Installateur partenaire, Batterie sur prise) */
function smPreselect(v){ const s = document.getElementById('d-besoin'); if(s) s.value = v; }

function smStatus(form, kind, text){
  const box = form.querySelector('.form-ok');
  box.className = box.className.replace(/\s?is-(ok|err|info)/g, '') + ' is-' + kind;
  box.textContent = text;
}

/* Envoie une demande : Web3Forms si la clé est renseignée, sinon messagerie du visiteur (mailto). */
async function smEnvoyer(form, sujet, champs){
  if(form.botcheck && form.botcheck.checked) return;
  const corps = Object.entries(champs).map(([k, v]) => k + ' : ' + (v || '-')).join('\n');
  if(!WEB3FORMS_KEY){
    smStatus(form, 'info', T('f.mailto'));
    window.location.href = 'mailto:' + SM_EMAIL + '?subject=' + encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = T('f.sending');
  try{
    const data = Object.assign({access_key: WEB3FORMS_KEY, subject: sujet, from_name: 'Site SolarMei', botcheck: false}, champs);
    if(form.email && form.email.value) data.email = form.email.value;
    const r = await fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}, body: JSON.stringify(data)});
    const j = await r.json().catch(() => ({}));
    if(!r.ok || j.success === false) throw new Error(j.message || r.status);
    smStatus(form, 'ok', T('f.ok'));
    form.reset(); smFillGouvs();
    if(form.id === 'cartForm' && typeof smViderPanier === 'function') smViderPanier();
  }catch(err){
    smStatus(form, 'err', T('f.err'));
  }finally{
    btn.disabled = false; btn.textContent = label;
  }
}

function smDevis(e){
  e.preventDefault();
  const f = e.target;
  const besoin = f.besoin.options[f.besoin.selectedIndex];
  smEnvoyer(f, 'Demande de devis — ' + f.nom.value, {
    'Nom': f.nom.value, 'Téléphone': f.tel.value, 'E-mail': f.email.value,
    'Gouvernorat': f.gouv.value, 'Besoin': I18N.fr['b.' + besoin.value] || besoin.value,
    'Message': f.msg.value, 'Langue du site': lang.toUpperCase()
  });
}

applyLang('fr');
