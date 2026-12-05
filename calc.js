/* SolarMei — Calculateur d'heures de secours (FR / EN / AR / ZH).
 * Heures = capacité × 0,81 ÷ puissance moyenne, arrondi au quart d'heure inférieur (batterie pleine, sans soleil).
 * Les appareils cochés sont reportés dans le formulaire « Être rappelé ». */
const CALC_APPS = [
  {id:'frigo',  w:150, k:'a.frigo',  on:true},
  {id:'lum',    w:120, k:'a.lum',    on:true},
  {id:'tele',   w:120, k:'a.tele',   on:true},
  {id:'ventil', w:90,  k:'a.ventil', on:true},
  {id:'pompe',  w:520, k:'a.pompe',  on:false},
  {id:'clim',   w:870, k:'a.clim',   on:false}
];
/* Puissance maximale retenue en secours pour chaque kit. sm5 : 2,6 kW = cas « Cabinet médical » de la brochure clients du 04/12/2026 (p. 2) ; prise : 2,5 kW (p. 9). */
const CALC_MAX = {sm5:2600, sm10:4000, sm16:4000, prise:2500};
const CALC_STATE = {};
CALC_APPS.forEach(a => CALC_STATE[a.id] = a.on);

function calcFmtH(h, L){
  const q = Math.floor(h * 4) / 4, H = Math.floor(q), m = Math.round((q - H) * 60);
  if(L === 'zh') return H + ' 小时' + (m ? ' ' + m + ' 分' : '');
  if(L === 'ar') return H + 'h' + (m ? String(m).padStart(2, '0') : '');
  return H + ' h' + (m ? ' ' + String(m).padStart(2, '0') : '');
}
function calcWatts(){ return CALC_APPS.reduce((s, a) => s + (CALC_STATE[a.id] ? a.w : 0), 0); }

function smRenderCalc(){
  const box = document.getElementById('calcApps'), out = document.getElementById('calcOut');
  if(!box || typeof PRODUITS === 'undefined') return;
  const L = (typeof CATLANG !== 'undefined') ? CATLANG : 'fr';
  box.innerHTML = CALC_APPS.map(a =>
    '<button type="button" class="calc-app' + (CALC_STATE[a.id] ? ' on' : '') + '" aria-pressed="' + CALC_STATE[a.id] + '" data-app="' + a.id + '">' +
    '<span>' + esc(T(a.k)) + '</span><small class="num">' + a.w + ' W</small></button>').join('');
  const W = calcWatts();
  document.getElementById('calcW').textContent = (W >= 1000 ? (W / 1000).toFixed(2).replace('.', L === 'en' || L === 'zh' ? '.' : ',') + ' kW' : W + ' W');
  if(!W){ out.innerHTML = '<p class="calc-none">' + esc(T('calc.none')) + '</p>'; return; }
  const maxH = Math.max(...PRODUITS.map(p => p.kwh * 0.81 / W * 1000));
  out.innerHTML = PRODUITS.map(p => {
    const over = W > CALC_MAX[p.id], h = p.kwh * 0.81 * 1000 / W;
    const pct = over ? 0 : Math.max(4, Math.min(100, h / maxH * 100));
    return '<div class="calc-row' + (over ? ' is-over' : '') + (p.vente ? '' : ' is-trial') + '">' +
      '<span class="calc-name">' + esc(p.name[L]) + ' <small dir="ltr">' + esc(p.brand) + '</small></span>' +
      '<span class="calc-bar"><i style="inline-size:' + pct.toFixed(1) + '%"></i></span>' +
      '<b class="calc-h num">' + (over ? esc(T('calc.over')) : (L === 'zh' ? '约 ' : '≈ ') + esc(calcFmtH(h, L))) + '</b></div>';
  }).join('');
}

function smCalcToForm(){
  const f = document.getElementById('devis');
  if(f) f.querySelectorAll('input[name="app"]').forEach(i => { i.checked = !!CALC_STATE[i.value]; });
  const W = calcWatts();
  const fit = PRODUITS.filter(p => p.vente && W <= CALC_MAX[p.id] && p.kwh * 0.81 * 1000 / W >= 5)[0] || PRODUITS.filter(p => p.vente).slice(-1)[0];
  if(typeof smTrack === 'function') smTrack('calc_cta', {watts: W, apps: Object.keys(CALC_STATE).filter(k => CALC_STATE[k]).join(','), kit: fit.id});
  smPickKit(fit.id);
}

document.addEventListener('click', e => {
  const b = e.target.closest('.calc-app'); if(!b) return;
  const id = b.dataset.app; CALC_STATE[id] = !CALC_STATE[id];
  smRenderCalc();
  if(typeof smTrack === 'function') smTrack('calc_toggle', {app: id, on: CALC_STATE[id], watts: calcWatts()});
});
document.addEventListener('smlang', () => setTimeout(smRenderCalc, 0));
smRenderCalc();
