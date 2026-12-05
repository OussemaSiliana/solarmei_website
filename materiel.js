/* SolarMei — « Le matériel » : fiches appareil par appareil (FR / EN / AR / ZH).
 * Chiffres repris des fiches techniques des fabricants (dossier fournisseurs, décembre 2026).
 * Marstek : pas de fiche reçue, chiffres annoncés par le fabricant (signalés).
 * Photos : photos fabricant, affichées comme telles. */
const MAT_L = {
 fr:{eyebrow:'Le matériel', title:'Les appareils, fiche par fiche.', lead:'Chiffres tirés des fiches techniques des fabricants. Photos fabricant, à titre d’illustration.',
  g1:'Dans la gamme Accès', g2:'À l’étude chez SolarMei', g2n:'Pas encore proposés : nous comparons fiabilité, certificats et service avant de les retenir.',
  photo:'Photo fabricant', noSheet:'Fiche non reçue : chiffres de sources publiques, à confirmer.', sheetSoon:'Fiche technique détaillée demandée au fabricant.',
  inv:'Onduleur hybride', bat:'Batterie LFP', prise:'Batterie sur prise', kit:'Kit onduleur + batterie', micro:'Micro-onduleur hybride',
  pow:'Puissance', cap:'Capacité', use:'Utile', sw:'Bascule en coupure', cyc:'Cycles', ip:'Protection', temp:'Températures', ext:'Extensible jusqu’à', peak:'Pointe',
  kitLbl:'Kit', more:'Voir les chiffres', less:'Moins',
  g3:'Gamme Référence · Kostal et BYD', g3n:'Après nos produits Accès, validés par étude, qualité et prix : deux grandes marques, onduleur Kostal et batterie BYD, pour qui les demande. Pas encore acceptées par la STEG ; prix et délai sur devis.',
  refNote:'Fiche technique et certificats à recevoir du fabricant. Secours des circuits choisis par un boîtier en option : bascule en quelques secondes.', bat2:'Batterie', bydTxt:'BYD Battery-Box HVS ou HVM (LFP)'},
 en:{eyebrow:'The equipment', title:'The equipment, sheet by sheet.', lead:'Figures from the manufacturers’ datasheets. Manufacturer photos, for illustration.',
  g1:'In the Accès range', g2:'Being assessed by SolarMei', g2n:'Not offered yet: we compare reliability, certificates and service before choosing them.',
  photo:'Manufacturer photo', noSheet:'Datasheet not received: figures from public sources, to be confirmed.', sheetSoon:'Detailed datasheet requested from the manufacturer.',
  inv:'Hybrid inverter', bat:'LFP battery', prise:'Plug-in battery', kit:'Inverter + battery kit', micro:'Hybrid micro-inverter',
  pow:'Power', cap:'Capacity', use:'Usable', sw:'Switch-over on outage', cyc:'Cycles', ip:'Protection', temp:'Temperatures', ext:'Expandable to', peak:'Peak',
  kitLbl:'Kit', more:'See the figures', less:'Less',
  g3:'Reference range · Kostal and BYD', g3n:'After our Accès products, chosen on study, quality and price: two major brands, a Kostal inverter and a BYD battery, for those who ask. Not yet STEG-accepted; price and lead time on the quote.',
  refNote:'Datasheet and certificates to be received from the manufacturer. Backup of the chosen circuits through an optional switch box: switch-over in a few seconds.', bat2:'Battery', bydTxt:'BYD Battery-Box HVS or HVM (LFP)'},
 ar:{eyebrow:'المعدّات', title:'الأجهزة، بطاقةً بطاقة.', lead:'أرقام مأخوذة من البطاقات التقنية للمصنّعين. الصور من المصنّعين، للتوضيح فقط.',
  g1:'ضمن مجموعة Accès', g2:'قيد الدراسة لدى SolarMei', g2n:'غير معروضة بعد: نقارن الموثوقية والشهادات وخدمة ما بعد البيع قبل اعتمادها.',
  photo:'صورة المصنّع', noSheet:'لم تصلنا البطاقة التقنية: أرقام من مصادر عامة، في انتظار التأكيد.', sheetSoon:'طلبنا البطاقة التقنية المفصّلة من المصنّع.',
  inv:'عاكس هجين', bat:'بطارية LFP', prise:'بطارية على المقبس', kit:'طقم عاكس + بطارية', micro:'عاكس هجين مصغّر (micro)',
  pow:'القدرة', cap:'السعة', use:'السعة القابلة للاستعمال', sw:'زمن التحويل عند الانقطاع', cyc:'عدد الدورات', ip:'الحماية', temp:'درجات الحرارة', ext:'قابلة للتوسعة حتى', peak:'قدرة الذروة',
  kitLbl:'الطقم', more:'عرض الأرقام', less:'إخفاء',
  g3:'مجموعة Référence · Kostal وBYD', g3n:'بعد منتجات Accès التي اخترناها بناءً على الدراسة والجودة والسعر: علامتان كبيرتان، عاكس Kostal وبطارية BYD، لمن يطلبهما. لم تقبلهما الستاغ بعد؛ السعر والآجال في عرض السعر.',
  refNote:'البطاقة التقنية والشهادات في انتظار وصولها من المصنّع. تأمين الدوائر المختارة عبر علبة اختيارية: يتمّ التحويل في بضع ثوانٍ.', bat2:'البطارية', bydTxt:'BYD Battery-Box HVS أو HVM (LFP)'},
 zh:{eyebrow:'设备', title:'逐一了解设备。', lead:'数据来自制造商规格书。图片由制造商提供，仅供参考。',
  g1:'Accès 系列产品', g2:'SolarMei 评估中', g2n:'尚未销售：我们在比较可靠性、认证和售后服务后再做选择。',
  photo:'制造商图片', noSheet:'尚未收到规格书：数据来自公开资料，待确认。', sheetSoon:'已向制造商索取详细规格书。',
  inv:'混合逆变器', bat:'磷酸铁锂电池', prise:'插座式电池', kit:'逆变器 + 电池套装', micro:'混合微型逆变器',
  pow:'功率', cap:'容量', use:'可用容量', sw:'切换时间', cyc:'循环次数', ip:'防护等级', temp:'工作温度', ext:'可扩展至', peak:'峰值',
  kitLbl:'套装', more:'查看数据', less:'收起',
  g3:'Référence 系列 · Kostal 与 BYD', g3n:'在 Accès 产品（经方案研究、质量和价格筛选）之后推出：为有需要的客户提供两大知名品牌：Kostal 逆变器和 BYD 电池。尚未获 STEG 认可；价格和交期见报价单。',
  refNote:'规格书和认证证书待制造商提供。所选回路的备用供电通过选配的切换盒实现：切换需数秒。', bat2:'电池', bydTxt:'BYD Battery-Box HVS 或 HVM（磷酸铁锂）'}
};
/* v : valeur commune ; vf : valeur avec virgule décimale (FR, AR), ve : avec point (EN, ZH). */
const MAT = [
 {g:1, id:'saj-h2', brand:'SAJ', model:'H2-6K-LS2-S', type:'inv', img:['saj-h2-6k-ls2-s'], soon:true,
  kit:{fr:'Essentiel 5, Confort 10, Grand confort 16 kWh', en:'Essential 5, Comfort 10, Full comfort 16 kWh', ar:'الأساسي ⁦5⁩، الراحة ⁦10⁩، الراحة الكاملة ⁦16 kWh⁩', zh:'基础 5、舒适 10、全舒适 16 kWh'},
  s:[['pow','6 kW']]},
 {g:1, id:'saj-b3-5', brand:'SAJ', model:'B3-5.0', type:'bat', img:['saj-b3-5-0'],
  kit:{fr:'Essentiel 5 kWh (×1), Confort 10 kWh (×2)', en:'Essential 5 kWh (×1), Comfort 10 kWh (×2)', ar:'الأساسي ⁦5 kWh (×1)⁩، الراحة ⁦10 kWh (×2)⁩', zh:'基础 5 kWh（×1）、舒适 10 kWh（×2）'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['use',['4,6 kWh','4.6 kWh']],['pow','5 kW'],['cyc','≥ 6 000'],['ip','IP65']]},
 {g:1, id:'saj-b3-16', brand:'SAJ', model:'B3-16.0', type:'bat', img:['saj-b3-16-0'],
  kit:{fr:'Grand confort 16 kWh', en:'Full comfort 16 kWh', ar:'الراحة الكاملة ⁦16 kWh⁩', zh:'全舒适 16 kWh'},
  s:[['cap','16 kWh'],['use',['15,2 kWh','15.2 kWh']],['pow','10 kW'],['cyc','≥ 8 000']]},
 {g:1, id:'sol-m2hs', brand:'Solinteg', model:'M2HS-5K-30', type:'inv', img:['solinteg-m2hs-5k-30'],
  kit:{fr:'Essentiel 5 et Confort 10 kWh (Solinteg)', en:'Essential 5 & Comfort 10 kWh (Solinteg)', ar:'الأساسي ⁦5⁩ والراحة ⁦10 kWh⁩ (Solinteg)', zh:'基础 5 / 舒适 10 kWh（Solinteg）'},
  s:[['pow','5 kW'],['peak',['8,4 kVA · 10 s','8.4 kVA · 10 s']],['ip','IP65'],['temp','−30 … 60 °C']]},
 {g:1, id:'sol-eba', brand:'Solinteg', model:'EBA-B5K1', type:'bat', img:['solinteg-eba-b5k1'],
  kit:{fr:'Essentiel 5 kWh (Solinteg)', en:'Essential 5 kWh (Solinteg)', ar:'الأساسي ⁦5 kWh⁩ (Solinteg)', zh:'基础 5 kWh（Solinteg）'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['use',['4,6 kWh','4.6 kWh']],['cyc','6 000']]},
 {g:1, id:'sol-e2ba', brand:'Solinteg', model:'E2BA-B10K3', type:'bat', img:['solinteg-e2ba-b10k3'],
  kit:{fr:'Confort 10 kWh (Solinteg)', en:'Comfort 10 kWh (Solinteg)', ar:'الراحة ⁦10 kWh⁩ (Solinteg)', zh:'舒适 10 kWh（Solinteg）'},
  s:[['cap',['10,36 kWh','10.36 kWh']],['use',['9,32 kWh','9.32 kWh']],['ext',['20,72 kWh','20.72 kWh']]]},
 {g:1, id:'marstek', brand:'Marstek', model:'Venus E 3.0', type:'prise', img:[], ns:true,
  kit:{fr:'Batterie sur prise 5 kWh', en:'Plug-in battery 5 kWh', ar:'بطارية على المقبس ⁦5 kWh⁩', zh:'插座式电池 5 kWh'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['pow',['2,5 kW','2.5 kW']],['ext',['15,36 kWh','15.36 kWh']]]},
 {g:3, id:'kostal', brand:'Kostal', model:'PLENTICORE MP G3', type:'inv', img:[], ref:true,
  s:[['pow',['3 … 7 kW','3 … 7 kW']],['ip','IP65'],['temp','−20 … 60 °C'],['bat2','BYD HVS · HVM']]},
 {g:2, id:'aps-kit', brand:'APsystems', model:'LSH-6 + APB-U-16L', type:'kit', img:['apsystems-lsh-6','apsystems-apb-u-16l'],
  s:[['pow','6 kVA'],['cap','16 kWh'],['cyc','8 000'],['ip','IP65']]},
 {g:2, id:'aps-ezhi', brand:'APsystems', model:'EZHI', type:'micro', img:['apsystems-ezhi'],
  s:[['pow',['1,2 kVA','1.2 kVA']],['peak',['1,8 kVA','1.8 kVA']],['ip','IP67']]},
 {g:2, id:'liv-blf', brand:'Livoltek', model:'BLF-SR05', type:'bat', img:['livoltek-blf-sr05'],
  s:[['cap',['5,12 kWh','5.12 kWh']],['pow',['5,8 kW','5.8 kW']],['cyc','6 000'],['ext',['35,8 kWh','35.8 kWh']]]},
 {g:2, id:'liv-hc', brand:'Livoltek', model:'HomCellar 16 kWh', type:'bat', img:['livoltek-homcellar-16kwh-e2'],
  s:[['cap','16 kWh'],['cyc','8 000']]}
];
let MATLANG = 'fr';
const matEsc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function matVal(v, L){ return Array.isArray(v) ? (L === 'fr' || L === 'ar' ? v[0] : v[1]) : v; }
/* Appareil sans photo : dessin simple, aux couleurs du site. */
function matDessin(p){
  return '<svg viewBox="0 0 160 160" aria-hidden="true"><ellipse cx="80" cy="140" rx="46" ry="7" fill="#14201F" opacity=".12"/>' +
    '<rect x="44" y="30" width="72" height="104" rx="12" fill="#FFFFFF" stroke="#14201F" stroke-width="3"/>' +
    '<rect x="56" y="44" width="48" height="8" rx="4" fill="#2F8784"/>' +
    (p.type === 'inv'
      ? '<rect x="58" y="100" width="44" height="18" rx="4" fill="#DFF2FA" stroke="#14201F" stroke-width="2"/><path d="M66 109h10M84 109h10" stroke="#FF883F" stroke-width="2.5" stroke-linecap="round"/><path d="M56 126h48" stroke="#14201F" stroke-width="2" stroke-linecap="round" opacity=".35"/>'
      : '<rect x="96" y="104" width="34" height="26" rx="7" fill="#DFF2FA" stroke="#14201F" stroke-width="2.5"/><circle cx="108" cy="117" r="2.6" fill="#14201F"/><circle cx="118" cy="117" r="2.6" fill="#14201F"/>') +
    '<text x="80" y="89" font-size="16" font-weight="800" fill="#226C69" text-anchor="middle" font-family="Inter,sans-serif">' + matEsc(p.brand) + '</text></svg>';
}
function matCard(p){
  const t = MAT_L[MATLANG], L = MATLANG;
  const vis = p.img.length
    ? p.img.map(f => '<img src="images/produits/' + f + '.webp" alt="' + matEsc(p.brand + ' ' + p.model) + '" loading="lazy" decoding="async">').join('')
    : matDessin(p);
  const specs = p.s.map(([k, v]) => '<div><dt>' + matEsc(t[k]) + '</dt><dd class="num">' + matEsc(matVal(v, L)) + '</dd></div>').join('');
  return '<article class="mat-card' + (p.g === 2 ? ' mat-card--etude' : p.g === 3 ? ' mat-card--ref' : '') + '" data-mat="' + p.id + '">' +
    '<div class="mat-vis' + (p.img.length > 1 ? ' mat-vis--duo' : '') + '">' + vis + (p.img.length ? '<span class="mat-photo">' + matEsc(t.photo) + '</span>' : '') + '</div>' +
    '<div class="mat-body"><span class="mat-type">' + matEsc(t[p.type]) + '</span>' +
    '<h4><span class="mat-brand" dir="ltr">' + matEsc(p.brand) + '</span> <span dir="ltr">' + matEsc(p.model) + '</span></h4>' +
    '<dl class="mat-specs">' + specs + '</dl>' +
    (p.kit ? '<p class="mat-kit"><b>' + matEsc(t.kitLbl) + ({fr:'\u00a0:', zh:'：'}[L] || ':') + '</b> ' + matEsc(p.kit[L]) + '</p>' : '') +
    (p.ref ? '<p class="mat-ns">' + matEsc(t.refNote) + '</p>' : '') + (p.ns ? '<p class="mat-ns">' + matEsc(t.noSheet) + '</p>' : '') + (p.soon ? '<p class="mat-ns">' + matEsc(t.sheetSoon) + '</p>' : '') +
    '</div></article>';
}
function smRenderMateriel(){
  const box = document.getElementById('matGrid'); if(!box) return;
  const t = MAT_L[MATLANG];
  const q = id => document.getElementById(id);
  q('matEyebrow').textContent = t.eyebrow; q('matTitle').textContent = t.title; q('matLead').textContent = t.lead;
  box.innerHTML =
    '<h3 class="mat-g">' + matEsc(t.g1) + '</h3><div class="mat-grid">' + MAT.filter(p => p.g === 1).map(matCard).join('') + '</div>' +
    '<h3 class="mat-g mat-g--ref">' + matEsc(t.g3) + '</h3><p class="mat-g2n">' + matEsc(t.g3n) + '</p><div class="mat-grid mat-grid--ref">' + MAT.filter(p => p.g === 3).map(matCard).join('') + '</div>' +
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
