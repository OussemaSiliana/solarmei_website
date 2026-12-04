/* SolarMei — La gamme (SolarMei 5, SolarMei 16, SolarMei Prise) · FR / EN / AR-tunisien
 * Pas de nom de marque tant que le fournisseur n'est pas signé ; prix : sur devis (aucun prix affiché).
 * La sélection mène à une demande de devis, sans paiement en ligne. */

const CAT_L = {
 fr:{
  eyebrow:'La gamme', title:'La gamme SolarMei',
  lead:'Onduleur hybride et batterie lithium-fer-phosphate (LFP) de marque reconnue ; marque, modèle et pays d’usine écrits sur le devis.',
  panneaux:'Panneaux : homologués ANME, fournis et posés par l’installateur partenaire.',
  note:'Autonomie réelle selon vos appareils : on la calcule avec vous.',
  price:'Prix', surDevis:'Sur devis', details:'Détails', notify:'Être prévenu',
  compo:'Composition', usage:'Usage', example:'Exemple', autonomy:'Autonomie', warranty:'Garantie', panels:'Panneaux',
  autonomyTxt:'Autonomie réelle selon vos appareils : on la calcule avec vous.',
  warrantyTxt:'Garantie du fabricant écrite sur le devis, par référence.',
  panelsTxt:'Homologués ANME, fournis et posés par l’installateur partenaire.',
  priceTxt:'Sur devis — le même pour tous, écrit avant toute commande.',
  add:'Ajouter à ma sélection', added:'Dans ma sélection', quote:'Demander mon devis',
  cart:'Ma sélection', cartTitle:'Ma sélection',
  cartEmpty:'Votre sélection est vide : vous pouvez tout de même envoyer votre demande.',
  remove:'Retirer'
 },
 en:{
  eyebrow:'The range', title:'The SolarMei range',
  lead:'Hybrid inverter and lithium iron phosphate (LFP) battery from a recognised brand; brand, model and factory country written on the quote.',
  panneaux:'Panels: ANME-approved, supplied and fitted by the partner installer.',
  note:'Actual backup time depends on your appliances: we work it out with you.',
  price:'Price', surDevis:'On quotation', details:'Details', notify:'Notify me',
  compo:'What’s included', usage:'Use', example:'Example', autonomy:'Backup time', warranty:'Warranty', panels:'Panels',
  autonomyTxt:'Actual backup time depends on your appliances: we work it out with you.',
  warrantyTxt:'Manufacturer’s warranty written on the quote, for each item.',
  panelsTxt:'ANME-approved, supplied and fitted by the partner installer.',
  priceTxt:'On quotation — the same for everyone, written down before any order.',
  add:'Add to my selection', added:'In my selection', quote:'Get my quote',
  cart:'My selection', cartTitle:'My selection',
  cartEmpty:'Your selection is empty: you can still send your request.',
  remove:'Remove'
 },
 ar:{
  eyebrow:'المنتوجات', title:'منتوجات SolarMei',
  lead:'أوندولور هيبريد وباتري ليثيوم-حديد-فوسفات (LFP) من ماركة معروفة؛ الماركة، الموديل وبلاد المصنع مكتوبين في الدوفي.',
  panneaux:'الألواح: مصادق عليها من ANME، يجيبها ويركّبها التقني الشريك.',
  note:'قدّاش تشدّ الباتري يتبع الأجهزة متاعك: نحسبوها معاك.',
  price:'السوم', surDevis:'بالدوفي', details:'التفاصيل', notify:'علّمني كي تخرج',
  compo:'شنوّة فيها', usage:'الاستعمال', example:'مثال', autonomy:'قدّاش تشدّ', warranty:'الضمان', panels:'الألواح',
  autonomyTxt:'قدّاش تشدّ الباتري يتبع الأجهزة متاعك: نحسبوها معاك.',
  warrantyTxt:'ضمان الصانع مكتوب في الدوفي، على كل مرجع.',
  panelsTxt:'مصادق عليها من ANME، يجيبها ويركّبها التقني الشريك.',
  priceTxt:'بالدوفي — نفس السوم للناس الكل، مكتوب قبل أي كوموند.',
  add:'زيدها للاختيار متاعي', added:'في الاختيار متاعي', quote:'أطلب الدوفي متاعي',
  cart:'الاختيار متاعي', cartTitle:'الاختيار متاعي',
  cartEmpty:'الاختيار متاعك فارغ: تنجّم تبعث الطلب متاعك عادي.',
  remove:'نحّيها'
 }
};

