/* SolarMei - « Une journée en 25 secondes » : simulation minute par minute d'une maison avec panneaux et batterie.
 * Estimation : production en cloche, consommation type, rendement 95 % à la charge et à la décharge, réserve réglée par l'installateur.
 * Aucune dépendance. Démarre quand l'animation devient visible ; figée sur le bilan si l'utilisateur refuse les animations. */
(function(){
const C = {sun:'#FF883F', cop:'#C2540F', teal:'#2F8784', tealD:'#1F5F5D', ink:'#16262A', gray:'#4A5B5E', line:'#C1DBDA', bg:'#F2F8F8'};
const TX = {
 fr:{title:'Une journée avec une batterie', sum:'Été', win:'Hiver', play:'Lecture', pause:'Pause', again:'Rejouer',
  sun:'Soleil', bat:'Batterie', grid:'Réseau', home:'Maison', chg:'charge', dis:'décharge', idle:'attente', imp:'achat', exp:'surplus non compté', off:'coupé',
  st:{night:'Nuit : le réseau alimente la maison, la batterie garde sa réserve.', rise:'Le soleil se lève : il alimente d’abord la maison.',
   charge:'Le soleil dépasse la consommation : le surplus charge la batterie.', full:'Batterie pleine : le surplus n’est pas compté dans l’estimation.',
   eve:'Le soleil baisse : la batterie prend le relais.', cut:'Coupure : le réseau est coupé, la batterie garde l’essentiel allumé.',
   res:'Batterie à sa réserve : le réseau reprend.'},
  cutL:'Coupure', kitL:'Gamme', climOff:'essentiel, clim éteinte', end:'Bilan de la journée', e1:'de soleil stockés dans la batterie', e2:'rendus le soir et pendant la coupure', e2w:'rendus le soir',
  e3:'achetés au réseau, au lieu de {x}', note:'Simulation SolarMei, estimation : {kwc} kWc, batterie {kwh} kWh, {day}.', dS:'journée d’été ensoleillée, une clim, coupure de 2 h le soir', dW:'journée d’hiver ensoleillée, sans clim (moins par temps couvert)', want:'Cette solution m’intéresse', h:'h', axis:'kW', soc:'Batterie'},
 en:{title:'One day with a battery', sum:'Summer', win:'Winter', play:'Play', pause:'Pause', again:'Replay',
  sun:'Sun', bat:'Battery', grid:'Grid', home:'Home', chg:'charging', dis:'discharging', idle:'standby', imp:'import', exp:'surplus non compté', off:'down',
  st:{night:'Night: the grid powers the home, the battery keeps its reserve.', rise:'Sunrise: the sun powers the home first.',
   charge:'The sun exceeds consumption: the surplus charges the battery.', full:'Battery full: the surplus is not counted in the estimate.',
   eve:'The sun goes down: the battery takes over.', cut:'Outage: the grid is down, the battery keeps the essentials on.',
   res:'Battery at its reserve: the grid takes over again.'},
  cutL:'Outage', kitL:'Range', climOff:'essentials, A/C off', end:'The day in figures', e1:'of sunshine stored in the battery', e2:'delivered in the evening and during the outage', e2w:'delivered in the evening',
  e3:'bought from the grid, instead of {x}', note:'SolarMei simulation, estimate: {kwc} kWp, {kwh} kWh battery, {day}.', dS:'sunny summer day, one A/C, 2-hour evening outage', dW:'sunny winter day, no A/C (less when overcast)', want:'I’m interested in this solution', h:'h', axis:'kW', soc:'Battery'},
 ar:{title:'يوم مع بطارية', sum:'الصيف', win:'الشتاء', play:'تشغيل', pause:'إيقاف', again:'إعادة',
  sun:'الشمس', bat:'البطارية', grid:'الشبكة', home:'المنزل', chg:'شحن', dis:'تفريغ', idle:'انتظار', imp:'شراء', exp:'فائض', off:'مقطوعة',
  st:{night:'الليل: الشبكة تغذّي المنزل، والبطارية تحتفظ باحتياطيها.', rise:'شروق الشمس: تغذّي المنزل أولًا.',
   charge:'الشمس تتجاوز الاستهلاك: الفائض يشحن البطارية.', full:'البطارية ممتلئة: الفائض غير محتسب في التقدير.',
   eve:'الشمس تنخفض: البطارية تتولّى المهمة.', cut:'انقطاع: الشبكة مقطوعة، والبطارية تُبقي الأساسي مشتغلًا.',
   res:'البطارية عند احتياطيها: الشبكة تعود.'},
  cutL:'انقطاع', kitL:'الطراز', climOff:'الأساسي، المكيّف مطفأ', end:'حصيلة اليوم', e1:'من الشمس مخزّنة في البطارية', e2:'تُعاد مساءً وأثناء الانقطاع', e2w:'تُعاد مساءً',
  e3:'تُشترى من الشبكة بدل {x}', note:'محاكاة SolarMei، تقدير: ⁦{kwc} kWc⁩، بطارية ⁦{kwh} kWh⁩، {day}.', dS:'يوم صيفي مشمس، مكيّف واحد، انقطاع ساعتين مساءً', dW:'يوم شتوي مشمس، دون مكيّف (أقلّ في الطقس الغائم)', want:'يهمّني هذا الحلّ', h:'س', axis:'kW', soc:'البطارية'},
 zh:{title:'电池的一天', sum:'夏季', win:'冬季', play:'播放', pause:'暂停', again:'重播',
  sun:'阳光', bat:'电池', grid:'电网', home:'住宅', chg:'充电', dis:'放电', idle:'待机', imp:'购电', exp:'余电', off:'停电',
  st:{night:'夜间：电网为住宅供电，电池保留储备。', rise:'日出：阳光先为住宅供电。',
   charge:'发电超过用电：余电为电池充电。', full:'电池已满：余电不计入估算。',
   eve:'日落：电池接力供电。', cut:'停电：电网中断，电池维持基本用电。', res:'电池到达储备：电网恢复供电。'},
  cutL:'停电', kitL:'型号', climOff:'基本用电，空调关闭', end:'当天小结', e1:'阳光电量存入电池', e2:'在晚间和停电时释放', e2w:'在晚间释放',
  e3:'从电网购电，原本需 {x}', note:'SolarMei 模拟，估算：{kwc} kWp，{kwh} kWh 电池，{day}。', dS:'晴朗夏日，一台空调，晚间停电 2 小时', dW:'晴朗冬日，无空调（阴天更少）', want:'我对此方案感兴趣', h:'时', axis:'kW', soc:'电池'}
};
const LANG = () => { const l = (document.documentElement.lang || 'fr').slice(0, 2); return TX[l] ? l : 'fr'; };
const num = (v, d, L) => { const s = v.toFixed(d); return (L === 'fr' || L === 'ar') ? s.replace('.', ',') : s; };

/* Consommation par heure (kW) : base d'un foyer, plus une clim l'après-midi et le soir en été. */
const BASE = [.2,.2,.2,.2,.2,.22,.3,.42,.32,.28,.28,.3,.4,.42,.4,.38,.36,.42,.55,.7,.78,.72,.55,.3];
const CLIM = [0,0,0,0,0,0,0,0,0,0,0,.1,.25,.45,.55,.55,.5,.4,.3,.3,.3,.3,.2,0];
const ESS = 0.48;
/* Gammes : panneaux supposés pour l'exemple (estimation), batterie de la gamme ; Autonomie 32 : villa, consommation doublée. */
const KITS = [{id:'sm5', n:'5', kwh:5.12, kwc:2}, {id:'sig10', n:'10', kwh:10.24, kwc:3}, {id:'sm16', n:'16', kwh:16, kwc:5}, {id:'au32', n:'32', kwh:32, kwc:6, scale:2}]; /* essentiel pendant la coupure : frigo, lumières, box, télé */

function simulate(o){
  const N = 24 * 60, dt = 1 / 60, S = o.season === 'w';
  const kwh = o.kwh, pmax = Math.min(5, kwh * 0.5), cut = S ? null : [20, 22];
  const res = S ? 0.2 : 0.3, floor = 0.1;
  const pv = t => { const a = S ? 7.5 : 6, b = S ? 17.5 : 19.5, pk = (S ? 0.55 : 0.8) * o.kwc;
    return t <= a || t >= b ? 0 : pk * Math.pow(Math.sin(Math.PI * (t - a) / (b - a)), 1.3); };
  const load = t => { const h = Math.floor(t) % 24; return (BASE[h] + (S ? 0 : CLIM[h])) * (o.scale || 1); };
  let soc = res;
  let rows = [];
  for(let day = 0; day < 3; day++){
    rows = []; const tot = {sun:0, ch:0, dis:0, grid:0, grid0:0, exp:0};
    for(let i = 0; i < N; i++){
      const t = i * dt, out = !!cut && t >= cut[0] && t < cut[1];
      let ld = load(t); if(out) ld = Math.min(ld, ESS);
      const p = pv(t); let ch = 0, dis = 0, g = 0, ex = 0;
      if(p >= ld){
        ch = Math.min(p - ld, pmax, (1 - soc) * kwh / 0.95 / dt); soc += ch * 0.95 * dt / kwh; ex = out ? 0 : p - ld - ch;
      } else {
        const need = ld - p, fl = out ? floor : res;
        dis = Math.min(need, pmax, Math.max(0, soc - fl) * kwh * 0.95 / dt); soc -= dis / 0.95 * dt / kwh;
        g = out ? 0 : need - dis;
      }
      tot.sun += p * dt; tot.ch += ch * dt; tot.dis += dis * dt; tot.grid += g * dt; tot.exp += ex * dt; if(!out) tot.grid0 += ld * dt;
      rows.push({t, p, ld, ch, dis, g, ex, soc, out});
    }
    o.tot = tot;
  }
  o.rows = rows; o.cut = cut; return o;
}

function phase(r, L){
  const s = TX[L].st;
  if(r.out) return ['cut', s.cut];
  if(r.p < 0.02) return r.dis > 0.01 ? ['eve', s.eve] : (r.t > 12 && r.g > 0 ? ['res', s.res] : ['night', s.night]);
  if(r.ex > 0.02) return ['full', s.full];
  if(r.ch > 0.01) return ['charge', s.charge];
  if(r.dis > 0.01) return ['eve', s.eve];
  return ['rise', s.rise];
}

function el(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
const NS = 'http://www.w3.org/2000/svg';
function sv(tag, a){ const e = document.createElementNS(NS, tag); for(const k in a) e.setAttribute(k, a[k]); return e; }

function mount(box){
  const k0 = KITS.find(k => k.id === box.dataset.kit) || KITS[0];
  const cfg = {kwc: k0.kwc, kwh: k0.kwh, scale: k0.scale || 1, kit: k0.id, season: 's'};
  let sim = simulate(Object.assign({}, cfg)), L = LANG(), t0 = null, pos = 0, playing = false, raf = 0, done = false;
  const DUR = 25000, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.innerHTML = '';
  const head = el('div', 'smd-head'), ttl = el('h3', 'smd-title'), clock = el('div', 'smd-clock');
  const ctr = el('div', 'smd-ctr'), bS = el('button', 'smd-seg'), bW = el('button', 'smd-seg'), bP = el('button', 'smd-play');
  [bS, bW, bP].forEach(b => b.type = 'button');
  ctr.append(bS, bW, bP); head.append(ttl, clock, ctr);
  const kits = el('div', 'smd-kits'); kits.setAttribute('role', 'group');
  const kb = KITS.map(k => { const b = el('button', 'smd-seg'); b.type = 'button'; b.dataset.k = k.id; b.textContent = k.n + ' kWh'; b.onclick = () => { Object.assign(cfg, {kwc:k.kwc, kwh:k.kwh, scale:k.scale || 1, kit:k.id}); season(cfg.season); }; kits.append(b); return b; });
  head.append(kits);
  const scene = el('div', 'smd-scene'), svgS = sv('svg', {class:'smd-s', 'aria-hidden':'true'}); scene.append(svgS);
  const tags = {}, tagBox = el('div', 'smd-tags'); ['sun', 'bat', 'grid', 'home'].forEach(k => { tags[k] = el('div', 'smd-tag smd-tag--' + k); tagBox.append(tags[k]); }); scene.append(tagBox);
  const band = el('p', 'smd-band'); band.setAttribute('aria-live', 'off');
  const chart = el('div', 'smd-chart'), svgC = sv('svg', {class:'smd-c', 'aria-hidden':'true'}); chart.append(svgC);
  const endc = el('div', 'smd-end'); endc.hidden = true;
  const note = el('p', 'smd-note');
  box.append(head, scene, band, chart, endc, note);

  function texts(){
    const T = TX[L]; ttl.textContent = T.title; bS.textContent = T.sum; bW.textContent = T.win;
    bS.setAttribute('aria-pressed', cfg.season === 's'); bW.setAttribute('aria-pressed', cfg.season === 'w');
    bP.textContent = done ? T.again : (playing ? T.pause : T.play);
    kits.setAttribute('aria-label', T.kitL); kb.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cfg.kit));
    note.textContent = T.note.replace('{kwc}', num(cfg.kwc, 0, L)).replace('{kwh}', num(cfg.kwh, cfg.kwh % 1 ? 1 : 0, L)).replace('{day}', cfg.season === 's' ? T.dS : T.dW);
  }
  /* --- géométrie --- */
  let W = 0, HS = 0, HC = 0;
  function layout(){
    W = Math.max(300, Math.round(scene.clientWidth)); HS = Math.round(Math.min(300, Math.max(210, W * 0.36))); HC = W < 560 ? 170 : 200;
    svgS.setAttribute('viewBox', `0 0 ${W} ${HS}`); svgS.setAttribute('width', W); svgS.setAttribute('height', HS);
    svgC.setAttribute('viewBox', `0 0 ${W} ${HC}`); svgC.setAttribute('width', W); svgC.setAttribute('height', HC);
    drawStatic(); draw(pos);
  }
  let G = {};
  function drawStatic(){
    svgS.innerHTML = ''; svgC.innerHTML = '';
    const gy = HS - 34, xs = {pan: W * 0.13, bat: W * 0.40, grid: W * 0.64, home: W * 0.86};
    G.sky = sv('rect', {x:0, y:0, width:W, height:HS, rx:16}); svgS.append(G.sky);
    G.sunC = sv('circle', {r:16, fill:C.sun}); G.moon = sv('path', {d:'M6 -12 A13 13 0 1 0 13 5 A10 10 0 0 1 6 -12 Z', fill:'#E9F2F1'}); svgS.append(G.sunC, G.moon);
    svgS.append(sv('rect', {x:0, y:gy, width:W, height:HS - gy, fill:'#DCEBE3', rx:0}));
    /* câbles */
    const cy = gy - 6;
    G.wires = {};
    [['pan', xs.pan + 34, xs.bat - 22], ['bat', xs.bat + 22, xs.grid - 6], ['grid', xs.grid + 6, xs.home - 30]].forEach(([k, a, b]) => {
      svgS.append(sv('path', {d:`M${a} ${cy} H${b}`, stroke:C.line, 'stroke-width':4, 'stroke-linecap':'round'}));
      const f = sv('path', {d:`M${a} ${cy} H${b}`, stroke:C.sun, 'stroke-width':4, 'stroke-linecap':'round', 'stroke-dasharray':'2 12', class:'smd-flow'}); svgS.append(f); G.wires[k] = f;
    });
    /* panneaux */
    const pg = sv('g', {transform:`translate(${xs.pan} ${gy - 30})`});
    for(let r = 0; r < 2; r++) for(let c = 0; c < 3; c++) pg.append(sv('path', {d:`M${-36 + c * 24 + r * 6} ${-10 + r * 14} h22 l-4 12 h-22 z`, fill:'#BFD9E6', stroke:C.tealD, 'stroke-width':1.5}));
    pg.append(sv('path', {d:'M-8 18 V30 M8 18 V30', stroke:C.tealD, 'stroke-width':2})); svgS.append(pg);
    /* onduleur + batterie */
    const bg = sv('g', {transform:`translate(${xs.bat} ${gy})`});
    bg.append(sv('rect', {x:-22, y:-74, width:44, height:74, rx:6, fill:'#fff', stroke:C.tealD, 'stroke-width':2}));
    bg.append(sv('rect', {x:-14, y:-66, width:28, height:58, rx:3, fill:'#E3F1F0'}));
    G.soc = sv('rect', {x:-14, y:-8, width:28, height:0, rx:3, fill:C.teal}); bg.append(G.soc);
    svgS.append(bg);
    /* pylône */
    const tg = sv('g', {transform:`translate(${xs.grid} ${gy})`});
    tg.append(sv('path', {d:'M-16 0 L-5 -76 H5 L16 0 M-22 -58 H22 M-12 -40 H12 M-14 -20 L9 -44 M14 -20 L-9 -44', fill:'none', stroke:C.gray, 'stroke-width':2, 'stroke-linejoin':'round'}));
    G.cut = sv('g', {transform:'translate(18 -78)'}); G.cut.append(sv('circle', {r:11, fill:'#fff', stroke:C.ink, 'stroke-width':2}), sv('path', {d:'M-5 -5 L5 5 M5 -5 L-5 5', stroke:C.ink, 'stroke-width':2.4, 'stroke-linecap':'round'}));
    tg.append(G.cut); svgS.append(tg);
    /* maison */
    const hg = sv('g', {transform:`translate(${xs.home} ${gy})`});
    hg.append(sv('path', {d:'M-36 -40 L0 -72 L36 -40 V0 H-36 Z', fill:'#fff', stroke:C.tealD, 'stroke-width':2, 'stroke-linejoin':'round'}));
    G.win = [[-24, -32], [8, -32], [-24, -16], [8, -16]].map(([x, y]) => { const r = sv('rect', {x, y, width:16, height:11, rx:2, stroke:C.tealD, 'stroke-width':1.5}); hg.append(r); return r; });
    svgS.append(hg);
    G.xs = xs; G.gy = gy;
    /* courbe */
    const m = {l:40, r:10, t:12, b:26}, cw = W - m.l - m.r, ch = HC - m.t - m.b;
    const rows = sim.rows, ymax = Math.max(1.5, Math.ceil(Math.max(...rows.map(r => Math.max(r.p, r.ld))) * 2) / 2);
    const X = t => m.l + cw * t / 24, Y = v => m.t + ch * (1 - (v + ymax * 0.6) / (ymax * 1.6));
    G.X = X; G.Y = Y; G.m = m; G.cw = cw;
    if(sim.cut) svgC.append(sv('rect', {x:X(sim.cut[0]), y:m.t, width:X(sim.cut[1]) - X(sim.cut[0]), height:ch, fill:'#E6ECEC'}));
    if(sim.cut){ const tl = sv('text', {x:(X(sim.cut[0]) + X(sim.cut[1])) / 2, y:m.t + 15, 'text-anchor':'middle', 'font-size':14, 'font-weight':700, fill:C.gray}); tl.textContent = TX[L].cutL; svgC.append(tl); }
    [0, 6, 12, 18, 24].forEach(h => { const tx = sv('text', {x:X(h), y:HC - 6, 'text-anchor':h === 24 ? 'end' : h === 0 ? 'start' : 'middle', 'font-size':14, fill:C.gray}); tx.textContent = String(h).padStart(2, '0') + ':00'; svgC.append(tx); });
    svgC.append(sv('path', {d:`M${m.l} ${Y(0)} H${W - m.r}`, stroke:C.line, 'stroke-width':1.5}));
    const yl = sv('text', {x:4, y:Y(ymax) + 5, 'font-size':14, fill:C.gray}); yl.textContent = num(ymax, ymax % 1 ? 1 : 0, L) + ' ' + TX[L].axis; svgC.append(yl);
    G.clip = sv('clipPath', {id:'smdclip' + box.dataset.n}); G.clipR = sv('rect', {x:0, y:0, width:0, height:HC}); G.clip.append(G.clipR);
    const defs = sv('defs', {}); defs.append(G.clip); svgC.append(defs);
    const gg = sv('g', {'clip-path':`url(#smdclip${box.dataset.n})`}); svgC.append(gg);
    const path = f => rows.filter((r, i) => i % 5 === 0).map((r, i) => (i ? 'L' : 'M') + X(r.t).toFixed(1) + ' ' + Y(f(r)).toFixed(1)).join(' ');
    gg.append(sv('path', {d:path(r => r.p) + ` L${X(24)} ${Y(0)} L${X(0)} ${Y(0)} Z`, fill:'rgba(255,136,63,.22)', stroke:'none'}));
    gg.append(sv('path', {d:path(r => r.p), fill:'none', stroke:C.sun, 'stroke-width':2.5}));
    gg.append(sv('path', {d:path(r => -r.ch + r.dis), fill:'none', stroke:C.teal, 'stroke-width':2.5}));
    gg.append(sv('path', {d:path(r => r.ld), fill:'none', stroke:C.ink, 'stroke-width':2}));
    gg.append(sv('path', {d:path(r => r.g), fill:'none', stroke:C.gray, 'stroke-width':2, 'stroke-dasharray':'5 5'}));
    G.cur = sv('path', {stroke:C.ink, 'stroke-width':1.5}); svgC.append(G.cur);
    /* légende HTML (texte lisible) */
    chart.querySelector('.smd-leg')?.remove();
    const T = TX[L], lg = el('p', 'smd-leg', `<span class="k-sun">${T.sun}</span><span class="k-home">${T.home}</span><span class="k-bat">${T.bat} (${T.chg} / ${T.dis})</span><span class="k-grid">${T.grid}</span>`);
    chart.append(lg);
  }
  const mix = (a, b, k) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i + 1, 2), 16) * (1 - k) + parseInt(b.substr(i + 1, 2), 16) * k).toString(16).padStart(2, '0')).join('');
  function draw(f){
    const rows = sim.rows, i = Math.min(rows.length - 1, Math.floor(f * rows.length)), r = rows[i], T = TX[L], t = r.t;
    const hh = Math.floor(t), mm = Math.floor((t - hh) * 60);
    clock.textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    /* ciel et astres */
    const day = Math.max(0, Math.min(1, (r.p > 0 ? 1 : 0) * 1 + 0)), light = Math.max(0, Math.sin(Math.PI * (t - 6) / 13.5));
    const kk = t > 5 && t < 20.5 ? Math.min(1, light * 3.2) : 0;
    G.sky.setAttribute('fill', kk < 0.5 ? mix('#1C3A3C', '#F3DCC6', kk * 2) : mix('#F3DCC6', '#DDF0F4', (kk - 0.5) * 2));
    const sx = W * ((t - 6) / 13.5), sy = HS * 0.62 - light * HS * 0.5;
    G.sunC.setAttribute('cx', sx); G.sunC.setAttribute('cy', sy); G.sunC.style.opacity = t > 5.6 && t < 20 ? 1 : 0;
    const mt = (t + 24 - 19) % 24, ml = Math.sin(Math.PI * Math.min(1, mt / 11));
    G.moon.setAttribute('transform', `translate(${W * (0.15 + 0.7 * mt / 11)} ${HS * 0.55 - ml * HS * 0.4})`); G.moon.style.opacity = t > 20 || t < 5.5 ? 1 : 0;
    /* batterie */
    const hb = 58 * r.soc; G.soc.setAttribute('y', -8 - hb); G.soc.setAttribute('height', hb); G.soc.setAttribute('fill', r.dis > 0.01 ? C.cop : C.teal);
    G.cut.style.opacity = r.out ? 1 : 0;
    const lit = r.out ? 2 : Math.min(4, Math.round(r.ld / 0.3));
    G.win.forEach((w, k) => w.setAttribute('fill', k < lit ? '#FFC48F' : '#E3F1F0'));
    /* flux */
    const flow = (k, on, col, dir) => { const w = G.wires[k]; w.style.opacity = on ? 1 : 0; w.setAttribute('stroke', col); w.style.animationDirection = dir < 0 ? 'reverse' : 'normal'; };
    flow('pan', r.p > 0.02, C.sun, 1);
    flow('bat', r.ch > 0.01 || r.dis > 0.01 || r.p > 0.02, r.dis > 0.01 ? C.cop : C.sun, 1);
    flow('grid', r.g > 0.01 || r.ex > 0.01 || r.p > 0.02 || r.dis > 0.01, r.g > 0.01 ? C.gray : (r.dis > 0.01 ? C.cop : C.sun), r.g > 0.01 ? -1 : 1);
    /* étiquettes */
    const kw = v => '<bdi dir="ltr">' + num(v, 1, L) + ' kW</bdi>';
    const place = (k, x, y) => { tags[k].style.left = (x / W * 100) + '%'; tags[k].style.top = y + 'px'; };
    tags.sun.innerHTML = `<b>${T.sun}</b> ${kw(r.p)}`;
    tags.bat.innerHTML = `<b>${T.bat} <bdi dir="ltr">${Math.round(r.soc * 100)} %</bdi></b> ${r.ch > 0.01 ? T.chg + ' ' + kw(r.ch) : r.dis > 0.01 ? T.dis + ' ' + kw(r.dis) : T.idle}`;
    tags.grid.innerHTML = `<b>${T.grid}</b> ${r.out ? T.off : r.g > 0.01 ? T.imp + ' ' + kw(r.g) : r.ex > 0.01 ? T.exp + ' ' + kw(r.ex) : '0 kW'}`;
    tags.home.innerHTML = `<b>${T.home}</b> ${kw(r.ld)}${r.out ? '<br>' + T.climOff : ''}`;
    tags.bat.classList.toggle('is-dis', r.dis > 0.01); tags.grid.classList.toggle('is-off', r.out);
    place('sun', G.xs.pan, G.gy - 120); place('bat', G.xs.bat, G.gy - 128); place('grid', G.xs.grid, G.gy - 150); place('home', G.xs.home, G.gy - 128);
    const [ph, txt] = phase(r, L); band.textContent = txt; band.dataset.ph = ph;
    /* courbe */
    G.clipR.setAttribute('width', G.X(t)); G.cur.setAttribute('d', `M${G.X(t)} ${G.m.t} V${HC - G.m.b}`);
  }
  function showEnd(){
    const T = TX[L], o = sim.tot, k = v => '<bdi dir="ltr">' + num(v, 1, L) + ' kWh</bdi>';
    endc.innerHTML = `<h4>${T.end}</h4><ul><li><b class="c-teal">${k(o.ch * 0.95)}</b> ${T.e1}</li><li><b class="c-cop">${k(o.dis)}</b> ${sim.cut ? T.e2 : T.e2w}</li><li><b class="c-ink">${k(o.grid)}</b> ${T.e3.replace('{x}', k(o.grid0))}</li></ul>` +
      `<p class="smd-acts"><a class="btn btn--primary btn--sm" href="#cta">${T.want}</a> <button type="button" class="btn btn--ghost btn--sm smd-again">${T.again}</button></p>`;
    endc.querySelector('a').onclick = e => { e.preventDefault(); if(window.smPickKit) smPickKit(cfg.kit); };
    endc.querySelector('.smd-again').onclick = () => start(0);
    endc.hidden = false;
  }
  function tick(now){
    if(t0 === null) t0 = now - pos * DUR;
    pos = Math.min(1, (now - t0) / DUR); draw(pos);
    if(pos >= 1){ playing = false; done = true; showEnd(); texts(); return; }
    raf = requestAnimationFrame(tick);
  }
  function start(from){ endc.hidden = true; done = false; pos = from || 0; t0 = null; playing = true; texts(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    if(window.smTrack) smTrack('day_play', {kit: cfg.kit, season: cfg.season}); }
  function stop(){ playing = false; cancelAnimationFrame(raf); texts(); }
  bP.onclick = () => done ? start(0) : (playing ? stop() : (t0 = null, playing = true, texts(), raf = requestAnimationFrame(tick)));
  const season = s => { cfg.season = s; sim = simulate(Object.assign({}, cfg)); texts(); drawStatic(); reduce ? (pos = 1, draw(1), showEnd()) : start(0); };
  bS.onclick = () => season('s'); bW.onclick = () => season('w');
  texts(); layout();
  new ResizeObserver(() => { if(Math.abs(scene.clientWidth - W) > 4) layout(); }).observe(scene);
  /* langue : redessiner quand elle change */
  new MutationObserver(() => { const n = LANG(); if(n !== L){ L = n; texts(); drawStatic(); draw(pos); if(!endc.hidden) showEnd(); } }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  if(reduce){ pos = 1; draw(1); showEnd(); texts(); return; }
  let seen = false;
  new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting && !seen){ seen = true; start(0); }
    else if(!e.isIntersecting && playing) stop();
  }), {threshold:0.45}).observe(box);
}
let n = 0;
function init(){ document.querySelectorAll('.smd-fallback').forEach(f => f.hidden = true); document.querySelectorAll('.sm-day:not([data-n])').forEach(b => { b.dataset.n = ++n; mount(b); }); }
window.smDayInit = init;
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
