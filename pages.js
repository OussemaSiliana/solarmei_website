/* SolarMei — pages secondaires (bande dessinée, cours, actualités) : langue, liens, dessins insérés.
 * smPage({file, back, T, onRender}) : T = {fr:{…}, en:{…}, ar:{…}, zh:{…}} ; les éléments [data-t="clé"] reçoivent le texte. */
(function(){
  var LANGS = ['fr','en','ar','zh'];
  function pick(){
    var q = new URLSearchParams(location.search).get('lang');
    if(q && LANGS.indexOf(q) >= 0) return q;
    try{ var v = localStorage.getItem('smLang'); if(v && LANGS.indexOf(v) >= 0) return v; }catch(e){}
    return 'fr';
  }
  var lang = pick();

  /* Même logique que smSchemaLang (script.js) : textes data-en / data-ar / data-zh, RTL, étiquettes cuivre ajustées. */
  function schemaLang(svg){
    if(!svg.dataset.ariaFr) svg.dataset.ariaFr = svg.getAttribute('aria-label') || '';
    svg.setAttribute('aria-label', lang === 'fr' ? svg.dataset.ariaFr : (svg.getAttribute('data-aria-' + lang) || svg.dataset.ariaFr));
    svg.querySelectorAll('text').forEach(function(t){
      if(t.dataset.fr === undefined){ t.dataset.fr = t.textContent; t.dataset.anchor = t.getAttribute('text-anchor') || 'start'; t.dataset.x = t.getAttribute('x'); }
      var v = lang === 'fr' ? t.dataset.fr : (t.getAttribute('data-' + lang) || t.dataset.fr);
      t.textContent = v;
      var rtl = lang === 'ar' && /[؀-ۿ]/.test(v);
      t.setAttribute('direction', rtl ? 'rtl' : 'ltr');
      t.setAttribute('text-anchor', rtl && t.dataset.anchor === 'start' ? 'end' : t.dataset.anchor);
      var r = t.previousElementSibling;
      if(r && r.tagName === 'rect' && /C2410C/i.test(r.getAttribute('fill') || '') && t.dataset.anchor === 'start'){
        if(!r.dataset.w){ r.dataset.w = r.getAttribute('width'); r.dataset.pad = (parseFloat(t.dataset.x) - parseFloat(r.getAttribute('x'))); }
        var len = 0; try{ len = t.getComputedTextLength(); }catch(e){}
        if(len > 0){
          var pad = parseFloat(r.dataset.pad), w = Math.max(parseFloat(r.dataset.w), len + 2 * pad);
          r.setAttribute('width', w.toFixed(1));
          t.setAttribute('x', (parseFloat(r.getAttribute('x')) + w / 2).toFixed(1)); t.setAttribute('text-anchor', 'middle');
        }
      }
    });
  }
  function allSvgs(){ return document.querySelectorAll('figure[data-schema] svg, figure[data-svg] svg'); }
  function loadFigures(){
    document.querySelectorAll('figure[data-schema], figure[data-svg]').forEach(function(fig){
      if(fig.dataset.done) return; fig.dataset.done = '1';
      fetch(fig.dataset.schema || fig.dataset.svg).then(function(r){ return r.ok ? r.text() : Promise.reject(r.status); }).then(function(txt){
        var svg = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
        if(svg.nodeName !== 'svg') return;
        svg = document.importNode(svg, true);
        svg.removeAttribute('width'); svg.removeAttribute('height');
        var img = fig.querySelector('img'); if(img && img.alt && !svg.getAttribute('aria-label')) svg.setAttribute('aria-label', img.alt);
        fig.innerHTML = ''; fig.appendChild(svg);
        schemaLang(svg);
      }).catch(function(){ /* l'image reste affichée */ });
    });
  }

/* Les unités gardent leur casse dans les titres en capitales (kW, et non KW). */
  function smUnitCase(root){
  var re = /\b(kWh|kWc|kWp|kW|MWh|MW|GWh|GW|kVA)\b/g;
  (root || document).querySelectorAll('h1,h2,h3,h4,.eyebrow,.tag,.pcard-badge,.pf-k,.mat-type,.wp-g').forEach(function(el){
    if(getComputedStyle(el).textTransform !== 'uppercase' || !/kW|MW|GW|kVA/.test(el.textContent)) return;
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], x; while((x = w.nextNode())) if(!x.parentNode.classList.contains('sm-unit')) nodes.push(x);
    nodes.forEach(function(n){
      if(!re.test(n.nodeValue)) return; re.lastIndex = 0;
      var f = document.createDocumentFragment(), t = n.nodeValue, last = 0, m;
      while((m = re.exec(t))){ f.appendChild(document.createTextNode(t.slice(last, m.index))); var s = document.createElement('span'); s.className = 'sm-unit'; s.textContent = m[1]; f.appendChild(s); last = m.index + m[1].length; }
      f.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(f, n);
    });
  });
}
  /* Un nombre et son unité ne se séparent pas en fin de ligne. */
  function nb(v){ v = String(v).replace(/(\d) (kWh|kWc|kWp|kW|GWh|MWh|MW|GW|W|%|h|DT|\$\/kWh)(?![A-Za-z])/g, '$1\u00a0$2').replace(/(\d)[ \u202f](\d{3})(?!\d)/g, '$1\u00a0$2');
    if(lang === 'fr') v = v.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    return v; }
  window.smPage = function(cfg){
    var T = cfg.T;
    function render(){
      var t = T[lang] || T.fr;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      if(t.doc) document.title = t.doc;
      var md = document.querySelector('meta[name="description"]'); if(md && t.desc) md.setAttribute('content', t.desc);
      document.querySelectorAll('[data-t]').forEach(function(el){ var v = t[el.dataset.t]; if(v === undefined) v = T.fr[el.dataset.t]; if(v !== undefined) el.textContent = nb(v); });
      var home = 'index.html?lang=' + lang;
      document.querySelectorAll('a[data-home]').forEach(function(a){ a.href = home + (a.dataset.home || ''); });
      ['home','fHome'].forEach(function(id){ var a = document.getElementById(id); if(a) a.href = home; });
      var back = document.getElementById('back'); if(back) back.href = home + (cfg.back || '');
      document.querySelectorAll('a[data-page]').forEach(function(a){ a.href = a.dataset.page + '?lang=' + lang; });
      var nav = document.getElementById('lang');
      if(nav){ if(t.langs) nav.setAttribute('aria-label', t.langs);
        nav.querySelectorAll('a').forEach(function(a){ a.setAttribute('aria-current', a.dataset.lang === lang ? 'true' : 'false'); }); }
      /* Tableaux : chaque cellule garde le titre de sa colonne, affiché sur téléphone quand le tableau passe en fiches. */
      document.querySelectorAll('.tbl table').forEach(function(tb){ var h = [].map.call(tb.querySelectorAll('thead th'), function(x){ return x.textContent; });
        tb.querySelectorAll('tbody tr').forEach(function(tr){ [].forEach.call(tr.children, function(c, i){ if(h[i] && c.tagName === 'TD') c.setAttribute('data-label', h[i]); }); }); });
      if(cfg.onRender) cfg.onRender(t, lang);
      smUnitCase();
      allSvgs().forEach(schemaLang);
    }
    var nav = document.getElementById('lang');
    if(nav) nav.addEventListener('click', function(e){
      var a = e.target.closest('a[data-lang]'); if(!a) return;
      e.preventDefault();
      lang = a.dataset.lang;
      try{ localStorage.setItem('smLang', lang); }catch(err){}
      var u = new URL(location.href); u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
      render();
    });
    render();
    loadFigures();
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ allSvgs().forEach(schemaLang); });
    return {render: render, lang: function(){ return lang; }, loadFigures: loadFigures};
  };
})();