const PRODUITS = [
 {id:'sm5', name:'SolarMei 5', key:{fr:'5 kWh',en:'5 kWh',ar:'5 kWh'}, vente:true,
  sub:{fr:'Batterie · onduleur hybride 6 kW', en:'Battery · 6 kW hybrid inverter', ar:'باتري · أوندولور هيبريد 6 كيلوواط'},
  badge:{fr:'Coupures du soir', en:'Evening outages', ar:'القصّان متاع الليل'},
  usage:{fr:'L’essentiel pendant la coupure du soir.', en:'The essentials during the evening outage.', ar:'الضروري وقت القصّة متاع الليل.'},
  compo:{fr:['Batterie lithium-fer-phosphate (LFP) 5 kWh','Onduleur hybride 6 kW','Marque, modèle et pays d’usine écrits sur le devis'],
         en:['5 kWh lithium iron phosphate (LFP) battery','6 kW hybrid inverter','Brand, model and factory country written on the quote'],
         ar:['باتري ليثيوم-حديد-فوسفات (LFP) 5 كيلوواط ساعة','أوندولور هيبريد 6 كيلوواط','الماركة، الموديل وبلاد المصنع مكتوبين في الدوفي']},
  example:{fr:'Estimation : frigo, dix lampes, box, télé et ventilateur ≈ 0,48 kW → environ 8 h 15 avec une batterie pleine, sans soleil.',
           en:'Estimate: fridge, ten lamps, router, TV and fan ≈ 0.48 kW → about 8 h 15 on a full battery, without sun.',
           ar:'تقدير: فريجيدار، عشرة لمبات، بوكس، تلفزة وفنتيلاتور ≈ 0,48 kW، يعني قريب 8 سوايع و ربع بباتري مشحونة وبلاش شمس.'}},

 {id:'sm16', name:'SolarMei 16', key:{fr:'16 kWh',en:'16 kWh',ar:'16 kWh'}, vente:true,
  sub:{fr:'Batterie · onduleur hybride', en:'Battery · hybrid inverter', ar:'باتري · أوندولور هيبريد'},
  badge:{fr:'L’essentiel + la clim', en:'Essentials + A/C', ar:'الضروري + المكيف'},
  usage:{fr:'L’essentiel, plus une climatisation inverter plusieurs heures le soir (selon le modèle et la température).',
         en:'The essentials, plus an inverter air conditioner for several hours in the evening (depending on the model and the temperature).',
         ar:'الضروري، وزيد عليه مكيف إنفرتر برشة سوايع في الليل (على حساب الموديل والسخانة).'},
  compo:{fr:['Batterie lithium-fer-phosphate (LFP) 16 kWh','Onduleur hybride, puissance écrite sur le devis','Marque, modèle et pays d’usine écrits sur le devis'],
         en:['16 kWh lithium iron phosphate (LFP) battery','Hybrid inverter, power rating written on the quote','Brand, model and factory country written on the quote'],
         ar:['باتري ليثيوم-حديد-فوسفات (LFP) 16 كيلوواط ساعة','أوندولور هيبريد، القوّة متاعو مكتوبة في الدوفي','الماركة، الموديل وبلاد المصنع مكتوبين في الدوفي']}},

 {id:'prise', name:'SolarMei Prise', key:{fr:'1,2 kW',en:'1.2 kW',ar:'1,2 kW'}, vente:false,
  sub:{fr:'Onduleur hybride · batterie', en:'Hybrid inverter · battery', ar:'أوندولور هيبريد · باتري'},
  badge:{fr:'En essai', en:'In trial', ar:'في التجربة'},
  status:{fr:'En essai, pas encore en vente.', en:'In trial, not on sale yet.', ar:'في التجربة، مازالت ما تتباعش.'},
  usage:{fr:'Petit onduleur hybride 1,2 kW et batterie, sur un circuit dédié, pour le frigo et la box.',
         en:'Small 1.2 kW hybrid inverter and battery, on a dedicated circuit, for the fridge and the router.',
         ar:'أوندولور هيبريد صغير 1,2 كيلوواط وباتري، على دائرة وحدها، للفريجيدار والبوكس.'},
  compo:{fr:['Onduleur hybride 1,2 kW','Batterie','Sur un circuit dédié'],
         en:['1.2 kW hybrid inverter','Battery','On a dedicated circuit'],
         ar:['أوندولور هيبريد 1,2 كيلوواط','باتري','على دائرة وحدها']}}
];

