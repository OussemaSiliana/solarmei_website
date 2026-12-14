/* SolarMei — « Le matériel » : fiches appareil par appareil (FR / EN / AR / ZH).
 * Chiffres repris des fiches techniques des fabricants (dossier fournisseurs, décembre 2026).
 * Gamme du lancement seulement : onduleur et batterie séparés, ou tout-en-un. Sans nom de fabricant.
 * Dessins, pas de photos. */
const MAT_L = {
 fr:{eyebrow:'Le matériel', title:'Les appareils, fiche par fiche.', lead:'Chiffres tirés des fiches techniques des fabricants. Modèle exact et fiche complète sur votre devis.',
  g1:'Dans la gamme', g2:'À l’étude chez SolarMei', g2n:'Pas encore proposés : nous comparons fiabilité, certificats et service avant de les retenir.',
  photo:'Photo fabricant', noSheet:'Fiche non reçue : chiffres de sources publiques, à confirmer.', sheetSoon:'Fiche technique détaillée demandée au fabricant.',
  inv:'Onduleur hybride', bat:'Batterie LFP', prise:'Batterie sur prise', kit:'Kit onduleur + batterie', micro:'Micro-onduleur hybride', aio:'Tout-en-un empilable', tinv:'Onduleur, températures',
  pow:'Puissance', cap:'Capacité', use:'Utile', sw:'Bascule en coupure', cyc:'Cycles', ip:'Protection', temp:'Températures', ext:'Extensible jusqu’à', peak:'Pointe',
  kitLbl:'Dans', more:'Voir les chiffres', less:'Moins',},
 en:{eyebrow:'The equipment', title:'The equipment, sheet by sheet.', lead:'Figures from the manufacturers’ datasheets. Exact model and full datasheet on your quote.',
  g1:'In the range', g2:'Being assessed by SolarMei', g2n:'Not offered yet: we compare reliability, certificates and service before choosing them.',
  photo:'Manufacturer photo', noSheet:'Datasheet not received: figures from public sources, to be confirmed.', sheetSoon:'Detailed datasheet requested from the manufacturer.',
  inv:'Hybrid inverter', bat:'LFP battery', prise:'Plug-in battery', kit:'Inverter + battery kit', micro:'Hybrid micro-inverter', aio:'Stackable all-in-one', tinv:'Inverter temperatures',
  pow:'Power', cap:'Capacity', use:'Usable', sw:'Switch-over on outage', cyc:'Cycles', ip:'Protection', temp:'Temperatures', ext:'Expandable to', peak:'Peak',
  kitLbl:'In', more:'See the figures', less:'Less',},
 ar:{eyebrow:'المعدّات', title:'الأجهزة، بطاقةً بطاقة.', lead:'أرقام مأخوذة من البطاقات التقنية للمصنّعين. الطراز الدقيق والبطاقة الكاملة في عرض السعر.',
  g1:'ضمن المجموعة', g2:'قيد الدراسة لدى SolarMei', g2n:'غير معروضة بعد: نقارن الموثوقية والشهادات وخدمة ما بعد البيع قبل اعتمادها.',
  photo:'صورة المصنّع', noSheet:'لم تصلنا البطاقة التقنية: أرقام من مصادر عامة، في انتظار التأكيد.', sheetSoon:'طلبنا البطاقة التقنية المفصّلة من المصنّع.',
  inv:'عاكس هجين', bat:'بطارية LFP', prise:'بطارية على المقبس', kit:'طقم عاكس + بطارية', micro:'عاكس هجين مصغّر (micro)', aio:'الكلّ في واحد قابل للتكديس', tinv:'درجات حرارة العاكس',
  pow:'القدرة', cap:'السعة', use:'السعة القابلة للاستعمال', sw:'زمن التحويل عند الانقطاع', cyc:'عدد الدورات', ip:'الحماية', temp:'درجات الحرارة', ext:'قابلة للتوسعة حتى', peak:'قدرة الذروة',
  kitLbl:'ضمن', more:'عرض الأرقام', less:'إخفاء',},
 zh:{eyebrow:'设备', title:'逐一了解设备。', lead:'数据来自制造商规格书。具体型号和完整规格书见报价单。',
  g1:'系列产品', g2:'SolarMei 评估中', g2n:'尚未销售：我们在比较可靠性、认证和售后服务后再做选择。',
  photo:'制造商图片', noSheet:'尚未收到规格书：数据来自公开资料，待确认。', sheetSoon:'已向制造商索取详细规格书。',
  inv:'混合逆变器', bat:'磷酸铁锂电池', prise:'插座式电池', kit:'逆变器 + 电池套装', micro:'混合微型逆变器', aio:'可堆叠一体机', tinv:'逆变器工作温度',
  pow:'功率', cap:'容量', use:'可用容量', sw:'切换时间', cyc:'循环次数', ip:'防护等级', temp:'工作温度', ext:'可扩展至', peak:'峰值',
  kitLbl:'所属方案', more:'查看数据', less:'收起',}
};
/* v : valeur commune ; vf : valeur avec virgule décimale (FR, AR), ve : avec point (EN, ZH). */
const MAT = [
 {g:1, id:'inv5', lab:'5 kW', type:'inv', img:[], nm:{fr:'Onduleur hybride 5 kW', en:'5 kW hybrid inverter', ar:'عاكس هجين ⁦5 kW⁩', zh:'5 kW 混合逆变器'},
  kit:{fr:'Essentiel 5, Confort 16, Autonomie 32 kWh', en:'Essential 5, Comfort 16, Autonomy 32 kWh', ar:'الأساسي ⁦5⁩، الراحة ⁦16⁩، الاستقلالية ⁦32 kWh⁩', zh:'基础 5、舒适 16、自主 32 kWh'},
  s:[['pow','5 kW']]},
 {g:1, id:'bat5', lab:'5 kWh', type:'bat', img:[], nm:{fr:'Batterie LFP 5 kWh', en:'5 kWh LFP battery', ar:'بطارية LFP ⁦5 kWh⁩', zh:'5 kWh 磷酸铁锂电池'},
  kit:{fr:'Essentiel 5 kWh', en:'Essential 5 kWh', ar:'الأساسي ⁦5 kWh⁩', zh:'基础 5 kWh'},
  s:[['cap',['5,12 kWh','5.12 kWh']],['use',['4,6 kWh','4.6 kWh']],['pow','5 kW'],['cyc','≥ 6 000'],['ip','IP65']]},
 {g:1, id:'bat16', lab:'16 kWh', type:'bat', img:[], nm:{fr:'Batterie LFP 16 kWh', en:'16 kWh LFP battery', ar:'بطارية LFP ⁦16 kWh⁩', zh:'16 kWh 磷酸铁锂电池'},
  kit:{fr:'Confort 16 kWh (×1), Autonomie 32 kWh (×2)', en:'Comfort 16 kWh (×1), Autonomy 32 kWh (×2)', ar:'الراحة ⁦16 kWh (×1)⁩، الاستقلالية ⁦32 kWh (×2)⁩', zh:'舒适 16 kWh（×1）、自主 32 kWh（×2）'},
  s:[['cap','16 kWh'],['use',['15,2 kWh','15.2 kWh']],['pow','10 kW'],['cyc','≥ 8 000']]},
 {g:1, id:'aio5', lab:'5–10 kWh', type:'aio', img:[], soon:true, nm:{fr:'Système tout-en-un', en:'All-in-one system', ar:'نظام الكلّ في واحد', zh:'一体化系统'},
  kit:{fr:'Signature 5 et 10 kWh', en:'Signature 5 and 10 kWh', ar:'⁦Signature 5⁩ و⁦10 kWh⁩', zh:'Signature 5 与 10 kWh'},
  s:[['pow','5 kW'],['cap',['5,12 · 10,24 kWh','5.12 · 10.24 kWh']],['cyc','6 000'],['tinv','−25 … 60 °C']]}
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
      : '<rect x="58" y="100" width="44" height="18" rx="4" fill="#fff" stroke="#14201F" stroke-width="2"/><rect x="61" y="103" width="28" height="12" rx="2" fill="#FF883F"/><path d="M56 126h48" stroke="#14201F" stroke-width="2" stroke-linecap="round" opacity=".35"/>') +
    '<text x="80" y="89" font-size="' + (p.lab.length > 6 ? 12 : 16) + '" font-weight="800" fill="#226C69" text-anchor="middle" font-family="Inter,sans-serif">' + matEsc(p.lab) + '</text></svg>';
}
function matCard(p){
  const t = MAT_L[MATLANG], L = MATLANG;
  const vis = p.img.length
    ? p.img.map(f => '<img src="images/produits/' + f + '.webp" alt="' + matEsc(p.nm[L]) + '" loading="lazy" decoding="async">').join('')
    : matDessin(p);
  const specs = p.s.map(([k, v]) => '<div><dt>' + matEsc(t[k]) + '</dt><dd class="num">' + matEsc(matVal(v, L)) + '</dd></div>').join('');
  return '<article class="mat-card' + (p.g === 2 ? ' mat-card--etude' : p.g === 3 ? ' mat-card--ref' : '') + '" data-mat="' + p.id + '">' +
    '<div class="mat-vis' + (p.img.length > 1 ? ' mat-vis--duo' : '') + '">' + vis + (p.img.length ? '<span class="mat-photo">' + matEsc(t.photo) + '</span>' : '') + '</div>' +
    '<div class="mat-body"><span class="mat-type">' + matEsc(t[p.type]) + '</span>' +
    '<h4>' + matEsc(p.nm[L]) + '</h4>' +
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
    '<h3 class="mat-g">' + matEsc(t.g1) + '</h3><div class="mat-grid">' + MAT.filter(p => p.g === 1).map(matCard).join('') + '</div>';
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
