/* KinéKlic – ergonomie (v6.9) : thème, mode tactile, aide contextuelle, enregistrement automatique, annuler/rétablir,
   saisie clavier du testing, reprise, repérage du chapitre courant, vue compacte du testing. N'écrit jamais dans les données elle-même. */
(function(){
  'use strict';
  const mem = {};   // repli si le navigateur refuse le stockage local : le réglage vaut au moins pour la session
  const LS = {
    get(k, d){ try { const v = localStorage.getItem(k); if (v !== null) return v; } catch(e){} return k in mem ? mem[k] : d; },
    set(k, v){ mem[k] = v; try { localStorage.setItem(k, v); } catch(e){} }
  };
  const $ = s => document.querySelector(s);
  const enForm = () => /^#\/form\//.test(location.hash);

  /* ---------- thème : automatique (système) → sombre → clair ---------- */
  const THEMES = ['auto', 'dark', 'light'], T_ICON = {auto: 'brightness_auto', dark: 'dark_mode', light: 'light_mode'}, T_LIB = {auto: 'automatique (réglage du système)', dark: 'sombre', light: 'clair'};
  function appliquerTheme(){
    const t = THEMES.includes(LS.get('kk_theme', 'auto')) ? LS.get('kk_theme', 'auto') : 'auto';
    if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    const b = $('#themeBtn'); if (b){ b.querySelector('.ms').textContent = T_ICON[t]; b.title = 'Thème : ' + T_LIB[t] + ' (cliquer pour changer)'; }
  }
  function appliquerTactile(){
    const on = LS.get('kk_tactile', '0') === '1'; document.body.classList.toggle('tactile', on);
    const b = $('#touchBtn'); if (b){ b.classList.toggle('actif', on); b.title = on ? 'Mode tactile activé (cliquer pour le désactiver)' : 'Mode tactile : boutons et champs plus grands'; b.setAttribute('aria-pressed', on); }
  }

  /* ---------- aide contextuelle : le lien « Mode d'emploi » ouvre la rubrique de l'écran affiché ---------- */
  const AIDE = {patients: 'patients', patient: 'fiche', form: 'remplir', print: 'export', evolution: 'export', catalogue: 'catalogue', modeles: 'modeles', modele: 'modeles', references: 'modeles', kines: 'praticiens', kine: 'praticiens', professions: 'praticiens'};
  const aideUrl = () => 'aide.html#' + (AIDE[(location.hash || '#/patients').split('/')[1]] || 'demarrer');
  function majAide(){ const a = $('#aideLink'); if (a) a.href = aideUrl(); }

  /* ---------- indicateur d'enregistrement ---------- */
  window.marquerEnregistre = function(auto){
    const d = $('#dirty'); if (!d) return;
    const h = new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
    d.textContent = (auto ? '✓ Enregistré automatiquement à ' : '✓ Enregistré à ') + h; d.classList.add('saved'); d.classList.remove('dirty');
  };

  /* ---------- annuler / rétablir (état des valeurs, latéralités et notes) ---------- */
  const U = {undo: [], redo: [], cur: null, t: null};
  const formsNow = () => (typeof allForms === 'function' && typeof F !== 'undefined' && F) ? allForms() : [];
  function etat(){ snapshot(); return JSON.stringify(formsNow().map(f => [f.id, f.state, f.lat, f.noteTxt || {}])); }
  function majUndoBtns(){ const u = $('#ergoUndo'), r = $('#ergoRedo'); if (u) u.disabled = !U.undo.length; if (r) r.disabled = !U.redo.length; }
  function enregistrerEtat(){
    clearTimeout(U.t); U.t = null; if (!enForm() || U.cur === null) return;
    const s = etat(); if (s === U.cur) return;
    U.undo.push(U.cur); if (U.undo.length > 60) U.undo.shift(); U.cur = s; U.redo = []; majUndoBtns();
  }
  function restaurer(s){
    const y = window.scrollY, act = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.it')?.dataset.item : null;
    for (const [id, state, lat, notes] of JSON.parse(s)){ const f = formsNow().find(x => x.id === id); if (f){ f.state = state; f.lat = lat; f.noteTxt = notes; } }
    renderBody(); updateRate(); U.cur = s; window.scrollTo(0, y);
    if (typeof DIRTY !== 'undefined') window.setDirty();
    if (act){ const el = document.querySelector(`#it-${act} button, #it-${act} input`); if (el) el.focus({preventScroll: true}); }
    majUndoBtns();
  }
  function annuler(){ enregistrerEtat(); if (!U.undo.length) return; U.redo.push(U.cur); restaurer(U.undo.pop()); }
  function retablir(){ enregistrerEtat(); if (!U.redo.length) return; U.undo.push(U.cur); restaurer(U.redo.pop()); }

  /* ---------- touches : testing 0–5, Tab entre les cotations, Entrée = champ suivant, Ctrl+Z/Y, F1 ---------- */
  const visibles = l => l.filter(x => x.offsetParent !== null);
  function segsTesting(){ return visibles([...document.querySelectorAll('#formbody .seg[data-k=seg]')]); }
  function allerSeg(seg){ if (!seg) return; const b = seg.querySelector('button.on') || seg.querySelector('button'); b.focus({preventScroll: true}); b.scrollIntoView({block: 'center', behavior: 'smooth'}); }
  document.addEventListener('keydown', e => {
    if (e.key === 'F1'){ e.preventDefault(); window.open(aideUrl(), '_blank', 'noopener'); return; }
    if (!enForm()) return;
    const t = e.target, tag = (t.tagName || '').toLowerCase(), typ = (t.type || '').toLowerCase();
    const champTexte = tag === 'textarea' || (tag === 'input' && !['number', 'range', 'checkbox', 'radio', 'button'].includes(typ)) || tag === 'select';
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !champTexte){
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey){ e.preventDefault(); annuler(); return; }
      if (k === 'y' || (k === 'z' && e.shiftKey)){ e.preventDefault(); retablir(); return; }
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const seg = t.closest ? t.closest('#formbody .seg[data-k=seg]') : null;
    if (seg && tag === 'button'){
      if (/^[0-5]$/.test(e.key) && seg.children.length === 6){
        e.preventDefault(); const b = [...seg.children].find(x => x.dataset.v === e.key); if (b){ b.click(); const l = segsTesting(), i = l.indexOf(seg); allerSeg(l[i + 1] || seg); } return;
      }
      if (e.key === 'Tab'){ const l = segsTesting(), i = l.indexOf(seg), n = l[i + (e.shiftKey ? -1 : 1)]; if (n){ e.preventDefault(); allerSeg(n); } return; }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); const bs = [...seg.children], i = bs.indexOf(t), n = bs[i + (e.key === 'ArrowRight' ? 1 : -1)]; if (n) n.focus({preventScroll: true}); return; }
      if (e.key === ' ' || e.key === 'Enter') return;   // activation native du bouton
    }
    if (e.key === 'Enter' && tag === 'input' && ['number', 'text', 'date'].includes(typ) && t.closest('#formbody') && !t.dataset.legende){
      const c = visibles([...document.querySelectorAll('#formbody input.box, #formbody input[data-k], #formbody select[data-k], #formbody textarea')]), i = c.indexOf(t);
      if (i >= 0 && c[i + 1]){ e.preventDefault(); c[i + 1].focus(); c[i + 1].select?.(); }
    }
  });

  /* ---------- repérage du chapitre courant dans « Par chapitre » ---------- */
  function repererChapitre(){
    if (!enForm()) return; const cp = $('#chapProg'); if (!cp) return;
    let cur = null; for (const s of document.querySelectorAll('#formbody section.chap')){ if (s.getBoundingClientRect().top <= 140) cur = s.id; else break; }
    cp.querySelectorAll('[data-go]').forEach(a => a.classList.toggle('cur', a.dataset.go === cur));
  }
  window.addEventListener('scroll', () => { if (!window.__kkSpy){ window.__kkSpy = true; requestAnimationFrame(() => { window.__kkSpy = false; repererChapitre(); }); } }, {passive: true});

  /* ---------- enveloppes : on ajoute un comportement sans modifier les fonctions d'origine ---------- */
  const oUpd = window.updateRate; if (typeof oUpd === 'function') window.updateRate = function(){ const r = oUpd.apply(this, arguments); try { repererChapitre(); } catch(e){} return r; };
  const oDirty = window.setDirty; if (typeof oDirty === 'function') window.setDirty = function(){
    const r = oDirty.apply(this, arguments); const d = $('#dirty'); if (d){ d.classList.remove('saved'); d.classList.add('dirty'); }
    clearTimeout(U.t); U.t = setTimeout(enregistrerEtat, 500); return r; };

  /* ---------- à chaque ouverture d'un bilan ---------- */
  let minuterie = null;
  window.ergoForm = function(){
    clearInterval(minuterie); minuterie = null; U.undo = []; U.redo = []; U.cur = etat(); clearTimeout(U.t);
    const side = document.querySelector('.side'); if (!side) return;
    const fid = F.id, cleReprise = 'kk_reprise_' + fid;
    // carte « Confort »
    const auto = LS.get('kk_auto', '0') === '1', comp = LS.get('kk_compact', '0') === '1';
    const c = document.createElement('div'); c.className = 'card ergo';
    c.innerHTML = `<div class="muted" style="font-weight:500;margin-bottom:6px">Confort de saisie</div>
      <div class="row" style="flex-wrap:nowrap;gap:6px"><button type="button" class="btn outlined" id="ergoUndo" title="Annuler la dernière modification (Ctrl+Z)" disabled><span class="ms">undo</span>Annuler</button>
        <button type="button" class="btn outlined" id="ergoRedo" title="Rétablir (Ctrl+Y)" disabled><span class="ms">redo</span>Rétablir</button></div>
      <label class="row ergochk"><input type="checkbox" id="ergoAuto" ${auto ? 'checked' : ''}> Enregistrement automatique (toutes les 60 s)</label>
      <label class="row ergochk"><input type="checkbox" id="ergoCompact" ${comp ? 'checked' : ''}> Vue compacte du testing (une ligne par muscle)</label>
      <details class="ergokeys"><summary>Raccourcis clavier</summary><ul>
        <li><b>0 à 5</b> sur une cotation : valide et passe à la suivante</li><li><b>Tab / Maj+Tab</b> : cotation suivante / précédente</li>
        <li><b>←  →</b> : choisir une valeur sans valider</li><li><b>Entrée</b> dans un champ : champ suivant</li>
        <li><b>Ctrl+S</b> enregistrer · <b>Ctrl+Z / Ctrl+Y</b> annuler / rétablir</li><li><b>F1</b> : aide sur cet écran</li></ul></details>`;
    side.insertBefore(c, side.children[2] || null);   // sous la carte « Enregistrer / Exporter »
    $('#ergoUndo').onclick = annuler; $('#ergoRedo').onclick = retablir;
    const fb = $('#formbody'); fb.classList.toggle('compact', comp);
    $('#ergoCompact').onchange = e => { LS.set('kk_compact', e.target.checked ? '1' : '0'); fb.classList.toggle('compact', e.target.checked); };
    $('#ergoAuto').onchange = e => { LS.set('kk_auto', e.target.checked ? '1' : '0'); armerAuto(); };
    function armerAuto(){
      clearInterval(minuterie); minuterie = null; if (LS.get('kk_auto', '0') !== '1') return;
      minuterie = setInterval(async () => {
        if (!enForm() || !$('#dirty') || F.id !== fid){ clearInterval(minuterie); minuterie = null; return; }
        if (typeof DIRTY === 'undefined' || !DIRTY || document.querySelector('dialog[open]')) return;
        enregistrerEtat(); await saveForm(true); }, 60000);
    }
    armerAuto();
    // reprise : mémorise le dernier item touché, propose d'y retourner
    const noter = e => { const it = e.target.closest && e.target.closest('#formbody .it'); if (it) LS.set(cleReprise, it.dataset.item); };
    fb.addEventListener('focusin', noter); fb.addEventListener('click', noter);
    const dernier = LS.get(cleReprise, ''), cible = dernier && document.getElementById('it-' + dernier);
    const tb = document.querySelector('.toolbar');
    if (cible && tb){
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn tonal'; b.id = 'ergoReprise';
      b.title = 'Retourner au dernier champ modifié dans ce bilan'; b.innerHTML = '<span class="ms">history</span>Reprendre où j\'en étais';
      b.onclick = () => {
        const sec = cible.closest('section.chap'); if (sec) setFold(sec, true);
        const g = cible.closest('.grp.gfold, .it.itfold'); if (g && g.matches('.gclosed, .itclosed')) basculerTest(g, true);
        cible.scrollIntoView({block: 'center', behavior: 'smooth'}); const el = cible.querySelector('.seg button.on, .seg button, input, select, textarea, .chip'); if (el) setTimeout(() => el.focus({preventScroll: true}), 350);
        cible.classList.add('flash'); setTimeout(() => cible.classList.remove('flash'), 1800); };
      tb.insertBefore(b, $('#strucF') || null);
    }
    repererChapitre(); majUndoBtns();
  };


  /* ---------- mise à jour : vérification facultative sur GitHub, jamais d'installation automatique ---------- */
  const VERSION = '6.10';
  const URL_VERSION = 'https://raw.githubusercontent.com/Giribot/KineKlic/main/version.json';
  const URL_ZIP = 'https://github.com/Giribot/KineKlic/archive/refs/heads/main.zip', URL_DEPOT = 'https://github.com/Giribot/KineKlic';
  window.KK_VERSION = VERSION;
  const plusRecent = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; };
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  async function lireVersion(){
    const c = new AbortController(), tm = setTimeout(() => c.abort(), 8000);
    try { const r = await fetch(URL_VERSION, {cache: 'no-store', signal: c.signal}); if (!r.ok) throw new Error('HTTP ' + r.status); const v = await r.json(); if (!v || !v.version) throw new Error('réponse inattendue'); return v; }
    finally { clearTimeout(tm); }
  }
  const URL_BASE = 'https://raw.githubusercontent.com/Giribot/KineKlic/main/';
  function proposerMaj(v){
    const peut = !!(v.fichiers && typeof v.fichiers === 'object' && window.GD && GD.majPlan);
    let fini = false;
    dialog('Mise à jour disponible : KinéKlic ' + v.version, `<div id="majCorps"><p>Vous utilisez la version <b>${esc(VERSION)}</b>. La version <b>${esc(v.version)}</b>${v.date ? ' (' + esc(v.date) + ')' : ''} est disponible sur GitHub.</p>
      ${v.notes ? `<div class="card" style="white-space:pre-line;font-size:13px">${esc(v.notes)}</div>` : ''}
      ${peut ? `<p class="muted" style="font-size:13px"><b>Installer maintenant</b> : l'application fait d'abord une <b>sauvegarde complète</b>, télécharge uniquement les fichiers de l'application qui ont changé, vérifie leur empreinte, les écrit dans votre dossier, puis vous demande de recharger la page. <b>Vos données ne sont jamais touchées</b> (<code>gsaisie.json</code>, <code>image/</code>, <code>sauvegardes/</code>). Rien ne se passe sans votre clic.</p>`
        : `<p class="muted" style="font-size:13px"><b>Rien n'est installé automatiquement.</b> Après une sauvegarde complète (bouton « Données »), décompressez le ZIP et remplacez <code>index.html</code>, <code>aide.html</code>, <code>js/</code>, <code>img/</code> et <code>modeles-a-importer/</code>, sans toucher à <code>gsaisie.json</code>, <code>sauvegardes/</code> ni <code>image/</code>.</p>`}
      <div class="row"><button type="button" class="btn text" id="majIgnore">Ignorer cette version</button>${peut ? `<a href="${URL_ZIP}" target="_blank" rel="noopener" class="btn text">Télécharger le ZIP à la place</a>` : ''}<a href="${URL_DEPOT}" target="_blank" rel="noopener" class="btn text">Nouveautés sur GitHub</a></div></div>`,
      async () => {
        if (fini){ location.reload(); return false; }
        if (!peut){ window.open(URL_ZIP, '_blank', 'noopener'); return; }
        const corps = $('#majCorps'), dire = t => { corps.innerHTML = `<p>${t}</p>`; };
        try {
          dire('Sauvegarde complète en cours (données et photos)…'); await GD.sauvegardeComplete();
          LS.set('gildas_derniere_sauv', new Date().toISOString()); try { if (typeof majAlerteSauv === 'function') majAlerteSauv(); } catch(e){}
          dire('Comparaison des fichiers…'); const liste = await GD.majPlan(v.fichiers);
          if (!liste.length){ dire('Tous les fichiers de l\'application sont déjà identiques à cette version. Rechargez la page (Ctrl+F5) si la version affichée n\'a pas changé.'); fini = true; $('#dlgOk').textContent = 'Recharger la page'; return false; }
          const r = await GD.majInstaller(URL_BASE, v.fichiers, liste, (i, n, c) => dire(`Téléchargement ${i} / ${n} : <code>${esc(c)}</code>`));
          const extra = [r.absents.length ? `${r.absents.length} fichier(s) introuvable(s) sur GitHub` : '', r.ignores.length ? `${r.ignores.length} fichier(s) non écrit(s) (empreinte différente)` : ''].filter(Boolean).join(' ; ');
          dire(`<b>Mise à jour installée</b> : ${r.ecrits} fichier(s) écrit(s).${extra ? ' (' + extra + ')' : ''}<br>Cliquez sur « Recharger la page » pour utiliser la version ${esc(v.version)}. Vos données n'ont pas été modifiées.`);
          fini = true; $('#dlgOk').textContent = 'Recharger la page'; return false;
        } catch(e){ dire(`<b>La mise à jour n'a pas pu aller au bout.</b> ${esc(e.message || e)}<br>Vos données n'ont pas été modifiées ; une sauvegarde complète vient d'être faite. Vous pouvez réessayer, ou télécharger le ZIP.`); return false; }
      }, peut ? 'Installer maintenant' : 'Télécharger le ZIP');
    const b = $('#majIgnore'); if (b) b.onclick = () => { LS.set('kk_maj_ignore', v.version); $('#dlg').close(); snack('Cette version ne sera plus proposée'); };
  }
  async function verifierMaj(manuel){
    try {
      const v = await lireVersion(); LS.set('kk_maj_derniere', new Date().toISOString());
      if (plusRecent(v.version, VERSION)){ if (manuel || LS.get('kk_maj_ignore', '') !== v.version) proposerMaj(v); }
      else if (manuel) snack('KinéKlic est à jour (version ' + VERSION + ').');
      return v;
    } catch(e){
      if (manuel) snack('Impossible de vérifier : pas de connexion Internet, ou le dépôt GitHub n\'est pas (encore) public.', 'avertissement');
      return null;
    }
  }
  window.verifierMajKK = verifierMaj;
  function carteMaj(){
    const d = $('#dlgBody'); if (!d || d.querySelector('#majCard') || !d.querySelector('.datainfo')) return;
    const auto = LS.get('kk_maj_auto', '0') === '1', der = LS.get('kk_maj_derniere', '');
    const c = document.createElement('div'); c.className = 'card sauvcomp'; c.id = 'majCard';
    c.innerHTML = `<div><b>Mises à jour</b> – version installée : <b>${esc(VERSION)}</b></div>
      <div class="muted" style="font-size:13px">Vérification facultative : une seule requête vers GitHub (le fichier <code>version.json</code>), sans aucune donnée de patient. Rien n'est installé sans votre accord.${der ? ' Dernière vérification : ' + new Date(der).toLocaleDateString('fr-FR') + '.' : ''}</div>
      <div class="row" style="margin-top:6px"><button type="button" class="btn tonal" id="majBtn"><span class="ms">system_update_alt</span>Vérifier maintenant</button></div>
      <label class="row" style="font-size:13px;margin-top:6px;gap:6px"><input type="checkbox" id="majAuto" ${auto ? 'checked' : ''}> Vérifier automatiquement au démarrage (une fois par jour, si Internet est disponible)</label>`;
    d.appendChild(c);
    $('#majBtn').onclick = async () => { $('#majBtn').disabled = true; $('#dlg').close(); await verifierMaj(true); };
    $('#majAuto').onchange = e => { LS.set('kk_maj_auto', e.target.checked ? '1' : '0'); snack(e.target.checked ? 'Vérification automatique activée' : 'Vérification automatique désactivée'); };
  }
  const oShow = window.showData; if (typeof oShow === 'function') window.showData = function(){ const r = oShow.apply(this, arguments); try { carteMaj(); } catch(e){} return r; };
  function majAuto(){
    if (LS.get('kk_maj_auto', '0') !== '1') return;
    const der = LS.get('kk_maj_derniere', ''); if (der && Date.now() - new Date(der).getTime() < 86400000) return;
    setTimeout(() => { if (!document.querySelector('dialog[open]')) verifierMaj(false); }, 4000);
  }

  /* ---------- initialisation ---------- */
  function init(){
    const hd = $('header.top'); 
    if (hd && !$('#themeBtn')){
      const mk = (id, ic, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'databtn'; b.id = id; b.setAttribute('aria-label', label); b.innerHTML = `<span class="ms">${ic}</span>`; return b; };
      const th = mk('themeBtn', 'brightness_auto', 'Thème'), tc = mk('touchBtn', 'touch_app', 'Mode tactile');
      const ref = $('#dataBtn'); hd.insertBefore(th, ref); hd.insertBefore(tc, ref);
      th.onclick = () => { const i = THEMES.indexOf(LS.get('kk_theme', 'auto')); LS.set('kk_theme', THEMES[(i + 1) % 3]); appliquerTheme(); };
      tc.onclick = () => { LS.set('kk_tactile', LS.get('kk_tactile', '0') === '1' ? '0' : '1'); appliquerTactile(); };
    }
    appliquerTheme(); appliquerTactile(); majAide(); majAuto();
  }
  window.addEventListener('hashchange', majAide);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