let CATLANG = 'fr';
let PANIER = [];

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

function smVisuel(p){
  const c = p.vente ? '#0E6461' : '#5B6563';
  return '<svg viewBox="0 0 120 80" aria-hidden="true"><circle cx="96" cy="20" r="10" fill="#D97706"/>' +
    '<g stroke="#D97706" stroke-width="2.4" stroke-linecap="round"><path d="M96 3v3M96 34v3M79 20h3M110 20h3M84 8l2 2M106 30l2 2M108 8l-2 2M86 30l-2 2"/></g>' +
    '<rect x="14" y="26" width="62" height="40" rx="7" fill="#fff" stroke="' + c + '" stroke-width="3"/>' +
    '<rect x="76" y="38" width="6" height="16" rx="2" fill="' + c + '"/>' +
    '<rect x="20" y="32" width="' + (p.id === 'sm16' ? 50 : p.id === 'sm5' ? 28 : 16) + '" height="28" rx="4" fill="' + c + '" opacity=".85"/></svg>';
}

function smRenderCatalogue(){
  const t = CAT_L[CATLANG];
  const q = id => document.getElementById(id);
  q('catEyebrow').textContent = t.eyebrow;
  q('catTitle').textContent = t.title;
  q('catLead').textContent = t.lead;
  q('catPanneaux').textContent = t.panneaux;
  q('catNote').textContent = t.note;
  q('cartLabel').textContent = t.cart;

  q('catGrid').innerHTML = PRODUITS.map(p => {
    const action = p.vente
      ? '<span class="btn btn--teal btn--sm">' + esc(t.details) + '</span>'
      : '<a href="#cta" class="btn btn--ghost btn--sm" onclick="event.stopPropagation();smPreselect(\'prise\')">' + esc(t.notify) + '</a>';
    return '<article class="pcard' + (p.vente ? '' : ' pcard--trial') + '" tabindex="0" role="button" onclick="smOpenProd(\'' + p.id + '\')" onkeydown="if(event.key===\'Enter\')smOpenProd(\'' + p.id + '\')">' +
      '<div class="pcard-vis">' + smVisuel(p) + '</div>' +
      '<span class="pcard-badge">' + esc(p.badge[CATLANG]) + '</span>' +
      '<h3 class="pcard-name">' + esc(p.name) + '</h3>' +
      '<div class="pcard-pow"><span class="num">' + esc(p.key[CATLANG]) + '</span></div>' +
      '<div class="pcard-sub">' + esc(p.sub[CATLANG]) + '</div>' +
      '<p class="pcard-use">' + esc(p.usage[CATLANG]) + '</p>' +
      (p.example ? '<p class="pcard-ex">' + esc(p.example[CATLANG]) + '</p>' : '') +
      (p.status ? '<p class="pcard-status">' + esc(p.status[CATLANG]) + '</p>' : '') +
      '<div class="pcard-foot">' +
        (p.vente ? '<div class="pcard-price"><small>' + esc(t.price) + '</small><b>' + esc(t.surDevis) + '</b></div>' : '<span></span>') + action +
      '</div>' +
    '</article>';
  }).join('');
}

