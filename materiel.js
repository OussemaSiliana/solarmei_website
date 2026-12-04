/* SolarMei — « Le matériel » : fiches appareil par appareil (FR / EN / AR / ZH).
 * Chiffres repris des fiches techniques des fabricants (dossier fournisseurs, décembre 2026).
 * Marstek et Zendure : pas de fiche reçue, chiffres annoncés par le fabricant (signalés).
 * Photos : photos fabricant, affichées comme telles ; autorisation écrite à obtenir de chaque fournisseur. */
const MAT_L = {
 fr:{eyebrow:'Le matériel', title:'Les appareils, fiche par fiche.', lead:'Chiffres tirés des fiches techniques des fabricants. Photos fabricant, à titre d’illustration.',
  g1:'Dans la gamme Accès', g2:'À l’étude chez SolarMei', g2n:'Pas encore proposés : nous comparons fiabilité, certificats et service avant de les retenir.',
  photo:'Photo fabricant', noSheet:'Fiche non reçue : chiffres annoncés par le fabricant.', sheetSoon:'Fiche technique détaillée demandée au fabricant.',
  inv:'Onduleur hybride', bat:'Batterie LFP', prise:'Batterie sur prise', kit:'Kit onduleur + batterie', micro:'Micro-onduleur hybride',
  pow:'Puissance', cap:'Capacité', use:'Utile', sw:'Bascule en coupure', cyc:'Cycles', ip:'Protection', temp:'Températures', ext:'Extensible jusqu’à', peak:'Pointe',
  kitLbl:'Kit', more:'Voir les chiffres', less:'Moins'},
 en:{eyebrow:'The equipment', title:'The equipment, sheet by sheet.', lead:'Figures from the manufacturers’ datasheets. Manufacturer photos, for illustration.',
  g1:'In the Accès range', g2:'Being assessed by SolarMei', g2n:'Not offered yet: we compare reliability, certificates and service before choosing them.',
  photo:'Manufacturer photo', noSheet:'Datasheet not received: figures announced by the manufacturer.', sheetSoon:'Detailed datasheet requested from the manufacturer.',
  inv:'Hybrid inverter', bat:'LFP battery', prise:'Plug-in battery', kit:'Inverter + battery kit', micro:'Hybrid micro-inverter',
  pow:'Power', cap:'Capacity', use:'Usable', sw:'Switch-over on outage', cyc:'Cycles', ip:'Protection', temp:'Temperatures', ext:'Expandable to', peak:'Peak',
  kitLbl:'Kit', more:'See the figures', less:'Less'},
 ar:{eyebrow:'المعدّات', title:'الأجهزة، بطاقةً ببطاقة.', lead:'أرقام مأخوذة من البطاقات التقنية للمصنّعين. الصور من المصنّعين، للتوضيح فقط.',
  g1:'ضمن منتجات Accès', g2:'قيد الدراسة لدى SolarMei', g2n:'غير معروضة بعد: نقارن الموثوقية والشهادات وخدمة ما بعد البيع قبل اعتمادها.',
  photo:'صورة المصنّع', noSheet:'لم تصلنا البطاقة التقنية: أرقام يعلنها المصنّع.', sheetSoon:'طلبنا البطاقة التقنية المفصّلة من المصنّع.',
  inv:'عاكس هجين', bat:'بطارية LFP', prise:'بطارية تُوصل بالمقبس', kit:'طقم عاكس + بطارية', micro:'عاكس هجين صغير',
  pow:'القدرة', cap:'السعة', use:'السعة القابلة للاستخدام', sw:'زمن التحويل عند الانقطاع', cyc:'عدد الدورات', ip:'الحماية', temp:'درجات الحرارة', ext:'قابلة للتوسعة حتى', peak:'قدرة الذروة',
  kitLbl:'الطقم', more:'عرض الأرقام', less:'إخفاء'},
 zh:{eyebrow:'设备', title:'逐一了解设备。', lead:'数据来自厂商技术规格书。图片由厂商提供，仅供参考。',
  g1:'Accès 系列在售', g2:'SolarMei 评估中', g2n:'尚未销售：我们在比较可靠性、认证和售后服务后再做选择。',
  photo:'厂商图片', noSheet:'尚未收到规格书：数据为厂商公布。', sheetSoon:'已向厂商索取详细规格书。',
  inv:'混合逆变器', bat:'LFP 电池', prise:'插座式电池', kit:'逆变器 + 电池套装', micro:'混合微型逆变器',
  pow:'功率', cap:'容量', use:'可用', sw:'停电切换', cyc:'循环次数', ip:'防护等级', temp:'工作温度', ext:'可扩展至', peak:'峰值',
  kitLbl:'套装', more:'查看数据', less:'收起'}
};
/* v : valeur commune ; vf : valeur avec virgule décimale (FR, AR), ve : avec point (EN, ZH). */
const MAT = [
 {g:1, id:'saj-h2', brand:'SAJ', model:'H2-6K-LS2-S', type:'inv', img:['saj-h2-6k-ls2-s'], soon:true,
  kit:{fr:'Maison 5 et 10 kWh, Villa 16 kWh', en:'Home 5 & 10 kWh, Villa 16 kWh', ar:'المنزل ⁦5 kWh⁩ و⁦10 kWh⁩، الفيلا ⁦16 kWh⁩', zh:'家用 5 / 10 kWh、别墅 16 kWh'},
  s:[['pow','6 kW']]},
 {g:1, id:'saj-b3-5', brand:'SAJ', model:'B3-5.0', type:'bat', img:['saj-b3-5-0'],
  kit:{fr:'Maison 5 kWh (×1), Maison 10 kWh (×2)', en:'Home 5 kWh (×1), Home 10 kWh (×2)', ar:'المنزل ⁦5 kWh (×1)⁩، المنزل ⁦10 kWh (×2)⁩', zh:'家用 5 kWh（×1）、家用 10 kWh（×2）'},
  s:[['cap','5 kWh'],['use',['4,5 kWh','4.5 kWh']],['pow','5 kW'],['cyc','≥ 6000'],['ip','IP65']]},
 {g:1, id:'saj-b3-16', brand:'SAJ', model:'B3-16.0', type:'bat', img:['saj-b3-16-0'],
  kit:{fr:'Villa 16 kWh', en:'Villa 16 kWh', ar:'الفيلا ⁦16 kWh⁩', zh:'别墅 16 kWh'},
  s:[['cap','16 kWh'],['use',['15,2 kWh','15.2 kWh']],['pow','10 kW'],['cyc','≥ 8000']]},
 {g:1, id:'sol-m2hs', brand:'Solinteg', model:'M2HS-5K-30', type:'inv', img:['solinteg-m2hs-5k-30'],
  kit:{fr:'Maison 5 et 10 kWh (Solinteg)', en:'Home 5 & 10 kWh (Solinteg)', ar:'المنزل ⁦5 kWh⁩ و⁦10 kWh⁩ (Solinteg)', zh:'家用 5 / 10 kWh（Solinteg）'},
  s:[['pow','5 kW'],['peak',['8,4 kVA · 10 s','8.4 kVA · 10 s']],['sw','< 10 ms'],['ip','IP65'],['temp','−30 … 60 °C']]},
 {g:1, id:'sol-eba', brand:'Solinteg', model:'EBA-B5K1', type:'bat', img:['solinteg-eba-b5k1'],
  kit:{fr:'Maison 5 kWh (Solinteg)', en:'Home 5 kWh (Solinteg)', ar:'المنزل ⁦5 kWh⁩ (Solinteg)', zh:'家用 5 kWh（Solinteg）'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['use',['4,60 kWh','4.60 kWh']],['cyc','6000']]},
 {g:1, id:'sol-e2ba', brand:'Solinteg', model:'E2BA-B10K3', type:'bat', img:['solinteg-e2ba-b10k3'],
  kit:{fr:'Maison 10 kWh (Solinteg)', en:'Home 10 kWh (Solinteg)', ar:'المنزل ⁦10 kWh⁩ (Solinteg)', zh:'家用 10 kWh（Solinteg）'},
  s:[['cap',['10,36 kWh','10.36 kWh']],['use',['9,32 kWh','9.32 kWh']],['ext',['20,72 kWh','20.72 kWh']]]},
 {g:1, id:'marstek', brand:'Marstek', model:'Venus E 3.0', type:'prise', img:[], ns:true,
  kit:{fr:'Batterie sur prise 5 kWh (en test)', en:'Plug-in battery 5 kWh (in testing)', ar:'بطارية المقبس ⁦5 kWh⁩ (قيد الاختبار)', zh:'插座式电池 5 kWh（测试中）'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['pow',['2,5 kW','2.5 kW']],['sw','≈ 15 ms'],['ext',['15,36 kWh','15.36 kWh']]]},
 {g:2, id:'aps-kit', brand:'APsystems', model:'LSH-6 + APB-U-16L', type:'kit', img:['apsystems-lsh-6','apsystems-apb-u-16l'],
  s:[['pow','6 kVA'],['cap','16 kWh'],['sw','< 4 ms'],['cyc','8000'],['ip','IP65']]},
 {g:2, id:'aps-ezhi', brand:'APsystems', model:'EZHI', type:'micro', img:['apsystems-ezhi'],
  s:[['pow',['1,2 kVA','1.2 kVA']],['peak',['1,8 kVA','1.8 kVA']],['sw','5 ms'],['ip','IP67']]},
 {g:2, id:'liv-blf', brand:'Livoltek', model:'BLF-SR05', type:'bat', img:['livoltek-blf-sr05'],
  s:[['cap',['5,12 kWh','5.12 kWh']],['pow',['5,8 kW','5.8 kW']],['cyc','6000'],['ext',['35,8 kWh','35.8 kWh']]]},
 {g:2, id:'liv-hc', brand:'Livoltek', model:'HomCellar 16 kWh', type:'bat', img:['livoltek-homcellar-16kwh-e2'],
  s:[['cap','16 kWh'],['cyc','8000']]},
 {g:2, id:'zendure', brand:'Zendure', model:'SolarFlow 2400 AC', type:'prise', img:[], ns:true,
  s:[['pow',['2,4 kW','2.4 kW']],['cap',['2,88 kWh','2.88 kWh']],['sw','15 ms'],['ext',['17,28 kWh','17.28 kWh']]]}
];
let MATLANG = 'fr';
const matEsc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function matVal(v, L){ return Array.isArray(v) ? (L === 'fr' || L === 'ar' ? v[0] : v[1]) : v; }
/* Appareil sans photo : dessin simple, aux couleurs du site. */
function matDessin(p){
  return '<svg viewBox="0 0 160 160" aria-hidden="true"><ellipse cx="80" cy="140" rx="46" ry="7" fill="#14201F" opacity=".12"/>' +
    '<rect x="44" y="30" width="72" height="104" rx="12" fill="#FFFFFF" stroke="#14201F" stroke-width="3"/>' +
    '<rect x="56" y="44" width="48" height="8" rx="4" fill="#2F8784"/>' +
    '<rect x="96" y="104" width="34" height="26" rx="7" fill="#DFF2FA" stroke="#14201F" stroke-width="2.5"/><circle cx="108" cy="117" r="2.6" fill="#14201F"/><circle cx="118" cy="117" r="2.6" fill="#14201F"/>' +
    '<text x="80" y="88" font-size="13" font-weight="800" fill="#226C69" text-anchor="middle" font-family="Inter,sans-serif">' + matEsc(p.brand) + '</text></svg>';
}
function matCard(p){
  const t = MAT_L[MATLANG], L = MATLANG;
  const vis = p.img.length
    ? p.img.map(f => '<img src="images/produits/' + f + '.webp" alt="' + matEsc(p.brand + ' ' + p.model) + '" loading="lazy" decoding="async">').join('')
    : matDessin(p);
  const specs = p.s.map(([k, v]) => '<div><dt>' + matEsc(t[k]) + '</dt><dd class="num">' + matEsc(matVal(v, L)) + '</dd></div>').join('');
  return '<article class="mat-card' + (p.g === 2 ? ' mat-card--etude' : '') + '" data-mat="' + p.id + '">' +
    '<div class="mat-vis' + (p.img.length > 1 ? ' mat-vis--duo' : '') + '">' + vis + (p.img.length ? '<span class="mat-photo">' + matEsc(t.photo) + '</span>' : '') + '</div>' +
    '<div class="mat-body"><span class="mat-type">' + matEsc(t[p.type]) + '</span>' +
    '<h4><span class="mat-brand" dir="ltr">' + matEsc(p.brand) + '</span> <span dir="ltr">' + matEsc(p.model) + '</span></h4>' +
    '<dl class="mat-specs">' + specs + '</dl>' +
    (p.kit ? '<p class="mat-kit"><b>' + matEsc(t.kitLbl) + ' :</b> ' + matEsc(p.kit[L]) + '</p>' : '') +
    (p.ns ? '<p class="mat-ns">' + matEsc(t.noSheet) + '</p>' : '') + (p.soon ? '<p class="mat-ns">' + matEsc(t.sheetSoon) + '</p>' : '') +
    '</div></article>';
}
function smRenderMateriel(){
  const box = document.getElementById('matGrid'); if(!box) return;
  const t = MAT_L[MATLANG];
  const q = id => document.getElementById(id);
  q('matEyebrow').textContent = t.eyebrow; q('matTitle').textContent = t.title; q('matLead').textContent = t.lead;
  box.innerHTML =
    '<h3 class="mat-g">' + matEsc(t.g1) + '</h3><div class="mat-grid">' + MAT.filter(p => p.g === 1).map(matCard).join('') + '</div>' +
    '<h3 class="mat-g mat-g--2">' + matEsc(t.g2) + '</h3><p class="mat-g2n">' + matEsc(t.g2n) + '</p><div class="mat-grid">' + MAT.filter(p => p.g === 2).map(matCard).join('') + '</div>';
  /* Mesure d'audience : quelles fiches sont regardées (une fois par fiche). */
  if('IntersectionObserver' in window && typeof smTrack === 'function'){
    const seen = new Set();
    const io = new IntersectionObserver(es => es.forEach(e => {
      const id = e.target.dataset.mat;
      if(e.isIntersecting && !seen.has(id)){ seen.add(id); smTrack('materiel_view', {produit: id}); io.unobserve(e.target); }
    }), {threshold: .6});
    box.querySelectorAll('.mat-card').forEach(c => io.observe(c));
  }
}
function smMatLang(l){ MATLANG = MAT_L[l] ? l : 'fr'; smRenderMateriel(); }
document.addEventListener('smlang', e => smMatLang(e.detail));
smMatLang(typeof lang !== 'undefined' ? lang : 'fr');
