/* SolarMei — Mesure d'audience anonyme, sans cookie (PostHog, hébergement UE).
 * Aucune donnée personnelle : ni prénom, ni téléphone, ni contenu de champ. Mémoire de page seulement (persistence: 'memory').
 * Événements : sections vues, kits ouverts / choisis, calculateur, langue, WhatsApp, partage, demande de rappel (sans coordonnées). */
(function(){
  const KEY = 'phc_voS3QjhXqEbJvxyKjieLATbq8FBuBMe737QsUDTk49DB';
  const HOST = 'https://eu.i.posthog.com';
  if(navigator.doNotTrack === '1' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { window.smTrack = function(){}; return; }
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init(KEY, {
    api_host: HOST,
    persistence: 'memory',
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
    enable_heatmaps: true,
    disable_session_recording: true,
    respect_dnt: true,
    mask_all_text: false,
    property_denylist: ['$ip']
  });
  window.smTrack = function(name, props){
    try{ posthog.capture(name, Object.assign({lang: document.documentElement.lang, cc: (typeof SM_CC !== 'undefined' ? SM_CC : '')}, props || {})); }catch(e){}
  };
})();

/* Ce qui intéresse les visiteurs : sections vues, kits, langue, WhatsApp, partage, envoi du formulaire. */
(function(){
  const seen = new Set();
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(es => es.forEach(e => {
      if(e.isIntersecting && !seen.has(e.target.id)){ seen.add(e.target.id); smTrack('section_view', {section: e.target.id}); }
    }), {threshold: 0.4});
    document.querySelectorAll('section[id]').forEach(s => io.observe(s));
    const so = new IntersectionObserver(es => es.forEach(e => {
      const n = (e.target.getAttribute('data-schema') || '').match(/(\d\d)_/);
      if(e.isIntersecting && n && !seen.has('s' + n[1])){ seen.add('s' + n[1]); smTrack('schema_view', {schema: n[1]}); }
    }), {threshold: 0.6});
    document.querySelectorAll('figure[data-schema]').forEach(f => so.observe(f));
  }
  const wrap = (name, fn) => { const o = window[name]; if(typeof o !== 'function') return; window[name] = function(){ try{ fn.apply(null, arguments); }catch(e){} return o.apply(this, arguments); }; };
  wrap('smOpenProd', id => smTrack('kit_open', {kit: id}));
  wrap('smPickKit', id => smTrack('kit_pick', {kit: id}));
  document.addEventListener('click', e => {
    const a = e.target.closest('a.wa, .lang button, .faq summary, .share-kit, .hero-cta a, a.btn');
    if(!a) return;
    if(a.matches('a.wa')) smTrack('whatsapp_click', {place: a.classList.contains('wa-float') ? 'flottant' : a.closest('footer') ? 'pied' : 'contact'});
    else if(a.matches('.lang button')) smTrack('lang_change', {to: a.dataset.lang});
    else if(a.matches('.faq summary')) smTrack('faq_open', {q: (a.closest('[data-q]') || a).getAttribute('data-q') || a.textContent.trim().slice(0, 60)});
    else if(a.matches('.share-kit')) smTrack('kit_share', {kit: a.dataset.kit});
    else smTrack('cta_click', {target: a.getAttribute('href') || '', place: (a.closest('section[id]') || {}).id || 'header'});
  }, true);
  document.addEventListener('submit', e => {
    const f = e.target; if(f.id !== 'devis') return;
    const v = n => { const x = f.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : ''; };
    smTrack('callback_submit', {kit: (f.kit || {}).value || '', lieu: (f.lieu || {}).value || '', gouv: (f.gouv || {}).value || '',
      apps: [...f.querySelectorAll('input[name="app"]:checked')].map(i => i.value).join(','), voisins: !!(f.voisins && f.voisins.checked), rappel: v('rappel'), pv: v('pv')});
  }, true);
})();