function smOpenProd(id){
  const p = PRODUITS.find(x => x.id === id), t = CAT_L[CATLANG];
  document.getElementById('pmBadge').textContent = p.badge[CATLANG];
  document.getElementById('pmName').textContent = p.name;
  const blk = (h, inner) => '<div class="pm-block"><h4>' + esc(h) + '</h4>' + inner + '</div>';
  document.getElementById('pmBody').innerHTML =
    '<div class="pm-power"><b><span class="num">' + esc(p.key[CATLANG]) + '</span></b><em>' + esc(p.sub[CATLANG]) + '</em></div>' +
    (p.status ? '<p class="pcard-status">' + esc(p.status[CATLANG]) + '</p>' : '') +
    blk(t.usage, '<p>' + esc(p.usage[CATLANG]) + '</p>') +
    blk(t.compo, '<ul>' + p.compo[CATLANG].map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>') +
    (p.example ? blk(t.example, '<p>' + esc(p.example[CATLANG]) + '</p>') : '') +
    blk(t.autonomy, '<p>' + esc(t.autonomyTxt) + '</p>') +
    blk(t.warranty, '<p>' + esc(t.warrantyTxt) + '</p>') +
    blk(t.panels, '<p>' + esc(t.panelsTxt) + '</p>') +
    (p.vente ? blk(t.price, '<p class="pm-price">' + esc(t.priceTxt) + '</p>') : '');
  const add = document.getElementById('pmAdd'), call = document.getElementById('pmCall');
  add.style.display = p.vente ? '' : 'none';
  add.textContent = PANIER.includes(p.id) ? t.added : t.add;
  add.onclick = () => smAddPanier(p.id);
  call.textContent = p.vente ? t.quote : t.notify;
  call.onclick = () => { smCloseProd(); smPreselect(p.vente ? (p.id === 'sm16' ? 'clim' : 'soir') : 'prise'); };
  document.getElementById('pmodal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function smCloseProd(){document.getElementById('pmodal').classList.remove('open');document.body.style.overflow='';}

function smAddPanier(id){
  if(!PANIER.includes(id)) PANIER.push(id);
  smCloseProd(); smRenderPanier(); smOpenPanier();
}
function smRmPanier(id){PANIER = PANIER.filter(x => x !== id); smRenderPanier();}
function smViderPanier(){PANIER = []; smRenderPanier();}
function smRenderPanier(){
  const t = CAT_L[CATLANG];
  const n = document.getElementById('cartCount');
  n.textContent = PANIER.length;
  n.style.display = PANIER.length ? 'grid' : 'none';
  document.getElementById('cartTitle').textContent = t.cartTitle;
  const box = document.getElementById('cartItems');
  if(!PANIER.length){ box.innerHTML = '<p class="cart-empty">' + esc(t.cartEmpty) + '</p>'; return; }
  box.innerHTML = PANIER.map(id => PRODUITS.find(p => p.id === id)).map(p =>
    '<div class="cart-row"><div><b>' + esc(p.name) + '</b> · <span class="num">' + esc(p.key[CATLANG]) + '</span></div>' +
    '<div class="cart-r"><span>' + esc(t.surDevis) + '</span>' +
    '<button type="button" class="cart-x" onclick="smRmPanier(\'' + p.id + '\')" aria-label="' + esc(t.remove) + '">×</button></div></div>'
  ).join('');
}
function smOpenPanier(){document.getElementById('cart').classList.add('open');document.body.style.overflow='hidden';}
function smClosePanier(){document.getElementById('cart').classList.remove('open');document.body.style.overflow='';}

function smCartSubmit(e){
  e.preventDefault();
  const f = e.target;
  const sel = PANIER.map(id => PRODUITS.find(x => x.id === id).name).join(', ') || '-';
  smEnvoyer(f, 'Demande de devis (sélection) — ' + f.nom.value, {
    'Nom': f.nom.value, 'Téléphone': (typeof smTel === 'function' ? smTel(f) : f.tel.value), 'E-mail': f.email.value,
    'Gouvernorat': f.gouv.value, 'Sélection': sel, 'Message': f.msg.value,
    'Langue du site': CATLANG.toUpperCase()
  });
}

function smCatLang(l){
  CATLANG = CAT_L[l] ? l : 'fr';
  smRenderCatalogue(); smRenderPanier();
}
document.addEventListener('smlang', e => smCatLang(e.detail));
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ smCloseProd(); smClosePanier(); } });
smCatLang('fr');
