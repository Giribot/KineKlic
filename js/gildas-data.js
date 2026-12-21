/**
 * KinéKlic – gildas-data.js : données locales au format JSON (remplace api.php + MySQL)
 * Environnement : Chrome ou Edge 86+ (API File System Access), page ouverte en file:// depuis la clé USB.
 * Le fichier de données est gsaisie.json, à la racine du dossier KinéKlic choisi par l'utilisateur.
 * Les actions et leurs réponses reproduisent celles de api.php (v5.2) : index.html les appelle via api().
 */
'use strict';
(function (root) {
  const FICHIER = 'gsaisie.json', BASE_NEUVE = 'base-neuve.json', DOSSIER_SAUV = 'sauvegardes', NB_SAUV = 30;
  // v6.5 : photos des rubriques, rangées à part dans le dossier « image » (jamais dans le JSON)
  const DOSSIER_IMG = 'image', IMG_MAX_PAR_RUBRIQUE = 12, IMG_MAX_OCTETS = 1500000;
  // v6.3 : copies tournantes « auto_… » : une copie de l'état précédent toutes les TOUS_LES écritures, NB_AUTO conservées
  const TOUS_LES = 2, NB_AUTO = 10;
  const TYPES_BILAN = ['Initial', 'Intermédiaire', 'Final', 'Autre'], STATUTS = ['brouillon', 'termine'];
  const TABLES = ['type_item', 'profession', 'modele', 'modele_profession', 'paragraphe', 'item', 'item_parametre', 'item_option', 'score_question', 'score_option',
    'score_sous_total', 'score_sous_total_question', 'kine', 'patient', 'formulaire', 'reponse', 'reponse_option',
    'reponse_score', 'formulaire_lateralite', 'formulaire_note', 'formulaire_image'];
  const AUTO_ID = ['profession', 'modele', 'paragraphe', 'item', 'item_option', 'score_question', 'score_option', 'score_sous_total', 'kine', 'patient', 'formulaire', 'reponse', 'formulaire_image'];
  // Colonnes numériques (INT / TINYINT / SMALLINT / DECIMAL dans l'ancien schéma MySQL)
  const NUM = {
    type_item: ['code_ref', 'ordre'], profession: ['id', 'rpps', 'adeli', 'ordre', 'actif'], modele_profession: ['modele_id', 'profession_id'],
    modele: ['id', 'bilateral', 'actif', 'prive', 'source_id'], paragraphe: ['id', 'modele_id', 'parent_id', 'niveau', 'ordre', 'racine_id'],
    item: ['id', 'paragraphe_id', 'ordre', 'bilateral', 'masque_express', 'auto_eval', 'obligatoire', 'racine_id'],
    item_parametre: ['item_id', 'valeur_min', 'valeur_max', 'pas', 'sens_ouverture', 'centre_x', 'centre_y', 'point_x', 'point_y', 'arrondi', 'score_min', 'score_max'],
    item_option: ['id', 'item_id', 'ordre', 'defaut'], score_question: ['id', 'item_id', 'ordre'], score_option: ['id', 'question_id', 'ordre', 'points'],
    score_sous_total: ['id', 'item_id', 'ordre'], score_sous_total_question: ['sous_total_id', 'question_id'],
    kine: ['id', 'actif', 'profession_id'], patient: ['id', 'kine_id'], formulaire: ['id', 'patient_id', 'modele_id', 'kine_id', 'taux_remplissage'],
    reponse: ['id', 'formulaire_id', 'item_id', 'valeur_num'], reponse_option: ['reponse_id', 'option_id'], reponse_score: ['reponse_id', 'score_option_id'],
    formulaire_lateralite: ['formulaire_id', 'paragraphe_id'], formulaire_note: ['formulaire_id', 'paragraphe_id'],
    formulaire_image: ['id', 'formulaire_id', 'paragraphe_id', 'ordre', 'largeur', 'hauteur', 'octets'],
  };
  const PARAM_COLS = ['valeur_min', 'valeur_max', 'pas', 'unite', 'image_cote', 'image_uri', 'sens_ouverture', 'centre_x', 'centre_y', 'point_x', 'point_y', 'calcul', 'formule', 'arrondi', 'score_min', 'score_max', 'description'];
  const KINE_COLS = ['civilite', 'nom', 'prenom', 'initiales', 'specialite', 'rpps', 'adeli', 'email', 'telephone', 'mobile', 'structure', 'adresse', 'complement', 'code_postal', 'ville', 'actif', 'notes', 'profession_id', 'num_autre'];
  // v6.2 : professions fournies (modifiables dans l'application, onglet Praticiens › Professions)
  const PROFESSIONS = [['Kinésithérapeute', 'Bilan de kinésithérapie', 1, 1, null, 1], ['Kinésiologue', 'Bilan de kinésiologie', 0, 0, "N° d'adhérent (fédération)", 2],
    ['Orthophoniste', 'Bilan orthophonique', 1, 1, null, 3], ['Ergothérapeute', "Bilan d'ergothérapie", 1, 1, null, 4], ['Psychomotricien', 'Bilan psychomoteur', 1, 1, null, 5],
    ['Orthoptiste', 'Bilan orthoptique', 1, 1, null, 6], ['Ostéopathe', 'Bilan ostéopathique', 1, 1, null, 7], ['Pédicure-podologue', 'Bilan podologique', 1, 1, null, 8],
    ['Psychologue', 'Bilan psychologique', 1, 1, null, 9], ['Médecin', 'Compte rendu médical', 1, 1, null, 10], ['Autre', 'Bilan', 0, 0, 'N° professionnel', 99]];
  const PAT_COLS = ['sexe', 'nom', 'prenom', 'date_naissance', 'num_secu', 'telephone', 'email', 'adresse', 'complement', 'code_postal', 'ville', 'pays', 'kine_id', 'notes'];

  let D = null;            // {format, version, tables:{…}, seq:{…}}
  let TEXTE_DISQUE = null;   // contenu exact de gsaisie.json tel qu'écrit ou lu en dernier (valable tant que sa date de modification n'a pas changé)
  let DIR = null, FH = null, LASTMOD = 0, SAUV_FAITE = false, DERNIER_ENREG = null, MEMOIRE = false, NB_ECR = 0;
  // v6.10 – aides de mise à jour : chemins autorisés (fichiers de l'application seulement), empreinte SHA-256, lecture dans le dossier
  const majCheminOk = c => typeof c === 'string' && c.length < 200 && !c.startsWith('/') && !c.includes('\\') && !/(^|\/)\.\.?(\/|$)/.test(c)
    && /^(index\.html|aide\.html|README\.md|LICENSE|BIBLIOGRAPHIE\.md|VERIFICATION\.md|base-neuve\.json|version\.json|(js|fonts|img|modeles-a-importer|organisation|outils)\/.+)$/.test(c)
    && !/^(image|sauvegardes|BDKSAVEME)\//.test(c);
  const majSha = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
  const majLire = async chemin => { try { const parts = chemin.split('/'); let d = DIR; for (const x of parts.slice(0, -1)) d = await d.getDirectoryHandle(x); return await (await (await d.getFileHandle(parts[parts.length - 1])).getFile()).arrayBuffer(); } catch (e) { return null; } };
  let changed = false;
  const LOG = (niveau, msg) => { try { root.GD && root.GD.onLog && root.GD.onLog(niveau, msg); } catch (e) { /* le journal ne doit jamais bloquer une écriture */ } };

  /* ------------------------------------------------------------------ outils */
  class ApiError extends Error { constructor(msg, status = 400, extra = {}) { super(msg); this.status = status; Object.assign(this, extra); } }
  const fail = (msg, status = 400, extra) => { throw new ApiError(msg, status, extra); };
  const T = n => D.tables[n];
  const nz = v => (v === '' || v === null || v === undefined) ? null : v;
  const empty = v => v === undefined || v === null || v === '' || v === 0 || v === '0' || v === false || (Array.isArray(v) && !v.length);
  const int = v => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
  const numOrNull = v => { v = nz(v); if (v === null) return null; const n = Number(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
  const pad = n => String(n).padStart(2, '0');
  const now = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  const curdate = () => now().slice(0, 10);
  const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();   // ≈ collation utf8mb4_unicode_ci
  const like = (hay, q) => norm(hay).includes(norm(q));
  const concatWs = (sep, ...a) => a.filter(x => x !== null && x !== undefined).join(sep);
  const cmpStr = (a, b) => (a === null || a === undefined) ? ((b === null || b === undefined) ? 0 : -1) : (b === null || b === undefined) ? 1 : String(a).localeCompare(String(b), 'fr', {sensitivity: 'base'});
  const cmpNum = (a, b) => (a ?? -Infinity) - (b ?? -Infinity);
  const byOrdreId = (a, b) => cmpNum(a.ordre, b.ordre) || a.id - b.id;
  const clone = x => JSON.parse(JSON.stringify(x));
  const nextId = t => (D.seq[t] = (D.seq[t] || 0) + 1);
  function insert(t, row) { if (AUTO_ID.includes(t)) row = {id: nextId(t), ...row}; T(t).push(row); changed = true; return row; }
  function remove(t, pred) { const a = T(t), n = a.length; D.tables[t] = a.filter(r => !pred(r)); if (D.tables[t].length !== n) changed = true; return n - D.tables[t].length; }
  function update(row, vals) { Object.assign(row, vals); changed = true; }
  const get = (t, id) => T(t).find(r => r.id === int(id)) || null;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const dateValide = s => { if (typeof s !== 'string' || !DATE_RE.test(s)) return false; const d = new Date(s + 'T12:00:00Z'); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };

  /** Normalise les types (nombres) et calcule les compteurs d'identifiants. */
  function normaliser(d) {
    if (!d || typeof d !== 'object' || !d.tables) throw new Error('Fichier de données invalide (clé « tables » absente).');
    d.format = 'GILDAS'; d.version = d.version || 1; d.seq = d.seq || {}; d.reglages = (d.reglages && typeof d.reglages === 'object' && !Array.isArray(d.reglages)) ? d.reglages : {};
    for (const t of TABLES) {
      d.tables[t] = Array.isArray(d.tables[t]) ? d.tables[t] : [];
      const nc = NUM[t] || [];
      for (const r of d.tables[t]) for (const c of nc) if (r[c] !== null && r[c] !== undefined && r[c] !== '') { const n = Number(r[c]); r[c] = Number.isFinite(n) ? n : null; } else if (r[c] === '') r[c] = null;
      if (AUTO_ID.includes(t)) d.seq[t] = d.tables[t].reduce((m, r) => Math.max(m, r.id || 0), d.seq[t] || 0);   // (boucle : pas de limite de taille, contrairement à Math.max(...tableau))
    }
    return d;
  }

  /** Mise à niveau des données (v6 -> v6.2) : professions, colonnes nouvelles, modèle propre à chaque bilan. Retourne true si quelque chose a changé. */
  function migrer() {
    changed = false;
    if (!T('profession').length) { for (const [libelle, titre_bilan, rpps, adeli, num_autre_libelle, ordre] of PROFESSIONS) insert('profession', {libelle, titre_bilan, rpps, adeli, num_autre_libelle, ordre, actif: 1}); }
    if ((D.version || 1) < 2) {
      const kin = T('profession').find(p => p.libelle === 'Kinésithérapeute');
      for (const k of T('kine')) { if (!('profession_id' in k) || k.profession_id === null) k.profession_id = kin ? kin.id : null; if (!('num_autre' in k)) k.num_autre = null; }
      for (const m of T('modele')) { if (!('prive' in m)) m.prive = 0; if (!('source_id' in m)) m.source_id = null; }
      for (const t of ['paragraphe', 'item']) for (const r of T(t)) if (!('racine_id' in r)) r.racine_id = null;
      D.version = 2; changed = true;
    }
    if ((D.version || 1) < 3) {   // v6.4 : bilans identiques à leur modèle commun -> rattachés à lui (copie seulement quand la structure diverge)
      const ch = changed, r = migrerPartage();
      if (r >= 0) { D.version = 3; changed = true; } else changed = ch;
    }
    purgerModelesPrives();   // copies sans bilan (ex. export « modèles seuls » d'une base MySQL)
    for (const f of T('formulaire')) if (!f.cle && get('modele', f.modele_id)?.role === 'formulaire') ensureCle(f);   // v6.3 : clés manquantes créées ici, plus lors d'une simple recherche
    const c = changed; changed = false; return c;
  }

  /* ------------------------------------------------------------------ modèle propre à chaque bilan (copie privée, racine_id = élément d'origine) */
  function copierModele(srcId, o) {
    const m = get('modele', srcId) || fail('Modèle introuvable', 404), t = now(), racine = !!o.garder_racine;
    const nm = insert('modele', {ext_id: null, code: null, role: m.role, nom: o.nom ?? m.nom, bilateral: m.bilateral, description: m.description, actif: 1,
      prive: o.prive ? 1 : 0, figee: o.figee ? 1 : 0, source_id: o.source_id ?? null, created_at: t, updated_at: t}).id;
    const map = {id: nm, P: {}, I: {}, O: {}, Q: {}, S: {}};
    for (const p of T('paragraphe').filter(p => p.modele_id === m.id).sort((a, b) => cmpNum(a.niveau, b.niveau) || byOrdreId(a, b)))
      map.P[p.id] = insert('paragraphe', {ext_id: null, modele_id: nm, parent_id: p.parent_id ? map.P[p.parent_id] : null, niveau: p.niveau, ordre: p.ordre, titre: p.titre, racine_id: racine ? (p.racine_id ?? p.id) : null}).id;
    const items = modeleItems(m.id).sort(byOrdreId);
    for (const i of items) map.I[i.id] = insert('item', {ext_id: null, paragraphe_id: map.P[i.paragraphe_id], ordre: i.ordre, libelle: i.libelle, tags: i.tags, type_code: i.type_code,
      bilateral: i.bilateral, masque_express: i.masque_express, auto_eval: i.auto_eval, obligatoire: i.obligatoire, racine_id: racine ? (i.racine_id ?? i.id) : null}).id;
    const ids = new Set(items.map(i => i.id));
    for (const p of T('item_parametre').filter(p => ids.has(p.item_id)).sort((a, b) => a.item_id - b.item_id)) insert('item_parametre', {...p, item_id: map.I[p.item_id]});
    for (const x of T('item_option').filter(x => ids.has(x.item_id)).sort(byOrdreId)) map.O[x.id] = insert('item_option', {ext_id: null, item_id: map.I[x.item_id], ordre: x.ordre, libelle: x.libelle, defaut: x.defaut}).id;
    for (const q of T('score_question').filter(q => ids.has(q.item_id)).sort(byOrdreId)) map.Q[q.id] = insert('score_question', {ext_id: null, item_id: map.I[q.item_id], ordre: q.ordre, libelle: q.libelle}).id;
    for (const x of T('score_option').filter(x => x.question_id in map.Q).sort(byOrdreId)) map.S[x.id] = insert('score_option', {ext_id: null, question_id: map.Q[x.question_id], ordre: x.ordre, libelle: x.libelle, points: x.points}).id;
    const mST = {};
    for (const x of T('score_sous_total').filter(x => ids.has(x.item_id)).sort(byOrdreId)) mST[x.id] = insert('score_sous_total', {item_id: map.I[x.item_id], ordre: x.ordre, libelle: x.libelle}).id;
    for (const x of T('score_sous_total_question').filter(x => x.sous_total_id in mST)) insert('score_sous_total_question', {sous_total_id: mST[x.sous_total_id], question_id: map.Q[x.question_id]});
    return map;
  }
  function copiePrivee(mid, o = {}) { const m = get('modele', mid) || fail('Modèle introuvable', 404); return copierModele(m.id, {prive: 1, source_id: m.prive ? m.source_id : m.id, garder_racine: true, ...o}); }
  function copierReponses(fromF, toF, map) {
    let n = 0;
    for (const r of T('reponse').filter(r => r.formulaire_id === fromF).sort((a, b) => a.id - b.id)) {
      if (!(r.item_id in map.I)) continue;
      const nr = insert('reponse', {formulaire_id: toF, item_id: map.I[r.item_id], cote: r.cote, mode: r.mode, valeur_texte: r.valeur_texte, valeur_num: r.valeur_num, valeur_date: r.valeur_date}); n++;
      for (const x of T('reponse_option').filter(x => x.reponse_id === r.id).sort((a, b) => a.option_id - b.option_id)) if (x.option_id in map.O) insert('reponse_option', {reponse_id: nr.id, option_id: map.O[x.option_id]});
      for (const x of T('reponse_score').filter(x => x.reponse_id === r.id).sort((a, b) => a.score_option_id - b.score_option_id)) if (x.score_option_id in map.S) insert('reponse_score', {reponse_id: nr.id, score_option_id: map.S[x.score_option_id]});
    }
    for (const l of T('formulaire_lateralite').filter(l => l.formulaire_id === fromF)) if (l.paragraphe_id in map.P) insert('formulaire_lateralite', {formulaire_id: toF, paragraphe_id: map.P[l.paragraphe_id], choix: l.choix});
    for (const l of T('formulaire_image').filter(l => l.formulaire_id === fromF).sort((a, b) => a.ordre - b.ordre || a.id - b.id)) if (l.paragraphe_id in map.P) insert('formulaire_image', {formulaire_id: toF, paragraphe_id: map.P[l.paragraphe_id], ordre: l.ordre, fichier: l.fichier, legende: l.legende, largeur: l.largeur, hauteur: l.hauteur, octets: l.octets});   // le fichier photo est partagé (jamais supprimé tant qu'une ligne l'utilise)
    for (const l of T('formulaire_note').filter(l => l.formulaire_id === fromF)) if (l.paragraphe_id in map.P) insert('formulaire_note', {formulaire_id: toF, paragraphe_id: map.P[l.paragraphe_id], texte: l.texte});
    return n;
  }
  /** Rattache des bilans à une autre version de leur structure : identifiants traduits sur place (réponses, choix cochés, cotations, latéralités).
   *  map = {id, P, I, O, S} (ancien id -> nouvel id). Strict : une valeur sans correspondance annule toute l'action (jamais de valeur perdue en silence). */
  function reaffecter(fs, map) {
    const fids = new Set(fs.map(f => f.id)), rs = T('reponse').filter(r => fids.has(r.formulaire_id)), rids = new Set(rs.map(r => r.id));
    const need = (tab, k, nom, id) => { if (!(id in tab)) fail(`Réaffectation impossible : ${nom} n° ${id} sans correspondance`, 500); return tab[id]; };
    for (const r of rs) r.item_id = need(map.I, 'I', 'item', r.item_id);
    for (const x of T('reponse_option')) if (rids.has(x.reponse_id)) x.option_id = need(map.O, 'O', 'choix', x.option_id);
    for (const x of T('reponse_score')) if (rids.has(x.reponse_id)) x.score_option_id = need(map.S, 'S', 'cotation', x.score_option_id);
    for (const l of T('formulaire_lateralite')) if (fids.has(l.formulaire_id) && l.paragraphe_id in map.P) l.paragraphe_id = map.P[l.paragraphe_id];
    for (const l of T('formulaire_note')) if (fids.has(l.formulaire_id) && l.paragraphe_id in map.P) l.paragraphe_id = map.P[l.paragraphe_id];
    for (const l of T('formulaire_image')) if (fids.has(l.formulaire_id) && l.paragraphe_id in map.P) l.paragraphe_id = map.P[l.paragraphe_id];
    for (const f of fs) update(f, {modele_id: map.id});
  }
  /** v6.4 : AVANT toute modification d'un modèle commun, les bilans qui l'utilisent sont figés sur une copie de la structure actuelle
   *  (une seule copie pour tous, valeurs reportées à l'identique). Les anciens bilans gardent ainsi leurs items et leurs valeurs, quoi qu'il arrive au modèle. */
  function figerModele(mid) {
    const fs = T('formulaire').filter(f => f.modele_id === mid); if (!fs.length) return;
    reaffecter(fs, copiePrivee(mid, {figee: 1}));
  }
  /** À appeler avant toute modification de la structure d'un modèle (ou d'une copie). */
  function pourEdition(mid) {
    const m = get('modele', mid); if (!m) return;
    if (m.figee) fail("Cette version de la structure est partagée par plusieurs bilans et ne se modifie pas directement : ouvrez un bilan et utilisez le bouton « Structure ».", 409);
    if (!m.prive && m.role === 'formulaire') figerModele(mid);
  }
  const modeleDePar = pid => get('paragraphe', pid)?.modele_id ?? null, modeleDeItem = iid => modeleDePar(get('item', iid)?.paragraphe_id);
  /** v6.5 : un AJOUT (chapitre, groupe, item, test importé) dans le modèle commun est reporté dans tous les bilans déjà faits (versions figées et structures propres issues de ce modèle).
   *  Sans risque : un item non rempli n'a aucune valeur enregistrée. Les retraits et modifications, eux, passent toujours par la copie sur écriture (les anciens bilans gardent leurs valeurs). */
  const estCommun = mid => { const m = get('modele', mid); return !!m && !m.prive && m.role === 'formulaire'; };
  const modelesDerives = mid => T('modele').filter(m => m.source_id === mid && m.prive).map(m => m.id);
  const parallele = (dm, origId) => {   // rubrique équivalente dans une copie : par origine (racine_id), à défaut par titre et niveau (copies anciennes sans origine)
    const exact = T('paragraphe').find(p => p.modele_id === dm && p.racine_id === origId); if (exact) return exact;
    const o = get('paragraphe', origId); if (!o) return null; const nm = x => String(x ?? '').trim().toLowerCase();
    return T('paragraphe').find(p => p.modele_id === dm && p.racine_id == null && p.niveau === o.niveau && nm(p.titre) === nm(o.titre)) || null;
  };
  const partage = m => !m.prive || !!m.figee;   // structure commune à plusieurs bilans (modèle commun ou version figée)

  /** Empreinte complète d'un formulaire, indépendante des identifiants : structure, valeurs, choix cochés, cotations, latéralités. */
  function aplatir(mid) {
    const m = get('modele', mid), ps = T('paragraphe').filter(p => p.modele_id === mid), pids = new Set(ps.map(p => p.id));
    const items = T('item').filter(i => pids.has(i.paragraphe_id)), iids = new Set(items.map(i => i.id));
    const grp = (rows, key) => { const g = new Map(); for (const r of rows) { if (!g.has(r[key])) g.set(r[key], []); g.get(r[key]).push(r); } for (const a of g.values()) a.sort(byOrdreId); return g; };
    const par = new Map(T('item_parametre').filter(p => iids.has(p.item_id)).map(p => [p.item_id, p]));
    const optsAll = T('item_option').filter(o => iids.has(o.item_id)), opts = grp(optsAll, 'item_id');
    const qsAll = T('score_question').filter(q => iids.has(q.item_id)), qs = grp(qsAll, 'item_id'), qids = new Set(qsAll.map(q => q.id));
    const sosAll = T('score_option').filter(o => qids.has(o.question_id)), sos = grp(sosAll, 'question_id');
    const sts = grp(T('score_sous_total').filter(x => iids.has(x.item_id)), 'item_id');
    const stq = new Map(); for (const x of T('score_sous_total_question')) { if (!stq.has(x.sous_total_id)) stq.set(x.sous_total_id, []); stq.get(x.sous_total_id).push(x.question_id); }
    const byPar = grp(items, 'paragraphe_id'), kids = grp(ps.filter(p => p.parent_id), 'parent_id');
    const nn = v => v === undefined ? null : v;
    const out = {sig: [['M', m.nom, m.bilateral ?? 0, nn(m.description), m.role]], P: [], I: [], O: [], Q: [], S: []};
    const doItems = pid => { for (const i of byPar.get(pid) || []) {
      out.I.push(i); out.sig.push(['I', i.libelle, nn(i.tags), i.type_code, i.bilateral, i.masque_express, i.auto_eval, nn(i.obligatoire)]);
      const p = par.get(i.id); out.sig.push(['P', p ? PARAM_COLS.map(c => nn(p[c])) : null]);
      for (const o of opts.get(i.id) || []) { out.O.push(o); out.sig.push(['O', o.libelle, nn(o.defaut)]); }
      const qpos = new Map();
      for (const q of qs.get(i.id) || []) { qpos.set(q.id, qpos.size); out.Q.push(q); out.sig.push(['Q', q.libelle]);
        for (const o of sos.get(q.id) || []) { out.S.push(o); out.sig.push(['S', o.libelle, nn(o.points)]); } }
      for (const x of sts.get(i.id) || []) out.sig.push(['T', x.libelle, (stq.get(x.id) || []).map(q => qpos.get(q)).sort()]);
    } };
    for (const c of ps.filter(p => !p.parent_id).sort(byOrdreId)) { out.P.push(c); out.sig.push(['C', c.niveau, c.titre]); doItems(c.id);
      for (const g of kids.get(c.id) || []) { out.P.push(g); out.sig.push(['G', g.niveau, g.titre]); doItems(g.id); } }
    // éléments non rattachés à l'arbre (données anormales) : la structure n'est alors jamais déclarée identique
    if (out.P.length !== ps.length || out.I.length !== items.length || out.O.length !== optsAll.length || out.Q.length !== qsAll.length || out.S.length !== sosAll.length) out.sig.push(['!', 'éléments orphelins', mid]);
    return out;
  }
  const carte = (a, b, id) => { const m = {id, P: {}, I: {}, O: {}, Q: {}, S: {}}; for (const k of ['P', 'I', 'O', 'Q', 'S']) a[k].forEach((r, n) => { m[k][r.id] = b[k][n].id; }); return m; };
  function empreinteBilan(f) {
    const a = aplatir(f.modele_id), ix = {I: new Map(), O: new Map(), S: new Map(), P: new Map()}, nn = v => v === undefined ? null : v;
    for (const k of ['I', 'O', 'S', 'P']) a[k].forEach((r, n) => ix[k].set(r.id, n));
    const rs = T('reponse').filter(r => r.formulaire_id === f.id), rids = new Set(rs.map(r => r.id)), ro = new Map(), rsc = new Map();
    for (const x of T('reponse_option')) if (rids.has(x.reponse_id)) { if (!ro.has(x.reponse_id)) ro.set(x.reponse_id, []); ro.get(x.reponse_id).push(ix.O.get(x.option_id) ?? '?' + x.option_id); }
    for (const x of T('reponse_score')) if (rids.has(x.reponse_id)) { if (!rsc.has(x.reponse_id)) rsc.set(x.reponse_id, []); rsc.get(x.reponse_id).push(ix.S.get(x.score_option_id) ?? '?' + x.score_option_id); }
    const R = rs.map(r => JSON.stringify([ix.I.get(r.item_id) ?? '?' + r.item_id, r.cote, r.mode, nn(r.valeur_texte), nn(r.valeur_num), nn(r.valeur_date), (ro.get(r.id) || []).slice().sort(), (rsc.get(r.id) || []).slice().sort()])).sort();
    const L = T('formulaire_lateralite').filter(l => l.formulaire_id === f.id).map(l => JSON.stringify([ix.P.get(l.paragraphe_id) ?? '?' + l.paragraphe_id, l.choix])).sort();
    const N = T('formulaire_note').filter(l => l.formulaire_id === f.id).map(l => JSON.stringify([ix.P.get(l.paragraphe_id) ?? '?' + l.paragraphe_id, l.texte])).sort();
    const IM = T('formulaire_image').filter(l => l.formulaire_id === f.id).map(l => JSON.stringify([ix.P.get(l.paragraphe_id) ?? '?' + l.paragraphe_id, l.ordre, l.fichier, l.legende])).sort();
    return JSON.stringify([f.patient_id, nn(f.kine_id), f.date_saisie, nn(f.titre), f.type_bilan, f.statut, nn(f.cle), nn(f.taux_remplissage), nn(f.created_at), nn(f.updated_at), f.rev || 0, a.sig, R, L, N, IM]);
  }
  /** Migration v3 : chaque bilan dont la copie de structure est STRICTEMENT identique à son modèle commun est rattaché à ce modèle (la copie, devenue inutile, est supprimée).
   *  Les autres gardent leur copie. Tout est vérifié bilan par bilan (empreinte avant / après) ; au moindre écart, la migration est annulée en bloc.
   *  Retourne le nombre de bilans rattachés, ou -1 si la migration a été annulée. */
  function migrerPartage() {
    const cands = T('formulaire').filter(f => { const m = get('modele', f.modele_id); return m && m.role === 'formulaire' && m.prive && !m.figee && m.source_id != null; });
    if (!cands.length) return 0;
    const sauve = JSON.stringify(D), avant = new Map(T('formulaire').map(f => [f.id, empreinteBilan(f)]));
    const compte = () => JSON.stringify(['patient', 'kine', 'formulaire', 'reponse', 'reponse_option', 'reponse_score', 'formulaire_lateralite', 'formulaire_note', 'formulaire_image'].map(t => T(t).length));
    const c0 = compte(), pat0 = JSON.stringify(T('patient')), kin0 = JSON.stringify(T('kine'));
    let ok = 0, gardes = 0;
    try {
      for (const f of cands) {
        const m = get('modele', f.modele_id), src = get('modele', m.source_id);
        if (!src || src.prive || src.role !== 'formulaire') { gardes++; continue; }
        const a = aplatir(m.id), b = aplatir(src.id);
        if (JSON.stringify(a.sig) !== JSON.stringify(b.sig)) { gardes++; continue; }   // structure modifiée pour ce bilan, ou modèle commun modifié depuis : copie conservée
        reaffecter([f], carte(a, b, src.id)); ok++;
      }
      purgerModelesPrives();
      for (const f of T('formulaire')) if (empreinteBilan(f) !== avant.get(f.id)) throw new Error(`le contenu du formulaire n° ${f.id} aurait changé`);
      if (compte() !== c0) throw new Error("le nombre de patients, de bilans ou de valeurs aurait changé");
      if (JSON.stringify(T('patient')) !== pat0 || JSON.stringify(T('kine')) !== kin0) throw new Error('des fiches patient ou praticien auraient changé');
      LOG('info', `Migration v3 : ${ok} bilan(s) rattaché(s) à leur modèle commun, ${gardes} conservé(s) avec leur structure propre ; tous les dossiers vérifiés identiques`);
      return ok;
    } catch (e) {
      D = JSON.parse(sauve);
      LOG('erreur', `Migration v3 ANNULÉE (${e.message}) : aucune donnée modifiée, l'ancien fonctionnement est conservé`);
      return -1;
    }
  }
  function delModeles(ids) { if (!ids.size) return; delParagraphes(new Set(T('paragraphe').filter(p => ids.has(p.modele_id)).map(p => p.id))); remove('modele_profession', x => ids.has(x.modele_id)); remove('modele', m => ids.has(m.id)); }
  function purgerModelesPrives() { const used = new Set(T('formulaire').map(f => f.modele_id)); delModeles(new Set(T('modele').filter(m => m.prive && !used.has(m.id)).map(m => m.id))); }

  /* ------------------------------------------------------------------ suppressions en cascade (ON DELETE CASCADE / SET NULL) */
  function delReponses(pred) {
    const ids = new Set(T('reponse').filter(pred).map(r => r.id)); if (!ids.size) return 0;
    remove('reponse_option', x => ids.has(x.reponse_id)); remove('reponse_score', x => ids.has(x.reponse_id));
    return remove('reponse', r => ids.has(r.id));
  }
  function delItemOptions(pred) { const ids = new Set(T('item_option').filter(pred).map(o => o.id)); if (!ids.size) return; remove('reponse_option', x => ids.has(x.option_id)); remove('item_option', o => ids.has(o.id)); }
  function delScoreOptions(pred) { const ids = new Set(T('score_option').filter(pred).map(o => o.id)); if (!ids.size) return; remove('reponse_score', x => ids.has(x.score_option_id)); remove('score_option', o => ids.has(o.id)); }
  function delQuestions(pred) {
    const ids = new Set(T('score_question').filter(pred).map(q => q.id)); if (!ids.size) return;
    delScoreOptions(o => ids.has(o.question_id)); remove('score_sous_total_question', x => ids.has(x.question_id)); remove('score_question', q => ids.has(q.id));
  }
  function delSousTotaux(pred) { const ids = new Set(T('score_sous_total').filter(pred).map(s => s.id)); if (!ids.size) return; remove('score_sous_total_question', x => ids.has(x.sous_total_id)); remove('score_sous_total', s => ids.has(s.id)); }
  /** v6.3 : après suppression de réponses possibles / cotations d'un item, retire les valeurs devenues vides et recalcule le total des scores. */
  function purgerReponsesVides(iid) {
    const it = get('item', iid); if (!it) return;
    if (it.type_code === 'choix') { const a = new Set(T('reponse_option').map(x => x.reponse_id)); delReponses(r => r.item_id === iid && !a.has(r.id)); }
    else if (it.type_code === 'score') {
      const a = new Set(T('reponse_score').map(x => x.reponse_id)); delReponses(r => r.item_id === iid && !a.has(r.id));
      const sd = scoreDef(iid), par = new Map(); for (const x of T('reponse_score')) (par.get(x.reponse_id) ?? par.set(x.reponse_id, []).get(x.reponse_id)).push(x.score_option_id);
      for (const r of T('reponse').filter(r => r.item_id === iid)) { const tot = totalScore(sd, par.get(r.id) || []); if (r.valeur_num !== tot) update(r, {valeur_num: tot}); }
    }
  }
  function delItems(ids) {
    if (!ids.size) return;
    delReponses(r => ids.has(r.item_id)); remove('item_parametre', p => ids.has(p.item_id)); delItemOptions(o => ids.has(o.item_id));
    delQuestions(q => ids.has(q.item_id)); delSousTotaux(s => ids.has(s.item_id)); remove('item', i => ids.has(i.id));
  }
  /** v6.5 : supprime des lignes de photos ; les fichiers ne sont effacés du dossier « image » qu'APRÈS l'enregistrement réussi du JSON, et seulement si plus aucune ligne ne les utilise. */
  const FICHIERS_A_VERIFIER = [];
  function retirerImages(pred) { const fichiers = T('formulaire_image').filter(pred).map(r => r.fichier); if (!fichiers.length) return; remove('formulaire_image', pred); FICHIERS_A_VERIFIER.push(...fichiers); }
  async function nettoyerFichiers() {
    const liste = [...new Set(FICHIERS_A_VERIFIER.splice(0))], utilises = new Set(T('formulaire_image').map(r => r.fichier));
    for (const nom of liste) { if (utilises.has(nom)) continue;
      try { if (MEMOIRE) IMGMEM.delete(nom); else if (DIR) await (await DIR.getDirectoryHandle(DOSSIER_IMG)).removeEntry(nom); } catch (e) { LOG('avertissement', `Photo ${nom} non effacée (${e.message}) : sans conséquence, le fichier est simplement orphelin`); } }
  }
  const IMGMEM = new Map(), URLS = new Map();   // photos en mémoire (tests) ; adresses temporaires d'affichage
  function delParagraphes(ids) {
    if (!ids.size) return;
    const enfants = new Set(T('paragraphe').filter(p => ids.has(p.parent_id)).map(p => p.id));
    if (enfants.size) delParagraphes(enfants);
    delItems(new Set(T('item').filter(i => ids.has(i.paragraphe_id)).map(i => i.id)));
    remove('formulaire_lateralite', l => ids.has(l.paragraphe_id)); remove('formulaire_note', l => ids.has(l.paragraphe_id)); retirerImages(l => ids.has(l.paragraphe_id)); remove('paragraphe', p => ids.has(p.id));
  }
  function delFormulaires(ids) { if (!ids.size) return; delReponses(r => ids.has(r.formulaire_id)); remove('formulaire_lateralite', l => ids.has(l.formulaire_id)); remove('formulaire_note', l => ids.has(l.formulaire_id)); retirerImages(l => ids.has(l.formulaire_id)); remove('formulaire', f => ids.has(f.id)); }

  /* ------------------------------------------------------------------ requêtes équivalentes à api.php */
  const modeleItems = mid => { const ps = new Set(T('paragraphe').filter(p => p.modele_id === mid).map(p => p.id)); return T('item').filter(i => ps.has(i.paragraphe_id)); };
  function modeleTree(id) {
    const m0 = get('modele', id) || fail('Modèle introuvable', 404); const m = {...m0};
    m.paragraphes = T('paragraphe').filter(p => p.modele_id === m0.id).sort((a, b) => cmpNum(a.niveau, b.niveau) || byOrdreId(a, b)).map(p => ({...p}));
    const types = Object.fromEntries(T('type_item').map(t => [t.code, t.libelle]));
    m.items = modeleItems(m0.id).sort(byOrdreId).map(i => ({...i, type_libelle: types[i.type_code] ?? null})).filter(i => i.type_libelle !== null);
    const ids = new Set(m.items.map(i => i.id));
    m.parametres = T('item_parametre').filter(p => ids.has(p.item_id)).sort((a, b) => a.item_id - b.item_id).map(p => ({...p}));
    m.options = T('item_option').filter(o => ids.has(o.item_id)).sort(byOrdreId).map(o => ({...o}));
    m.questions = T('score_question').filter(q => ids.has(q.item_id)).sort(byOrdreId).map(q => ({...q}));
    const qids = new Set(m.questions.map(q => q.id));
    m.score_options = T('score_option').filter(o => qids.has(o.question_id)).sort(byOrdreId).map(o => ({...o}));
    m.sous_totaux = T('score_sous_total').filter(s => ids.has(s.item_id)).sort(byOrdreId).map(s => ({...s}));
    const sids = new Set(m.sous_totaux.map(s => s.id));
    m.sous_totaux_q = T('score_sous_total_question').filter(x => sids.has(x.sous_total_id)).map(x => ({...x}));
    return m;
  }
  function moveSibling(table, parentCol, id, dir) {
    const row = get(table, id) || fail('Introuvable', 404);
    const sib = T(table).filter(r => (r[parentCol] ?? null) === (row[parentCol] ?? null) && (table !== 'paragraphe' || r.modele_id === row.modele_id)).sort(byOrdreId);
    const k = sib.indexOf(row), j = k + int(dir);
    if (k < 0 || j < 0 || j >= sib.length) return;
    [sib[k], sib[j]] = [sib[j], sib[k]];
    sib.forEach((r, o) => { if (r.ordre !== o) update(r, {ordre: o}); });
  }
  const nextOrdre = rows => rows.length ? Math.max(...rows.map(r => r.ordre ?? 0)) + 1 : 0;
  /** Items réellement affichés d'un modèle : ceux dont le type existe (les autres sont masqués par modeleTree, donc exclus aussi du taux). */
  function itemsAffiches(mid) { const ok = new Set(T('type_item').map(t => t.code)); return modeleItems(mid).filter(i => ok.has(i.type_code)); }
  function tauxCalc(f) {
    const ids = new Set(itemsAffiches(f.modele_id).map(i => i.id)), nbItems = ids.size;
    const nbRemplis = new Set(T('reponse').filter(r => r.formulaire_id === f.id && ids.has(r.item_id)).map(r => r.item_id)).size;
    return nbItems ? Math.round(1000 * nbRemplis / nbItems) / 10 : null;   // ROUND(100 * x / NULLIF(n,0), 1)
  }
  function makeCle(f) {
    const l = (s, n) => { s = String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z]/g, '').toUpperCase(); return s.slice(0, n).padEnd(n, 'X'); };
    const d = String(f.date_saisie).slice(2, 10).replace(/-/g, '');
    const c = ((f.id * 7919 + int(d)) % 1296).toString(36).toUpperCase().padStart(2, '0');
    return l(f.patient_nom ?? '', 3) + l(f.patient_prenom ?? '', 2) + '-' + d + '-' + String(f.id).padStart(4, '0') + '-' + c;
  }
  function ensureCle(row) {
    if (row.cle) return row.cle;
    const p = get('patient', row.patient_id) || {};
    update(row, {cle: makeCle({...row, patient_nom: p.nom, patient_prenom: p.prenom})});
    return row.cle;
  }
  function contexteId(patientId) {
    const m = T('modele').filter(x => x.role === 'contexte' && x.actif === 1).sort((a, b) => a.id - b.id)[0]; if (!m) return null;
    const r = T('formulaire').filter(f => f.patient_id === int(patientId) && f.modele_id === m.id).sort((a, b) => a.id - b.id)[0];
    if (r) return r.id;
    const t = now();
    return insert('formulaire', {patient_id: int(patientId), modele_id: m.id, kine_id: null, date_saisie: curdate(), titre: 'Fiche contexte patient', cle: null,
      type_bilan: 'Autre', statut: 'brouillon', taux_remplissage: null, created_at: t, updated_at: t}).id;
  }
  function formData(id) {
    const f0 = get('formulaire', id) || fail('Formulaire introuvable', 404);
    const m = get('modele', f0.modele_id), p = get('patient', f0.patient_id); if (!m || !p) fail('Formulaire introuvable', 404);
    const k = f0.kine_id ? get('kine', f0.kine_id) : null;
    const f = {...f0, modele_role: m.role, patient_nom: p.nom, patient_prenom: p.prenom, date_naissance: p.date_naissance, sexe: p.sexe, num_secu: p.num_secu,
      kine_civilite: k?.civilite ?? null, kine_nom: k?.nom ?? null, kine_prenom: k?.prenom ?? null, kine_specialite: k?.specialite ?? null, kine_rpps: k?.rpps ?? null,
      kine_adeli: k?.adeli ?? null, kine_structure: k?.structure ?? null, kine_tel: k?.telephone ?? null, kine_mobile: k?.mobile ?? null, kine_email: k?.email ?? null,
      kine_adresse: k?.adresse ?? null, kine_complement: k?.complement ?? null, kine_cp: k?.code_postal ?? null, kine_ville: k?.ville ?? null};
    const pf = k?.profession_id ? get('profession', k.profession_id) : null;
    Object.assign(f, {kine_num_autre: k?.num_autre ?? null, kine_profession: pf?.libelle ?? null, kine_titre_bilan: pf?.titre_bilan ?? null, kine_aff_rpps: pf?.rpps ?? null,
      kine_aff_adeli: pf?.adeli ?? null, kine_num_autre_libelle: pf?.num_autre_libelle ?? null});
    f.modele = modeleTree(f0.modele_id);
    f.reponses = T('reponse').filter(r => r.formulaire_id === f0.id).map(r => ({...r}));
    const rids = new Set(f.reponses.map(r => r.id));
    f.reponse_options = T('reponse_option').filter(x => rids.has(x.reponse_id)).map(x => ({...x}));
    f.reponse_scores = T('reponse_score').filter(x => rids.has(x.reponse_id)).map(x => ({...x}));
    f.lateralite = T('formulaire_lateralite').filter(l => l.formulaire_id === f0.id).map(l => ({paragraphe_id: l.paragraphe_id, choix: l.choix}));
    f.images = T('formulaire_image').filter(l => l.formulaire_id === f0.id).sort((a, b) => a.ordre - b.ordre || a.id - b.id).map(l => ({...l}));
    f.notes = T('formulaire_note').filter(l => l.formulaire_id === f0.id).map(l => ({paragraphe_id: l.paragraphe_id, texte: l.texte}));
    return f;
  }
  function formFull(id) {
    const row = get('formulaire', id) || fail('Formulaire introuvable', 404);
    const m = get('modele', row.modele_id);
    if (m && m.role !== 'contexte') { ensureCle(row); const cid = contexteId(row.patient_id); const f = formData(id); f.contexte = cid ? formData(cid) : null; return f; }
    const f = formData(id); f.contexte = null; return f;
  }
  /** v6.5 : calcul d'un score, UNE seule implémentation (utilisée aussi par l'écran via GD.calculScore).
   *  def = {calcul, formule, qmax:{questionId: points max}, sous:[{libelle, questions:[questionId]}]} ; chosen = Map(questionId -> points | null).
   *  null = « non testé » (NT) ; question absente de chosen = non cotée.
   *  - calcul 'pourcentage' : par sous-total, % = points obtenus / points max des questions non NT (une question non cotée compte 0) ;
   *    total = moyenne des % des sous-totaux listés par la ligne « moyenne : A, B, C » de la formule (par défaut : tous) ; comme dans la grille EMFG d'origine, une rubrique non cotée compte 0 %, une rubrique entièrement NT est ignorée.
   *  - autre : somme des points (NT = 0), sous-totaux = sommes. */
  function calculScore(def, chosen) {
    const pts = v => Number(v) || 0, sous = def.sous || [];
    if (def.calcul !== 'pourcentage') {
      let total = 0; for (const v of chosen.values()) total += pts(v);
      return {mode: 'somme', total, rated: chosen.size, nt: 0, missing: 0, sous: sous.map(s => ({libelle: s.libelle, n: s.questions.length, sum: s.questions.reduce((a, q) => a + (chosen.has(q) ? pts(chosen.get(q)) : 0), 0)}))};
    }
    const res = sous.map(s => { let sum = 0, den = 0, rated = 0, nt = 0, missing = 0;
      for (const q of s.questions) { const mx = Number(def.qmax[q]) || 0;
        if (!chosen.has(q)) { missing++; den += mx; continue; }
        const v = chosen.get(q); if (v === null || v === undefined || v === '') { nt++; continue; }
        rated++; sum += pts(v); den += mx; }
      return {libelle: s.libelle, n: s.questions.length, sum, den, rated, nt, missing, pct: den > 0 ? sum / den * 100 : null}; });
    const m = /(?:^|\n)\s*moyenne\s*:\s*(.+)/i.exec(String(def.formule || ''));
    const toks = m ? m[1].split(/[,;]/).map(x => x.trim()).filter(Boolean) : null;
    const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const retenus = res.filter(r => r.pct !== null && (!toks || toks.some(t => new RegExp('^\\s*' + esc(t) + '(?![\\p{L}\\p{N}])', 'u').test(r.libelle))));
    const total = retenus.length ? retenus.reduce((a, r) => a + r.pct, 0) / retenus.length : null;
    return {mode: 'pourcentage', total, rated: res.reduce((a, r) => a + r.rated, 0), nt: res.reduce((a, r) => a + r.nt, 0), missing: res.reduce((a, r) => a + r.missing, 0), sous: res, retenus: retenus.length};
  }
  /** Définition de calcul d'un item score, et correspondance option -> question / points. */
  function scoreDef(iid) {
    const p = T('item_parametre').find(x => x.item_id === iid) || {}, qs = T('score_question').filter(q => q.item_id === iid).sort(byOrdreId), qids = new Set(qs.map(q => q.id));
    const qmax = {}, optQ = new Map();
    for (const o of T('score_option')) if (qids.has(o.question_id)) { qmax[o.question_id] = Math.max(qmax[o.question_id] ?? 0, Number(o.points) || 0); optQ.set(o.id, {q: o.question_id, pts: o.points ?? null}); }
    const sts = T('score_sous_total').filter(x => x.item_id === iid).sort(byOrdreId);
    const sous = sts.map(x => ({libelle: x.libelle, questions: T('score_sous_total_question').filter(y => y.sous_total_id === x.id).map(y => y.question_id)}));
    return {def: {calcul: p.calcul || 'auto', formule: p.formule || '', qmax, sous}, optQ};
  }
  /** Total d'un score pour une liste d'options choisies (ids de score_option). Arrondi à 0,01. */
  function totalScore(sd, optionIds) {
    const chosen = new Map(); for (const id of optionIds) { const o = sd.optQ.get(int(id)); if (o) chosen.set(o.q, o.pts); }
    const t = calculScore(sd.def, chosen).total; return t === null ? null : Math.round(t * 100) / 100;
  }
  /** v6.3 : contrôle des valeurs avant toute écriture (rien n'est enregistré si une valeur est refusée). */
  function validerReponses(fid, reponses) {
    const f = get('formulaire', fid), items = new Map(itemsAffiches(f.modele_id).map(i => [i.id, i])), err = [], vus = new Set();
    const params = new Map(T('item_parametre').filter(p => items.has(p.item_id)).map(p => [p.item_id, p]));
    const optIds = new Map(), scoIds = new Map();
    for (const o of T('item_option')) if (items.has(o.item_id)) (optIds.get(o.item_id) ?? optIds.set(o.item_id, new Set()).get(o.item_id)).add(o.id);
    const qItem = new Map(T('score_question').filter(q => items.has(q.item_id)).map(q => [q.id, q.item_id])), qOfOpt = new Map();
    for (const o of T('score_option')) if (qItem.has(o.question_id)) { qOfOpt.set(o.id, o.question_id); const i = qItem.get(o.question_id); (scoIds.get(i) ?? scoIds.set(i, new Set()).get(i)).add(o.id); }
    for (const r of reponses || []) {
      const it = items.get(int(r.item_id));
      if (!it) { err.push(`valeur pour un item qui n'existe plus dans ce bilan (n° ${r.item_id}) : rechargez la page`); continue; }
      const nom = `« ${it.libelle} »`, cle = `${it.id}|${r.cote ?? 'U'}|${r.mode ?? ''}`;
      if (vus.has(cle)) err.push(`${nom} : valeur en double`); vus.add(cle);
      const vn = nz(r.valeur_num ?? null);
      if (vn !== null) {
        const n = Number(String(vn).replace(',', '.'));
        if (!Number.isFinite(n)) err.push(`${nom} : « ${vn} » n'est pas un nombre`);
        else {
          const p = params.get(it.id) || {};
          const [lo, hi] = it.type_code === 'eva' ? [0, 10] : it.type_code === 'testing' ? [0, 5] : it.type_code === 'ouinon' ? [0, 1]
            : (it.type_code === 'regle' || it.type_code === 'angle') ? [p.valeur_min ?? null, p.valeur_max ?? null] : [null, null];
          if ((lo !== null && n < lo) || (hi !== null && n > hi)) err.push(`${nom} : ${n} est hors de la plage autorisée (${lo ?? '…'} à ${hi ?? '…'})`);
          if (it.type_code === 'ouinon' && n !== 0 && n !== 1) err.push(`${nom} : Oui/Non attend 0 ou 1`);
        }
      }
      const vd = nz(r.valeur_date ?? null);
      if (vd !== null && !dateValide(String(vd).slice(0, 10))) err.push(`${nom} : date « ${vd} » invalide`);
      if ((r.options || []).length) { const ok = optIds.get(it.id); if (it.type_code !== 'choix' || (r.options).some(o => !ok || !ok.has(int(o)))) err.push(`${nom} : réponse cochée inconnue`); }
      if ((r.scores || []).length) { const ok = scoIds.get(it.id); if (it.type_code !== 'score' || (r.scores).some(o => !ok || !ok.has(int(o)))) err.push(`${nom} : cotation inconnue`);
        else { const qv = r.scores.map(o => qOfOpt.get(int(o))); if (new Set(qv).size !== qv.length) err.push(`${nom} : deux réponses pour la même question`); } }
    }
    if (err.length) fail(`Valeurs refusées, rien n'a été enregistré :\n- ${err.slice(0, 6).join('\n- ')}${err.length > 6 ? `\n- … et ${err.length - 6} autre(s)` : ''}`, 422, {details: err});
  }
  function saveReponses(fid, reponses, lat, notes) {
    validerReponses(fid, reponses);
    const parms = new Set(T('paragraphe').filter(p => p.modele_id === get('formulaire', fid).modele_id).map(p => p.id));
    lat = (lat || []).filter(l => parms.has(int(l.paragraphe_id)));   // latéralités d'un paragraphe qui n'existe plus : ignorées
    delReponses(r => r.formulaire_id === fid); remove('formulaire_lateralite', l => l.formulaire_id === fid); remove('formulaire_note', l => l.formulaire_id === fid);
    let n = 0; const sdc = new Map(), itm = new Map(T('item').filter(i => i.type_code === 'score').map(i => [i.id, i]));
    for (const r of reponses || []) {
      if (itm.has(int(r.item_id)) && (r.scores || []).length) { const k = int(r.item_id); if (!sdc.has(k)) sdc.set(k, scoreDef(k)); r.valeur_num = totalScore(sdc.get(k), r.scores); }   // v6.5 : le total d'un score est toujours recalculé ici
      const cote = ['U', 'G', 'D'].includes(r.cote ?? 'U') ? (r.cote ?? 'U') : 'U';
      const vd = nz(r.valeur_date ?? null);
      const row = insert('reponse', {formulaire_id: fid, item_id: int(r.item_id), cote, mode: String(r.mode ?? ''), valeur_texte: nz(r.valeur_texte ?? null),
        valeur_num: numOrNull(r.valeur_num ?? null), valeur_date: vd === null ? null : String(vd).slice(0, 10)});
      for (const o of r.options || []) insert('reponse_option', {reponse_id: row.id, option_id: int(o)});
      for (const s of r.scores || []) insert('reponse_score', {reponse_id: row.id, score_option_id: int(s)});
      n++;
    }
    for (const l of lat || []) if (['G', 'D', 'B', 'N'].includes(l.choix ?? '')) insert('formulaire_lateralite', {formulaire_id: fid, paragraphe_id: int(l.paragraphe_id), choix: l.choix});
    for (const l of notes || []) { const texte = String(l.texte ?? '').replace(/\r\n/g, '\n').trim(); if (texte !== '' && parms.has(int(l.paragraphe_id))) insert('formulaire_note', {formulaire_id: fid, paragraphe_id: int(l.paragraphe_id), texte: texte.slice(0, 20000)}); }   // v6.5 : notes libres par rubrique
    const f = get('formulaire', fid); update(f, {taux_remplissage: tauxCalc(f), updated_at: now(), rev: (f.rev || 0) + 1});
    return n;
  }
  const isEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

  /* ------------------------------------------------------------------ actions (mêmes noms et réponses que api.php) */
  const A = {
    types: () => [...T('type_item')].sort((a, b) => cmpNum(a.ordre, b.ordre)),

    professions: () => T('profession').map(p => ({...p, nb_praticiens: T('kine').filter(k => k.profession_id === p.id).length})).sort((a, b) => cmpNum(a.ordre, b.ordre) || cmpStr(a.libelle, b.libelle)),
    profession_save(P, d) {
      const lib = String(d.libelle ?? '').trim(); if (lib === '') fail('Libellé de la profession obligatoire');
      if (T('profession').some(p => norm(p.libelle) === norm(lib) && p.id !== int(d.id ?? 0))) fail(`La profession « ${lib} » existe déjà`, 409);
      const v = {libelle: lib, titre_bilan: String(d.titre_bilan ?? '').trim() || 'Bilan', rpps: empty(d.rpps) ? 0 : 1, adeli: empty(d.adeli) ? 0 : 1,
        num_autre_libelle: nz(String(d.num_autre_libelle ?? '').trim()), ordre: int(d.ordre ?? 50), actif: ('actif' in d) ? (empty(d.actif) ? 0 : 1) : 1};
      if (!empty(d.id)) { const p = get('profession', d.id); if (p) update(p, v); return {id: int(d.id)}; }
      return {id: insert('profession', v).id};
    },
    profession_supprimer(P) {
      const id = int(P.id), n = T('kine').filter(k => k.profession_id === id).length;
      if (n > 0) fail('Impossible : ' + n + ' praticien(s) ont cette profession (décochez plutôt « Active »)', 409);
      remove('modele_profession', x => x.profession_id === id); remove('profession', p => p.id === id); return {ok: true};
    },

    kines(P) {
      const q = String(P.q ?? '').trim();
      const pid = int(P.profession_id ?? 0), pl = k => k.profession_id ? get('profession', k.profession_id)?.libelle ?? null : null;
      return T('kine').filter(k => (!empty(P.tous) || k.actif === 1) && (pid <= 0 || k.profession_id === pid) && (q === '' || like(concatWs(' ', k.nom, k.prenom, k.nom, k.ville, k.rpps, k.adeli, k.specialite, k.structure, k.email, k.num_autre, pl(k)), q)))
        .map(k => ({...k, profession_libelle: pl(k), nb_patients: T('patient').filter(p => p.kine_id === k.id).length,
          nb_formulaires: T('formulaire').filter(f => f.kine_id === k.id && get('modele', f.modele_id)?.role === 'formulaire').length}))
        .sort((a, b) => cmpStr(a.nom, b.nom) || cmpStr(a.prenom, b.prenom));
    },
    kine: P => { const k = get('kine', P.id) || fail('Praticien introuvable', 404); return {...k, profession_libelle: k.profession_id ? get('profession', k.profession_id)?.libelle ?? null : null}; },
    kine_save(P, d) {
      if (String(d.nom ?? '').trim() === '') fail('Nom obligatoire');
      for (const [c, re] of [['rpps', /^\d{11}$/], ['adeli', /^[0-9A-Za-z]{9}$/]])
        if (nz(d[c] ?? null) !== null && !re.test(String(d[c]).trim())) fail(c === 'rpps' ? 'RPPS : 11 chiffres' : 'ADELI : 9 caractères');
      if (nz(d.email ?? null) !== null && !isEmail(String(d.email).trim())) fail('E-mail invalide');
      if (!['', 'M.', 'Mme'].includes(d.civilite ?? '')) fail('Civilité invalide');
      const v = {}; for (const c of KINE_COLS) v[c] = typeof d[c] === 'string' ? nz(d[c].trim()) : nz(d[c] ?? null);
      v.nom = String(d.nom).trim().toLocaleUpperCase('fr');
      v.actif = ('actif' in d) ? (empty(d.actif) ? 0 : 1) : 1;
      if (v.initiales === null) v.initiales = (String(v.prenom ?? '').slice(0, 1) + v.nom.slice(0, 1)).toLocaleUpperCase('fr');
      v.profession_id = v.profession_id === null ? null : int(v.profession_id);
      if (v.profession_id !== null && !get('profession', v.profession_id)) fail('Profession inconnue');
      if (!empty(d.id)) { const k = get('kine', d.id); if (k) update(k, {...v, updated_at: now()}); return {id: int(d.id)}; }
      const t = now(); return {id: insert('kine', {...v, created_at: t, updated_at: t}).id};
    },
    kine_supprimer(P) {
      const id = int(P.id), np = T('patient').filter(p => p.kine_id === id), nf = T('formulaire').filter(f => f.kine_id === id);
      if (get('kine', id)) { np.forEach(p => update(p, {kine_id: null})); nf.forEach(f => update(f, {kine_id: null})); remove('kine', k => k.id === id); }
      return {ok: true, patients_detaches: np.length, formulaires_detaches: nf.length};
    },

    modeles: () => T('modele').filter(m => !m.prive).map(m => ({...m, nb_items: itemsAffiches(m.id).length, nb_paragraphes: T('paragraphe').filter(p => p.modele_id === m.id).length,
      nb_formulaires: T('formulaire').filter(f => f.modele_id === m.id || get('modele', f.modele_id)?.source_id === m.id).length,
      professions: T('modele_profession').filter(x => x.modele_id === m.id).map(x => x.profession_id).sort((a, b) => a - b)})).sort((a, b) => cmpStr(a.nom, b.nom)),
    modele(P) {
      const m = modeleTree(P.id);
      m.professions = T('modele_profession').filter(x => x.modele_id === m.id).map(x => x.profession_id).sort((a, b) => a - b);
      const f = m.prive ? T('formulaire').filter(f => f.modele_id === m.id).sort((a, b) => a.id - b.id)[0] : null, p = f ? get('patient', f.patient_id) : null;
      m.bilan = f && p ? {id: f.id, date_saisie: f.date_saisie, type_bilan: f.type_bilan, cle: f.cle, patient_id: p.id, patient_nom: p.nom, patient_prenom: p.prenom} : null;
      return m;
    },
    modele_save(P, d) {
      if (empty(d.nom)) fail('Nom du modèle obligatoire');
      const setProf = mid => { if (!Array.isArray(d.professions)) return; remove('modele_profession', x => x.modele_id === mid);
        for (const pf of [...new Set(d.professions.map(int))]) if (get('profession', pf)) insert('modele_profession', {modele_id: mid, profession_id: pf}); };
      if (!empty(d.id)) { const m = get('modele', d.id);
        if (m && (m.nom !== d.nom || (empty(d.bilateral) ? 0 : 1) !== (m.bilateral ? 1 : 0) || nz(d.description ?? null) !== nz(m.description ?? null))) pourEdition(m.id);   // nom / description affichés sur les bilans : figés avant
        if (m) update(m, {nom: d.nom, bilateral: empty(d.bilateral) ? 0 : 1, description: nz(d.description ?? null), actif: int(d.actif ?? 1), updated_at: now()}); setProf(int(d.id)); return {id: int(d.id)}; }
      const t = now();
      const id = insert('modele', {ext_id: null, code: null, role: 'formulaire', nom: d.nom, bilateral: empty(d.bilateral) ? 0 : 1, description: nz(d.description ?? null), actif: 1, prive: 0, source_id: null, created_at: t, updated_at: t}).id;
      setProf(id); return {id};
    },
    modele_dupliquer(P, d) {   // copie en nouveau modèle commun ; depuis la copie propre à un bilan : « enregistrer comme modèle commun »
      const src = get('modele', P.id) || fail('Modèle introuvable', 404);
      const map = copierModele(src.id, {nom: String(d?.nom ?? '').trim() || src.nom + ' (copie)', prive: 0});
      const from = src.prive ? src.source_id : src.id;
      for (const x of T('modele_profession').filter(x => x.modele_id === from).sort((a, b) => a.profession_id - b.profession_id)) insert('modele_profession', {modele_id: map.id, profession_id: x.profession_id});
      return {id: map.id};
    },
    modele_supprimer(P) {
      const id = int(P.id);
      // v6.3 : les bilans pointent vers leur copie propre (source_id = ce modèle) : on les compte aussi, sinon les copies perdraient leur origine
      const n = T('formulaire').filter(f => f.modele_id === id || get('modele', f.modele_id)?.source_id === id).length;
      if (n > 0) fail(`Impossible : ${n} bilan(s) utilisent ce modèle ou en sont issus. Décochez plutôt « Actif » : il ne sera plus proposé pour de nouveaux bilans.`, 409);
      delModeles(new Set([id]));
      return {ok: true};
    },

    paragraphe_save(P, d) {
      if (String(d.titre ?? '').trim() === '') fail('Titre obligatoire');
      const creation = empty(d.id), ajoutCommun = creation && !P._interne && estCommun(int(d.modele_id));
      if (!P._interne && !ajoutCommun) pourEdition(!empty(d.id) ? modeleDePar(d.id) : int(d.modele_id));   // un ajout dans le modèle commun ne fige pas les bilans : il y est reporté
      if (!empty(d.id)) { const p = get('paragraphe', d.id); if (p) update(p, {titre: String(d.titre).trim()}); return {id: int(d.id)}; }
      const parent = !empty(d.parent_id) ? int(d.parent_id) : null, mid = int(d.modele_id);
      const ordre = nextOrdre(T('paragraphe').filter(p => (p.parent_id ?? null) === parent && p.modele_id === mid));
      const nouveau = insert('paragraphe', {ext_id: null, modele_id: mid, parent_id: parent, niveau: parent ? 2 : 1, ordre, titre: String(d.titre).trim(), racine_id: P._racine ?? null});
      if (ajoutCommun) for (const dm of modelesDerives(mid)) {
        const pp = parent ? parallele(dm, parent) : null; if (parent && !pp) continue;   // le chapitre parent n'existe plus dans cette version : rien à ajouter
        A.paragraphe_save({_interne: 1, _racine: nouveau.id}, {modele_id: dm, parent_id: pp ? pp.id : null, titre: d.titre});
      }
      return {id: nouveau.id};
    },
    paragraphe_move(P) { pourEdition(modeleDePar(P.id)); moveSibling('paragraphe', 'parent_id', P.id, P.dir ?? 0); return {ok: true}; },
    paragraphe_supprimer(P) {
      pourEdition(modeleDePar(P.id));   // figé AVANT : les bilans existants gardent le chapitre et ses valeurs
      const id = int(P.id), ps = new Set(T('paragraphe').filter(p => p.id === id || p.parent_id === id).map(p => p.id));
      const its = new Set(T('item').filter(i => ps.has(i.paragraphe_id)).map(i => i.id)), n = T('reponse').filter(r => its.has(r.item_id)).length;
      if (n > 0 && empty(P.force)) fail(n + ' valeur(s) saisie(s) seraient supprimées', 409, {confirm: true});
      delParagraphes(new Set([id])); return {ok: true};
    },

    /** v6.5 : ajoute une photo (déjà réduite par l'écran en JPEG) à une rubrique d'un bilan. Le fichier va dans le dossier « image » ; le JSON ne garde que la légende et le nom du fichier. */
    async image_ajouter(P, d) {
      const fid = int(P.formulaire_id), pid = int(P.paragraphe_id), f = get('formulaire', fid) || fail('Bilan introuvable', 404);
      if (modeleDePar(pid) !== f.modele_id) fail('Rubrique inconnue pour ce bilan', 422);
      const file = d && d.file; if (!file || typeof file.arrayBuffer !== 'function') fail('Photo manquante');
      if (file.type !== 'image/jpeg') fail('La photo doit être un JPEG (réduit par le programme)');
      if (file.size > IMG_MAX_OCTETS) fail(`Photo trop lourde après réduction (${Math.round(file.size / 1000)} Ko)`, 422);
      if (T('formulaire_image').filter(r => r.formulaire_id === fid && r.paragraphe_id === pid).length >= IMG_MAX_PAR_RUBRIQUE) fail(`Maximum ${IMG_MAX_PAR_RUBRIQUE} photos par rubrique`, 422);
      if (!MEMOIRE && !DIR) fail("Dossier KinéKlic non ouvert : impossible d'enregistrer la photo");
      const buf = await file.arrayBuffer(), h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', buf))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 10);
      const nom = `f${fid}_r${pid}_${h}.jpg`, ex = T('formulaire_image').find(r => r.fichier === nom);
      if (!ex) {
        if (MEMOIRE) IMGMEM.set(nom, buf);
        else {
          const dir = await DIR.getDirectoryHandle(DOSSIER_IMG, {create: true}), w = await (await dir.getFileHandle(nom, {create: true})).createWritable(); await w.write(buf); await w.close();
          if ((await (await dir.getFileHandle(nom)).getFile()).size !== buf.byteLength) fail('La photo écrite sur le disque est incomplète : recommencez', 500);   // écriture vérifiée
        }
      }
      const ordre = nextOrdre(T('formulaire_image').filter(r => r.formulaire_id === fid && r.paragraphe_id === pid));
      const row = insert('formulaire_image', {formulaire_id: fid, paragraphe_id: pid, ordre, fichier: nom, legende: String(d.legende ?? '').trim().slice(0, 300),
        largeur: int(d.largeur) || null, hauteur: int(d.hauteur) || null, octets: buf.byteLength});
      return {...row};
    },
    async image_remplacer(P, d) {   // v6.5 : remplace le fichier d'une photo (rotation faite par l'écran) ; l'ancien fichier est effacé s'il n'est plus utilisé
      const r = get('formulaire_image', int(P.id)) || fail('Photo introuvable', 404), file = d && d.file;
      if (!file || file.type !== 'image/jpeg') fail('La photo doit être un JPEG'); if (file.size > IMG_MAX_OCTETS) fail('Photo trop lourde', 422);
      if (!MEMOIRE && !DIR) fail("Dossier KinéKlic non ouvert : impossible d'enregistrer la photo");
      const buf = await file.arrayBuffer(), h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', buf))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 10), nom = `f${r.formulaire_id}_r${r.paragraphe_id}_${h}.jpg`;
      if (!T('formulaire_image').some(x => x.fichier === nom)) {
        if (MEMOIRE) IMGMEM.set(nom, buf);
        else { const dir = await DIR.getDirectoryHandle(DOSSIER_IMG, {create: true}), w = await (await dir.getFileHandle(nom, {create: true})).createWritable(); await w.write(buf); await w.close();
          if ((await (await dir.getFileHandle(nom)).getFile()).size !== buf.byteLength) fail('La photo écrite sur le disque est incomplète : recommencez', 500); }
      }
      const ancien = r.fichier; update(r, {fichier: nom, largeur: int(d.largeur) || r.largeur, hauteur: int(d.hauteur) || r.hauteur, octets: buf.byteLength});
      if (ancien !== nom) FICHIERS_A_VERIFIER.push(ancien);   // supprimé après l'enregistrement réussi, seulement si plus aucune ligne ne l'utilise (les bilans dupliqués partagent leurs fichiers)
      return {...r};
    },
    /** v6.5 : réglages communs à tous les bilans, hors modèles (modifier une référence ne fige donc aucun ancien bilan). */
    reglages() { return {rom_ref: {...(D.reglages.rom_ref || {})}}; },
    /** Référence d'amplitude d'un mouvement (clé = libellé de l'item d'angle) : {lo, hi, note} ; lo = hi = null → « pas de référence » ; sans appel : valeur par défaut du programme. */
    rom_ref_save(P, d) {
      const lib = String(d.libelle ?? '').trim(); if (!lib || lib.length > 200) fail('Mouvement invalide');
      if (!T('item').some(i => i.libelle === lib && i.type_code === 'angle')) fail('Ce mouvement n\'est pas une mesure angulaire du modèle', 404);
      const nb = v => (v === null || v === undefined || v === '') ? null : Number(String(v).replace(',', '.')), lo = nb(d.lo), hi = nb(d.hi);
      if ((lo === null) !== (hi === null)) fail('Renseignez la valeur basse ET la valeur haute (ou aucune des deux pour « pas de référence »)', 422);
      if (lo !== null && (!Number.isFinite(lo) || !Number.isFinite(hi) || lo < -180 || hi > 360 || lo > hi)) fail('Valeurs de référence invalides : la valeur basse doit être inférieure ou égale à la haute (−180 à 360°)', 422);
      const note = String(d.note ?? '').trim().slice(0, 120);
      const o = D.reglages.rom_ref || (D.reglages.rom_ref = {}); o[lib] = lo === null ? null : note ? {lo, hi, note} : {lo, hi}; changed = true; return {libelle: lib, ...(o[lib] || {lo: null, hi: null})};
    },
    rom_ref_reset(P, d) {   // revient à la valeur par défaut du programme (un mouvement) ou à toutes (tout = true)
      const o = D.reglages.rom_ref || {}; if (d.tout) { if (Object.keys(o).length) { delete D.reglages.rom_ref; changed = true; } return {ok: true}; }
      const lib = String(d.libelle ?? ''); if (lib in o) { delete o[lib]; if (!Object.keys(o).length) delete D.reglages.rom_ref; changed = true; } return {ok: true};
    },
    image_legende(P, d) {
      const r = get('formulaire_image', int(P.id)) || fail('Photo introuvable', 404);
      update(r, {legende: String(d.legende ?? '').trim().slice(0, 300)}); return {ok: true};
    },
    image_deplacer(P) {
      const r = get('formulaire_image', int(P.id)) || fail('Photo introuvable', 404);
      const frat = T('formulaire_image').filter(x => x.formulaire_id === r.formulaire_id && x.paragraphe_id === r.paragraphe_id).sort((a, b) => a.ordre - b.ordre || a.id - b.id);
      const i = frat.indexOf(r), j = i + (int(P.dir) < 0 ? -1 : 1); if (j < 0 || j >= frat.length) return {ok: true};
      frat.splice(j, 0, frat.splice(i, 1)[0]); frat.forEach((x, k) => { if (x.ordre !== k) update(x, {ordre: k}); }); return {ok: true};
    },
    image_supprimer(P) {
      const id = int(P.id); if (!get('formulaire_image', id)) fail('Photo introuvable', 404);
      retirerImages(r => r.id === id); return {ok: true};
    },

    /** v6.5 : importe un groupe d'items prêt à l'emploi (ex. FLACC, EMFG) dans le modèle, sous un chapitre existant (retrouvé par son titre, créé sinon).
     *  d = {modele_id, groupe: {parent_titre, titre?, items: [{libelle, type_code, tags, bilateral, masque_express, parametre, options, questions, sous_totaux}]}}
     *  Sans `titre`, les items sont posés directement dans le chapitre. Rien n'est écrasé : un item de même nom déjà présent fait refuser l'import.
     *  Dans le modèle commun, le test est AUSSI ajouté à tous les bilans déjà faits (ils gardent toutes leurs valeurs ; les nouvelles cases sont simplement vides). */
    paragraphe_importer(P, d) {
      const mid = int(d.modele_id), g = d.groupe;
      if (!get('modele', mid)) fail('Modèle introuvable');
      if (!g || !Array.isArray(g.items) || !g.items.length || String(g.parent_titre ?? '').trim() === '') fail("Fichier d'import invalide (groupe, chapitre ou items manquants)");
      const norm = x => String(x ?? '').trim().toLowerCase();
      const existants = new Set(T('item').filter(i => get('paragraphe', i.paragraphe_id)?.modele_id === mid).map(i => norm(i.libelle)));
      const doublons = g.items.filter(i => existants.has(norm(i.libelle))).map(i => i.libelle);
      if (doublons.length) fail('Déjà présent dans ce modèle : ' + doublons.join(', '), 409);
      for (const it of g.items) { if (!T('type_item').some(t => t.code === it.type_code)) fail(`Type d'item invalide : ${it.libelle}`); if (String(it.libelle ?? '').trim() === '') fail('Item sans nom dans le fichier'); }
      if (!estCommun(mid)) pourEdition(mid);   // modèle commun : l'import est reporté dans les bilans déjà faits (aucune valeur touchée)
      const chap = T('paragraphe').filter(p => p.modele_id === mid && !p.parent_id && norm(p.titre) === norm(g.parent_titre))[0]
        ?? get('paragraphe', A.paragraphe_save({}, {modele_id: mid, titre: g.parent_titre}).id);
      let cible = chap;
      if (String(g.titre ?? '').trim() !== '') cible = get('paragraphe', A.paragraphe_save({}, {modele_id: mid, parent_id: chap.id, titre: g.titre}).id);
      let n = 0; for (const it of g.items) { A.item_save({}, {...it, id: undefined, paragraphe_id: cible.id}); n++; }
      return {ok: true, ajoutes: n, paragraphe_id: cible.id, chapitre: chap.titre};
    },

    item_save(P, d) {
      if (String(d.libelle ?? '').trim() === '') fail("Nom de l'item obligatoire");
      if (!T('type_item').some(t => t.code === (d.type_code ?? ''))) fail("Type d'item invalide");
      const ajoutCommun = empty(d.id) && !P._interne && estCommun(modeleDePar(d.paragraphe_id));
      if (!P._interne && !ajoutCommun) { pourEdition(!empty(d.id) ? modeleDeItem(d.id) : modeleDePar(d.paragraphe_id)); if (!empty(d.id) && modeleDePar(d.paragraphe_id) !== modeleDeItem(d.id)) pourEdition(modeleDePar(d.paragraphe_id)); }
      const v = {libelle: String(d.libelle).trim(), tags: nz(d.tags ?? null), type_code: d.type_code, bilateral: empty(d.bilateral) ? 0 : 1, masque_express: empty(d.masque_express) ? 0 : 1,
        auto_eval: empty(d.auto_eval) ? 0 : 1, obligatoire: empty(d.obligatoire) ? 0 : 1, paragraphe_id: int(d.paragraphe_id)};
      let iid;
      if (!empty(d.id)) {
        iid = int(d.id); const it = get('item', iid);
        if (it && it.type_code !== v.type_code) {   // v6.3 : changer de type rend les valeurs déjà saisies inutilisables : confirmation, puis suppression
          const n = T('reponse').filter(r => r.item_id === iid).length;
          if (n > 0 && empty(P.force)) fail(`Changer le type de cet item supprimerait ${n} valeur(s) déjà saisie(s) dans le bilan`, 409, {confirm: true});
          delReponses(r => r.item_id === iid);
        }
        if (it) update(it, v);
      }
      else iid = insert('item', {ext_id: null, ...v, ordre: nextOrdre(T('item').filter(i => i.paragraphe_id === v.paragraphe_id)), racine_id: P._racine ?? null}).id;
      // paramètres
      const p = d.parametre;
      if ((['regle', 'angle', 'score'].includes(d.type_code) || nz(p?.description ?? null) !== null) && p && typeof p === 'object') {   // v6.8 : une description est conservée pour tout type d'item (testing musculaire, texte…)
        const vals = {}; for (const c of PARAM_COLS) vals[c] = (NUM.item_parametre.includes(c) ? numOrNull(p[c] ?? null) : nz(p[c] ?? null));
        const ex = T('item_parametre').find(x => x.item_id === iid);
        if (ex) update(ex, vals); else insert('item_parametre', {item_id: iid, ...vals});
      } else remove('item_parametre', x => x.item_id === iid);
      // options (choix multiple) : mise à jour par id pour préserver les saisies existantes
      const keep = new Set();
      if (d.type_code === 'choix') (d.options || []).forEach((op, o) => {
        if (String(op.libelle ?? '').trim() === '') return;
        const ex = !empty(op.id) ? T('item_option').find(x => x.id === int(op.id) && x.item_id === iid) : null;
        if (!empty(op.id)) { if (ex) update(ex, {ordre: o, libelle: op.libelle, defaut: empty(op.defaut) ? 0 : 1}); keep.add(int(op.id)); }
        else keep.add(insert('item_option', {ext_id: null, item_id: iid, ordre: o, libelle: op.libelle, defaut: empty(op.defaut) ? 0 : 1}).id);
      });
      delItemOptions(o => o.item_id === iid && !keep.has(o.id));
      // questions / réponses de score
      const keepQ = new Set(), qIndex = {};
      if (d.type_code === 'score') (d.questions || []).forEach((qq, qo) => {
        let qid;
        if (!empty(qq.id)) { qid = int(qq.id); const ex = T('score_question').find(x => x.id === qid && x.item_id === iid); if (ex) update(ex, {ordre: qo + 1, libelle: qq.libelle}); }
        else qid = insert('score_question', {ext_id: null, item_id: iid, ordre: qo + 1, libelle: qq.libelle}).id;
        keepQ.add(qid); qIndex[qo] = qid; const keepS = new Set();
        (qq.options || []).forEach((op, so) => {
          const pts = (op.points !== undefined && op.points !== '' && op.points !== null) ? numOrNull(op.points) : null;
          if (!empty(op.id)) { const ex = T('score_option').find(x => x.id === int(op.id) && x.question_id === qid); if (ex) update(ex, {ordre: so, libelle: op.libelle, points: pts}); keepS.add(int(op.id)); }
          else keepS.add(insert('score_option', {ext_id: null, question_id: qid, ordre: so, libelle: op.libelle, points: pts}).id);
        });
        delScoreOptions(o => o.question_id === qid && !keepS.has(o.id));
      });
      delQuestions(q => q.item_id === iid && !keepQ.has(q.id));
      delSousTotaux(s => s.item_id === iid);
      if (d.type_code === 'score') (d.sous_totaux || []).forEach((st, so) => {
        if (String(st.libelle ?? '').trim() === '') return;
        const sid = insert('score_sous_total', {item_id: iid, ordre: so, libelle: st.libelle}).id;
        for (const qi of st.questions || []) { const q = qIndex[int(qi)];
          if (q !== undefined && !T('score_sous_total_question').some(x => x.sous_total_id === sid && x.question_id === q)) insert('score_sous_total_question', {sous_total_id: sid, question_id: q}); }
      });
      purgerReponsesVides(iid);
      if (ajoutCommun) for (const dm of modelesDerives(modeleDePar(v.paragraphe_id))) {   // report dans les bilans déjà faits (idempotent : un item de même nom déjà présent dans la rubrique n'est pas doublé)
        const pp = parallele(dm, v.paragraphe_id); if (!pp || T('item').some(i => i.paragraphe_id === pp.id && i.libelle === v.libelle)) continue;
        const sansId = o => ({...o, id: undefined});
        A.item_save({_interne: 1, _racine: iid}, {...d, id: undefined, paragraphe_id: pp.id, options: (d.options || []).map(sansId), questions: (d.questions || []).map(q => ({...q, id: undefined, options: (q.options || []).map(sansId)}))});
      }
      return {id: iid};
    },
    /** v6.5 : RATTRAPAGE. Ajoute aux bilans déjà faits les chapitres, groupes et items (ex. un test importé) créés dans le modèle commun APRÈS la création de leur structure.
     *  Strictement additif : rien n'est supprimé ni modifié, aucune valeur saisie n'est touchée (vérifié à la fin, sinon tout est annulé). Idempotent.
     *  Un élément que le bilan n'a plus parce qu'il a été retiré exprès (créé avant la copie du bilan) n'est jamais remis.
     *  P.simuler : renvoie seulement ce qui serait ajouté (erreur 200 portant `simulation`, les données sont restaurées). */
    modeles_rattraper(P) {
      const norm = x => String(x ?? '').trim().toLowerCase(), minId = rows => rows.length ? Math.min(...rows.map(r => r.id)) : Infinity;
      const valeurs = () => JSON.stringify([T('reponse'), T('reponse_option'), T('reponse_score'), T('formulaire_lateralite'), T('formulaire_note')]);
      const avant = valeurs(), res = {modeles: 0, bilans: 0, chapitres: 0, items: 0, noms: []}, touches = new Set();
      for (const cm of T('modele').filter(m => estCommun(m.id))) {
        const pars = T('paragraphe').filter(p => p.modele_id === cm.id).sort((a, b) => cmpNum(a.niveau, b.niveau) || byOrdreId(a, b));
        for (const dm of modelesDerives(cm.id)) {
          const mesP = T('paragraphe').filter(p => p.modele_id === dm), seuilP = minId(mesP), seuilI = minId(T('item').filter(i => mesP.some(p => p.id === i.paragraphe_id)));
          for (const p of pars) {
            let pp = parallele(dm, p.id);
            if (!pp) {
              if (!(p.id > seuilP)) continue;   // existait déjà quand le bilan a été copié, et n'y est plus : retiré exprès
              const par = p.parent_id ? parallele(dm, p.parent_id) : null; if (p.parent_id && !par) continue;
              pp = get('paragraphe', A.paragraphe_save({_interne: 1, _racine: p.id}, {modele_id: dm, parent_id: par ? par.id : null, titre: p.titre}).id); pp.ordre = p.ordre;
              res.chapitres++; touches.add(dm); res.noms.push(p.titre);
            }
            for (const i of T('item').filter(i => i.paragraphe_id === p.id).sort(byOrdreId)) {
              if (!(i.id > seuilI) || T('item').some(x => x.paragraphe_id === pp.id && norm(x.libelle) === norm(i.libelle))) continue;
              const ni = insert('item', {ext_id: null, paragraphe_id: pp.id, ordre: i.ordre, libelle: i.libelle, tags: i.tags, type_code: i.type_code, bilateral: i.bilateral,
                masque_express: i.masque_express, auto_eval: i.auto_eval, obligatoire: i.obligatoire, racine_id: i.racine_id ?? i.id}).id;
              for (const x of T('item_parametre').filter(x => x.item_id === i.id)) insert('item_parametre', {...x, item_id: ni});
              for (const x of T('item_option').filter(x => x.item_id === i.id).sort(byOrdreId)) insert('item_option', {ext_id: null, item_id: ni, ordre: x.ordre, libelle: x.libelle, defaut: x.defaut});
              const mQ = {}, mST = {};
              for (const q of T('score_question').filter(q => q.item_id === i.id).sort(byOrdreId)) {
                mQ[q.id] = insert('score_question', {ext_id: null, item_id: ni, ordre: q.ordre, libelle: q.libelle}).id;
                for (const x of T('score_option').filter(x => x.question_id === q.id).sort(byOrdreId)) insert('score_option', {ext_id: null, question_id: mQ[q.id], ordre: x.ordre, libelle: x.libelle, points: x.points});
              }
              for (const x of T('score_sous_total').filter(x => x.item_id === i.id).sort(byOrdreId)) {
                mST[x.id] = insert('score_sous_total', {item_id: ni, ordre: x.ordre, libelle: x.libelle}).id;
                for (const l of T('score_sous_total_question').filter(l => l.sous_total_id === x.id && l.question_id in mQ)) insert('score_sous_total_question', {sous_total_id: mST[x.id], question_id: mQ[l.question_id]});
              }
              res.items++; touches.add(dm); if (!res.noms.includes(i.libelle)) res.noms.push(i.libelle);
            }
          }
        }
      }
      if (valeurs() !== avant) fail("Rattrapage annulé : une valeur saisie aurait été touchée (rien n'a été modifié)", 500);
      res.modeles = touches.size; res.bilans = T('formulaire').filter(f => touches.has(f.modele_id)).length; res.noms = res.noms.slice(0, 40);
      if (!empty(P.simuler)) fail('Simulation', 200, {simulation: res});
      return res;
    },
    /** Diagnostic (lecture seule) : pour chaque modèle de bilan, combien de bilans l'utilisent et combien possèdent chacun des tests importés (FLACC, EMFG). */
    modeles_diagnostic() {
      const TESTS = [['FLACC', /flacc/i], ['EMFG', /emfg|gmfm/i]];
      const aTest = (mid, re) => T('item').some(i => re.test(i.libelle) && modeleDePar(i.paragraphe_id) === mid);
      return T('modele').filter(m => estCommun(m.id)).map(m => {
        const ids = new Set([m.id, ...modelesDerives(m.id)]), bil = T('formulaire').filter(f => ids.has(f.modele_id));
        return {modele: m.nom, actif: !!Number(m.actif), bilans: bil.length, tests: TESTS.map(([nom, re]) => ({nom, dansModele: aTest(m.id, re), bilansAvec: bil.filter(f => aTest(f.modele_id, re)).length}))};
      }).filter(r => r.bilans > 0 || r.tests.some(t => t.dansModele));
    },
    item_move(P) { pourEdition(modeleDeItem(P.id)); moveSibling('item', 'paragraphe_id', P.id, P.dir ?? 0); return {ok: true}; },
    item_supprimer(P) {
      pourEdition(modeleDeItem(P.id));   // figé AVANT : les bilans existants gardent l'item et ses valeurs
      const id = int(P.id), n = T('reponse').filter(r => r.item_id === id).length;
      if (n > 0 && empty(P.force)) fail(n + ' valeur(s) saisie(s) seraient supprimées', 409, {confirm: true});
      delItems(new Set([id])); return {ok: true};
    },
    async item_image(P, d) {   // remplace l'envoi de fichier de api.php : l'image est écrite dans img/items du dossier KinéKlic
      const iid = int(P.id); if (!get('item', iid)) fail('Item introuvable', 404);
      pourEdition(modeleDeItem(iid));
      const file = d && d.file; if (!file) fail('Fichier manquant');
      const ext = {'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg'}[file.type] || (/\.svg$/i.test(file.name) ? 'svg' : null);
      if (!ext) fail('Format image non reconnu (png, jpg, webp, gif, svg)');
      if (!DIR) fail("Dossier KinéKlic non ouvert : impossible d'enregistrer l'image");
      const buf = await file.arrayBuffer();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', buf))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 8);
      const name = `item_${iid}_${h}.${ext}`;
      const dItems = await (await DIR.getDirectoryHandle('img', {create: true})).getDirectoryHandle('items', {create: true});
      const w = await (await dItems.getFileHandle(name, {create: true})).createWritable(); await w.write(buf); await w.close();
      const ex = T('item_parametre').find(x => x.item_id === iid);
      if (ex) update(ex, {image_uri: 'img/items/' + name});
      else insert('item_parametre', {item_id: iid, ...Object.fromEntries(PARAM_COLS.map(c => [c, null])), image_uri: 'img/items/' + name});
      return {ok: true, image_uri: 'img/items/' + name};
    },

    patients(P) {
      const q = String(P.q ?? '').trim(), kid = int(P.kine_id ?? 0);
      const fr = d => d ? String(d).slice(0, 10).split('-').reverse().join('/') : null;
      // v6.5 : au-delà de l'identité, la recherche (3 lettres ou plus) fouille le contenu des bilans : notes du patient, textes saisis, notes de rubrique, légendes de photos, choix cochés, titres de bilan
      const trouve = new Map();
      if (q.length >= 3) {
        const nq = norm(q), formP = new Map(T('formulaire').map(f => [f.id, f]));
        const add = (pid, source, texte, date) => { if (pid == null || trouve.has(pid)) return; const t = String(texte ?? ''), i = norm(t).indexOf(nq); if (i < 0) return;
          const a = Math.max(0, i - 25), b = Math.min(t.length, i + q.length + 45); trouve.set(pid, {source, texte: (a > 0 ? '…' : '') + t.slice(a, b).replace(/\s+/g, ' ') + (b < t.length ? '…' : ''), date: date ?? null}); };
        for (const p of T('patient')) add(p.id, 'Notes du patient', p.notes);
        for (const f of T('formulaire')) add(f.patient_id, 'Titre du bilan', f.titre, f.date_saisie);
        const itemLib = new Map(T('item').map(i => [i.id, i.libelle])), optLib = new Map(T('item_option').map(o => [o.id, o]));
        for (const r of T('reponse')) { const f = formP.get(r.formulaire_id); if (f && r.valeur_texte) add(f.patient_id, itemLib.get(r.item_id) ?? 'Texte', r.valeur_texte, f.date_saisie); }
        const repP = new Map(T('reponse').map(r => [r.id, r]));
        for (const x of T('reponse_option')) { const o = optLib.get(x.option_id), r = repP.get(x.reponse_id), f = r && formP.get(r.formulaire_id); if (o && f) add(f.patient_id, itemLib.get(o.item_id) ?? 'Choix', o.libelle, f.date_saisie); }
        for (const n of T('formulaire_note')) { const f = formP.get(n.formulaire_id); if (f) add(f.patient_id, 'Notes – ' + (get('paragraphe', n.paragraphe_id)?.titre ?? ''), n.texte, f.date_saisie); }
        for (const im of T('formulaire_image')) { const f = formP.get(im.formulaire_id); if (f) add(f.patient_id, 'Photo – ' + (get('paragraphe', im.paragraphe_id)?.titre ?? ''), im.legende, f.date_saisie); }
      }
      const identite = p => like(concatWs(' ', p.nom, p.prenom, p.nom), q) || (p.date_naissance && fr(p.date_naissance).includes(q)) || (p.ville != null && like(p.ville, q)) || (p.num_secu != null && like(p.num_secu, q));
      let rows = T('patient').filter(p => (kid <= 0 || p.kine_id === kid) && (q === '' || identite(p) || trouve.has(p.id)));
      // bilans de chaque patient, calculés une seule fois (et non une recherche dans toute la table pour chaque patient)
      const rolesM = new Map(T('modele').map(m => [m.id, m.role])), bilansDe = new Map(), kinesM = new Map(T('kine').map(k => [k.id, k]));
      for (const f of T('formulaire')) if (rolesM.get(f.modele_id) === 'formulaire') (bilansDe.get(f.patient_id) ?? bilansDe.set(f.patient_id, []).get(f.patient_id)).push(f);
      rows = rows.map(p => { const k = p.kine_id ? kinesM.get(p.kine_id) ?? null : null;
        const fs = bilansDe.get(p.id) || [];
        return {...p, kine_nom: concatWs(' ', k?.nom ?? null, k?.prenom ?? null), nb_formulaires: fs.length, dernier: fs.length ? fs.map(f => f.date_saisie).sort().pop() : null, trouve: q !== '' && !identite(p) ? trouve.get(p.id) ?? null : null}; });
      rows.sort(q !== '' ? (a, b) => cmpStr(a.nom, b.nom) || cmpStr(a.prenom, b.prenom) : (a, b) => cmpStr(b.updated_at, a.updated_at) || b.id - a.id);
      // v6.5 : tri demandé en cliquant sur un titre de colonne (alphabétique sans tenir compte des accents ni de la casse, ou chronologique ; valeurs vides toujours en fin de liste)
      const tri = String(P.tri ?? ''), COLS = {nom: 't', prenom: 't', ville: 't', kine_nom: 't', date_naissance: 'd', dernier: 'd', nb_formulaires: 'n'};
      if (COLS[tri]) {
        const sens = String(P.sens ?? 'asc') === 'desc' ? -1 : 1, vide = v => v === null || v === undefined || v === '';
        rows.sort((a, b) => { const x = a[tri], y = b[tri];
          if (vide(x) !== vide(y)) return vide(x) ? 1 : -1;
          const c = vide(x) ? 0 : COLS[tri] === 't' ? cmpStr(x, y) : COLS[tri] === 'n' ? Number(x) - Number(y) : String(x).localeCompare(String(y));
          return c * sens || cmpStr(a.nom, b.nom) || cmpStr(a.prenom, b.prenom) || a.id - b.id; });
      }
      return rows.slice(0, 200);
    },
    patient: P => ({...(get('patient', P.id) || fail('Patient introuvable', 404))}),
    patient_save(P, d) {
      if (String(d.nom ?? '').trim() === '') fail('Nom obligatoire');
      const v = {}; for (const c of PAT_COLS) v[c] = nz(d[c] ?? null);
      v.nom = String(d.nom).trim().toLocaleUpperCase('fr'); v.kine_id = v.kine_id === null ? null : int(v.kine_id);
      if (!empty(d.id)) { const p = get('patient', d.id); if (p) update(p, {...v, updated_at: now()}); return {id: int(d.id)}; }
      const t = now(); return {id: insert('patient', {ext_id: null, ...v, created_at: t, updated_at: t}).id};
    },
    patient_supprimer(P) { const id = int(P.id); delFormulaires(new Set(T('formulaire').filter(f => f.patient_id === id).map(f => f.id))); remove('patient', p => p.id === id); purgerModelesPrives(); return {ok: true}; },

    formulaires(P) {
      const pid = int(P.patient_id ?? 0);
      return T('formulaire').filter(f => f.patient_id === pid).map(f => { const m = get('modele', f.modele_id); return m ? {...f, modele_nom: m.nom, modele_role: m.role, modele_source_id: m.source_id ?? m.id, taux: tauxCalc(f)} : null; })
        .filter(Boolean).sort((a, b) => ((b.modele_role === 'contexte') - (a.modele_role === 'contexte')) || cmpStr(b.date_saisie, a.date_saisie) || b.id - a.id);
    },
    contexte(P) { const cid = contexteId(P.patient_id ?? 0); return cid ? {id: cid} : fail('Aucun modèle de contexte', 404); },
    recherche(P) {
      const q = String(P.q ?? '').trim(); if ([...q].length < 2) return [];
      const k = q.replace(/\s+/g, '').toUpperCase();   // v6.3 : lecture seule (les clés manquantes sont créées à l'ouverture du fichier, jamais ici)
      return T('formulaire').map(f => ({f: f.cle ? f : {...f, cle: makeCle({...f, patient_nom: get('patient', f.patient_id)?.nom, patient_prenom: get('patient', f.patient_id)?.prenom})}, m: get('modele', f.modele_id), p: get('patient', f.patient_id)})).filter(x => x.m && x.p && x.m.role === 'formulaire')
        .map(({f, m, p}) => ({f, m, p, par_cle: norm(f.cle ?? '').startsWith(norm(k)) ? 1 : 0}))
        .filter(x => x.par_cle || like(concatWs(' ', x.p.nom, x.p.prenom, x.p.nom), q))
        .sort((a, b) => b.par_cle - a.par_cle || cmpStr(b.f.date_saisie, a.f.date_saisie))
        .slice(0, 15).map(({f, m, p, par_cle}) => ({id: f.id, cle: f.cle, date_saisie: f.date_saisie, type_bilan: f.type_bilan, statut: f.statut, modele_nom: m.nom,
          patient_id: p.id, nom: p.nom, prenom: p.prenom, date_naissance: p.date_naissance, par_cle}));
    },
    formulaire: P => formFull(P.id),
    formulaire_creer(P, d) {
      const mc = get('modele', d.modele_id ?? 0) || fail('Modèle introuvable', 404);
      if (nz(d.date_saisie ?? null) !== null && !dateValide(String(d.date_saisie))) fail('Date invalide', 422);
      if (d.type_bilan !== undefined && !TYPES_BILAN.includes(d.type_bilan)) fail('Type de bilan invalide', 422);
      const mid = mc.id;   // v6.4 : le bilan utilise le modèle commun ; il sera figé sur une copie seulement si le modèle est modifié ensuite
      const t = now();
      const row = insert('formulaire', {patient_id: int(d.patient_id), modele_id: mid, kine_id: nz(d.kine_id ?? null) === null ? null : int(d.kine_id),
        date_saisie: nz(d.date_saisie ?? null) ?? curdate(), titre: nz(d.titre ?? null), cle: null, type_bilan: d.type_bilan ?? 'Initial', statut: 'brouillon',
        taux_remplissage: null, created_at: t, updated_at: t});
      if (!get('patient', row.patient_id) || !get('modele', row.modele_id)) fail('Patient ou modèle introuvable');
      return {id: row.id, cle: ensureCle(row)};
    },
    formulaire_dupliquer(P, d) {   // nouvelle consultation : copie d'un bilan (sa structure propre + valeurs, réponses cochées, cotations, latéralités) à une nouvelle date, en brouillon
      const src = get('formulaire', d.id ?? P.id);
      if (!src || get('modele', src.modele_id)?.role !== 'formulaire') fail('Bilan introuvable', 404);
      if (nz(d.date_saisie ?? null) !== null && !dateValide(String(d.date_saisie))) fail('Date invalide', 422);
      const sm = get('modele', src.modele_id), t = now(), copie = !partage(sm);   // structure propre au bilan : copiée ; structure commune : partagée
      const map = copie ? copiePrivee(sm.id) : null;
      const row = insert('formulaire', {patient_id: src.patient_id, modele_id: map ? map.id : sm.id,
        kine_id: ('kine_id' in d) ? (nz(d.kine_id) === null ? null : int(d.kine_id)) : src.kine_id,
        date_saisie: nz(d.date_saisie ?? null) ?? curdate(), titre: ('titre' in d) ? nz(d.titre) : src.titre, cle: null,
        type_bilan: ['Initial', 'Intermédiaire', 'Final', 'Autre'].includes(d.type_bilan) ? d.type_bilan : 'Intermédiaire', statut: 'brouillon',
        taux_remplissage: null, created_at: t, updated_at: t});
      const IDENT = new Proxy({}, {has: () => true, get: (_, k) => int(k)});   // même structure : les identifiants ne changent pas
      const n = copierReponses(src.id, row.id, map || {id: sm.id, I: IDENT, O: IDENT, S: IDENT, P: IDENT});
      update(row, {taux_remplissage: tauxCalc(row)});
      return {id: row.id, cle: ensureCle(row), valeurs: n};
    },
    formulaire_save(P, d) {
      const fid = int(d.id ?? 0), f = get('formulaire', fid) || fail('Formulaire introuvable', 404);
      const STALE = "a été modifié depuis son ouverture (autre onglet ou autre fenêtre). Rechargez la page (F5) : l'enregistrement a été refusé pour ne rien écraser.";
      if (d.rev !== undefined && d.rev !== null && int(d.rev) !== (f.rev || 0)) fail('Ce bilan ' + STALE, 409);
      const date = d.date_saisie ?? f.date_saisie;
      if (!dateValide(String(date ?? ''))) fail('La date du bilan est vide ou invalide : saisissez une date (jj/mm/aaaa).', 422);
      const type = d.type_bilan ?? f.type_bilan, statut = d.statut ?? f.statut;
      if (!TYPES_BILAN.includes(type)) fail(`Type de bilan invalide : « ${type} »`, 422);
      if (!STATUTS.includes(statut)) fail(`Statut invalide : « ${statut} »`, 422);
      const kid = nz(d.kine_id ?? null) === null ? null : int(d.kine_id);
      if (kid !== null && !get('kine', kid)) fail('Praticien introuvable', 422);
      let ctx = null;
      if (d.contexte && !empty(d.contexte.id)) {   // fiche contexte : réécrite seulement si l'écran la renvoie (modifiée) et si personne ne l'a changée entre-temps
        const c = get('formulaire', d.contexte.id);
        if (c && c.patient_id === f.patient_id && get('modele', c.modele_id)?.role === 'contexte' && Array.isArray(d.contexte.reponses)) {
          if (d.contexte.rev !== undefined && d.contexte.rev !== null && int(d.contexte.rev) !== (c.rev || 0)) fail('La fiche contexte patient ' + STALE, 409);
          ctx = c;
        }
      }
      update(f, {date_saisie: date, titre: nz(d.titre ?? null), type_bilan: type, statut, kine_id: kid, updated_at: now()});
      let n = saveReponses(fid, d.reponses || [], d.lateralite || [], d.notes || []);
      if (ctx) { n += saveReponses(ctx.id, d.contexte.reponses, d.contexte.lateralite || [], d.contexte.notes || []); update(ctx, {date_saisie: curdate()}); }
      return {ok: true, valeurs: n, taux: tauxCalc(f) ?? 0, rev: f.rev || 0, contexte_rev: ctx ? ctx.rev || 0 : null};
    },
    /** Bouton « Structure » d'un bilan : lui donne une copie de structure qui lui est propre (sauf s'il en a déjà une), puis renvoie son identifiant. */
    formulaire_structure(P) {
      const f = get('formulaire', P.id) || fail('Formulaire introuvable', 404), m = get('modele', f.modele_id);
      if (!m || m.role !== 'formulaire') fail('Cette fiche n\'a pas de structure propre', 400);
      if (partage(m)) { reaffecter([f], copiePrivee(m.id)); purgerModelesPrives(); }
      return {modele_id: f.modele_id};
    },
    /** v6.7 : CATALOGUE – ajoute des tests / chapitres fournis au bilan d'un patient. La structure du bilan devient propre à ce bilan (le modèle commun et les autres bilans ne changent pas) ;
     *  les valeurs déjà saisies ne sont jamais touchées. Un groupe dont un item existe déjà dans le bilan est ignoré (jamais de doublon, jamais d'écrasement). */
    formulaire_ajouter(P, d) {
      const f = get('formulaire', d.formulaire_id ?? P.formulaire_id) || fail('Bilan introuvable', 404);
      const groupes = Array.isArray(d.groupes) ? d.groupes.filter(g => g && Array.isArray(g.items) && g.items.length) : [];
      if (!groupes.length) fail('Rien à ajouter', 422);
      const m0 = get('modele', f.modele_id); if (!m0 || m0.role !== 'formulaire') fail("Ce bilan n'a pas de structure modifiable", 400);
      const norm = x => String(x ?? '').trim().toLowerCase();
      const vus = new Set(T('item').filter(i => modeleDePar(i.paragraphe_id) === f.modele_id).map(i => norm(i.libelle)));
      const aFaire = [], ignores = [], reparer = [];
      for (const g of groupes) {
        if (g.items.some(i => vus.has(norm(i.libelle)))) { ignores.push(g.titre || g.parent_titre); reparer.push(g); continue; }
        g.items.forEach(i => vus.add(norm(i.libelle))); aFaire.push(g);
      }
      // v6.8 : un test déjà présent mais dont les descriptions manquent (bilan créé avec une version antérieure) est complété, sans toucher aux valeurs saisies
      let completes = 0;
      const manquants = [];
      for (const g of reparer) for (const i of g.items) {
        const desc = nz(i.parametre?.description ?? null); if (desc === null) continue;
        const ex = T('item').find(x => modeleDePar(x.paragraphe_id) === f.modele_id && norm(x.libelle) === norm(i.libelle));
        const pa = ex && T('item_parametre').find(q => q.item_id === ex.id);
        if (ex && !(pa && nz(pa.description ?? null) !== null)) manquants.push([ex.libelle, desc]);
      }
      if (manquants.length) {
        A.formulaire_structure({id: f.id});
        const mid2 = get('formulaire', f.id).modele_id;
        for (const [lib, desc] of manquants) {
          const ex = T('item').find(x => modeleDePar(x.paragraphe_id) === mid2 && norm(x.libelle) === norm(lib)); if (!ex) continue;
          const pa = T('item_parametre').find(q => q.item_id === ex.id);
          if (pa) update(pa, {description: desc}); else { const vals = {}; for (const c of PARAM_COLS) vals[c] = NUM.item_parametre.includes(c) ? null : null; vals.description = desc; insert('item_parametre', {item_id: ex.id, ...vals}); }
          completes++;
        }
      }
      let ajoutes = 0;
      if (aFaire.length) {
        A.formulaire_structure({id: f.id});
        const mid = get('formulaire', f.id).modele_id;
        for (const g of aFaire) ajoutes += A.paragraphe_importer({}, {modele_id: mid, groupe: g}).ajoutes;
      }
      return {ajoutes, groupes: aFaire.length, ignores, completes, modele_id: get('formulaire', f.id).modele_id};
    },
    /** v6.8 : remplace, dans CE bilan seulement, les anciens champs de mobilité génériques (« Flexion (actif) »… sans articulation) par les articulations choisies.
     *  Un ancien champ qui contient une valeur saisie (ou une latéralité) est conservé tel quel : aucune donnée saisie n'est jamais supprimée. */
    formulaire_maj_mobilites(P, d) {
      const f = get('formulaire', d.formulaire_id ?? P.formulaire_id) || fail('Bilan introuvable', 404);
      const groupes = Array.isArray(d.groupes) ? d.groupes.filter(g => g && Array.isArray(g.items) && g.items.length) : [];
      const retirer = Array.isArray(d.retirer) ? d.retirer.map(x => String(x).trim()).filter(Boolean) : [];
      if (!groupes.length && !retirer.length) fail('Rien à changer', 422);
      const m0 = get('modele', f.modele_id); if (!m0 || m0.role !== 'formulaire') fail("Ce bilan n'a pas de structure modifiable", 400);
      // retrait d'articulations : on compte d'abord les valeurs saisies (confirmation demandée si besoin), sur la structure du bilan seulement
      const parsARetirer = mid => T('paragraphe').filter(p => p.modele_id === mid && retirer.includes(String(p.titre).trim()));
      if (retirer.length) {
        const ps0 = parsARetirer(f.modele_id), its0 = new Set(T('item').filter(i => ps0.some(p => p.id === i.paragraphe_id)).map(i => i.id));
        const n0 = T('reponse').filter(r => r.formulaire_id === f.id && its0.has(r.item_id)).length;
        if (n0 > 0 && empty(d.force)) fail(n0 + ' valeur(s) saisie(s) seraient supprimées', 409, {confirm: true});
      }
      A.formulaire_structure({id: f.id});
      const mid = get('formulaire', f.id).modele_id;
      let articulationsRetirees = 0;
      const parents = new Set();
      for (const p of parsARetirer(mid)) { if (p.parent_id) parents.add(p.parent_id); A.paragraphe_supprimer({id: p.id, force: 1}); articulationsRetirees++; }
      for (const pid of parents) { const par = get('paragraphe', pid); if (par && !T('paragraphe').some(x => x.parent_id === pid) && !T('item').some(i => i.paragraphe_id === pid)) A.paragraphe_supprimer({id: pid, force: 1}); }   // chapitre parent devenu vide
      if (!groupes.length) return {retires: 0, gardes: [], ajoutes: 0, groupes: 0, ignores: [], articulationsRetirees};
      const ANCIEN = /^(mobilité globale du segment|(flexion|extension|abduction|adduction|rotation latérale|rotation médiale) \(actif\))$/i;
      const anciens = T('item').filter(i => modeleDePar(i.paragraphe_id) === mid && ANCIEN.test(String(i.libelle).trim()));
      const rempli = i => T('reponse').some(r => r.item_id === i.id);   // toute ligne de réponse (valeur, case cochée, score) rattachée à l'item
      const aRetirer = anciens.filter(i => !rempli(i)), gardes = anciens.filter(rempli);
      delItems(new Set(aRetirer.map(i => i.id)));
      const r = A.formulaire_ajouter({}, {formulaire_id: f.id, groupes});
      return {retires: aRetirer.length, gardes: gardes.map(i => i.libelle), ajoutes: r.ajoutes, groupes: r.groupes, ignores: r.ignores, articulationsRetirees};
    },
    /** v6.7 : CATALOGUE – crée un modèle commun à partir de tests / chapitres fournis (un bilan prêt à l'emploi). Si un modèle commun de même nom existe déjà et que reutiliser = 1, il est réutilisé tel quel. */
    modele_depuis_groupes(P, d) {
      const nom = String(d.nom ?? '').trim(); if (!nom) fail('Nom du modèle obligatoire', 422);
      const groupes = Array.isArray(d.groupes) ? d.groupes.filter(g => g && Array.isArray(g.items) && g.items.length) : [];
      if (!groupes.length) fail('Rien à ajouter', 422);
      const ex = T('modele').find(m => !m.prive && m.role === 'formulaire' && String(m.nom).trim().toLowerCase() === nom.toLowerCase());
      if (ex) { if (empty(d.reutiliser)) fail('Un modèle porte déjà ce nom : choisissez un autre nom', 409); return {id: ex.id, existant: true}; }
      const norm = x => String(x ?? '').trim().toLowerCase();
      const id = A.modele_save({}, {nom, description: d.description ?? null, bilateral: empty(d.bilateral) ? 0 : 1}).id;
      const vus = new Set(); let n = 0;
      for (const g of groupes) {
        const items = g.items.filter(i => !vus.has(norm(i.libelle))); if (!items.length) continue;
        items.forEach(i => vus.add(norm(i.libelle))); n += A.paragraphe_importer({}, {modele_id: id, groupe: {...g, items}}).ajoutes;
      }
      return {id, existant: false, items: n};
    },
    formulaire_supprimer(P) { delFormulaires(new Set([int(P.id)])); purgerModelesPrives(); return {ok: true}; },
  };

  /* ------------------------------------------------------------------ exports (CSV / JSON), générés dans la page */
  function csvLine(a) { return a.map(v => { v = v === null || v === undefined ? '' : String(v); if (/^[=+@\t\r]/.test(v) || (/^-/.test(v) && !/^-[\d.,]+$/.test(v))) v = "'" + v;   /* v6.7 : jamais de formule Excel issue d'un texte saisi */ return /[;"\\\n\r\t ]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';') + '\n'; }
  const dec2 = v => v === null || v === undefined ? null : Number(v).toFixed(2);
  function exporter(P) {
    if ((P.type ?? 'formulaire') === 'modele') return {name: `modele_${int(P.id)}.json`, mime: 'application/json', content: JSON.stringify(modeleTree(P.id), null, 4)};
    const f = formFull(P.id), base = f.cle || ('formulaire_' + int(P.id));
    if ((P.format ?? 'json') === 'json') return {name: base + '.json', mime: 'application/json', content: JSON.stringify(f, null, 4)};
    const m = f.modele, par = Object.fromEntries(m.paragraphes.map(p => [p.id, p]));
    const opt = Object.fromEntries(m.options.map(o => [o.id, o.libelle])), so = Object.fromEntries(m.score_options.map(o => [o.id, o])), qlib = Object.fromEntries(m.questions.map(q => [q.id, q.libelle]));
    const ro = {}; for (const x of f.reponse_options) (ro[x.reponse_id] ??= []).push(opt[x.option_id] ?? '?');
    const rs = {}; for (const x of f.reponse_scores) { const s = so[x.score_option_id]; if (s) (rs[x.reponse_id] ??= []).push((qlib[s.question_id] ?? '') + ' = ' + s.libelle + ' (' + (dec2(s.points) ?? '') + ')'); }
    const byItem = {}; for (const r of f.reponses) (byItem[r.item_id] ??= []).push(r);
    let out = '﻿' + csvLine(['Patient', 'Date', 'Chapitre', 'Groupe', 'Item', 'Type', 'Côté', 'Mode', 'Valeur', 'Réponses']);
    const kx = i => { const p = par[i.paragraphe_id]; return [p.parent_id ? par[p.parent_id].ordre : p.ordre, p.niveau == 2 ? 1 + p.ordre : 0, i.ordre]; };
    const its = [...m.items].sort((x, y) => { const a = kx(x), b = kx(y); return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    for (const i of its) {
      const p = par[i.paragraphe_id], ch = p.niveau == 2 ? par[p.parent_id].titre : p.titre, gr = p.niveau == 2 ? p.titre : '';
      for (const r of byItem[i.id] || [{id: 0, cote: '', mode: '', valeur_texte: null, valeur_num: null, valeur_date: null}]) {
        let val = r.valeur_texte ?? r.valeur_date ?? dec2(r.valeur_num);
        if (i.type_code === 'ouinon' && r.valeur_num !== null) val = Number(r.valeur_num) === 1 ? 'Oui' : 'Non';
        out += csvLine([f.patient_nom + ' ' + (f.patient_prenom ?? ''), f.date_saisie, ch, gr, i.libelle, i.type_libelle, r.cote, r.mode, val, [...(ro[r.id] || []), ...(rs[r.id] || [])].join(' | ')]);
      }
    }
    return {name: base + '.csv', mime: 'text/csv;charset=utf-8', content: out};
  }

  /* ------------------------------------------------------------------ fichier gsaisie.json (lecture / écriture / sauvegardes) */
  function serialiser() {   // une ligne par enregistrement : lisible et compact
    const parts = TABLES.map(t => JSON.stringify(t) + ': [' + (T(t).length ? '\n    ' + T(t).map(r => JSON.stringify(r)).join(',\n    ') + '\n  ' : '') + ']');
    return '{\n  "format": "GILDAS",\n  "version": ' + (D.version || 1) + ',\n  "enregistre_le": ' + JSON.stringify(now()) + ',\n  "seq": ' + JSON.stringify(D.seq) + (D.reglages && Object.keys(D.reglages).length ? ',\n  "reglages": ' + JSON.stringify(D.reglages) : '') + ',\n  "tables": {\n  ' + parts.join(',\n  ') + '\n  }\n}\n';
  }
  async function sauvegardeDuJour(texte) {
    const sd = await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true}), nom = `gsaisie_${curdate()}.json`;
    try { await sd.getFileHandle(nom); } catch { const w = await (await sd.getFileHandle(nom, {create: true})).createWritable(); await w.write(texte); await w.close(); }
    const noms = []; for await (const [n, h] of sd.entries()) if (h.kind === 'file' && /^gsaisie_\d{4}-\d{2}-\d{2}\.json$/.test(n)) noms.push(n);
    noms.sort(); for (const n of noms.slice(0, Math.max(0, noms.length - NB_SAUV))) await sd.removeEntry(n);
  }
  /** v6.5 : miroir des photos. Chaque photo est aussi copiée dans « sauvegardes/images » (noms uniques = contenu : jamais écrasées, jamais effacées),
   *  de sorte qu'une copie automatique du fichier de données retrouve toujours ses photos. Non bloquant : une erreur est seulement journalisée. */
  const MIROIR_OK = new Set();
  async function miroirPhotos() {
    if (MEMOIRE || !DIR) return;
    try {
      const noms = [...new Set(T('formulaire_image').map(r => r.fichier))].filter(n => !MIROIR_OK.has(n)); if (!noms.length) return;
      const src = await DIR.getDirectoryHandle(DOSSIER_IMG), mir = await (await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true})).getDirectoryHandle('images', {create: true});
      let n = 0;
      for (const f of noms) {
        try {
          const sf = await (await src.getFileHandle(f)).getFile(); let deja = false;
          try { deja = (await (await mir.getFileHandle(f)).getFile()).size === sf.size; } catch (e) { deja = false; }
          if (!deja) { const buf = await sf.arrayBuffer(), w = await (await mir.getFileHandle(f, {create: true})).createWritable(); await w.write(buf); await w.close();
            if ((await (await mir.getFileHandle(f)).getFile()).size !== buf.byteLength) throw new Error('copie incomplète'); n++; }
          MIROIR_OK.add(f);
        } catch (e) { LOG('avertissement', `Photo ${f} non copiée dans « ${DOSSIER_SAUV}/images » : ${e.message}`); }
      }
      if (n) LOG('info', `${n} photo(s) copiée(s) dans « ${DOSSIER_SAUV}/images »`);
    } catch (e) { LOG('avertissement', `Copie des photos dans « ${DOSSIER_SAUV}/images » impossible : ${e.message}`); }
  }
  async function faireSauvegardeComplete(dest, prefixe) {
    if (!D) throw new ApiError('Données non ouvertes', 503);
    if (!dest && (MEMOIRE || !DIR)) throw new ApiError('Choisissez un dossier de destination', 400);
    const t = now(), nom = `${prefixe || 'GILDAS_sauvegarde'}_${t.slice(0, 10)}_${t.slice(11).replace(/:/g, '')}`;
    const base = dest || await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true}), rep = await base.getDirectoryHandle(nom, {create: true});
    const ecrireVerif = async (dir, fichier, contenu, taille) => { const w = await (await dir.getFileHandle(fichier, {create: true})).createWritable(); await w.write(contenu); await w.close();
      if ((await (await dir.getFileHandle(fichier)).getFile()).size !== taille) throw new ApiError(`Copie incomplète de ${fichier} : sauvegarde annulée`, 500); };
    const json = serialiser(), enc = new TextEncoder().encode(json);
    await ecrireVerif(rep, FICHIER, json, enc.length);
    const noms = [...new Set(T('formulaire_image').map(r => r.fichier))]; let n = 0, manquantes = 0, octets = enc.length;
    if (noms.length) {
      const dst = await rep.getDirectoryHandle(DOSSIER_IMG, {create: true});
      let src = null; if (!MEMOIRE) { try { src = await DIR.getDirectoryHandle(DOSSIER_IMG); } catch (e) { src = null; } }
      for (const f of noms) {
        let buf = null;
        try { buf = MEMOIRE ? IMGMEM.get(f) : await (await (await src.getFileHandle(f)).getFile()).arrayBuffer(); } catch (e) { buf = null; }
        if (!buf) { manquantes++; LOG('avertissement', `Photo ${f} introuvable dans le dossier « image » : non sauvegardée`); continue; }
        await ecrireVerif(dst, f, buf, buf.byteLength); n++; octets += buf.byteLength;
      }
    }
    if (!dest) {   // la clé ne garde que les 5 dernières sauvegardes complètes
      const anciens = []; for await (const [nm, h] of base.entries()) if (/^GILDAS_sauvegarde_/.test(nm) && h.kind === 'directory') anciens.push(nm);
      anciens.sort(); for (const nm of anciens.slice(0, Math.max(0, anciens.length - 5))) { try { await base.removeEntry(nm, {recursive: true}); } catch (e) { LOG('avertissement', `Ancienne sauvegarde ${nm} non supprimée : ${e.message}`); } }
    }
    LOG('info', `Sauvegarde complète : ${nom} (${n} photo(s), ${Math.round(octets / 1024)} Ko)${manquantes ? `, ${manquantes} photo(s) introuvable(s)` : ''}`);
    return {dossier: nom, emplacement: base.name, images: n, manquantes, octets};
  }
  /** v6.3 : copie tournante « auto_AAAA-MM-JJ_HHMMSSmmm.json » (état juste avant l'écriture), NB_AUTO conservées. */
  async function copieAuto(texte) {
    const sd = await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true}), t = now(), ms = String(Date.now() % 1000).padStart(3, '0'), nom = `auto_${t.slice(0, 10)}_${t.slice(11).replace(/:/g, '')}${ms}.json`;   // millisecondes : deux écritures dans la même seconde ne s'écrasent pas
    const w = await (await sd.getFileHandle(nom, {create: true})).createWritable(); await w.write(texte); await w.close();
    const noms = []; for await (const [n, h] of sd.entries()) if (h.kind === 'file' && /^auto_\d{4}-\d{2}-\d{2}_\d{9}\.json$/.test(n)) noms.push(n);
    noms.sort(); for (const n of noms.slice(0, Math.max(0, noms.length - NB_AUTO))) await sd.removeEntry(n);
    return nom;
  }
  /** Écrit puis RELIT le fichier : s'il n'est pas identique (clé débranchée, disque plein…), nouvel essai, puis remise en place de l'ancienne version. */
  async function ecrireVerifie(txt, avant) {
    let cause = '';
    for (let essai = 1; essai <= 2; essai++) {
      try {
        const w = await FH.createWritable(); await w.write(txt); await w.close();
        const relu = await (await FH.getFile()).text();
        if (relu === txt) return;
        cause = 'le fichier relu est différent de celui écrit';
      } catch (e) { cause = e.message || String(e); }
      LOG('avertissement', `Écriture de ${FICHIER} non vérifiée (essai ${essai}/2) : ${cause}`);
    }
    let remis = false;
    try { const w = await FH.createWritable(); await w.write(avant); await w.close(); remis = (await (await FH.getFile()).text()) === avant; } catch (e) { /* ignoré : message ci-dessous */ }
    TEXTE_DISQUE = remis ? avant : null;
    try { LASTMOD = (await FH.getFile()).lastModified; } catch (e) { /* ignoré */ }
    throw new ApiError(`L'enregistrement n'a pas pu être vérifié (${cause}). ` + (remis ? "L'ancienne version du fichier a été remise en place : la dernière action n'est pas enregistrée." : `ATTENTION : l'ancienne version n'a pas pu être remise en place. Ne fermez pas la page, téléchargez une copie (bouton Données) et utilisez les copies du dossier « ${DOSSIER_SAUV} ».`) + ' Vérifiez la clé USB.', 500);
  }
  async function ecrire() {
    if (MEMOIRE) { DERNIER_ENREG = new Date(); return; }
    const cur = await FH.getFile();
    if (LASTMOD && cur.lastModified !== LASTMOD) {
      throw new ApiError("gsaisie.json a été modifié en dehors de cette page (autre onglet ou autre ordinateur ?). Rechargez la page (F5) avant de continuer : la dernière modification n'a pas été enregistrée.", 409);
    }
    const avant = (TEXTE_DISQUE !== null && LASTMOD && cur.lastModified === LASTMOD) ? TEXTE_DISQUE : await cur.text();
    if (!SAUV_FAITE) { await sauvegardeDuJour(avant); SAUV_FAITE = true; LOG('info', 'Sauvegarde du jour créée (état avant la première modification du jour)'); }
    if (NB_ECR % TOUS_LES === 0) { try { LOG('info', `Copie tournante : ${await copieAuto(avant)}`); } catch (e) { LOG('avertissement', `Copie tournante impossible (${e.message}) : l'enregistrement continue`); } }
    NB_ECR++;
    const serialisee = serialiser(); await ecrireVerifie(serialisee, avant);
    LASTMOD = (await FH.getFile()).lastModified; DERNIER_ENREG = new Date(); TEXTE_DISQUE = serialisee;
    LOG('info', `${FICHIER} enregistré et relu (vérifié)`);
  }
  async function charger(dir, creerSiAbsent) {
    let fh;
    try { fh = await dir.getFileHandle(FICHIER); }
    catch (e) {
      if (e.name !== 'NotFoundError') throw e;
      if (!creerSiAbsent) return 'absent';
      const src = await (await dir.getFileHandle(BASE_NEUVE)).getFile();
      const w = await (fh = await dir.getFileHandle(FICHIER, {create: true})).createWritable(); await w.write(await src.text()); await w.close();
    }
    const file = await fh.getFile(); let d, texteOrigine = '';
    try { texteOrigine = await file.text(); d = JSON.parse(texteOrigine); } catch (e) { throw new Error(`${FICHIER} illisible (JSON invalide) : ${e.message}. Restaurez une copie du dossier « ${DOSSIER_SAUV} ».`); }
    D = normaliser(d); DIR = dir; FH = fh; LASTMOD = file.lastModified; TEXTE_DISQUE = texteOrigine; SAUV_FAITE = false; MEMOIRE = false; MIROIR_OK.clear();
    const v0 = D.version || 1;
    if (migrer()) {   // mise à niveau du fichier
      if ((D.version || 1) >= 3 && v0 < 3) {   // migration v3 : copie PERMANENTE du fichier d'origine (jamais supprimée automatiquement), avant toute écriture
        const sd = await dir.getDirectoryHandle(DOSSIER_SAUV, {create: true}), t = now(), nom = `avant-migration-v3_${t.slice(0, 10)}_${t.slice(11).replace(/:/g, '')}.json`;
        const w = await (await sd.getFileHandle(nom, {create: true})).createWritable(); await w.write(texteOrigine); await w.close();
        LOG('info', `Fichier d'origine conservé : ${DOSSIER_SAUV}/${nom}`);
      }
      await ecrire();   // (une sauvegarde du jour et une copie tournante sont faites avant)
    }
    return 'ok';
  }

  /* ------------------------------------------------------------------ file d'attente : une action à la fois, annulée en bloc en cas d'erreur */
  let queue = Promise.resolve();
  /** Actions qui ne modifient pas les données (seule écriture possible : création de la clé PDF d'un bilan qui n'en avait pas, sans conséquence en cas d'échec). */
  const LECTURE = new Set(['modeles_diagnostic', 'patients', 'patient', 'formulaires', 'formulaire', 'modeles', 'modele', 'types', 'professions', 'kines', 'kine', 'reglages', 'recherche']);
  function call(action, params = {}, body) {
    const run = async () => {
      if (!D) throw new ApiError('Données non ouvertes', 503);
      const fn = A[action]; if (!fn) throw new ApiError('Action inconnue', 400);
      // v6.5 : les actions de simple lecture n'ont pas besoin de l'instantané complet des données (coûteux : toute la base à chaque clic)
      const avant = LECTURE.has(action) ? null : JSON.stringify(D); changed = false;
      try {
        const res = await fn(params || {}, body || {});
        if (changed) await ecrire();
        await nettoyerFichiers();
        if (changed) await miroirPhotos();
        return clone(res);
      } catch (e) { if (changed && avant !== null) D = JSON.parse(avant); changed = false; FICHIERS_A_VERIFIER.length = 0; throw e; }
    };
    const p = queue.then(run, run); queue = p.catch(() => {}); return p;
  }
  function exportFile(params) {
    const run = async () => { if (!D) throw new ApiError('Données non ouvertes', 503); const avant = JSON.stringify(D); changed = false;
      try { const r = exporter(params || {}); if (changed) await ecrire(); return r; } catch (e) { if (changed) D = JSON.parse(avant); changed = false; throw e; } };
    const p = queue.then(run, run); queue = p.catch(() => {}); return p;
  }

  /* ------------------------------------------------------------------ choix du dossier (mémorisé dans IndexedDB du navigateur) */
  const IDB = {
    open: () => new Promise((res, rej) => { const r = indexedDB.open('gildas', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }),
    async get(k) { const db = await this.open(); return new Promise((res, rej) => { const r = db.transaction('h').objectStore('h').get(k); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); },
    async set(k, v) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('h', 'readwrite'); t.objectStore('h').put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); },
  };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  /** Écran d'ouverture : résout quand gsaisie.json est chargé. */
  function start(main) {
    return new Promise(resolve => {
      const ok = () => { main.innerHTML = ''; resolve(); };
      if (typeof root.showDirectoryPicker !== 'function') {
        main.innerHTML = `<div class="card startcard"><h1>KinéKlic</h1><p><b>Ce navigateur ne permet pas d'enregistrer les données dans le dossier KinéKlic.</b></p>
          <p>Ouvrez <code>index.html</code> avec <b>Google Chrome</b> ou <b>Microsoft Edge</b> (version 86 ou plus récente).</p></div>`;
        return;
      }
      const ouvrir = async (dir, viaPicker) => {
        const st = await charger(dir, false);
        if (st === 'absent') {
          let estSite = true; try { await dir.getFileHandle('index.html'); } catch { estSite = false; }
          if (!estSite) { msg(`Le dossier « ${esc(dir.name)} » ne contient ni ${FICHIER} ni index.html : choisissez le dossier <b>KinéKlic</b> (celui qui contient index.html).`); return; }
          if (!confirm(`Aucun fichier ${FICHIER} dans « ${dir.name} ».\n\nCréer une base neuve (modèles seuls, sans kiné ni patient) ?`)) return;
          await charger(dir, true);
        }
        await IDB.set('dir', dir).catch(() => {});
        ok();
      };
      const msg = h => { const e = main.querySelector('#startMsg'); if (e) e.innerHTML = h; };
      const choisir = async () => {
        try { await ouvrir(await root.showDirectoryPicker({id: 'gildas', mode: 'readwrite'}), true); }
        catch (e) { if (e.name !== 'AbortError') msg(esc(e.message)); }
      };
      const ecran = (h) => {
        main.innerHTML = `<div class="card startcard"><h1><span class="ms">folder_open</span> Données KinéKlic</h1>
          <p>Les données sont enregistrées dans le fichier <b>${FICHIER}</b>, à la racine du dossier KinéKlic (sur la clé USB), avec une copie par jour dans « ${DOSSIER_SAUV} ».</p>
          ${h ? `<p><button class="btn filled" id="startResume"><span class="ms">lock_open</span>Ouvrir le dossier « ${esc(h.name)} »</button></p>
            <p><button class="btn text" id="startPick"><span class="ms">folder</span>Choisir un autre dossier…</button></p>`
            : `<p><button class="btn filled" id="startPick"><span class="ms">folder</span>Choisir le dossier KinéKlic…</button></p>
            <p class="muted">Dans la fenêtre qui s'ouvre, sélectionnez le dossier qui contient <b>index.html</b>, puis acceptez de « modifier les fichiers ».</p>`}
          <p id="startMsg" class="warnmsg"></p></div>`;
        main.querySelector('#startPick').onclick = choisir;
        const r = main.querySelector('#startResume');
        if (r) r.onclick = async () => {
          try {
            if (await h.requestPermission({mode: 'readwrite'}) !== 'granted') { msg('Autorisation refusée : choisissez le dossier KinéKlic.'); return; }
            await ouvrir(h, false);
          } catch (e) { msg(esc(e.name === 'NotFoundError' ? `Dossier « ${h.name} » introuvable (clé USB débranchée ou lettre de lecteur changée) : choisissez le dossier KinéKlic.` : e.message)); }
        };
      };
      (async () => {
        let h = null; try { h = await IDB.get('dir'); } catch {}
        if (h) {
          try { if (await h.queryPermission({mode: 'readwrite'}) === 'granted') { await ouvrir(h, false); return; } } catch {}
        }
        ecran(h);
      })().catch(e => { ecran(null); msg(esc(e.message)); });
    });
  }

  /* ------------------------------------------------------------------ interface publique */
  root.GD = {
    start, call, exportFile,
    info: () => D ? {dossier: DIR?.name ?? '(mémoire)', fichier: FICHIER, dernier: DERNIER_ENREG, memoire: MEMOIRE,
      patients: T('patient').length, formulaires: T('formulaire').filter(f => get('modele', f.modele_id)?.role === 'formulaire').length, kines: T('kine').length, modeles: T('modele').filter(m => !m.prive).length} : null,
    texte: () => serialiser(),
    /** v6.5 : sauvegarde COMPLÈTE = gsaisie.json + toutes les photos (dossier « image »), dans un sous-dossier daté.
     *  dest = dossier choisi par l'utilisateur (autre disque conseillé) ; null = dossier « sauvegardes » de la clé (5 dernières sauvegardes complètes conservées). Chaque fichier écrit est relu et sa taille vérifiée. */
    sauvegardeComplete(dest, prefixe) {
      const run = () => faireSauvegardeComplete(dest, prefixe);
      const p = queue.then(run, run); queue = p.catch(() => {}); return p;
    },
    /** v6.10 : mise à jour des FICHIERS DE L'APPLICATION uniquement (jamais gsaisie.json, image/, sauvegardes/). majPlan compare les empreintes du dossier à celles de version.json ; majInstaller télécharge, vérifie, puis écrit. */
    async majPlan(manifest) {
      if (!DIR || MEMOIRE) throw new Error("Aucun dossier ouvert : ouvrez d'abord le dossier KinéKlic");
      const aFaire = [];
      for (const [chemin, empreinte] of Object.entries(manifest || {})) {
        if (!majCheminOk(chemin)) continue;
        const loc = await majLire(chemin);
        if (loc === null || await majSha(loc) !== empreinte) aFaire.push(chemin);
      }
      return aFaire;
    },
    async majInstaller(base, manifest, liste, progres) {
      if (!DIR || MEMOIRE) throw new Error("Aucun dossier ouvert");
      const prets = [], absents = [], ignores = [];
      let n = 0;
      for (const chemin of liste) {
        if (!majCheminOk(chemin) || !manifest[chemin]) { ignores.push(chemin); continue; }
        if (progres) progres(++n, liste.length, chemin);
        const r = await fetch(base + chemin.split('/').map(encodeURIComponent).join('/'), {cache: 'no-store'});
        if (r.status === 404) { absents.push(chemin); continue; }
        if (!r.ok) throw new Error(`Téléchargement impossible (${chemin} : HTTP ${r.status}) : rien n'a été modifié`);
        const buf = await r.arrayBuffer();
        if (await majSha(buf) !== manifest[chemin]) { ignores.push(chemin); continue; }   // empreinte différente de version.json : fichier non écrit
        prets.push([chemin, buf]);
      }
      prets.sort((a, b) => (a[0] === 'index.html') - (b[0] === 'index.html'));   // la page d'accueil en dernier : si une écriture échoue, l'ancienne page reste utilisable
      for (const [chemin, buf] of prets) {
        const parts = chemin.split('/'); let d = DIR;
        for (const x of parts.slice(0, -1)) d = await d.getDirectoryHandle(x, {create: true});
        const w = await (await d.getFileHandle(parts[parts.length - 1], {create: true})).createWritable(); await w.write(buf); await w.close();
      }
      LOG('info', `Mise à jour : ${prets.length} fichier(s) de l'application écrit(s)${absents.length ? ', ' + absents.length + ' absent(s) du dépôt' : ''}${ignores.length ? ', ' + ignores.length + ' ignoré(s)' : ''}`);
      return {ecrits: prets.length, absents, ignores};
    },
    /** Tests prêts à importer fournis dans le dossier « modeles-a-importer » (FLACC, EMFG…), pour les proposer en un clic. Lecture seule. */
    async testsFournis() {
      if (!DIR) return [];
      let d; try { d = await DIR.getDirectoryHandle('modeles-a-importer'); } catch (e) { return []; }
      const out = [];
      for await (const [n, h] of d.entries()) {
        if (h.kind !== 'file' || !/\.json$/i.test(n)) continue;
        try { const g = JSON.parse(await (await (await d.getFileHandle(n)).getFile()).text()).groupe; if (g && Array.isArray(g.items) && g.items.length) out.push({fichier: n, titre: g.titre || g.parent_titre || n, chapitre: g.parent_titre, nb: g.items.length, groupe: g}); } catch (e) { /* fichier illisible : ignoré */ }
      }
      return out.sort((x, y) => x.fichier.localeCompare(y.fichier));
    },
    /** Liste les copies du fichier de données du dossier « sauvegardes » (journalières et automatiques) et les sauvegardes complètes, de la plus récente à la plus ancienne. */
    async listerSauvegardes() {
      if (!DIR) return {fichiers: [], completes: []};
      const sd = await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true}), fichiers = [], completes = [];
      for await (const [n, h] of sd.entries()) { if (h.kind === 'file' && /^(gsaisie_\d{4}-\d{2}-\d{2}|auto_\d{4}-\d{2}-\d{2}_\d{9})\.json$/.test(n)) fichiers.push(n); else if (h.kind === 'directory' && /^GILDAS_(sauvegarde|avant-restauration)_/.test(n)) completes.push(n); }
      return {fichiers: fichiers.sort().reverse(), completes: completes.sort().reverse()};
    },
    /** v6.5 : RESTAURE des données. source = {dossier: handle d'une sauvegarde complète (gsaisie.json + image/)} ou {fichier: nom d'une copie du dossier « sauvegardes »} ou {complete: nom d'une sauvegarde complète du dossier « sauvegardes »}.
     *  1) l'état ACTUEL est d'abord sauvegardé en entier (GILDAS_avant-restauration_…, jamais effacé automatiquement) ; 2) les photos manquantes sont recopiées ; 3) le fichier est remplacé et relu. Au moindre échec, l'état actuel reste en place. */
    restaurerSauvegarde(source) {
      const run = async () => {
        if (!D || MEMOIRE || !DIR) throw new ApiError('Ouvrez d\'abord le dossier KinéKlic sur la clé', 503);
        let texte, lirePhoto;
        const dossierImg = async (base) => { try { return await base.getDirectoryHandle(DOSSIER_IMG); } catch (e) { return null; } };
        const lireDans = (dirP) => async nom => { try { return await (await (await dirP.getFileHandle(nom)).getFile()).arrayBuffer(); } catch (e) { return null; } };
        const sd = await DIR.getDirectoryHandle(DOSSIER_SAUV, {create: true});
        if (source.fichier) {
          if (!/^(gsaisie_\d{4}-\d{2}-\d{2}|auto_\d{4}-\d{2}-\d{2}_\d{9})\.json$/.test(source.fichier)) throw new ApiError('Nom de copie invalide', 400);
          texte = await (await (await sd.getFileHandle(source.fichier)).getFile()).text();
          const im = await (async () => { try { return await sd.getDirectoryHandle('images'); } catch (e) { return null; } })();
          const l1 = im ? lireDans(im) : async () => null, cur = await dossierImg(DIR), l2 = cur ? lireDans(cur) : async () => null;
          lirePhoto = async n => (await l1(n)) || (await l2(n));
        } else {
          const base = source.dossier || (source.complete && await sd.getDirectoryHandle(String(source.complete)));
          if (!base) throw new ApiError('Aucune sauvegarde indiquée', 400);
          let fh; try { fh = await base.getFileHandle(FICHIER); } catch (e) { throw new ApiError(`Ce dossier ne contient pas ${FICHIER} : ce n'est pas une sauvegarde complète KinéKlic`, 422); }
          texte = await (await fh.getFile()).text();
          const im = await dossierImg(base), cur = await dossierImg(DIR), l1 = im ? lireDans(im) : async () => null, l2 = cur ? lireDans(cur) : async () => null;
          lirePhoto = async n => (await l1(n)) || (await l2(n));
        }
        let nouveau; try { nouveau = normaliser(JSON.parse(texte)); } catch (e) { throw new ApiError(`Sauvegarde illisible : ${e.message}`, 422); }
        if (!nouveau.tables.patient || !nouveau.tables.modele) throw new ApiError('Sauvegarde invalide (patients ou modèles absents)', 422);
        const nbP = nouveau.tables.patient.length, nbF = nouveau.tables.formulaire.length;
        // 1) filet de sécurité : tout l'état actuel (données + photos) avant de toucher à quoi que ce soit
        const filet = await faireSauvegardeComplete(null, 'GILDAS_avant-restauration');
        // 2) photos
        const noms = [...new Set(nouveau.tables.formulaire_image.map(r => r.fichier))]; let copiees = 0, manquantes = 0;
        if (noms.length) {
          const dst = await DIR.getDirectoryHandle(DOSSIER_IMG, {create: true});
          for (const f of noms) {
            const buf = await lirePhoto(f); if (!buf) { manquantes++; LOG('avertissement', `Photo ${f} absente de la sauvegarde : non restaurée`); continue; }
            let deja = false; try { deja = (await (await dst.getFileHandle(f)).getFile()).size === buf.byteLength; } catch (e) { deja = false; }
            if (deja) continue;
            const w = await (await dst.getFileHandle(f, {create: true})).createWritable(); await w.write(buf); await w.close();
            if ((await (await dst.getFileHandle(f)).getFile()).size !== buf.byteLength) throw new ApiError(`Photo ${f} mal recopiée : restauration annulée, rien n'a été changé`, 500);
            copiees++;
          }
        }
        // 3) remplacement des données + écriture vérifiée
        const ancien = D; D = nouveau; MIROIR_OK.clear();
        try { migrer(); await ecrire(); } catch (e) { D = ancien; throw e; }
        LOG('info', `Restauration faite : ${nbP} patient(s), ${nbF} bilan(s), ${copiees} photo(s) recopiée(s)${manquantes ? `, ${manquantes} introuvable(s)` : ''} ; état précédent conservé dans ${filet.dossier}`);
        return {patients: nbP, bilans: nbF, photos: copiees, manquantes, filet: filet.dossier};
      };
      const p = queue.then(run, run); queue = p.catch(() => {}); return p;
    },
    calculScore,
    /** Adresse temporaire (blob:) d'une photo du dossier « image », pour l'afficher ou l'imprimer. */
    async imageUrl(nom) {
      if (URLS.has(nom)) return URLS.get(nom);
      let blob; if (MEMOIRE) { const b = IMGMEM.get(nom); if (!b) return ''; blob = new Blob([b], {type: 'image/jpeg'}); }
      else { try { blob = await (await (await DIR.getDirectoryHandle(DOSSIER_IMG)).getFileHandle(nom)).getFile(); } catch (e) { return ''; } }
      const u = URL.createObjectURL(blob); URLS.set(nom, u); return u;
    },
    changerDossier: async () => { const dir = await root.showDirectoryPicker({id: 'gildas', mode: 'readwrite'}); await IDB.set('dir', dir); location.reload(); },
    // tests : données en mémoire (aucun fichier) ou dossier fourni par le code de test (ex. stockage privé du navigateur)
    _memoire(d) { D = normaliser(clone(d)); MEMOIRE = true; DIR = null; FH = null; migrer(); },
    _dossier: dir => charger(dir, true),
  };
})(typeof window !== 'undefined' ? window : globalThis);
