// =====================================================================
// TOURNAGES — une fiche par tournage : infos, moodboard, découpage,
// tenues, matériel. Une fiche = un petit fichier dans le Drive (partagé).
// « Imprimer / PDF » sort une feuille propre à donner à l'équipe.
// =====================================================================
(() => {
const T = { vue: 'jours', jours: [], liste: [], courant: null, membres: ['Yacine', 'Pierre', 'Baptiste'], morceaux: [] };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPES = ['Clip', 'Reel', 'Shooting photo', 'Live', 'Autre'];
const JOURNEES = ['Tournage', 'Photoshoot', 'Live', 'Répétition', 'Autre'];
const nomJ = tr => (tr && tr.journee) || 'Tournage';
// ---------- qui a ajouté quoi : une pastille à la couleur de la personne (photos, plans) ----------
// Enregistré tout seul au moment d'écrire la fiche : ce qui n'était pas dans la dernière copie connue = ajouté par ce PC.
const moiNom = () => BK.reglage('nomPc', '') || '';
BK.db.signer = BK.db.signer || {};
BK.db.signer.tournages = (f, avant) => {
  const moi = moiNom(); if (!moi) return; let a = {}; try { a = avant ? JSON.parse(avant) : {}; } catch (e) {}
  const refs = x => new Set([...(x.moodboard || []), ...Object.values(x.tenuesPhotos || {}).flat(), ...(x.plans || []).flatMap(p => p.imgs || [])].filter(Boolean));
  const vieux = refs(a), neufs = refs(f); f.qui = f.qui || {};
  for (const r of neufs) if (!vieux.has(r) && !f.qui[r]) f.qui[r] = moi;
  for (const r of Object.keys(f.qui)) if (!neufs.has(r)) delete f.qui[r];
  const sans = p => JSON.stringify({ ...p, imgs: 0, par: 0 });
  (f.plans || []).forEach((p, i) => { const o = (a.plans || [])[i]; if (!p.par && (!o || sans(o) !== sans(p)) && (p.action || p.cadrage || p.notes || p.duree)) p.par = moi; });
};
const pastille = q => q ? `<i class="qui-pt" style="--pc:${BK.externe.couleurDe(q)}" title="Ajouté par ${String(q).replace(/"/g, '')}"></i>` : '';
const CADRAGES = ['Plan large', 'Plan moyen', 'Plan américain', 'Gros plan', 'Très gros plan', 'Plan d\'ensemble', 'Insert', 'Plongée', 'Contre-plongée', 'Travelling'];
const dateFr = d => d ? new Date(d + 'T12:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';

const iconeLien = u => /instagram\./i.test(u) ? '📸' : /tiktok\./i.test(u) ? '🎵' : /youtu\.?be/i.test(u) ? '▶' : /pinterest\./i.test(u) ? '📌' : '🔗';
const nomLien = u => { try { const x = new URL(u); return x.hostname.replace(/^www\./, '') + (x.pathname.length > 1 ? x.pathname.slice(0, 28) : ''); } catch (e) { return u.slice(0, 40); } };

BK.module('tournage', function (page) {
  $('.sub', page).textContent = 'Moodboard, découpage, tenues : une fiche à imprimer pour chaque tournage';
  $('.hdr .right', page).innerHTML = `<div><span class="eng" style="font-size:9px">Prochain</span><span class="vfd" id="toProchain" style="width:220px">—</span></div>`;
  $('.grid', page).innerHTML = `
    <div class="seg ec-vues" id="toVues"><button data-v="tournages">Tournages</button><button data-v="storyline" title="Un grand board libre par chanson : médias, liens, textes, formes">Storyline - Mood</button></div>
    <div class="cols hidden" id="toVueS"><section class="pane vit sb-pane" id="toStory"></section></div>
    <div class="cols" id="toVueT">
      <section class="pane vit to-vit"><div class="to-fiche" id="toFiche"></div></section>
      <section class="pane reg" style="width:270px"><span class="ptitle">② Tournages</span>
        <button class="btn pri" id="toNouveau" style="width:100%;justify-content:center">+ Nouveau tournage</button>
        <button class="btn" id="toPlanXl" style="width:100%;justify-content:center;margin-top:8px">📋 PLAN.xlsx du Drive</button>
        <button class="btn" id="toMedia" style="width:100%;justify-content:center;margin-top:8px" title="Des images (moodboard, tenues, repérages…) à glisser ensuite sur un tournage ou une journée">＋ Ajouter un média</button>
        <div id="toMiette"></div>
        <div class="box grow" style="margin-top:10px"><div class="to-liste" id="toListe"></div></div>
      </section>
    </div>
    <div class="pane abar" id="toAbar"><span class="vfd" id="toMsg">PRÊT</span>
      <div class="right"><button class="btn" id="toLienCam" title="Un lien web pour le cameraman : les tournages cochés, en lecture seule">🔗 Lien cameraman</button><button class="btn" id="toCal" disabled>📅 Mettre au Calendrier</button><button class="btn" id="toVeo" disabled title="Ouvre Pain Ture déjà rempli avec ce reel (lieu, idée, plan, membres, tenues) pour en faire une image">🖼 → Pain Ture</button><button class="btn pri" id="toPdf" disabled title="Le PDF de la fiche : aperçu, couleur ou noir et blanc, enregistrer, imprimer">📄 PDF / Imprimer</button></div></div>`;
  const msg = t => $('#toMsg').textContent = String(t).toUpperCase();
  // ---------- les deux sous-onglets : Tournages (les fiches) et Storyline - Mood (le grand board, js : modules/storyline.js) ----------
  function vueTo(v) { BK.regler('tournage.vue', v); $$('#toVues button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    $('#toVueT').classList.toggle('hidden', v !== 'tournages'); $('#toAbar').classList.toggle('hidden', v !== 'tournages'); $('#toVueS').classList.toggle('hidden', v !== 'storyline');
    if (v === 'storyline') BK.storyline.dessiner($('#toStory')); }
  $$('#toVues button').forEach(b => b.onclick = () => vueTo(b.dataset.v));
  setTimeout(() => vueTo(BK.reglage('tournage.vue', 'tournages')), 0);

  BK.surAnnule(page, () => charger());   // après « ↶ Annuler » : on relit
  async function charger() {
    T.liste = (await BK.db.liste('tournages')).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (await migrer().catch(e => (console.warn('migration tournages', e), false))) T.liste = await BK.db.liste('tournages');
    T.partageLu = false; prechargerPartage();
    T.reels = await BK.db.liste('reels').catch(() => []);
    T.faits = Object.fromEntries((await BK.db.liste('plansfaits').catch(() => [])).map(x => [x.id, new Set(x.faits || [])]));   // les plans cochés sur le téléphone, pendant le tournage
    T.exports = await BK.exportsAudio.tous().catch(() => []);
    // les étiquettes et fichiers de Médias (pour proposer en vert) : relus au plus toutes les 2 minutes, sans bloquer l'affichage
    if (BK.drive.relie() && (!T.fichiersT || Date.now() - T.fichiersT > 120e3)) { T.fichiersT = Date.now();
      BK.etiquettes.tous().then(async tg => { T.tags = tg; T.fichiers = await BK.dossiers.tousFichiers(); rendreFiche(); }).catch(() => { T.fichiersT = 0; }); }
    const cfg = (await BK.db.liste('config')).find(c => c.id === 'membres'); if (cfg && cfg.liste && cfg.liste.length) T.membres = cfg.liste.map(m => m === 'Dari' ? 'Yacine' : m);
    T.fiches = (await BK.db.liste('morceaux')).sort((a, b) => a.nom.localeCompare(b.nom));
    if (BK.tournageWeb) BK.tournageWeb.bientot(5000);   // les liens cameraman se remettent à jour (s'ils ont changé)
    T.morceaux = T.fiches.map(m => m.nom);
    if (T.courant) T.courant = T.liste.find(x => x.id === T.courant.id) || null;
    if (T.tour) T.tour = T.liste.find(x => x.id === T.tour.id) || null;
    rendreListe(); rendreFiche(); proposes();
  }
  BK.tournagesRecharger = charger;
  BK.tournageOuvrir = async id => { BK.ouvrir('tournage'); await charger(); const t = T.liste.find(x => x.id === id); if (t) { T.courant = t; T.vue = 'fiche'; rendreListe(); rendreFiche(); } };
  // 🍞 les tournages dont on parle sur Discord (le bouton jaune) : un clic crée la fiche déjà remplie
  async function proposes() {
    const l = (await BK.db.liste('propositions')).filter(p => p.type === 'tournage' && p.statut === 'attente'), z = $('#toMiette');
    z.innerHTML = l.length ? `<div class="box" style="margin-top:10px"><span class="lb"><img class="mi-ic" src="look/patch-miette.png" alt=""> Miette propose : à valider</span>${l.map(p => `<div class="ta-prop" style="margin-top:6px"><div class="carte-c"><span class="carte-t">${esc(p.titre)}</span>
        <span class="carte-m">${esc([p.morceau, p.date, p.lieu].filter(Boolean).join(' · '))}${p.pourquoi ? ' — « ' + esc(p.pourquoi) + ' »' : ''}</span></div>
        <button class="mi-val" data-tok="${p.id}" title="C'est bon : créer la fiche">✓</button><button class="btn xs" data-tnon="${p.id}">✕</button></div>`).join('')}</div>` : '';
    $$('[data-tok]', z).forEach(b => b.onclick = async () => { const p = l.find(x => x.id === b.dataset.tok);
      const t = await BK.db.ecrire('tournages', { niveau: 'reel', parent: '', titre: p.titre, type: p.type === 'tournage' ? (p.typeT || 'Clip') : 'Clip', morceau: T.morceaux.includes(p.morceau) ? p.morceau : '', date: p.date || '', heure: p.heure || '', lieu: p.lieu || '',
        idee: p.idee || '', moodboard: [], plans: [], tenues: {}, materiel: p.materiel || '', notes: [p.tenues && 'Tenues : ' + p.tenues, p.pourquoi && 'Discord : « ' + p.pourquoi + ' »'].filter(Boolean).join('\n'), discord: p.source || '' });
      p.statut = 'ok'; await BK.db.ecrire('propositions', p); msg('Reel créé : glisse-le sur un tournage'); await charger();
      if (BK.drive.relie()) { msg('Miette cherche le moodboard dans le Drive…'); try { await BK.miette.moodboards(); } catch (e) {} await charger(); msg('Fiche prête'); } });
    $$('[data-tnon]', z).forEach(b => b.onclick = async () => { const p = l.find(x => x.id === b.dataset.tnon); p.statut = 'non'; await BK.db.ecrire('propositions', p); proposes(); });
  }

  function rendreListe() {
    const auj = BK.auj(), proch = T.liste.filter(x => estTour(x) && (x.date || '') >= auj).sort((a, b) => a.date.localeCompare(b.date))[0];
    $('#toProchain').textContent = proch ? `${new Date(proch.date + 'T12:00').toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }).toUpperCase()} · ${(proch.titre || '').toUpperCase()}` : '—';
    const trs = tournagesL(), seuls = T.liste.filter(x => !estTour(x) && !x.parent);
    $('#toListe').innerHTML = (trs.length ? trs.map(x => `<button class="to-item${T.tour && T.tour.id === x.id ? ' on' : ''}${(x.date || '9') < auj ? ' passe' : ''}" data-tour="${x.id}">
        <b>${esc(x.titre || 'Tournage')}</b><span class="nt">${esc(nomJ(x))} · ${esc(jourFr(x.date))}${reelsDe(x).length ? ' · ' + reelsDe(x).length + ' reel(s)' : ''}</span></button>`).join('') : '<span class="nt">Aucun tournage. Clique sur « + Nouveau tournage ».</span>')
      + (seuls.length ? `<span class="eng" style="font-size:9px;margin:8px 0 2px">Reels sans tournage</span>` + seuls.map(x => `<button class="to-item${T.courant && T.courant.id === x.id ? ' on' : ''}" data-id="${x.id}"><b>${esc(x.titre || 'Sans titre')}</b><span class="nt">${esc(x.morceau || '—')}</span></button>`).join('') : '');
    $$('.to-item[data-tour]').forEach(b => b.onclick = () => ouvrirTour(b.dataset.tour));
    $$('.to-item[data-id]').forEach(b => b.onclick = () => { T.courant = T.liste.find(x => x.id === b.dataset.id); T.vue = 'fiche'; rendreListe(); rendreFiche(); });
  }

  // ---------- la fiche ----------
  // largeurs des colonnes du découpage : celles que Dari a réglées sur ce PC, sinon des valeurs de départ
  const COLS0 = { cadrage: 150, duree: 70, notes: 300, imgs: 150 };
  const largeurCol = k => (BK.reglage('tournage.cols', {}) || {})[k] || COLS0[k];
  // redessiner la page ne doit jamais faire remonter en haut : on garde la hauteur pendant le redessin et on remet la position, dans le même instant (sans latence visible)
  function rendreFiche() {
    const z = $('#toFiche'), sc = z && z.closest('.to-vit');
    const cle = T.vue + '|' + (T.vue === 'fiche' ? (T.courant || {}).id : (T.tour || {}).id || '');
    const garder = !!sc && cle === T.cleRendu && !T.defiler; T.cleRendu = cle;
    const y = sc ? sc.scrollTop : 0;
    if (garder) z.style.minHeight = z.offsetHeight + 'px';
    const fin = () => { if (garder) { sc.scrollTop = y; z.style.minHeight = ''; } };
    let r; try { r = rendreFicheBrut(); } catch (e) { fin(); throw e; }
    if (garder) sc.scrollTop = y;
    if (r && r.then) return r.then(v => { fin(); return v; }, e => { fin(); throw e; });
    fin(); return r;
  }
  function rendreFicheBrut() {
    const t = T.courant, z = $('#toFiche');
    $('#toPdf').disabled = $('#toVeo').disabled = !t || T.vue !== 'fiche'; $('#toCal').disabled = T.vue !== 'tournage';
    if (T.vue === 'tournage') return rendreTournages();                 // un tournage se déplie DANS la liste
    if (T.vue !== 'fiche' || !t) { T.vue = 'jours'; return rendreTournages(); }
    z.innerHTML = corpsFiche(t, false);
    $('#toRetour').onclick = () => { T.vue = 'jours'; rendreFiche(); };
    const vr = $('#toVersReels'); if (vr) vr.onclick = async () => { await versReels(t); rendreFiche(); };
    const vo = $('#toVoirReel'); if (vo) vo.onclick = () => { const r = T.reels.find(x => x.tournage === t.id); BK.suiviOuvrir ? BK.suiviOuvrir(r.id) : BK.ouvrir('suivi'); };
    $('#toFini').onclick = () => finir(t);
    const ouvert = (BK.reglage('tournage.ouvert', {}))[t.id] ?? true;
    $('#toAffiche').onclick = () => { const o = BK.reglage('tournage.ouvert', {}); o[t.id] = !ouvert; BK.regler('tournage.ouvert', o); rendreFiche(); };
    brancher(t); glisser(z); modeLecture(z, t);
  }
  // la fiche d'un reel : seule (affiche + barre), ou dépliée dans son tournage (inline : juste le contenu)
  function corpsFiche(t, inline) {
    t.plans = t.plans || []; t.tenues = t.tenues || {}; t.moodboard = t.moodboard || [];
    // ---------- l'affiche du projet : l'image du morceau, le titre, la date ----------
    const m = (T.fiches || []).find(x => x.nom === t.morceau);
    const img = t.couverture || '';
    const ouvert = (BK.reglage('tournage.ouvert', {}))[t.id] ?? true;
    const quand = t.date ? new Date(t.date + 'T12:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' }) : 'date à fixer';
    return (inline ? '' : `
      <div class="to-fiche-barre"><button class="btn sm" id="toRetour">← Tous les tournages</button>
        <button class="btn sm to-fini${t.fini ? ' on' : ''}" id="toFini" style="margin-left:auto">${t.fini ? '✓ Tourné' : 'Tournage fini'}</button>
        ${(T.reels || []).some(r => r.tournage === t.id) ? `<button class="btn sm" id="toVoirReel">Voir le reel · ${esc(etapeReel(t))}</button>` : '<button class="btn sm" id="toVersReels" title="Crée une carte dans l\'onglet Reels avec les infos de ce tournage">→ Envoyer dans les Reels</button>'}</div>
      <button class="to-affiche${img ? '' : ' sans'}${ouvert ? ' ouverte' : ''}" id="toAffiche"${BK.img.bg(img)}>
        <span class="to-af-voile"></span>
        <span class="to-af-txt">
          <span class="eng">${esc(t.type || 'Tournage')}${t.morceau ? ' · projet ' + esc(t.morceau) : ''}</span>
          <b class="dymo">${esc(t.titre || 'Sans titre')}</b>
          <span class="nt">${esc(quand)}${t.heure ? ' · ' + esc(t.heure) : ''}${t.lieu ? ' · ' + esc(t.lieu) : ''}</span>
          <span class="nt to-af-chiffres">🖼 ${(t.moodboard || []).length} · 🎬 ${(t.plans || []).length} plan(s)${Object.values(t.tenues || {}).filter(Boolean).length ? ' · 👕 tenues notées' : ''}</span>
        </span>
        <span class="to-af-pli">${ouvert ? '▾ Replier' : '▸ Tout voir'}</span></button>`) + `
      <div class="to-corps${ouvert || inline ? '' : ' replie'}" id="toCorps">
      <div class="box"><span class="lb">Infos</span>
        <div class="to-infos">
          <label class="large"><span class="eng">Titre</span><input class="fld" data-c="titre" value="${esc(t.titre)}" placeholder="ex. Clip Mother – scène du salon"></label>
          <label><span class="eng">Type</span><select class="fld" data-c="type">${TYPES.map(x => `<option${t.type === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
          <label><span class="eng">Morceau</span><select class="fld" data-c="morceau"><option value="">—</option>${T.morceaux.map(m => `<option${t.morceau === m ? ' selected' : ''}>${esc(m)}</option>`).join('')}</select></label>
          ${inline ? '' : `<label class="large"><span class="eng">Lieu</span><input class="fld" data-c="lieu" value="${esc(t.lieu)}" placeholder="ex. Studio BEESKOT"></label>`}
          <label class="large"><span class="eng">L'idée en une phrase</span><input class="fld" data-c="idee" value="${esc(t.idee)}" placeholder="ex. ambiance VHS, lumière rouge, plans serrés sur les mains"></label>
          ${inline ? passageHtml(t) : ''}
        </div></div>
      <div class="box"><div class="ligne-titre"><span class="lb">Moodboard</span><button class="btn xs miette-aide" id="toMoodMiette" style="margin-left:auto" title="Miette cherche les images de moodboard de ce tournage dans le Drive et sur Discord">Trouver</button></div>
        <div class="to-mood" id="toMood">${t.moodboard.map((u, i) => `<div class="to-img" draggable="true" data-mi="${i}" title="Glisse cette image sur un plan du découpage"${BK.img.bg(u)}><b class="to-n">${i + 1}</b>${pastille((t.qui || {})[u])}<button class="md-x" data-mx="${i}">✕</button></div>`).join('')}
          <button class="to-img to-plus to-plus-tag" id="toMoodTag" title="Depuis Médias (dossiers, Discord, étiquettes)">＋<small>Ajouter des images</small></button><button class="to-img to-plus" id="toMoodPlus" title="Images de ce PC">💻<small>Ce PC</small></button></div>
        ${(t.moodboardDocs || []).length ? `<div class="to-docs">${t.moodboardDocs.map((d, i) => `<span class="to-doc"${d.id ? ` data-drive="${esc(d.id)}"` : ''}><a href="#" data-url="${esc(d.url)}">📄 ${esc(d.nom)}</a><button class="md-x" data-dx="${i}">✕</button></span>`).join('')}</div>` : ''}
        ${t.moodboardAuto ? '<span class="nt">🍞 Rempli par Miette depuis le dossier moodboard du Drive.</span>' : ''}
        <input type="file" id="toMoodIn" accept="image/*,application/pdf,.pdf" multiple hidden>
        <div class="to-refs" data-mi-zone><div class="ligne-titre"><span class="lb">Références</span><span class="nt" style="margin:0 0 0 auto">Des liens : Instagram, TikTok, YouTube, Pinterest…</span><button class="btn xs miette-aide" id="toRefMiette" title="Miette cherche les liens donnés sur Discord pour ce tournage">Trouver</button></div>
          <div class="to-refs-l">${(t.references || []).map((r, i) => `<span class="to-ref${r.miette ? ' mi-prop' : ''}"${r.miette ? ' title="Trouvée par Miette sur Discord : ✓ pour valider"' : ''}><a href="#" data-url="${esc(r.url)}" title="${esc(r.url)}">${esc(iconeLien(r.url))} ${esc(r.note || nomLien(r.url))}</a>${r.miette ? `<button class="mi-val" data-rval="${i}" title="C'est bon">✓</button>` : ''}<button class="md-x" data-rx="${i}" title="Retirer cette référence">✕</button></span>`).join('')}</div>
          <div class="to-refs-add"><input class="fld" id="toRefUrl" placeholder="Colle un lien (https://…)"><input class="fld" id="toRefNote" placeholder="En un mot : pourquoi (facultatif)"><button class="btn sm" id="toRefAdd">+ Ajouter</button></div></div></div>
      <div class="box"><div class="ligne-titre"><span class="lb">Découpage</span>
          <button class="btn xs miette-aide" id="toRenfort" style="margin-left:auto" title="Miette propose un découpage plan par plan">Proposer</button></div>
        <datalist id="toLieux">${[...new Set(T.liste.filter(x => x.id === t.id || (t.parent && x.parent === t.parent) || x.id === t.parent).flatMap(x => (x.plans || []).map(p => BK.itineraire.lieuDe(p))).filter(Boolean))].map(l => `<option value="${esc(l)}">`).join('')}</datalist>
        <table class="to-plans"><colgroup><col style="width:28px"><col style="width:${largeurCol('cadrage')}px"><col><col style="width:${largeurCol('duree')}px"><col style="width:${largeurCol('notes')}px"><col style="width:${largeurCol('imgs')}px"><col style="width:76px"></colgroup>
          <thead><tr><th>#</th><th>Cadrage<i class="to-rz" data-rz="cadrage" title="Tirer pour changer la largeur"></i></th><th>Ce qu'on voit / ce qui se passe</th><th>Durée<i class="to-rz" data-rz="duree" title="Tirer pour changer la largeur"></i></th><th>Notes<i class="to-rz" data-rz="notes" title="Tirer pour changer la largeur"></i></th><th>Images<i class="to-rz" data-rz="imgs" title="Tirer pour changer la largeur"></i></th><th></th></tr></thead>
          <tbody>${t.plans.map((p, i) => `<tr data-i="${i}"${(T.faits && T.faits[t.id] || new Set()).has(i + ':' + String(p.cadrage || p.action || '').slice(0, 24)) ? ' class="pl-fait" title="Coché sur un téléphone : dans la boîte"' : ''}><td class="mono">${i + 1}${(T.faits && T.faits[t.id] || new Set()).has(i + ':' + String(p.cadrage || p.action || '').slice(0, 24)) ? ' ✓' : ''}${pastille(p.par)}</td>
            <td><select class="fld" data-p="cadrage"><option value="">—</option>${CADRAGES.map(c => `<option${p.cadrage === c ? ' selected' : ''}>${c}</option>`).join('')}</select></td>
            <td>${p.reel ? `<div class="to-reel"><b>${esc(p.reel)}</b><span>${esc([p.audio, p.horaire, p.lieu, p.camera ? '🎥 cameraman' : ''].filter(Boolean).join(' · '))}</span><button class="btn xs" data-audio="${i}">→ Audio</button></div>` : ''}<textarea class="fld auto" rows="1" data-p="action">${esc(p.action)}</textarea></td>
            <td><input class="fld court" data-p="duree" value="${esc(p.duree)}" placeholder="5 s"></td>
            <td><textarea class="fld auto" rows="1" data-p="notes">${esc(p.notes)}</textarea>
              <input class="fld lieu-plan" data-p="lieu" list="toLieux" value="${esc(p.lieu || '')}" placeholder="${BK.itineraire.lieuDe(Object.assign({}, p, { lieu: '' })) ? 'Lieu · repéré dans les notes : ' + esc(BK.itineraire.lieuDe(Object.assign({}, p, { lieu: '' }))) : 'Lieu (adresse du plan)'}" autocomplete="off"></td>
            <td class="to-pim" data-drop="${i}">${(p.imgs || []).map((u, k) => { const n = t.moodboard.indexOf(u) + 1; return `<span class="to-vig"${BK.img.bg(u)} data-vu="${i}|${k}" title="Agrandir">${n ? `<b class="to-n">${n}</b>` : ''}<button class="md-x" data-vx="${i}|${k}" title="Détacher de ce plan">✕</button></span>`; }).join('')}<button class="btn xs to-pim-plus" data-ia="${i}" title="Ajouter une image à ce plan (ou glisse-la ici depuis le moodboard)">＋</button></td>
            <td class="to-btns"><button class="btn xs" data-haut="${i}" title="Monter">↑</button><button class="btn xs" data-px="${i}" title="Retirer">✕</button></td></tr>`).join('')}</tbody></table>
        <button class="btn xs" id="toPlan" style="margin-top:8px">+ Ajouter un plan</button></div>
      <div class="deux-box">
        ${zoneTenues(t, 'Tenues').replace('<span class="lb">', '<div class="ligne-titre"><span class="lb">').replace('</span>', '</span><button class="btn xs miette-aide" id="toTenuesMiette" style="margin-left:auto" title="Miette cherche sur Discord les photos de tenues, et qui les porte">Qui porte quoi ?</button></div>')}
        <div class="box"><span class="lb">Matériel et notes</span>
          <textarea class="fld" data-c="materiel" rows="3" placeholder="ex. 2 caméras, trépied, lampes Globe en rouge, machine à fumée">${esc(t.materiel)}</textarea>
          <textarea class="fld" data-c="notes" rows="3" placeholder="Notes pour l'équipe…" style="margin-top:8px">${esc(t.notes)}</textarea>
          <button class="btn xs" id="toSuppr" style="margin-top:8px;align-self:flex-start">Retirer ce reel</button></div>
      </div></div>`;
  }

  // ---------- les modules en LECTURE (texte propre, sans cases), avec « ✎ Modifier » ----------
  // Un module rempli s'affiche en lecture ; vide, ou d'un reel tout neuf (créé pendant cette session) : en édition.
  T.neufs = T.neufs || new Set(); T.edits = T.edits || new Set();
  function modeLecture(racine, fiche, exclure) {
    if (!racine || !fiche) return;
    const neuf = T.neufs.has(fiche.id);
    for (const box of racine.querySelectorAll('.box')) {
      if (exclure && box.closest(exclure)) continue;
      if (box.classList.contains('tt-reels') || box.dataset.lect || !box.querySelector('.fld, .to-tenue-ph, .to-mood')) continue;
      const lb = box.querySelector(':scope > .lb, :scope > .ligne-titre > .lb'); if (!lb) continue;
      box.dataset.lect = '1';
      const cle = fiche.id + '|' + lb.textContent.replace(/[▸▾]/g, '').trim();
      const plein = [...box.querySelectorAll('input.fld:not([type=file]):not(#toRefUrl):not(#toRefNote), textarea.fld')].some(i => i.value.trim()) || !!box.querySelector('.to-img[data-mi], .to-tph[data-med], .to-doc, .to-vig, .to-ref, .to-plans tbody tr');
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn xs to-edit'; box.appendChild(b);
      const appliquer = lect => { box.classList.toggle('lecture', lect); box.classList.toggle('a-edit', !lect); b.textContent = lect ? '✎ Modifier' : '✓ OK'; b.title = lect ? 'Modifier ce module' : 'Fini : revenir en lecture';
        box.querySelectorAll('input.fld, textarea.fld').forEach(i => { i.readOnly = lect; i.tabIndex = lect ? -1 : 0; });
        box.querySelectorAll('select.fld').forEach(i => { i.disabled = lect; });
        box.querySelectorAll('.to-infos > label, .to-tenue2').forEach(l => { const f = l.querySelector('input.fld, textarea.fld'); const media = l.querySelector('.to-tph[data-med]');
          l.classList.toggle('vide-l', lect && !!f && !f.value.trim() && !media); });
        box.querySelectorAll('input[type=date].fld, input[type=time].fld').forEach(i => { let v = i.nextElementSibling; if (!v || !v.classList.contains('lect-v')) { v = document.createElement('span'); v.className = 'lect-v'; i.after(v); }
          v.textContent = i.type === 'date' ? (i.value ? dateFr(i.value) : '') : (i.value || '').replace(':', ' h '); i.classList.toggle('lect-cache', lect); v.hidden = !lect; });
        box.querySelectorAll('textarea.fld:not(.auto)').forEach(a => { a.style.height = ''; if (lect) a.style.height = (a.scrollHeight + 2) + 'px'; });
        box.querySelectorAll('[draggable="true"]').forEach(d => { if (lect) d.dataset.glisse = '1'; });
      };
      appliquer(plein && !neuf && !T.edits.has(cle));
      b.onclick = e => { e.stopPropagation(); const lect = !box.classList.contains('lecture'); if (lect) T.edits.delete(cle); else T.edits.add(cle); appliquer(lect); };
    }
  }

  let minuteur = null;
  const sauver = (t, tout = false) => { if (tout) rendreListe(); clearTimeout(minuteur); minuteur = setTimeout(async () => { await BK.db.ecrire('tournages', t); msg('Enregistré'); }, 500); };

  function brancher(t) {
    const z = T.zone || $('#toFiche');
    if (!T.zone) brancherMedias(z);
    let dateAvant = t.date || '';                                     // pour déplacer le rendez-vous de la journée si la date change
    $$('[data-c]', z).forEach(c => c.oninput = c.onchange = e => { const k = c.dataset.c; t[k] = c.value; sauver(t, /titre|date|morceau/.test(k));
      if (e.type === 'change' && /titre|morceau|idee/.test(k)) setTimeout(() => versReelLie(t), 900);
      if (e.type === 'change' && /titre/.test(k) && t.parent) setTimeout(() => synchroTour(T.liste.find(x => x.id === t.parent)), 1200); });
    $$('[data-tenue]', z).forEach(c => c.oninput = () => { t.tenues[c.dataset.tenue] = c.value; sauver(t); });
    // ---------- tenues : des photos (Médias, cloud, Discord), rangées dans la fiche et étiquetées « Tenues » + ce tournage ----------
    const image = f => /^image\//.test(f.mimeType || '');
    const enImage = async (x, role) => {                     // x : { f } (Drive) ou { dc } (Discord) → l'adresse de l'image sur le Drive, et étiquettes
      const d = await BK.img.depuisChoix(x, role);
      if (d.id) for (const k of ['c:outfits', 't:' + t.id]) await BK.etiquettes.basculer(d.id, k, true);
      return d.ref; };
    $$('[data-tph]', z).forEach(b => b.onclick = async () => {
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      const qui = b.dataset.tph, l = await BK.choisirDansMedias({ titre: 'Tenue de ' + qui, bouton: 'Ajouter', type: 'image', sujet: 'c:outfits' });
      if (!l || !l.length) return;
      msg('Ajout des photos…'); t.tenuesPhotos = t.tenuesPhotos || {}; t.tenuesPhotos[qui] = t.tenuesPhotos[qui] || [];
      for (const x of l) { try { const u = await enImage(x, 'outfits'); if (u) t.tenuesPhotos[qui].push(u); } catch (e) { console.warn(e); } await BK.audio.pause(); }
      await BK.db.ecrire('tournages', t); msg(l.length + ' photo(s) pour ' + qui); rendreFiche(); });
    $$('[data-tpx]', z).forEach(b => b.onclick = async () => { if (!await BK.confirmer('Retirer cette photo de la tenue ? (elle reste dans le Drive)')) return; const [qui, i] = b.dataset.tpx.split('|'); t.tenuesPhotos[qui].splice(+i, 1); await BK.db.ecrire('tournages', t); rendreFiche(); });
    // Miette : sur Discord, les photos de tenues (salon « outfit », ou un message qui parle de tenue) et qui les a postées
    $('#toTenuesMiette').onclick = async () => {
      const b = $('#toTenuesMiette'); b.disabled = true; b.innerHTML = '<span class="spin"></span>Miette cherche…';
      let l = []; try { l = await BK.discord.mediasVite('media', {}) || []; } catch (e) {}
      b.disabled = false; b.textContent = 'Qui porte quoi ?';
      const RE = /tenue|outfit|fringue|look|porte|portera|habit|veste|chemise|pantalon|jean|robe|chaussure|sneaker|costume/i;
      const deja = new Set(Object.values(t.tenuesPhotos || {}).flat());
      const props = [];
      for (const x of l) { if (x.video || !/\.(jpe?g|png|webp)$/i.test(x.nom || '')) continue;
        if (!(/outfit|tenue|look|style/i.test(x.salon || '') || RE.test(x.texte || ''))) continue;
        // à qui : un prénom cité dans le message, sinon celui qui a posté
        const cite = T.membres.find(m => new RegExp('\\b' + m + '\\b', 'i').test(x.texte || ''));
        const qui = cite || T.membres.find(m => m.toLowerCase() === String(x.qui || '').toLowerCase());
        if (qui) props.push({ qui, x }); }
      if (!props.length) return msg('Miette n\'a pas trouvé de photo de tenue sur Discord');
      const v = document.createElement('div'); v.className = 'voile';
      v.innerHTML = `<div class="stopbox" style="width:720px;align-items:stretch">
        <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
        <span class="dymo" style="align-self:center">🍞 Les tenues vues sur Discord</span>
        <div class="tn-props">${T.membres.map(m => { const l = props.filter(p => p.qui === m); return l.length ? `<span class="eng">${esc(m)}</span><div class="tn-l">${l.map((p, i) => `<label class="tn-p" title="${esc(p.x.texte || p.x.nom)}"><input type="checkbox" data-tn="${props.indexOf(p)}" checked><span style="background-image:url(${esc(p.x.apercu || p.x.url)})"></span><small>${esc((p.x.texte || '').slice(0, 40))}</small></label>`).join('')}</div>` : ''; }).join('')}</div>
        <span class="nt">Décoche ce qui n'est pas une tenue pour ce tournage.</span>
        <div class="stopbox-btns"><button class="btn pri" id="tnOk">Ajouter aux tenues</button><button class="btn" id="tnNon">Annuler</button></div></div>`;
      document.body.appendChild(v);
      v.querySelector('#tnNon').onclick = () => v.remove();
      v.querySelector('#tnOk').onclick = async () => {
        const ch = [...v.querySelectorAll('[data-tn]:checked')].map(c => props[+c.dataset.tn]); v.remove();
        t.tenuesPhotos = t.tenuesPhotos || {}; let n = 0;
        for (const p of ch) { try { const u = await enImage({ dc: p.x, nom: p.x.nom }, 'outfits'); if (u && !deja.has(u)) { (t.tenuesPhotos[p.qui] = t.tenuesPhotos[p.qui] || []).push(u); n++; } } catch (e) { console.warn(e); }
          msg(`Ajout ${n}/${ch.length}…`); await BK.audio.pause(); }
        await BK.db.ecrire('tournages', t); msg(n + ' photo(s) de tenue ajoutée(s)'); rendreFiche(); };
    };
    $$('.to-plans tr[data-i]', z).forEach(tr => $$('[data-p]', tr).forEach(c => c.oninput = c.onchange = () => { t.plans[+tr.dataset.i][c.dataset.p] = c.value; sauver(t); }));
    // ---------- découpage : champs qui s'agrandissent, colonnes réglables, images liées aux plans ----------
    const grandir = ta => { if (!ta.offsetParent) return; ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; };
    const grandirTous = () => $$('.to-plans textarea.auto', z).forEach(grandir);
    $$('.to-plans textarea.auto', z).forEach(ta => ta.addEventListener('input', () => grandir(ta)));
    requestAnimationFrame(grandirTous);
    $$('[data-rz]', z).forEach(h => h.onpointerdown = e => {                       // tirer la bordure d'une colonne
      e.preventDefault(); e.stopPropagation(); h.setPointerCapture(e.pointerId);
      const k = h.dataset.rz, th = h.parentElement, col = $('.to-plans colgroup', z).children[[...th.parentElement.children].indexOf(th)], x0 = e.clientX, w0 = th.getBoundingClientRect().width;
      h.onpointermove = ev => { col.style.width = Math.max(50, Math.min(700, w0 + ev.clientX - x0)) + 'px'; };
      h.onpointerup = () => { h.onpointermove = h.onpointerup = null; const c = { ...BK.reglage('tournage.cols', {}) }; c[k] = Math.round(parseFloat(col.style.width)); BK.regler('tournage.cols', c); grandirTous(); }; });
    const ajouterAuPlan = (i, u) => { const p = t.plans[i]; p.imgs = p.imgs || []; if (u && !p.imgs.includes(u)) p.imgs.push(u); };
    // glisser une image du moodboard sur un plan
    $$('.to-img[data-mi]', z).forEach(el => el.addEventListener('dragstart', e => { e.dataTransfer.setData('text/bk-moodimg', el.dataset.mi); e.dataTransfer.effectAllowed = 'copy'; }));
    $$('.to-plans tr[data-i]', z).forEach(tr => {
      tr.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('text/bk-moodimg')) { e.preventDefault(); e.stopPropagation(); tr.classList.add('survol'); } }, true);
      tr.addEventListener('dragleave', e => { if (!tr.contains(e.relatedTarget)) tr.classList.remove('survol'); });
      tr.addEventListener('drop', e => { const m = e.dataTransfer.getData('text/bk-moodimg'); if (m === '') return; e.preventDefault(); e.stopPropagation(); tr.classList.remove('survol');
        ajouterAuPlan(+tr.dataset.i, t.moodboard[+m]); sauver(t); rendreFiche(); }, true); });
    $$('[data-vx]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const [i, k] = b.dataset.vx.split('|'); t.plans[+i].imgs.splice(+k, 1); sauver(t); rendreFiche(); });
    $$('[data-ia]', z).forEach(b => b.onclick = e => {                                                     // le petit « + » : le moodboard, ou Médias
      e.stopPropagation(); $$('.to-pop').forEach(x => x.remove()); const i = +b.dataset.ia, r = b.getBoundingClientRect();
      const pop = document.createElement('div'); pop.className = 'to-pop';
      pop.innerHTML = (t.moodboard.length ? `<span class="eng">Du moodboard</span><div class="to-pop-g">${t.moodboard.map((u, k) => `<span class="to-vig${(t.plans[i].imgs || []).includes(u) ? ' on' : ''}"${BK.img.bg(u)} data-pk="${k}"><b class="to-n">${k + 1}</b></span>`).join('')}</div>` : '<span class="nt">Le moodboard est vide.</span>')
        + '<button class="btn xs" data-pm="1">＋ Depuis Médias…</button>';
      pop.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px'; pop.style.top = Math.min(r.bottom + 4, innerHeight - 260) + 'px';
      document.body.appendChild(pop);
      pop.onclick = async ev => { ev.stopPropagation(); const k = ev.target.closest('[data-pk]'), m = ev.target.closest('[data-pm]');
        if (k) { const u = t.moodboard[+k.dataset.pk], p = t.plans[i]; p.imgs = p.imgs || []; const j = p.imgs.indexOf(u); if (j >= 0) p.imgs.splice(j, 1); else p.imgs.push(u); pop.remove(); sauver(t); rendreFiche(); }
        if (m) { pop.remove(); if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
          const l = await BK.choisirDansMedias({ titre: 'Images pour le plan ' + (i + 1), bouton: 'Ajouter au plan', type: 'image', sujet: 'c:moodboard' }); if (!l || !l.length) return;
          msg('Ajout des images…'); const tags = ['t:' + t.id, 'c:moodboard', 'c:tournage'];
          for (const x of l) { try { const d = await BK.img.depuisChoix(x, 'moodboard'); if (d.ref) { if (!t.moodboard.includes(d.ref)) t.moodboard.push(d.ref); ajouterAuPlan(i, d.ref); }
              if (d.id) for (const g of tags) await BK.etiquettes.basculer(d.id, g, true); } catch (er) { console.warn(er); } await BK.audio.pause(); }
          BK.dossiers.oublier && BK.dossiers.oublier(); t.moodboardAuto = false; await BK.db.ecrire('tournages', t); msg(l.length + ' image(s) ajoutée(s) au plan ' + (i + 1) + ' et au moodboard'); rendreFiche(); } };
      setTimeout(() => document.addEventListener('pointerdown', ev => { if (!pop.contains(ev.target)) pop.remove(); }, { once: true }), 0); });
    $('#toPlan').onclick = () => { t.plans.push({ cadrage: '', action: '', duree: '', notes: '' }); sauver(t); rendreFiche(); const l = $$('.to-plans [data-p="action"]'); l.length && l[l.length - 1].focus(); };
    $$('[data-px]', z).forEach(b => b.onclick = () => { t.plans.splice(+b.dataset.px, 1); sauver(t); rendreFiche(); });
    $$('[data-haut]', z).forEach(b => b.onclick = () => { const i = +b.dataset.haut; if (!i) return; [t.plans[i - 1], t.plans[i]] = [t.plans[i], t.plans[i - 1]]; sauver(t); rendreFiche(); });
    $$('.to-doc a', z).forEach(a => a.onclick = e => { e.preventDefault(); BK.ouvrirLien(a.dataset.url); });
    $$('[data-dx]', z).forEach(b => b.onclick = () => { t.moodboardDocs.splice(+b.dataset.dx, 1); sauver(t); rendreFiche(); });
    $$('[data-mx]', z).forEach(b => b.onclick = () => { const u = t.moodboard.splice(+b.dataset.mx, 1)[0]; t.plans.forEach(p => { if (p.imgs) p.imgs = p.imgs.filter(x => x !== u); }); sauver(t); rendreFiche(); });
    $('#toMoodPlus').onclick = () => $('#toMoodIn').click();
    // en priorité : ce qui est déjà étiqueté dans Médias (moodboard, tenues, ce tournage, le morceau)
    // chaque encadré de la fiche se replie d'un clic sur son titre (et on s'en souvient)
    (() => {
      const plis = BK.reglage('tournage.plis', {});
      for (const box of $$('#toCorps > .box, #toCorps .deux-box > .box, #toCorps .to-refs')) {
        const lb = box.querySelector(':scope > .lb, :scope > .ligne-titre > .lb'); if (!lb || lb.dataset.pli) continue;
        const cle = lb.textContent.trim().replace(/[^a-zà-ÿ]/gi, '').toLowerCase() || 'x';
        lb.dataset.pli = cle; lb.classList.add('pliable'); lb.title = 'Replier / déplier';
        const tete = lb.parentElement.classList.contains('ligne-titre') ? lb.parentElement : lb; tete.classList.add('box-tete');
        lb.insertAdjacentHTML('afterbegin', `<span class="pli-fleche">${plis[cle] ? '▸' : '▾'}</span>`);
        box.classList.toggle('replie', !!plis[cle]);
        lb.onclick = e => { e.stopPropagation(); const p = BK.reglage('tournage.plis', {}); p[cle] = !p[cle]; BK.regler('tournage.plis', p);
          box.classList.toggle('replie', p[cle]); lb.querySelector('.pli-fleche').textContent = p[cle] ? '▸' : '▾'; setTimeout(grandirTous, 0); };
      }
    })();
    $('#toMoodTag').onclick = async () => {
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      // toujours par Médias : la fenêtre s'ouvre sur l'étiquette « Moodboard »
      const l = await BK.choisirDansMedias({ titre: 'Images et PDF pour le moodboard', bouton: 'Ajouter au moodboard', type: 'imagepdf', sujet: 'c:moodboard' });
      if (!l || !l.length) return;
      msg('Ajout des images…');
      const tagsMood = ['t:' + t.id, 'c:moodboard', 'c:tournage'];
      for (const x of l) {
        try {
          if (x.mime === 'application/pdf' || /\.pdf$/i.test(x.nom || '')) {                  // un PDF : en 📄 sous les images
            let pid = x.f ? x.id : ''; if (!pid && x.fichier) pid = (await BK.img.versDrive(x.fichier, x.nom, 'moodboard')).id;
            if (pid) { t.moodboardDocs = t.moodboardDocs || []; if (!t.moodboardDocs.some(q => q.id === pid)) t.moodboardDocs.push({ nom: x.nom || 'PDF', url: BK.driveUrl(pid), id: pid });
              for (const k of tagsMood) await BK.etiquettes.basculer(pid, k, true); }
            continue; }
          const d = await BK.img.depuisChoix(x, 'moodboard'), id = d.id, u = d.ref;   // Discord ou ce PC : rangé d'abord dans le Drive (moodboard)
          if (u && !t.moodboard.includes(u)) t.moodboard.push(u);                 // la fiche garde juste l'adresse de l'image
          if (id) for (const k of tagsMood) await BK.etiquettes.basculer(id, k, true);   // étiqueté tournage + moodboard, tout seul
        } catch (e) { console.warn(e); }
        await BK.audio.pause();
      }
      BK.dossiers.oublier && BK.dossiers.oublier();
      t.moodboardAuto = false; await BK.db.ecrire('tournages', t); msg(l.length + ' image(s) ajoutée(s) et étiquetées'); rendreFiche();
    };
    // les références (liens)
    const ajouterRef = async () => { const u = $('#toRefUrl').value.trim(), n = $('#toRefNote').value.trim();
      if (!/^https?:\/\//i.test(u)) { $('#toRefUrl').focus(); return msg('Colle un lien qui commence par https://'); }
      t.references = t.references || []; t.references.push({ url: u, note: n }); await BK.db.ecrire('tournages', t); msg('Référence ajoutée'); rendreFiche(); };
    $('#toRefAdd').onclick = ajouterRef;
    // ---------- Miette aide : les moodboards et les références dont on a parlé ----------
    const occupe = (b, oui) => { b.disabled = oui; if (oui) { b.dataset.t = b.textContent; b.innerHTML = '<span class="spin"></span>Miette cherche…'; } else b.textContent = b.dataset.t; };
    $('#toMoodMiette').onclick = async () => { const b = $('#toMoodMiette');
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      occupe(b, true); let l = []; try { await BK.dossiers.assurer(); l = await BK.miette.moodboardPour(t); } catch (e) { console.warn(e); } occupe(b, false);
      const ch = await BK.miette.proposer({ titre: 'Miette a trouvé ces images', vide: 'Miette n\'a pas trouvé d\'image de moodboard pour ce tournage (dossier Moodboards du Drive, ou Discord).', bouton: 'Ajouter au moodboard', items: l });
      if (!ch.length) return; msg('Ajout des images…'); let n = 0;
      for (const x of ch) { try { const d = await BK.img.depuisChoix(x, 'moodboard');
          if (d.ref && !t.moodboard.includes(d.ref)) { t.moodboard.push(d.ref); n++; }
          if (d.id) for (const k of ['t:' + t.id, 'c:moodboard', 'c:tournage']) await BK.etiquettes.basculer(d.id, k, true); } catch (e) { console.warn(e); } await BK.audio.pause(); }
      await BK.db.ecrire('tournages', t); msg(n + ' image(s) ajoutée(s) par Miette'); rendreFiche(); };
    $('#toRefMiette').onclick = async () => { const b = $('#toRefMiette');
      occupe(b, true); let l = []; try { l = await BK.miette.referencesPour(t); } catch (e) { console.warn(e); } occupe(b, false);
      const ch = await BK.miette.proposer({ titre: 'Les références dites sur Discord', vide: 'Miette n\'a pas trouvé de lien (Instagram, TikTok, YouTube…) pour ce tournage sur Discord.', bouton: 'Ajouter aux références', items: l });
      if (!ch.length) return; t.references = t.references || [];
      for (const x of ch) t.references.push({ url: x.url, note: x.note });
      await BK.db.ecrire('tournages', t); msg(ch.length + ' référence(s) ajoutée(s) par Miette'); rendreFiche(); };
    ['#toRefUrl', '#toRefNote'].forEach(k => $(k).addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') ajouterRef(); }));
    $$('[data-rval]', z).forEach(b => b.onclick = async () => { const r = t.references[+b.dataset.rval]; if (r) delete r.miette; await BK.db.ecrire('tournages', t); msg('Validée'); rendreFiche(); });
    $$('[data-rx]', z).forEach(b => b.onclick = async () => { t.references.splice(+b.dataset.rx, 1); await BK.db.ecrire('tournages', t); msg('Référence retirée'); rendreFiche(); });
    $$('.to-ref a[data-url]', z).forEach(a => a.onclick = e => { e.preventDefault(); BK.ouvrirLien(a.dataset.url); });
    $$('[data-audio]', z).forEach(b => b.onclick = () => versAudio(t.plans[+b.dataset.audio]));
    $('#toMoodIn').onchange = e => { ajouterImages(t, e.target.files); e.target.value = ''; };
    $('#toSuppr').onclick = async () => { if (!(await BK.confirmer(`Retirer « ${t.titre || 'ce reel'} » ? (rangé dans la corbeille du Drive)`))) return; await BK.db.supprimer('tournages', t.id); T.liste = T.liste.filter(x => x.id !== t.id); T.courant = null; if (T.vue !== 'tournage') T.vue = 'jours'; msg('Retiré'); if (t.parent) await synchroTour(T.liste.find(x => x.id === t.parent)); charger(); };
    $('#toRenfort').onclick = () => BK.renfortDemander ? BK.renfortDemander('decoupage', { tournage: t }) : msg('Miette pas encore disponible');
    $$('input,textarea', z).forEach(c => c.addEventListener('keydown', e => e.stopPropagation()));
  }


  // ---------- un plan du PLAN.xlsx → l'Assistant audio Reel (morceau + passage) ----------
  function passage(txt) {
    const t = String(txt || '').replace(/\s*:\s*/g, ':'), m = t.match(/(\d{1,2}):(\d{2})\s*[-–—à]\s*(\d{1,2}):(\d{2})/);
    return m ? { debut: +m[1] * 60 + +m[2], fin: +m[3] * 60 + +m[4] } : null;
  }
  async function versAudio(p) {
    const ms = await BK.db.liste('morceaux'), m = BK.inv.trouverMorceau(p.reel, ms);
    if (!m) return msg('Morceau inconnu : ' + p.reel);
    const ps = passage(p.audio);
    if (!BK.reelsPasser) return msg('Assistant audio indisponible');
    BK.reelsPasser({ morceau: m, ...(ps || {}) });
    if (!ps) setTimeout(() => BK.reelsMsg && BK.reelsMsg('Passage : ' + p.audio + ' → place le bloc à la main'), 1500);
  }

  // ---------- lire le PLAN.xlsx (dossier Tournages du Drive) ----------
  async function lirePlan() {
    if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
    msg('Lecture du PLAN.xlsx…');
    await BK.dossiers.assurer();
    const d = await BK.dossiers.get('tournage'); if (!d) return msg('Dossier Tournages introuvable (Réglages › Vos dossiers)');
    const f = (await BK.dossiers.enfants(d.id)).find(x => /plan.*\.xlsx$/i.test(x.name) || x.mimeType === 'application/vnd.google-apps.spreadsheet' && /plan/i.test(x.name));
    if (!f) return msg('Pas de PLAN.xlsx dans le dossier Tournages');
    const octets = f.mimeType === 'application/vnd.google-apps.spreadsheet'
      ? new Uint8Array(await (await BK.drive.api(`/files/${f.id}/export?mimeType=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`)).arrayBuffer())
      : await BK.drive.telecharger(f.id);
    const lignes = await BK.xlsx.lignes(octets);
    const h = lignes.findIndex(l => l.some(c => /^chanson$/i.test(c))); if (h < 0) return msg('Colonnes du PLAN non reconnues');
    const col = re => lignes[h].findIndex(c => re.test(c));
    const C = { num: col(/^$/) , chanson: col(/chanson/i), audio: col(/audio/i), plans: col(/^plans?$/i), action: col(/action/i), lieu: col(/lieu/i), jour: col(/tourn/i), enjeux: col(/enjeu/i), horaire: col(/horaire|heure/i), camera: col(/camera/i) };
    const rows = lignes.slice(h + 1).filter(l => l[C.chanson]).map(l => ({ reel: l[C.chanson], audio: l[C.audio] || '', plans: l[C.plans] || '', action: l[C.action] || '', lieu: l[C.lieu] || '',
      jour: l[C.jour] || '?', enjeux: l[C.enjeux] || '', horaire: l[C.horaire] || '', camera: C.camera >= 0 && /x/i.test(l[C.camera] || '') }));
    await BK.partage.ecrire('plan.lignes', rows.map(r => ({ reel: r.reel, audio: r.audio, jour: r.jour, plans: String(r.plans).slice(0, 80) })));   // l'Assistant audio retrouve les passages (sur tous les PC)
    montrerPlan(rows, f);
  }
  function montrerPlan(rows, f) {
    const jours = [...new Set(rows.map(r => r.jour))];
    $('#toFiche').innerHTML = `<div class="box"><div class="ligne-titre"><button class="btn sm" id="toPlanRetour">← Retour</button><span class="lb">PLAN.xlsx · ${rows.length} reels · ${jours.length} jour(s) de tournage</span>
        <button class="btn xs" id="toPlanOuvrir" style="margin-left:auto">Ouvrir dans le Drive</button></div>
        <span class="nt">Lu dans le Drive (rien n'est modifié). « Créer la fiche » range le jour de tournage dans BEESKOT Studio (moodboard, tenues, PDF…). « → Audio » prépare le passage dans l'Assistant audio Reel.</span></div>
      ${jours.map(j => { const rs = rows.filter(r => r.jour === j);
        return `<div class="box"><div class="ligne-titre"><span class="lb">Tournage ${esc(j)}</span><span class="nt" style="margin:0 12px">${esc([...new Set(rs.map(r => r.lieu.split(/\n/)[0]))].join(' · '))}</span>
          <button class="btn xs pri" data-jour="${esc(j)}" style="margin-left:auto">${T.liste.some(t => t.source === 'plan-' + j) ? '↻ Mettre à jour la fiche' : '+ Créer la fiche'}</button></div>
          ${rs.map((r, i) => `<div class="to-pl"><div class="to-pl-t"><b>${esc(r.reel)}</b><span class="nt">${esc(r.horaire)}${r.camera ? ' · 🎥' : ''}</span>
            <button class="btn xs" data-pa="${esc(j)}|${i}" title="Ouvrir ce morceau dans l'Assistant audio Reel${passage(r.audio) ? ' avec le passage déjà placé' : ''}">→ Audio</button></div>
            <span class="nt"><b>Audio :</b> ${esc(r.audio)}</span><span class="nt"><b>Plans :</b> ${esc(r.plans)}</span><span class="nt"><b>Action :</b> ${esc(r.action)}</span>
            ${r.enjeux ? `<span class="nt"><b>Enjeux :</b> ${esc(r.enjeux)}</span>` : ''}</div>`).join('')}</div>`; }).join('')}`;
    $('#toPlanOuvrir').onclick = () => BK.ouvrirLien(f.webViewLink);
    $('#toPlanRetour').onclick = () => { rendreFiche(); msg('PRÊT'); };
    $$('[data-pa]', page).forEach(b => b.onclick = () => { const [j, i] = b.dataset.pa.split('|'); versAudio(rows.filter(r => r.jour === j)[+i]); });
    $$('[data-jour]', page).forEach(b => b.onclick = async () => {
      const j = b.dataset.jour, rs = rows.filter(r => r.jour === j);
      let t = T.liste.find(x => x.source === 'plan-' + j);
      if (!t) t = await BK.db.ecrire('tournages', { niveau: 'tournage', titre: 'Tournage ' + j + ' (PLAN)', type: 'Reel', morceau: '', date: '', heure: (rs[0].horaire.match(/\d{1,2}h\d{0,2}/) || [''])[0].replace('h', ':').replace(/:$/, ':00').padStart(5, '0'), lieu: [...new Set(rs.map(r => r.lieu.split(/\n/)[0]))].join(' / '),
        idee: '', moodboard: [], plans: [], tenues: {}, materiel: [...new Set(rs.map(r => r.enjeux).filter(Boolean))].join('\n'), notes: '', source: 'plan-' + j });
      let k = 0;                                                         // chaque ligne du PLAN = un reel de ce tournage (mis à jour, jamais en double)
      for (const r of rs) { const src = 'plan-' + j + '-' + r.reel, m = BK.inv.trouverMorceau(r.reel, T.fiches || []);
        const ex = T.liste.find(x => x.source === src) || { niveau: 'reel', moodboard: [], tenues: {}, materiel: '', idee: '' };
        Object.assign(ex, { parent: t.id, ordre: k++, titre: ex.titre || r.reel, type: 'Reel', morceau: ex.morceau || (m ? m.nom : ''), source: src, notes: ex.notes || [r.audio && 'Audio : ' + r.audio, r.action, r.enjeux].filter(Boolean).join('\n'),
          plans: (ex.plans || []).length ? ex.plans : [{ cadrage: '', action: r.plans, duree: '', notes: [r.horaire, r.camera ? 'cameraman' : ''].filter(Boolean).join(' · ') }] });
        await BK.db.ecrire('tournages', ex); }
      msg('Tournage ' + j + ' prêt, avec ses ' + rs.length + ' reels'); T.tour = t; T.vue = 'tournage'; await charger(); await synchroTour(T.tour);
    });
    msg('PLAN lu ✓');
  }
  $('#toPlanXl').onclick = () => lirePlan().catch(e => msg('Lecture impossible : ' + e.message));
  // ---------- « + Ajouter un média » : des images en vrac, à glisser sur un tournage (son moodboard) ou sur une journée ----------
  $('#toMedia').onclick = async () => {
    if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
    const l = await BK.choisirDansMedias({ titre: 'Des médias pour les tournages', bouton: 'Ajouter', sujet: 'c:moodboard' });
    if (!l || !l.length) return;
    msg('Ajout des médias…'); const v = await BK.partage.lire('tournage.vrac', []).catch(() => []), vrac = Array.isArray(v) ? v : [];
    for (const x of l) { try { const d = await BK.img.depuisChoix(x, 'moodboard'); if (d.ref && !vrac.some(y => y.u === d.ref)) vrac.push({ u: d.ref, id: d.id || '', mime: x.mime || '', nom: x.nom || '' }); } catch (e) { console.warn(e); } await BK.audio.pause(); }
    await BK.partage.ecrire('tournage.vrac', vrac); T.vue = 'jours'; msg(l.length + ' média(s) ajouté(s) : glisse-les sur un tournage ou une journée'); rendreFiche();
  };

  async function ajouterImages(t, fichiers) {
    const tous = [...fichiers], pdfs = tous.filter(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)), fs = tous.filter(f => /^image\//.test(f.type));
    if (!fs.length && !pdfs.length) return msg('Des images ou des PDF');
    if (pdfs.length) { msg('Envoi des PDF…'); t.moodboardDocs = t.moodboardDocs || [];
      for (const f of pdfs) { try { const d = await BK.img.versDrive(f, f.name, 'moodboard'); if (d.id) { t.moodboardDocs.push({ nom: f.name, url: BK.driveUrl(d.id), id: d.id });
          for (const k of ['t:' + t.id, 'c:moodboard', 'c:tournage']) await BK.etiquettes.basculer(d.id, k, true); } else msg('Relie le Drive pour joindre un PDF'); } catch (e) { console.warn(e); msg('PDF pas envoyé : ' + f.name); } }
      if (!fs.length) { await BK.db.ecrire('tournages', t); msg('PDF ajouté au moodboard'); return rendreFiche(); } }
    if (t.moodboard.length + fs.length > 24) return msg('24 images maximum par moodboard');
    msg('Ajout des images…');
    for (const f of fs) { try { const d = await BK.img.versDrive(f, f.name, 'moodboard'); t.moodboard.push(d.ref || d);   // rangée dans le dossier moodboard du Drive
        if (d.id) for (const k of ['t:' + t.id, 'c:moodboard', 'c:tournage']) await BK.etiquettes.basculer(d.id, k, true); } catch (e) { console.warn(e); } await BK.audio.pause(); }
    await BK.db.ecrire('tournages', t); msg('Moodboard enregistré'); rendreFiche();
  }
  page.addEventListener('dragover', e => { if (T.courant || BK.glisse.actif()) e.preventDefault(); });
  page.addEventListener('drop', async e => { e.preventDefault();
    if (BK.glisse.actif() && !e.dataTransfer.files.length) {           // venu de Médias, lâché ailleurs : dans « Médias à ranger »
      const v = await BK.partage.lire('tournage.vrac', []).catch(() => []), vrac = Array.isArray(v) ? v : [];
      for (const x of BK.glisse.items) if (!x.dc && !vrac.some(y => y.id === x.id)) vrac.push({ u: BK.img.ref(x.id), id: x.id, mime: x.mime, nom: x.nom });
      await BK.partage.ecrire('tournage.vrac', vrac); msg('Dans « Médias à ranger » : glisse-les sur une tenue, un moodboard ou un tournage'); return rendreFiche(); }
    if (T.courant && e.dataTransfer.files.length) ajouterImages(T.courant, e.dataTransfer.files); });

  // =====================================================================
  //  TOURNAGES (v2) : un TOURNAGE = une journée (affiche, date, lieu) → dedans, les REELS qu'on y tourne.
  //  Chaque reel se déplie : infos, moodboard, découpage, tenues, matériel. Tenues / matériel du tournage = pour tous ses reels.
  // =====================================================================
  const estTour = x => x && x.niveau === 'tournage';
  const tournagesL = () => T.liste.filter(estTour).sort((a, b) => String(b.id || '').localeCompare(String(a.id || '')));   // le plus récent (créé) en premier
  const reelsDe = tr => T.liste.filter(x => !estTour(x) && x.parent === tr.id).sort((a, b) => (a.ordre || 0) - (b.ordre || 0));
  const jourFr = d => d ? new Date(d + 'T12:00').toLocaleDateString('fr-CA', { weekday: 'short', day: 'numeric', month: 'short' }) : 'date à fixer';
  const slug = n => String(n).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const idDe = u => /^drive:/.test(u || '') ? u.slice(6) : '';
  const imgDe = t => { const m = (T.fiches || []).find(y => y.nom === t.morceau); return (m && m.photo) || (t.moodboard || [])[0] || (Object.values(t.tenuesPhotos || {}).flat())[0] || ''; };

  // ---------- passage à la v2 (une seule fois, pour tout le groupe) ----------
  async function migrer() {
    if (T.liste.every(x => x.niveau)) return false;
    const deja = await BK.partage.lire('tournage.v2', false).catch(() => false);
    for (const t of T.liste.filter(x => !x.niveau)) {
      if (!deja && (t.plans || []).some(p => p.reel)) {                // une fiche du PLAN : elle devient le tournage, ses lignes deviennent ses reels
        t.niveau = 'tournage'; const vus = new Set(); let k = 0;
        for (const p of t.plans.filter(p => p.reel)) { const n = String(p.reel).trim(); if (vus.has(n.toLowerCase())) continue; vus.add(n.toLowerCase());
          const m = BK.inv.trouverMorceau(n, T.fiches || []);
          const r = await BK.db.ecrire('tournages', { niveau: 'reel', parent: t.id, ordre: k++, titre: n, type: 'Reel', morceau: m ? m.nom : '', idee: '', moodboard: [], tenues: {}, materiel: '', notes: [p.audio && 'Audio : ' + p.audio, p.notes].filter(Boolean).join('\n'),
            plans: t.plans.filter(q => String(q.reel).trim().toLowerCase() === n.toLowerCase()).map(q => ({ cadrage: q.cadrage || '', action: q.action || '', duree: q.duree || '', notes: [q.horaire, q.camera ? 'cameraman' : ''].filter(Boolean).join(' · ') })), source: (t.source || 'plan') + '-' + n });
          T.liste.push(r); }
        t.plans = [];
      } else { t.niveau = 'reel'; t.parent = ''; }
      await BK.db.ecrire('tournages', t);
    }
    // les « journées » de la 0.9.58 : chaque date devient un tournage, ses fiches deviennent ses reels
    if (!deja) {
      const jm = await BK.partage.lire('tournage.joursMedias', {}).catch(() => ({})) || {};
      const dates = [...new Set([...(await BK.partage.lire('tournage.jours', []).catch(() => []) || []), ...T.liste.filter(x => !estTour(x) && !x.parent && x.date).map(x => x.date)])];
      for (const d of dates) { const reels = T.liste.filter(x => !estTour(x) && !x.parent && x.date === d);
        let tr = T.liste.find(x => estTour(x) && x.date === d);
        if (!tr) { tr = await BK.db.ecrire('tournages', { niveau: 'tournage', titre: 'Tournage · ' + jourFr(d), type: 'Reel', date: d, heure: reels.map(x => x.heure).filter(Boolean).sort()[0] || '', lieu: [...new Set(reels.map(x => x.lieu).filter(Boolean))].join(' / '), idee: '', moodboard: [], plans: [], tenues: {}, materiel: '', notes: '' }); T.liste.push(tr); }
        tr.assets = [...(tr.assets || []), ...((jm[d] || []).map(x => typeof x === 'string' ? { u: x } : x))]; await BK.db.ecrire('tournages', tr);
        for (const r of reels) { r.parent = tr.id; await BK.db.ecrire('tournages', r); } }
      for (const e of (await BK.db.liste('evenements')).filter(e => e.tourJour)) await BK.db.supprimer('evenements', e.id).catch(() => {});
      await BK.partage.ecrire('tournage.v2', true);
      for (const tr of T.liste.filter(estTour)) await synchroTour(tr);
    }
    return true;
  }

  // ---------- Calendrier : un rendez-vous par tournage (sa date), qui cite ses reels ----------
  async function synchroTour(tr) {
    if (!tr) return;
    const evs = await BK.db.liste('evenements'), ev = evs.find(e => e.tourId === tr.id);
    if (!tr.date || !T.liste.some(x => x.id === tr.id)) { if (ev) await BK.db.supprimer('evenements', ev.id).catch(() => {}); }
    else { const rs = reelsDe(tr);
      await BK.db.ecrire('evenements', { ...(ev || {}), type: 'tournage', titre: (tr.titre || 'Tournage') + (rs.length ? ' · ' + rs.map(x => x.titre).join(', ') : ''), morceau: rs.length === 1 ? rs[0].morceau || '' : '', date: tr.date, heure: tr.heure || '', lieu: tr.lieu || '', tourId: tr.id }); }
    BK.agendaRecharger && BK.agendaRecharger();
  }
  const synchroJour = async () => {};                                   // (ancien nom, gardé pour les vieux appels)

  $('#toNouveau').onclick = async () => {
    const t = await BK.db.ecrire('tournages', { niveau: 'tournage', titre: 'Nouveau tournage', type: 'Reel', date: '', heure: '', lieu: '', idee: '', moodboard: [], plans: [], tenues: {}, materiel: '', notes: '' });
    T.neufs.add(t.id); T.liste.push(t); T.tour = t; T.courant = null; T.vue = 'tournage'; rendreListe(); rendreFiche(); const c = $('[data-tc="titre"]'); c && (c.focus(), c.select());
  };
  $('#toCal').onclick = async () => { const tr = T.vue === 'tournage' ? T.tour : null; if (!tr) return; if (!tr.date) return msg('Choisis d\'abord une date'); await synchroTour(tr); msg('Tournage dans le Calendrier ✓'); };

  // ---------- les médias : tenues (qui porte quoi), moodboard, assets — et leurs étiquettes, posées toutes seules ----------
  const meme = (a, b) => (a.id && a.id === b.id) || (a.u && a.u === b.u);
  async function etiqueter(x, cles) { const id = x.id || idDe(x.u); if (!id || /^audio:/.test(id)) return; for (const k of cles.filter(Boolean)) await BK.etiquettes.basculer(id, k, true).catch(() => {}); }
  const tagsDoc = d => { const m = (T.fiches || []).find(y => y.nom === d.morceau); return ['t:' + d.id, estTour(d) ? 'c:tournage' : '', m ? m.id : '']; };
  async function retirerDe(src, x) {
    if (src === 'vrac') { T.vrac = (T.vrac || []).filter(y => !meme(y, x)); await BK.partage.ecrire('tournage.vrac', T.vrac); }
    else if (src.startsWith('as:')) { const d = T.liste.find(y => y.id === src.slice(3)); if (d) { d.assets = (d.assets || []).filter(y => !meme(y, x)); await BK.db.ecrire('tournages', d); } }
  }
  // poser un média : sur une tenue (doc + membre), dans un moodboard, ou dans les assets d'un tournage
  async function poser(item, cible) {
    const { x, src } = item; if (!x || (!x.u && !x.id)) return;
    const u = x.u || (x.id && !/^audio:/.test(x.id) ? BK.img.ref(x.id) : ''); const d = T.liste.find(y => y.id === cible.doc); if (!d) return;
    if (cible.qui) {                                                  // une tenue : « c'est Pierre qui la porte » (une même photo peut aller à plusieurs)
      if (!u) return; d.tenuesPhotos = d.tenuesPhotos || {}; const l = d.tenuesPhotos[cible.qui] = d.tenuesPhotos[cible.qui] || [];
      if (!l.includes(u)) l.push(u); await BK.db.ecrire('tournages', d);
      await etiqueter({ ...x, u }, ['c:outfits', 'c:m-' + slug(cible.qui), ...tagsDoc(d)]);
      if (src === 'vrac' || src.startsWith('as:')) await retirerDe(src, x);
      msg(`Tenue de ${cible.qui}${estTour(d) ? ' (pour tous les reels)' : ' · ' + d.titre} ✓ étiquetée`); }
    else if (cible.mood) { if (!u || /^(audio|video)\//.test(x.mime || '')) return msg('Seules les images vont dans le moodboard');
      d.moodboard = d.moodboard || []; if (!d.moodboard.includes(u)) d.moodboard.push(u); await BK.db.ecrire('tournages', d);
      await etiqueter({ ...x, u }, ['c:moodboard', ...tagsDoc(d)]); if (src === 'vrac' || src.startsWith('as:')) await retirerDe(src, x); msg('Ajouté au moodboard de « ' + d.titre + ' »'); }
    else { if (src === 'as:' + d.id) return; d.assets = d.assets || []; if (!d.assets.some(y => meme(y, x))) d.assets.push(x); await BK.db.ecrire('tournages', d);
      await etiqueter(x, tagsDoc(d)); await retirerDe(src, x); msg('Rangé dans les Assets de « ' + d.titre + ' »'); }
    rendreFiche();
  }
  // ce que Médias connaît déjà (étiqueté pour ce tournage / ce reel) mais pas encore rangé : proposé en vert
  const fichiersTag = (...cles) => (T.fichiers || []).filter(f => { const l = BK.etiquettes.liste(T.tags || {}, f.id); return cles.every(k => l.includes(k)); });
  const propTenues = (d, qui) => fichiersTag('t:' + d.id, 'c:outfits', 'c:m-' + slug(qui)).filter(f => /^image\//.test(f.mimeType || '') && !((d.tenuesPhotos || {})[qui] || []).includes(BK.img.ref(f.id)) && !T.non.has(d.id + '|' + f.id));
  const propMood = d => fichiersTag('t:' + d.id, 'c:moodboard').filter(f => /^image\//.test(f.mimeType || '') && !(d.moodboard || []).includes(BK.img.ref(f.id)) && !T.non.has(d.id + '|' + f.id));
  const propAssets = d => { if (!estTour(d)) return []; const ids = new Set((d.assets || []).map(x => x.id || idDe(x.u)));
    const pris = new Set([...(d.moodboard || []), ...Object.values(d.tenuesPhotos || {}).flat()].map(idDe));
    return fichiersTag('t:' + d.id).filter(f => !ids.has(f.id) && !pris.has(f.id) && !T.non.has(d.id + '|' + f.id)).map(f => ({ id: f.id, mime: f.mimeType, nom: f.name })); };

  const vign = (x, src, prop) => { const audio = /^audio\//.test(x.mime || '') || x.audio, video = /^video\//.test(x.mime || '');
    const bg = audio ? '' : x.u ? BK.img.bg(x.u) : x.id ? BK.img.bg(BK.img.ref(x.id)) : '';
    return `<span class="to-med${prop ? ' mi-prop' : ''}${audio ? ' audio' : ''}" draggable="true" data-med="${esc(JSON.stringify(x))}" data-src="${esc(src)}"${bg} title="${esc(x.nom || '')}${prop ? ' · trouvé dans Médias : ✓ pour valider' : ' · glisse-le sur une tenue, un moodboard ou un tournage'}">${audio ? '♪' : video ? '<i class="to-med-v">▶</i>' : ''}
      ${prop ? `<button class="mi-val" data-pval="${esc(src)}" title="C'est bon">✓</button>` : ''}<button class="md-x" data-medx="${esc(src)}">✕</button></span>`; };
  const DOS = ['Tenues', 'Moodboard', 'Lumière / déco', 'Audio', 'Vidéo', 'Divers'];
  const dossierDe = x => { const tg = x.id ? BK.etiquettes.liste(T.tags || {}, x.id) : [];
    if (/^audio\//.test(x.mime || '') || x.audio) return 'Audio';
    if (tg.includes('c:outfits')) return 'Tenues';
    if (tg.includes('c:moodboard') || tg.includes('c:inspi')) return 'Moodboard';
    if (tg.includes('c:lumiere') || tg.includes('c:scenographie')) return 'Lumière / déco';
    if (/^video\//.test(x.mime || '')) return 'Vidéo';
    return 'Divers'; };
  // une zone « tenues » : toutes les photos sur une rangée, et sous chacune qui la porte (« Yacine », « Pierre, Baptiste »…)
  // (dans la fiche, rien ne change : tenuesPhotos[membre] = [photos] ; une même photo peut être chez plusieurs membres)
  const quiPorte = (d, u) => T.membres.filter(m => ((d.tenuesPhotos || {})[m] || []).includes(u));
  const photosTenues = d => { const l = []; for (const m of [...T.membres, ...Object.keys(d.tenuesPhotos || {})]) for (const u of (d.tenuesPhotos || {})[m] || []) if (!l.includes(u)) l.push(u); return l; };
  const zoneTenues = (d, titre, note = '') => {
    const props = {}; for (const m of T.membres) for (const f of propTenues(d, m)) (props[f.id] = props[f.id] || []).push(m);
    return `<div class="box tt-tenues"><span class="lb">${titre}${note ? ` <small class="tt-note">· ${note}</small>` : ''}</span>
      <div class="to-tenue-ph tt-zone" data-tz="${d.id}|">
        ${photosTenues(d).map(u => { const q = quiPorte(d, u); return `<div class="to-tph-c"><div class="to-tph" draggable="true" data-med="${esc(JSON.stringify({ u }))}" data-src="tenue"${BK.img.bg(u)}>${pastille((d.qui || {})[u])}<button class="md-x" data-ttx="${d.id}|${esc(u)}" title="Retirer cette photo">✕</button></div>
          <button class="to-tph-qui${q.length ? '' : ' vide'}" data-tqui="${d.id}|${esc(u)}" title="Changer qui la porte">${esc(q.join(', ') || 'Qui ?')}</button></div>`; }).join('')}
        ${Object.entries(props).map(([f, q]) => `<div class="to-tph-c"><div class="to-tph mi-prop"${BK.img.bg(BK.img.ref(f))} title="Étiqueté tenue dans Médias : ✓ pour valider"><button class="mi-val" data-tpv="${d.id}|${esc(q.join(','))}|${f}">✓</button></div><span class="to-tph-qui">${esc(q.join(', '))}</span></div>`).join('')}
        <button class="to-tph to-tph-plus" data-tph2="${d.id}|" title="Choisir dans Médias (ou glisse une photo ici)">＋<small>Photo</small></button></div></div>`; };
  // la petite fenêtre « Qui la porte ? » : une case par membre (plusieurs possibles)
  const choisirQui = (actuels = []) => new Promise(ok => {
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = `<div class="stopbox to-qui-box"><span class="dymo" style="align-self:center">Qui la porte ?</span>
      <div class="chips" style="justify-content:center">${T.membres.map(m => `<button class="btn sm${actuels.includes(m) ? ' on' : ''}" data-m="${esc(m)}">${esc(m)}</button>`).join('')}</div>
      <div class="stopbox-btns"><button class="btn pri" data-c="ok">OK</button><button class="btn" data-c="x">Annuler</button></div></div>`;
    document.body.appendChild(v);
    v.onclick = e => { const b = e.target.closest('button'); if (!b) { if (e.target === v) { v.remove(); ok(null); } return; }
      if (b.dataset.m) return b.classList.toggle('on');
      const l = [...v.querySelectorAll('[data-m].on')].map(x => x.dataset.m); v.remove(); ok(b.dataset.c === 'ok' ? l : null); };
  });
  // changer qui porte une photo déjà là
  async function changerQui(d, u) {
    const avant = quiPorte(d, u), apres = await choisirQui(avant); if (!apres) return;
    if (!apres.length) return msg('Choisis au moins une personne (ou ✕ pour retirer la photo)');
    d.tenuesPhotos = d.tenuesPhotos || {}; const id = idDe(u);
    for (const m of T.membres) { const l = d.tenuesPhotos[m] = d.tenuesPhotos[m] || [], dedans = l.includes(u);
      if (apres.includes(m) && !dedans) { l.push(u); if (id) await BK.etiquettes.basculer(id, 'c:m-' + slug(m), true).catch(() => {}); }
      if (!apres.includes(m) && dedans) { l.splice(l.indexOf(u), 1); if (id) await BK.etiquettes.basculer(id, 'c:m-' + slug(m), false).catch(() => {}); } }
    await BK.db.ecrire('tournages', d); msg('Tenue : ' + apres.join(', ') + ' ✓'); rendreFiche();
  }
  const zoneAssets = d => { const val = d.assets || [], pr = propAssets(d);
    const plus = `<button class="btn xs to-as-plus" data-asadd="${d.id}" title="Choisis des médias dans Médias : ils arrivent dans les Assets de ce tournage">＋ Ajouter</button>`;
    if (!val.length && !pr.length) return `<div class="to-assets"><div class="to-as-tete"><span class="eng">Assets</span><span class="nt">Aucun média pour l'instant</span>${plus}</div></div>`;
    const g = DOS.map(n => ({ n, v: val.filter(x => dossierDe(x) === n), p: pr.filter(x => dossierDe(x) === n) })).filter(x => x.v.length || x.p.length);
    const ouvert = BK.reglage('tournage.assetsOuverts', {})[d.id];
    if (!ouvert) return `<div class="to-assets ferme" data-asouv="${d.id}" role="button" tabindex="0"><span class="eng">▸ Assets</span><b>${val.length + pr.length}</b><span class="nt">${g.map(x => esc(x.n) + ' ' + (x.v.length + x.p.length)).join(' · ')}</span>${pr.length ? `<span class="to-as-nb mi-txt">${pr.length} à valider</span>` : ''}${plus}</div>`;
    return `<div class="to-assets"><div class="to-as-tete"><button class="to-as-tete" data-asouv="${d.id}"><span class="eng">▾ Assets</span><span class="nt">${val.length + pr.length} média(s) · glisse-les sur une tenue ou un moodboard</span></button>${plus}</div><div class="to-as-rang">${g.map(x => `<div class="to-as-dos"><span class="to-as-t">${esc(x.n)} <small>${x.v.length + x.p.length}</small></span>
      <div class="to-meds">${x.v.map(y => vign(y, 'as:' + d.id)).join('')}${x.p.map(y => vign(y, 'prop:' + d.id, true)).join('')}</div></div>`).join('')}</div></div>`; };

  // ---------- la liste des tournages (les affiches) + les reels qui n'ont pas encore de tournage ----------
  async function rendreTournages() {
    const z = $('#toFiche'), auj = BK.auj();
    prechargerPartage();                                                // sans attendre le Drive (il est relu en fond à chaque chargement)
    const affiche = tr => { const rs = reelsDe(tr), img = tr.couverture || '';
      return `<div class="to-affiche tt-aff${img ? '' : ' sans'}${(tr.date || '9') < auj ? ' passe' : ''}${tr.fini ? ' fini' : ''}" data-tour="${tr.id}"${couvBg(tr)} title="Clic : déplier / replier">
        <span class="to-af-voile"></span><span class="to-af-txt"><span class="eng">${esc(nomJ(tr))}${tr.fini ? ' · ✓ fait' : ''}</span><b class="dymo">${esc(tr.titre || 'Tournage')}</b>
          <span class="nt">${esc(jourFr(tr.date))}${tr.heure ? ' · ' + esc(tr.heure) : ''}${tr.lieu ? ' · ' + esc(tr.lieu) : ''}</span>
          ${rs.length ? `<span class="nt to-af-chiffres">${rs.length} reel(s) : ${esc(rs.map(x => x.titre).join(', ')).slice(0, 120)}</span>` : ''}</span>
        ${img ? `<button class="btn xs to-af-x to-af-cad" data-trcad="${tr.id}" title="Choisir la partie de la photo qu'on voit">✥ Cadrer</button>` : ''}<button class="btn xs to-af-x" data-trx="${tr.id}" title="Retirer ce tournage (ses reels restent, le tournage va dans la corbeille du Drive)">🗑 Retirer</button><span class="to-af-pli">${T.vue === 'tournage' && T.tour && T.tour.id === tr.id ? '▾ Replier' : 'Ouvrir ▸'}</span></div>`; };
    const sans = T.liste.filter(x => !estTour(x) && !x.parent);
    const carteReel = x => `<div class="to-carte" draggable="true" data-tid="${x.id}"><span class="to-c-img"${BK.img.bg(imgDe(x))}>${imgDe(x) ? '' : '♪'}</span>
        <span class="to-c-txt"><span class="eng">${esc(x.type || 'Reel')}${x.morceau ? ' · ' + esc(x.morceau) : ''}</span><b>${esc(x.titre || 'Sans titre')}</b><span class="nt">${(x.plans || []).length} plan(s)</span></span>
        <span class="to-c-btns"><button class="btn xs" data-ouvre="${x.id}">Ouvrir</button><button class="btn xs" data-reelx="${x.id}" title="Retirer ce reel (corbeille du Drive)">🗑</button></span></div>`;
    z.innerHTML = `<div class="to-jours">
      ${T.vrac.length ? `<div class="to-vrac"><span class="eng">Médias à ranger</span><div class="to-meds">${T.vrac.map(x => vign(x, 'vrac')).join('')}</div></div>` : ''}
      <div class="ligne-titre"><span class="lb">Tournages</span><span class="nt" style="margin:0 0 0 10px">Un tournage = une journée. Glisse un reel sur un tournage pour l'y mettre.</span></div>
      ${tournagesL().length ? `<div class="to-grille">${tournagesL().map(affiche).join('')}</div>` : '<span class="nt">Pas encore de tournage.</span>'}
      <div class="to-jour sans" data-sans="1"><div class="to-jour-t"><span class="eng">Reels pas encore dans un tournage</span><span class="nt">${sans.length}</span></div>
        <div class="to-jour-l">${sans.map(carteReel).join('') || '<span class="nt to-jour-vide">Les reels validés (Miette propose) arrivent ici.</span>'}</div></div></div>`;
    $$('.tt-aff', z).forEach(a => a.onclick = e => { if (e.target.closest('[data-trx],[data-trcad]') || a.classList.contains('cadrage')) return; ouvrirTour(a.dataset.tour); });
    $$('[data-trcad]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const tr = T.liste.find(x => x.id === b.dataset.trcad); if (tr) cadrer(b.closest('.tt-aff'), tr, () => { rendreListe(); BK.tournageWeb && BK.tournageWeb.bientot && BK.tournageWeb.bientot(3000); }); });
    $$('[data-trx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const tr = T.liste.find(x => x.id === b.dataset.trx); if (!tr) return;
      if (!(await BK.confirmer(`Retirer le tournage « ${tr.titre || 'Tournage'} » ? Ses reels restent (dans « pas encore dans un tournage »). Le tournage va dans la corbeille du Drive.`))) return;
      for (const r of reelsDe(tr)) { r.parent = ''; await BK.db.ecrire('tournages', r); } await BK.db.supprimer('tournages', tr.id); T.liste = T.liste.filter(x => x.id !== tr.id); await synchroTour(tr).catch(() => {}); T.tour = null; msg('Tournage retiré'); charger(); });
    $$('[data-reelx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = T.liste.find(x => x.id === b.dataset.reelx); if (!r) return;
      if (!(await BK.confirmer(`Retirer le reel « ${r.titre || 'ce reel'} » ? (rangé dans la corbeille du Drive)`))) return;
      await BK.db.supprimer('tournages', r.id); T.liste = T.liste.filter(x => x.id !== r.id); msg('Reel retiré'); charger(); });
    $$('[data-ouvre]', z).forEach(b => b.onclick = e => { e.stopPropagation(); T.courant = T.liste.find(x => x.id === b.dataset.ouvre); T.vue = 'fiche'; rendreListe(); rendreFiche(); });
    glisser(z);
    // le tournage ouvert se déplie juste sous sa rangée de cartes (toute la largeur) ; recliquer sa carte le replie
    if (T.tour && T.vue === 'tournage') {
      const carte = z.querySelector(`.tt-aff[data-tour="${CSS.escape(T.tour.id)}"]`), g = carte && carte.parentElement;
      if (carte) { carte.classList.add('on');
        const corps = document.createElement('div'); corps.className = 'to-deplie'; corps.id = 'toTourCorps';
        const placer = () => { const cartes = [...g.children].filter(x => x.classList.contains('tt-aff')), n = Math.max(1, getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length),
            i = cartes.indexOf(carte), fin = cartes[Math.min(cartes.length - 1, Math.floor(i / n) * n + n - 1)]; fin.after(corps); };
        placer(); await rendreTournage(corps);
        clearTimeout(T.tPlacer); new ResizeObserver(() => { clearTimeout(T.tPlacer); T.tPlacer = setTimeout(placer, 120); }).observe(g);
        if (T.defiler) { T.defiler = false; setTimeout(() => carte.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); } }
    }
  }
  // un clic sur un tournage : il se déplie ; un 2e clic : il se replie
  // les 2 listes partagées du tournage : lues sur ce PC immédiatement (pas d'attente du Drive au clic), puis rafraîchies en fond
  function prechargerPartage() {
    const tab = v => Array.isArray(v) ? v : [];
    if (!T.non) T.non = new Set(tab(BK.reglage('partage.tournage.assetsNon', undefined) ?? BK.reglage('tournage.assetsNon', [])));
    if (!T.vrac) T.vrac = tab(BK.reglage('partage.tournage.vrac', undefined) ?? BK.reglage('tournage.vrac', []));
    if (T.partageLu) return; T.partageLu = true;
    Promise.all([BK.partage.lire('tournage.assetsNon', []).catch(() => null), BK.partage.lire('tournage.vrac', []).catch(() => null)]).then(([n, v]) => {
      const avant = JSON.stringify([[...T.non], T.vrac]);
      if (Array.isArray(n)) T.non = new Set(n); if (Array.isArray(v)) T.vrac = v;
      if (JSON.stringify([[...T.non], T.vrac]) !== avant && T.vue !== 'fiche') rendreFiche(); });
  }
  function ouvrirTour(id) { const deja = T.tour && T.tour.id === id && T.vue === 'tournage';
    T.tour = deja ? null : T.liste.find(x => x.id === id); T.courant = null; T.vue = deja ? 'jours' : 'tournage'; T.defiler = !deja; rendreListe(); rendreFiche(); }

  // ---------- un tournage ouvert : ses infos, ses tenues et son matériel (pour tous), ses assets, et ses reels qui se déplient ----------
  // ---------- couverture : son cadrage (où on regarde dans l'image), gardé en % dans tr.cadreCouv ----------
  function couvBg(tr) {
    const a = BK.img.bg(tr.couverture || ''), c = tr.cadreCouv; if (!a || !c) return a;
    const st = `background-position:${+c.x}% ${+c.y}%;`;
    return a.includes(' style="') ? a.replace(' style="', ' style="' + st) : a + ` style="${st}"`;
  }
  function cadrer(el, tr, fini) {
    if (el.classList.contains('cadrage')) return;
    el.classList.add('cadrage'); const c = tr.cadreCouv = { x: 50, y: 50, ...(tr.cadreCouv || {}) };
    const ok = document.createElement('button'); ok.className = 'btn xs pri to-af-ok'; ok.textContent = '✓ OK'; el.appendChild(ok);
    const aide = document.createElement('span'); aide.className = 'to-af-aide'; aide.textContent = 'Glisse l\'image pour la cadrer'; el.appendChild(aide);
    let taille = null; const m = /url\(['"]?([^'")]+)/.exec(el.style.backgroundImage || '');
    if (m) { const im = new Image(); im.onload = () => taille = [im.naturalWidth, im.naturalHeight]; im.src = m[1]; }
    const bloque = e => { if (e.target !== ok) e.stopPropagation(); }; el.addEventListener('click', bloque, true);
    el.onpointerdown = e => { if (e.target === ok) return; e.preventDefault(); el.setPointerCapture(e.pointerId);
      const W = el.clientWidth, H = el.clientHeight, x0 = e.clientX, y0 = e.clientY, c0 = { ...c };
      let dx = W, dy = H;                                                   // de combien l'image dépasse (sinon on bouge à vue)
      if (taille) { const k = Math.max(W / taille[0], H / taille[1]); dx = taille[0] * k - W; dy = taille[1] * k - H; }
      el.onpointermove = ev => { if (dx > 1) c.x = Math.max(0, Math.min(100, c0.x - (ev.clientX - x0) / dx * 100));
        if (dy > 1) c.y = Math.max(0, Math.min(100, c0.y - (ev.clientY - y0) / dy * 100));
        el.style.backgroundPosition = `${c.x.toFixed(1)}% ${c.y.toFixed(1)}%`; };
      el.onpointerup = () => { el.onpointermove = el.onpointerup = null; }; };
    ok.onclick = async e => { e.stopPropagation(); el.removeEventListener('click', bloque, true); el.onpointerdown = null; el.classList.remove('cadrage'); ok.remove(); aide.remove();
      c.x = Math.round(c.x * 10) / 10; c.y = Math.round(c.y * 10) / 10; await BK.db.ecrire('tournages', tr); msg('Cadrage gardé'); fini && fini(); };
  }
  // le contenu d'un tournage ouvert (utilisé par la page, et par le lien web du cameraman)
  function corpsTournage(tr, rs, ouvert) {
    const etape = r => { const x = (T.reels || []).find(y => y.tournage === r.id); return x ? ETAPES_R[x.statut || 'idee'] : ''; };
    return `
      <div class="to-fiche-barre"><button class="btn sm" id="toCouv" style="margin-left:auto" title="Une image en fond de l'en-tête (facultatif)">🖼 ${tr.couverture ? 'Changer la couverture' : 'Image de couverture'}</button>${tr.couverture ? '<button class="btn sm" id="toCouvX" title="Enlever l\'image de couverture">✕</button>' : ''}
        <button class="btn sm to-fini${tr.fini ? ' on' : ''}" id="toFiniT">${tr.fini ? '✓ Fait' : esc(nomJ(tr)) + ' fini'}</button></div>
      ${T.vrac.length ? `<div class="to-vrac"><span class="eng">Médias à ranger</span><div class="to-meds">${T.vrac.map(x => vign(x, 'vrac')).join('')}</div></div>` : ''}
      <div class="box"><span class="lb">Le tournage</span><div class="to-infos">
        <label class="large"><span class="eng">Nom</span><input class="fld" data-tc="titre" value="${esc(tr.titre)}"></label>
        <label><span class="eng">Type de journée</span><select class="fld" data-tc="journee">${JOURNEES.map(x => `<option${nomJ(tr) === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
        <label><span class="eng">Date</span><input class="fld" type="date" data-tc="date" value="${esc(tr.date)}"></label>
        <label><span class="eng">Heure</span><input class="fld" type="time" data-tc="heure" value="${esc(tr.heure)}"></label>
        <label class="large"><span class="eng">Lieu</span><input class="fld" data-tc="lieu" value="${esc(tr.lieu)}" placeholder="ex. Studio BEESKOT"></label>
        <label class="large"><span class="eng">L'idée de la journée</span><input class="fld" data-tc="idee" value="${esc(tr.idee)}"></label></div></div>
      <div class="box tt-reels"><div class="ligne-titre"><span class="lb">Les reels de ce tournage</span><button class="btn xs" id="toNvReel" style="margin-left:auto">+ Ajouter un reel</button></div>
        ${rs.map(r => `<div class="tt-reel${r.id === ouvert ? ' ouvert' : ''}" data-rid="${r.id}">
          <div class="tt-reel-t to-carte" draggable="true" data-tid="${r.id}"><span class="to-c-img"${BK.img.bg(imgDe(r))}>${imgDe(r) ? '' : '♪'}</span>
            <span class="to-c-txt"><span class="eng">${esc(r.type || 'Reel')}${r.morceau ? ' · ' + esc(r.morceau) : ''}${etape(r) ? ' · reel : ' + esc(etape(r)) : ''}</span><b>${esc(r.titre || 'Sans titre')}</b>
              <span class="nt">${pasTexte(r) ? '♪ ' + pasTexte(r) + ' · ' : ''}${(r.plans || []).length} plan(s) · ${(r.moodboard || []).length} image(s) · ${Object.values(r.tenuesPhotos || {}).flat().length} tenue(s)</span></span>
            <span class="to-c-btns">${(T.reels || []).some(x => x.tournage === r.id) ? `<button class="btn xs" data-voir="${r.id}">Voir le reel</button>` : `<button class="btn xs" data-reel="${r.id}" title="Crée la carte dans l'onglet Reels">→ Reels</button>`}
              <button class="btn xs tt-ordre" data-monte="${r.id}" title="Monter">↑</button><button class="btn xs tt-ordre" data-descend="${r.id}" title="Descendre">↓</button><button class="btn xs" data-sortir="${r.id}" title="Le sortir de ce tournage">↩</button><button class="btn xs tt-pli" data-plir="${r.id}">${r.id === ouvert ? '▾ Replier' : '▸ Déplier'}</button></span></div>
          ${r.id === ouvert ? '<div class="tt-reel-corps" id="toReelCorps"></div>' : ''}</div>`).join('') || '<span class="nt">Pas encore de reel : « + Ajouter un reel », ou glisse un reel sur ce tournage depuis la liste des tournages.</span>'}</div>
      ${boiteItineraire(tr, rs)}
      ${zoneTenues(tr, 'Tenues', 'pour tous les reels')}
      ${zoneAssets(tr)}
      <div class="box"><span class="lb">Matériel et notes · tout le tournage</span>
        <textarea class="fld" data-tc="materiel" rows="3" placeholder="ex. 2 caméras, trépied, lampes Globe en rouge">${esc(tr.materiel)}</textarea>
        <textarea class="fld" data-tc="notes" rows="2" placeholder="Notes pour l'équipe…" style="margin-top:8px">${esc(tr.notes)}</textarea>
        <button class="btn xs" id="toSupprT" style="margin-top:8px;align-self:flex-start">Retirer ce tournage</button></div>`;
  }
  async function rendreTournage(z) {
    const tr = T.tour; if (!tr || !z) return;
    if (!T.non || !T.vrac) prechargerPartage();                         // tout de suite avec ce que ce PC connaît ; le Drive suit en fond
    const rs = reelsDe(tr), img = tr.couverture || '', ouvert = T.courant && T.courant.parent === tr.id ? T.courant.id : '';
    const etape = r => { const x = (T.reels || []).find(y => y.tournage === r.id); return x ? ETAPES_R[x.statut || 'idee'] : ''; };
    z.innerHTML = corpsTournage(tr, rs, ouvert);
    $('#toPdf').disabled = $('#toVeo').disabled = false; $('#toCal').disabled = !tr.date;
    $('#toCouv').onclick = async () => { const l = await BK.choisirDansMedias({ titre: 'Image de couverture', bouton: 'Choisir', type: 'image' }); if (!l || !l.length) return;
      try { const d = await BK.img.depuisChoix(l[0], 'moodboard'); if (d.ref) { tr.couverture = d.ref; delete tr.cadreCouv; await BK.db.ecrire('tournages', tr); rendreFiche(); rendreListe(); } } catch (e) { msg('Image impossible'); } };
    const cx = $('#toCouvX'); if (cx) cx.onclick = async () => { delete tr.couverture; await BK.db.ecrire('tournages', tr); rendreFiche(); };
    $('#toFiniT').onclick = async () => { tr.fini = !tr.fini; await BK.db.ecrire('tournages', tr); for (const r of rs) if (!!r.fini !== tr.fini) await finir(r, true); msg(tr.fini ? nomJ(tr) + ' fini ✓' + (rs.length ? ' : ses reels passent à « Tourné »' : '') : nomJ(tr) + ' remis à faire'); rendreFiche(); };
    let dateAvant = tr.date;
    $$('[data-tc]', z).forEach(c => c.oninput = c.onchange = e => { tr[c.dataset.tc] = c.value; sauver(tr, c.dataset.tc === 'titre' || c.dataset.tc === 'date');
      if (e.type === 'change' && /titre|date|heure|lieu|journee/.test(c.dataset.tc)) setTimeout(() => synchroTour(tr), 900);
      if (e.type === 'change' && c.dataset.tc === 'journee') { rendreListe(); rendreFiche(); }
      if (e.type === 'change' && c.dataset.tc === 'date' && dateAvant !== tr.date) dateAvant = tr.date; });
    brancherItineraire(z, tr, rs);
    $('#toNvReel').onclick = async () => { const r = await BK.db.ecrire('tournages', { niveau: 'reel', parent: tr.id, ordre: rs.length, titre: 'Nouveau reel', type: 'Reel', morceau: '', idee: '', moodboard: [], plans: [], tenues: {}, materiel: '', notes: '' });
      T.neufs.add(r.id); T.liste.push(r); T.courant = r; await synchroTour(tr); rendreFiche(); const c = $('#toReelCorps [data-c="titre"]'); c && (c.focus(), c.select()); };
    $$('[data-plir]', z).forEach(b => b.onclick = e => { e.stopPropagation(); T.courant = T.courant && T.courant.id === b.dataset.plir ? null : T.liste.find(x => x.id === b.dataset.plir); rendreFiche(); });
    // ↑ ↓ (téléphone : on ne peut pas glisser au doigt) : change l'ordre des reels du tournage
    $$('[data-monte],[data-descend]', z).forEach(b => b.onclick = async e => { e.stopPropagation();
      const r = T.liste.find(x => x.id === (b.dataset.monte || b.dataset.descend)), tr = r && T.liste.find(x => x.id === r.parent); if (!tr) return;
      const l = reelsDe(tr), i = l.indexOf(r), j = i + (b.dataset.monte ? -1 : 1); if (i < 0 || j < 0 || j >= l.length) return;
      [l[i], l[j]] = [l[j], l[i]]; for (let k = 0; k < l.length; k++) if (l[k].ordre !== k) { l[k].ordre = k; await BK.db.ecrire('tournages', l[k]); }
      await synchroTour(tr); rendreListe(); rendreFiche(); });
    $$('.tt-reel-t', z).forEach(h => h.onclick = e => { if (e.target.closest('button')) return; h.querySelector('[data-plir]').click(); });
    $$('[data-sortir]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = T.liste.find(x => x.id === b.dataset.sortir); r.parent = ''; await BK.db.ecrire('tournages', r); if (T.courant === r) T.courant = null; await synchroTour(tr); msg('« ' + r.titre + ' » sorti du tournage'); rendreListe(); rendreFiche(); });
    $$('[data-reel]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); await versReels(T.liste.find(x => x.id === b.dataset.reel)); rendreFiche(); });
    $$('[data-voir]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const r = (T.reels || []).find(x => x.tournage === b.dataset.voir); r && BK.suiviOuvrir && BK.suiviOuvrir(r.id); });
    $('#toSupprT').onclick = async () => { if (!(await BK.confirmer(`Retirer le tournage « ${tr.titre} » ? Ses reels restent (dans « pas encore dans un tournage »).`))) return;
      for (const r of rs) { r.parent = ''; await BK.db.ecrire('tournages', r); } await BK.db.supprimer('tournages', tr.id); T.liste = T.liste.filter(x => x.id !== tr.id); await synchroTour(tr); T.tour = null; T.vue = 'jours'; msg('Tournage retiré'); charger(); };
    brancherMedias(z);
    glisser(z);
    if (ouvert) { const c = $('#toReelCorps'); c.innerHTML = corpsFiche(T.courant, true); T.zone = c; brancher(T.courant); brancherPas(c, T.courant); T.zone = null; brancherMedias(c); glisser(c); modeLecture(c, T.courant); }
    modeLecture(z, tr, '#toReelCorps');
  }
  // ---------- l'itinéraire de la journée : l'ordre le plus court pour faire tous les plans (voir js/itineraire.js) ----------
  function boiteItineraire(tr, rs) {
    const v = BK.itineraire.vue(tr, rs), I = BK.itineraire;
    const corps = v.vide ? `<span class="nt">Écris le <b>Lieu</b> de chaque plan dans le découpage (une adresse suffit, ou la ville + le nom du lieu). Le logiciel trouve l'ordre le plus court pour tout tourner sans repasser au même endroit.</span>`
      : v.aCalculer ? `<span class="nt">${v.n} lieu${v.n > 1 ? 'x' : ''} dans le découpage${v.sans ? ` · ${v.sans} plan${v.sans > 1 ? 's' : ''} sans lieu` : ''}. Clique « Calculer l'itinéraire ».</span>`
      : `${v.perime ? '<span class="nt tt-iti-av">Les lieux ou le départ ont changé depuis le dernier calcul : clique « Recalculer ».</span>' : ''}
        ${v.etapes.length ? `<ol class="tt-iti">${v.etapes.map(e => `<li><span class="tt-iti-n">${e.n}</span><div><b>${esc(e.lieu)}</b><span class="nt">${esc(I.plansTxt(e.plans))}${e.n > 1 || tr.itineraire.dep ? ' · ' + I.kmTxt(e.km) + (e.n > 1 ? ' depuis l\'arrêt précédent' : ' depuis le départ') : ''}</span></div></li>`).join('')}</ol>` : ''}
        ${v.hors.length ? `<div class="tt-iti-ko"><span class="eng">Pas placés sur la carte</span>${v.hors.map(a => `<span class="nt"><b>${esc(a.lieu)}</b> · ${esc(I.plansTxt(a.plans))} : précise l'adresse (rue, ville) puis « Recalculer ».</span>`).join('')}</div>` : ''}
        ${v.etapes.length ? `<span class="nt">${v.etapes.length} arrêt${v.etapes.length > 1 ? 's' : ''} · environ ${I.kmTxt(v.km)} à vol d'oiseau (Google Maps calcule la vraie route).</span>` : ''}
        <div class="chips">${v.liens.map((l, i) => `<button class="btn sm${i ? '' : ' pri'}" data-itiurl="${esc(l.url)}">${esc(l.titre)}</button>`).join('')}</div>`;
    return `<div class="box tt-itin" data-lect="1"><div class="ligne-titre"><span class="lb">Itinéraire du jour</span>
        <button class="btn xs pri" id="toItiCalc" style="margin-left:auto"${v.vide ? ' disabled' : ''}>${tr.itineraire ? 'Recalculer' : 'Calculer l\'itinéraire'}</button></div>
      <label class="large"><span class="eng">Point de départ (facultatif)</span><input class="fld" data-tc="depart" value="${esc(tr.depart || '')}" placeholder="ex. Studio BEESKOT, 1234 rue Saint-Denis, Montréal" autocomplete="off"></label>
      ${corps}</div>`;
  }
  function brancherItineraire(z, tr, rs) {
    $$('[data-itiurl]', z).forEach(b => b.onclick = () => BK.ouvrirLien(b.dataset.itiurl));
    const c = $('#toItiCalc', z); if (!c) return;
    c.onclick = async () => { c.disabled = true; const txt = c.textContent;
      try { await BK.itineraire.calculer(tr, rs, (i, n, l) => { c.textContent = `Je cherche ${i}/${n}…`; msg('Recherche : ' + l); });
        await BK.db.ecrire('tournages', tr); const v = BK.itineraire.vue(tr, rs); msg(v.etapes.length + ' arrêt(s) placé(s)' + (v.hors.length ? ' · ' + v.hors.length + ' adresse(s) introuvable(s)' : '')); rendreFiche(); }
      catch (e) { console.warn(e); c.disabled = false; c.textContent = txt; msg('Itinéraire impossible : ' + (e.message || e)); } };
  }
  // les boutons des zones médias (tenues, assets, propositions vertes)
  function brancherMedias(z) {
    $$('[data-asouv]', z).forEach(b => b.onclick = e => { if (e.target.closest('[data-asadd]')) return; const o = BK.reglage('tournage.assetsOuverts', {}); o[b.dataset.asouv] = !o[b.dataset.asouv]; BK.regler('tournage.assetsOuverts', o); rendreFiche(); });
    $$('[data-ttx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); if (!await BK.confirmer('Retirer cette photo des tenues ? (elle reste dans le Drive)')) return;
      const k = b.dataset.ttx.indexOf('|'), d = T.liste.find(x => x.id === b.dataset.ttx.slice(0, k)), u = b.dataset.ttx.slice(k + 1); if (!d) return;
      for (const m of Object.keys(d.tenuesPhotos || {})) d.tenuesPhotos[m] = (d.tenuesPhotos[m] || []).filter(x => x !== u); await BK.db.ecrire('tournages', d); rendreFiche(); });
    $$('[data-tqui]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const k = b.dataset.tqui.indexOf('|'), d = T.liste.find(x => x.id === b.dataset.tqui.slice(0, k)); if (d) changerQui(d, b.dataset.tqui.slice(k + 1)); });
    $$('[data-tpv]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const [id, q, f] = b.dataset.tpv.split('|'); for (const m of q.split(',').filter(Boolean)) await poser({ x: { id: f }, src: 'prop' }, { doc: id, qui: m }); });
    $$('[data-tph2]', z).forEach(b => b.onclick = async () => { if (!BK.drive.relie()) return msg('Relie d\'abord le Drive'); const id = b.dataset.tph2.split('|')[0];
      const l = await BK.choisirDansMedias({ titre: 'Tenues', bouton: 'Ajouter', type: 'image', sujet: 'c:outfits' }); if (!l || !l.length) return;
      const qui = await choisirQui(); if (!qui || !qui.length) return msg('Photo pas ajoutée : choisis qui la porte');
      for (const x of l) { try { const d = await BK.img.depuisChoix(x, 'outfits'); for (const m of qui) await poser({ x: { u: d.ref, id: d.id || '' }, src: 'choix' }, { doc: id, qui: m }); } catch (er) { console.warn(er); } } });
    $$('[data-medx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const x = JSON.parse(b.closest('[data-med]').dataset.med), src = b.dataset.medx;
      if (src.startsWith('prop:')) { T.non.add(src.slice(5) + '|' + x.id); await BK.partage.ecrire('tournage.assetsNon', [...T.non]); } else await retirerDe(src, x); rendreFiche(); });
    $$('[data-asadd]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const d = T.liste.find(y => y.id === b.dataset.asadd); if (!d) return;
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      const l = await BK.choisirDansMedias({ titre: 'Assets de « ' + (d.titre || 'Tournage') + ' »', bouton: 'Ajouter aux Assets' }); if (!l || !l.length) return;
      msg('Ajout aux Assets…'); d.assets = d.assets || []; let n = 0;
      for (const x of l) { try { const r = await BK.img.depuisChoix(x, 'moodboard'), it = { u: r.ref, id: r.id || '', mime: x.mime || '', nom: x.nom || '' };
          if (it.u && !d.assets.some(y => meme(y, it))) { d.assets.push(it); n++; await etiqueter(it, tagsDoc(d)); } } catch (er) { console.warn(er); } await BK.audio.pause(); }
      const o = BK.reglage('tournage.assetsOuverts', {}); o[d.id] = true; BK.regler('tournage.assetsOuverts', o);
      await BK.db.ecrire('tournages', d); msg(n + ' média(s) ajouté(s) aux Assets'); rendreFiche(); });
    $$('[data-pval]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const x = JSON.parse(b.closest('[data-med]').dataset.med), d = T.liste.find(y => y.id === b.dataset.pval.slice(5));
      d.assets = d.assets || []; d.assets.push(x); await BK.db.ecrire('tournages', d); msg('Asset validé'); rendreFiche(); });
  }
  // ---------- glisser-déposer : reels sur un tournage, médias sur une tenue / un moodboard / un tournage ----------
  function glisser(z) {
    $$('[draggable="true"]', z).forEach(el => el.addEventListener('dragstart', e => { e.stopPropagation();
      if (el.dataset.tid && !el.dataset.med) { e.dataTransfer.setData('text/bk-tournage', el.dataset.tid); }
      else if (el.dataset.med) e.dataTransfer.setData('text/bk-tmedia', JSON.stringify({ x: JSON.parse(el.dataset.med), src: el.dataset.src }));
      e.dataTransfer.effectAllowed = 'copyMove'; el.classList.add('glisse'); }));
    $$('[draggable="true"]', z).forEach(el => el.addEventListener('dragend', () => el.classList.remove('glisse')));
    // (en « capture » : même lâché sur un champ texte de la zone, c'est la zone qui reçoit)
    const cible = (el, test, faire) => { el.addEventListener('dragover', e => { if (test([...e.dataTransfer.types])) { e.preventDefault(); e.stopPropagation(); el.classList.add('survol'); } }, true);
      el.addEventListener('dragleave', e => { if (!el.contains(e.relatedTarget)) el.classList.remove('survol'); });
      el.addEventListener('drop', e => { if (!test([...e.dataTransfer.types]) || e._pris) return; e._pris = true; e.preventDefault(); e.stopPropagation(); el.classList.remove('survol'); faire(e.dataTransfer); }, true); };
    const med = t => t.includes('text/bk-tmedia') || t.includes('text/bk-media'), tour = t => t.includes('text/bk-tournage');
    // ce qu'on lâche : un média de cette page, ou un ou plusieurs médias venus de l'onglet Médias
    const lus = dt => { const j = dt.getData('text/bk-tmedia'); if (j) return [JSON.parse(j)];
      return BK.glisse.items.map(x => ({ x: x.dc ? { u: '', id: '', nom: x.nom, mime: x.mime, dc: x.dc } : { u: BK.img.ref(x.id), id: x.id, mime: x.mime, nom: x.nom }, src: 'medias' })).filter(y => y.x.u); };
    const poserTous = async (dt, cible) => { const l = lus(dt); if (!l.length) return msg('Range d\'abord ce média de Discord dans le Drive (Médias)'); for (const it of l) await poser(it, cible); };
    $$('.tt-aff', z).forEach(a => cible(a, t => tour(t) || med(t), async dt => { const id = dt.getData('text/bk-tournage');
      if (id) { const r = T.liste.find(x => x.id === id), tr = T.liste.find(x => x.id === a.dataset.tour), avant = T.liste.find(x => x.id === r.parent);
        r.parent = tr.id; r.ordre = reelsDe(tr).length; await BK.db.ecrire('tournages', r); await synchroTour(tr); if (avant) await synchroTour(avant); msg(`« ${r.titre} » → ${tr.titre}`); rendreListe(); rendreFiche(); }
      else poserTous(dt, { doc: a.dataset.tour }); }));
    $$('[data-sans]', z).forEach(s => cible(s, tour, async dt => { const r = T.liste.find(x => x.id === dt.getData('text/bk-tournage')); if (!r || !r.parent) return; const avant = T.liste.find(x => x.id === r.parent);
      r.parent = ''; await BK.db.ecrire('tournages', r); if (avant) await synchroTour(avant); rendreFiche(); }));
    $$('[data-tz]', z).forEach(el => cible(el, med, async dt => { const doc = el.dataset.tz.split('|')[0], l = lus(dt);       // lu tout de suite (le glisser s'efface ensuite)
      if (!l.length) return msg('Range d\'abord ce média de Discord dans le Drive (Médias)');
      const qui = await choisirQui(); if (!qui || !qui.length) return; for (const it of l) for (const m of qui) await poser(it, { doc, qui: m }); }));
    $$('.tt-reel-t', z).forEach(h => cible(h, med, dt => poserTous(dt, { doc: h.dataset.tid, mood: true })));
    // changer l'ordre des reels : glisser un reel au-dessus / en dessous d'un autre (trait jaune = où il va tomber)
    const placer = (h, e) => { const b = h.getBoundingClientRect(), bas = e.clientY > b.top + b.height / 2; h.classList.toggle('ins-bas', bas); h.classList.toggle('ins-haut', !bas); return bas; };
    $$('.tt-reel-t', z).forEach(h => {
      h.addEventListener('dragover', e => { if (tour([...e.dataTransfer.types])) { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'move'; placer(h, e); } }, true);
      h.addEventListener('dragleave', e => { if (!h.contains(e.relatedTarget)) h.classList.remove('ins-haut', 'ins-bas'); });
      h.addEventListener('drop', async e => { if (!tour([...e.dataTransfer.types]) || e._pris) return; e._pris = true; e.preventDefault(); e.stopPropagation();
        const bas = placer(h, e); h.classList.remove('ins-haut', 'ins-bas');
        const r = T.liste.find(x => x.id === e.dataTransfer.getData('text/bk-tournage')), cibleR = T.liste.find(x => x.id === h.dataset.tid);
        if (!r || !cibleR || r.id === cibleR.id) return;
        const tr = T.liste.find(x => x.id === cibleR.parent), avant = r.parent !== cibleR.parent ? T.liste.find(x => x.id === r.parent) : null; if (!tr) return;
        const l = reelsDe(tr).filter(x => x.id !== r.id); l.splice(l.indexOf(cibleR) + (bas ? 1 : 0), 0, r); r.parent = tr.id;
        for (let i = 0; i < l.length; i++) if (l[i].ordre !== i || l[i] === r) { l[i].ordre = i; await BK.db.ecrire('tournages', l[i]); }
        await synchroTour(tr); if (avant) await synchroTour(avant); rendreListe(); rendreFiche(); }, true);
    });
    $$('#toMood', z).forEach(m => cible(m, med, dt => poserTous(dt, { doc: (T.courant || {}).id, mood: true })));
  }
  async function versReels(t) {
    const rs = await BK.db.liste('reels'), deja = rs.find(r => r.tournage === t.id);
    if (deja) { msg('Déjà dans les Reels'); return; }
    const m = (T.fiches || []).find(x => x.nom === t.morceau);
    T.reels.push(await BK.db.ecrire('reels', { titre: t.titre || 'Reel', morceau: m ? m.id : '', tournage: t.id, statut: t.fini ? 'tourne' : 'idee', notes: t.idee || '', sortie: '' }));
    BK.suiviRecharger && BK.suiviRecharger(); msg(`« ${t.titre} » envoyé dans les Reels ✓`);
  }
  // ---------- le pont avec les Reels ----------
  const ETAPES_R = { idee: 'Idée', audio: 'Audio prêt', tourne: 'Tourné', monte: 'Monté', publie: 'Publié' };
  const etapeReel = t => { const r = (T.reels || []).find(x => x.tournage === t.id); return r ? ETAPES_R[r.statut || 'idee'] || 'Idée' : ''; };
  async function finir(t, silencieux) {
    if (!t) return; t.fini = estTour(T.tour) && silencieux ? T.tour.fini : !t.fini; await BK.db.ecrire('tournages', t);
    const ordre = Object.keys(ETAPES_R);
    for (const r of (T.reels || []).filter(x => x.tournage === t.id)) if (t.fini && ordre.indexOf(r.statut || 'idee') < ordre.indexOf('tourne')) { r.statut = 'tourne'; await BK.db.ecrire('reels', r); }
    BK.suiviRecharger && BK.suiviRecharger(); if (silencieux) return;
    msg(t.fini ? `« ${t.titre} » : tourné ✓ (le reel passe à « Tourné »)` : 'Remis à faire'); rendreListe(); rendreFiche();
  }

  // ---------- passage du morceau (début → fin) d'un reel : noté, écoutable, partagé avec l'onglet Reels ----------
  const enSecP = txt => { const x = String(txt || '').trim().replace(',', '.'); if (!x) return null; const m = x.match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/); return m ? (+(m[1] || 0)) * 60 + +m[2] : null; };
  const tpsP = sec => BK.audio.temps(sec);
  const tpsC = sec => BK.audio.temps(sec).replace(/\.\d$/, '');
  function pasDe(t) {                                              // le passage gardé, sinon celui écrit « m:ss – m:ss » dans le premier plan
    if (t.passage && t.passage.fin > t.passage.debut) return t.passage;
    const a = ((t.plans || [])[0] || {}).audio; return a ? passage(a) : null;
  }
  const pasTexte = t => { const p = pasDe(t); return p ? tpsC(p.debut) + ' → ' + tpsC(p.fin) : ''; };
  function passageHtml(t) {
    const p = pasDe(t);
    return `<div class="large to-pas"><span class="eng">🎵 Passage du morceau</span>
      <div class="to-pas-l"><input class="fld vfd-in" data-pas="debut" value="${p ? esc(tpsP(p.debut)) : ''}" placeholder="début 0:00.0"><span class="to-pas-fl">→</span><input class="fld vfd-in" data-pas="fin" value="${p ? esc(tpsP(p.fin)) : ''}" placeholder="fin 0:30.0">
        <span class="nt to-pas-d">${p ? Math.round(p.fin - p.debut) + ' s' : 'À choisir'}</span>
        <button class="btn xs" type="button" data-pas-play title="Écouter le passage (2e clic : pause)">▶ Écouter</button>
        <select class="fld to-pas-sel" data-pas-sel title="Passages déjà gardés pour ce morceau"><option value="">Passage…</option></select></div></div>`;
  }
  const lectP = new Audio(); let lectPFin = 0; const srcP = {};
  BK.mini.suivre(lectP, { page: 'tournage', titre: () => lectP.titre || 'Passage du reel' });
  lectP.addEventListener('timeupdate', () => { if (lectPFin && lectP.currentTime >= lectPFin) lectP.pause(); });
  // la liste commune de tout le logiciel (Tournages, PLAN, Reels, Reels Audio, Discord, Synch bread)
  async function passagesP(m) { return m ? BK.passagesDuMorceau(m, T.fiches).catch(e => { console.warn(e); return []; }) : []; }
  async function jouerPas(t) {
    const m = (T.fiches || []).find(x => x.nom === t.morceau), p = pasDe(t);
    if (!m) return msg('Choisis d\'abord le morceau');
    if (!lectP.paused && lectP.dataset.t === t.id) { lectP.pause(); return msg('Pause'); }
    msg('Chargement…');
    try {
      let url = srcP[m.id];
      if (!url) {
        const src = await BK.sonDuMorceau(m, T.fiches);
        if (!src) return msg('Aucun export dans la fiche de ' + m.nom);
        msg('Chargement de ' + src.nom + '…');
        const oct = src.drive ? await BK.drive.telecharger(src.drive) : await BK.fichier.lireOctets(src.chemin);
        url = srcP[m.id] = URL.createObjectURL(new Blob([oct], { type: 'audio/wav' }));
      }
      if (lectP.dataset.m !== m.id) { lectP.src = url; lectP.dataset.m = m.id; }
      lectP.dataset.t = t.id; lectP.titre = m.nom + ' · ' + (t.titre || 'Reel');
      lectP.currentTime = p ? p.debut : 0; lectPFin = p ? p.fin : 0;
      await lectP.play(); msg(p ? `▶ ${tpsC(p.debut)} → ${tpsC(p.fin)}` : '▶ le morceau en entier');
    } catch (e) { console.error(e); msg('Lecture impossible'); }
  }
  // enregistre le passage dans le reel du tournage ET dans la carte de l'onglet Reels qui lui est liée
  async function garderPas(t, p) {
    t.passage = p; t.plans = t.plans || [];
    if (t.plans.length || p) { if (!t.plans.length) t.plans.push({ cadrage: '', action: '', duree: '', notes: '' }); t.plans[0].audio = p ? tpsC(p.debut) + ' – ' + tpsC(p.fin) : ''; }
    sauver(t);
    const m = (T.fiches || []).find(x => x.nom === t.morceau);
    for (const r of (T.reels || []).filter(x => x.tournage === t.id)) {
      if (p) r.passage = { debut: p.debut, fin: p.fin }; else delete r.passage;
      await BK.db.ecrire('reels', r);
    }
    if (p && m) await BK.garderPassage(m, p).catch(e => console.warn(e));      // partagé avec tous les onglets, même sans carte Reels
    BK.suiviRecharger && BK.suiviRecharger();
  }
  function brancherPas(z, t) {
    const d = z.querySelector('[data-pas="debut"]'), f = z.querySelector('[data-pas="fin"]'); if (!d || !f) return;
    const info = z.querySelector('.to-pas-d');
    const lire = async () => {
      const a = enSecP(d.value), b = enSecP(f.value);
      if (!d.value.trim() && !f.value.trim()) { info.textContent = 'À choisir'; return garderPas(t, null); }
      if (a == null || b == null || !(b > a)) { info.textContent = 'Début < fin (ex. 2:34.7)'; return; }
      info.textContent = Math.round(b - a) + ' s'; await garderPas(t, { debut: Math.round(a * 10) / 10, fin: Math.round(b * 10) / 10 }); };
    d.onchange = f.onchange = lire;
    z.querySelector('[data-pas-play]').onclick = () => jouerPas(t);
    const sel = z.querySelector('[data-pas-sel]');
    sel.onfocus = sel.onmousedown = async () => { if (sel._ok) return; sel._ok = 1;
      const l = await passagesP((T.fiches || []).find(x => x.nom === t.morceau)); sel._l = l;
      sel.innerHTML = `<option value="">${l.length ? 'Passage… (' + l.length + ')' : (t.morceau ? 'Aucun passage gardé' : 'Choisis le morceau')}</option>` + l.map((p, k) => `<option value="${k}">${tpsP(p.debut)} → ${tpsP(p.fin)}${p.nom ? ' · ' + esc(String(p.nom).slice(0, 40)) : ''}</option>`).join(''); };
    sel.onchange = () => { const p = (sel._l || [])[+sel.value]; if (!p) return; d.value = tpsP(p.debut); f.value = tpsP(p.fin); lire(); };
  }

  async function versReelLie(t) {
    const m = (T.fiches || []).find(x => x.nom === t.morceau);
    for (const r of (T.reels || []).filter(x => x.tournage === t.id)) {
      const ch = { titre: t.titre || r.titre, morceau: m ? m.id : r.morceau, notes: t.idee || r.notes || '' };
      if (ch.titre !== r.titre || ch.morceau !== r.morceau || ch.notes !== (r.notes || '')) { Object.assign(r, ch); await BK.db.ecrire('reels', r); }
    }
    BK.suiviRecharger && BK.suiviRecharger();
  }
  const rendreJours = () => rendreFiche();

  // ---------- Imprimer / PDF ----------
  // ---------- Imprimer / PDF : un reel seul, ou un tournage entier (la journée, puis chacun de ses reels) ----------
  const tenuesHtml = t => { t.tenues = t.tenues || {};
    return Object.values(t.tenues).some(Boolean) || Object.values(t.tenuesPhotos || {}).some(l => l && l.length) ? `<table>${T.membres.filter(m => t.tenues[m] || ((t.tenuesPhotos || {})[m] || []).length).map(m => `<tr><td class="imp-nom">${esc(m)}</td><td>${((t.tenuesPhotos || {})[m] || []).map(u => `<img${BK.img.src(u)} style="height:110px;margin:0 6px 6px 0;border-radius:4px">`).join('')}${t.tenues[m] ? '<br>' + esc(t.tenues[m]) : ''}</td></tr>`).join('')}</table>` : ''; };
  const corpsPdf = (t, h) => { const H = h || 'h2', ten = tenuesHtml(t); t.moodboard = t.moodboard || []; t.plans = t.plans || [];
    return `${t.moodboard.length ? `<${H}>Moodboard</${H}><div class="imp-mood">${t.moodboard.map((u, i) => `<figure class="imp-f"><img${BK.img.src(u)}><figcaption>Image ${i + 1}</figcaption></figure>`).join('')}</div>` : ''}
      ${t.plans.length ? `<${H}>Découpage</${H}><table><tr><th>#</th><th>Cadrage</th><th>Ce qu'on voit</th><th>Durée</th><th>Notes</th><th>Images</th></tr>${t.plans.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.cadrage)}</td><td>${esc(p.action)}</td><td>${esc(p.duree)}</td><td>${esc([p.audio && '♪ ' + p.audio, p.notes].filter(Boolean).join(' · '))}</td><td>${(p.imgs || []).map(u => `<img class="imp-vig"${BK.img.src(u)}>`).join('')}</td></tr>`).join('')}</table>` : ''}
      ${ten ? `<${H}>Tenues</${H}>${ten}` : ''}
      ${t.materiel ? `<${H}>Matériel</${H}><p class="imp-txt">${esc(t.materiel)}</p>` : ''}
      ${t.notes ? `<${H}>Notes</${H}><p class="imp-txt">${esc(t.notes)}</p>` : ''}`; };
  const imprimerAncien = () => {
    const tour = T.vue === 'tournage' && T.tour, t = tour || T.courant; if (!t) return;
    const vieux = $('#impression'); vieux && vieux.remove();
    const d = document.createElement('div'); d.id = 'impression';
    const tete = `<div class="imp-tete"><div><h1>${esc(t.titre || 'Tournage')}</h1><p>${esc(tour ? nomJ(t) : t.type || '')}${t.morceau ? ' · ' + esc(t.morceau) : ''}</p></div><div class="imp-logo">BEESKOT</div></div>
      <div class="imp-infos"><p><b>Quand</b> ${esc(dateFr(t.date)) || 'à fixer'}${t.heure ? ' à ' + esc(t.heure) : ''}</p><p><b>Où</b> ${esc(t.lieu || '—')}</p>${t.idee ? `<p><b>L'idée</b> ${esc(t.idee)}</p>` : ''}</div>`;
    if (tour) { const rs = reelsDe(tour);
      d.innerHTML = tete + (rs.length ? `<h2>Au programme</h2><ol class="imp-txt">${rs.map(r => `<li>${esc(r.titre || 'Reel')}${r.morceau ? ' · ' + esc(r.morceau) : ''}</li>`).join('')}</ol>` : '')
        + corpsPdf(tour)
        + rs.map((r, i) => `<div class="imp-reel"><h2>${/^reel\b/i.test(r.titre || '') ? esc(r.titre) : 'Reel ' + (i + 1) + ' · ' + esc(r.titre || 'Sans titre')}</h2><p class="imp-txt">${[r.morceau && '♪ ' + esc(r.morceau), r.lieu && '📍 ' + esc(r.lieu), r.idee && '« ' + esc(r.idee) + ' »'].filter(Boolean).join(' · ')}</p>${corpsPdf(r, 'h3')}</div>`).join(''); }
    else d.innerHTML = tete + corpsPdf(t);
    document.body.appendChild(d); document.body.classList.add('imprime');
    const fin = () => { document.body.classList.remove('imprime'); d.remove(); window.removeEventListener('afterprint', fin); };
    window.addEventListener('afterprint', fin);
    BK.img.toutes(d).then(() => setTimeout(() => window.print(), 200));          // les images du Drive d'abord
    msg((tour ? 'Tournage entier · ' : '') + 'Choisis ton imprimante (ou « Enregistrer au format PDF »)');
  };
  // le vrai PDF : fabriqué par le logiciel, rangé dans Documents\BEESKOT Studio\Tournages PDF et dans le Drive, puis ouvert
  // 🖼 → Pain Ture : une image du reel ouvert (ou d'un reel du tournage), déjà préparée avec tout ce qu'on sait
  //   le lieu, l'idée, le plan choisi (cadrage + action), le morceau, qui joue (ceux qui ont une tenue, sinon les trois),
  //   les tenues (les mots notés ; la description de chaque membre vient de sa fiche dans Pain Ture), une photo de tenue s'il reste de la place
  $('#toVeo').onclick = async () => { const tour = T.vue === 'tournage' && T.tour;
    const reels = (tour ? (T.courant && T.courant.parent === tour.id ? [T.courant, ...reelsDe(tour).filter(r => r.id !== T.courant.id)] : reelsDe(tour)) : [T.courant]).filter(Boolean);
    if (!reels.length) return msg('Ajoute d\'abord un reel à ce tournage');
    const choix = await choisirPlan(reels); if (!choix) return;
    const { r, i } = choix, tr = tour || T.liste.find(x => x.id === r.parent) || null, p = i >= 0 ? (r.plans || [])[i] : null;
    const photos = d => (d && d.tenuesPhotos) || {};
    const avecTenue = T.membres.filter(m => (photos(r)[m] || []).length || (photos(tr)[m] || []).length);
    const membres = (avecTenue.length ? avecTenue : T.membres).filter(m => ['Pierre', 'Yacine', 'Baptiste'].includes(m));
    const mots = m => ((r.tenues || {})[m] || (tr && (tr.tenues || {})[m]) || '').trim();
    const idee = [
      `Image pour le reel « ${r.titre || 'BEESKOT'} »${r.morceau ? ` (morceau : ${r.morceau})` : ''}.`,
      (r.lieu || (tr && tr.lieu)) ? `Lieu : ${r.lieu || tr.lieu}.` : '',
      (r.idee || (tr && tr.idee)) ? `Ambiance : ${r.idee || tr.idee}.` : '',
      p ? `Le plan : ${[p.cadrage, p.action].filter(Boolean).join(' — ')}${p.notes ? ` (${p.notes})` : ''}.`
        : (r.plans || []).filter(x => x.action).length ? `Ce qui se passe : ${(r.plans || []).filter(x => x.action).slice(0, 3).map(x => x.action).join(' ; ')}.` : '',
      membres.some(mots) ? 'Tenues : ' + membres.filter(mots).map(m => `${m} : ${mots(m)}`).join(' ; ') + '.' : '',
    ].filter(Boolean).join('\n');
    // une photo de tenue en référence, s'il reste de la place (3 max : les visages des membres passent avant)
    const place = Math.max(0, 3 - membres.length), refs = [];
    for (const m of membres) { if (refs.length >= place) break; const u = (photos(r)[m] || [])[0] || (photos(tr)[m] || [])[0]; if (u && !refs.some(x => x.ref === u)) refs.push({ nom: 'Tenue de ' + m, ref: u, tenue: m }); }
    BK.painture.envoyer({ membres, idee, refs, format: /reel/i.test(r.type || 'Reel') ? '9:16' : '16:9', source: '« ' + (r.titre || 'le reel') + ' »' }); };
  // la petite fenêtre : quel reel, quel plan (ou tout le reel)
  const choisirPlan = reels => new Promise(ok => {
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = `<div class="stopbox to-qui-box"><span class="dymo" style="align-self:center">Envoyer vers Pain Ture</span>
      ${reels.map((r, k) => `<div class="to-pt-reel"><b>${esc(r.titre || 'Reel')}</b><div class="chips"><button class="btn sm pri" data-r="${k}" data-i="-1">Tout le reel</button>
        ${(r.plans || []).map((p, i) => (p.cadrage || p.action) ? `<button class="btn sm" data-r="${k}" data-i="${i}" title="${esc(p.action || '')}">Plan ${i + 1}${p.cadrage ? ' · ' + esc(p.cadrage) : ''}</button>` : '').join('')}</div></div>`).join('')}
      <div class="stopbox-btns"><button class="btn" data-x="1">Annuler</button></div></div>`;
    document.body.appendChild(v);
    v.onclick = e => { const b = e.target.closest('button'); if (!b) { if (e.target === v) { v.remove(); ok(null); } return; }
      v.remove(); ok(b.dataset.x ? null : { r: reels[+b.dataset.r], i: +b.dataset.i }); };
  });
  // ---------- 📄 PDF / Imprimer : une fenêtre à nous (aperçu du vrai PDF, couleur ou noir et blanc, enregistrer, ouvrir, imprimer) ----------
  $('#toPdf').onclick = () => fenetrePdf();
  function fenetrePdf() {
    const tour = T.vue === 'tournage' && T.tour, t0 = tour || T.courant; if (!t0) return;
    // le moodboard du PDF d'un tournage = ce qu'on voit à l'écran (Assets › Moodboard)
    const refDe = x => x.u || (x.id ? BK.img.ref(x.id) : ''), estImage = x => !/^(audio|video)\//.test(x.mime || '') && !x.audio && !/pdf$/i.test(x.mime || '') && !/\.pdf$/i.test(x.nom || '');
    // le bouton ajoute le moodboard du morceau, rangé par Miette depuis le dossier Moodboards du Drive (la liste qui ne s'affiche pas à l'écran)
    // cases à cocher : un dossier d'Assets (validés, à l'écran) = ses images ; « Drive » = le moodboard rangé par Miette
    const imgsAssets = (t0.assets || []).filter(estImage), cles = ['Moodboard', 'Tenues', 'Lumière / déco', 'Divers'];
    const dosImgs = d => imgsAssets.filter(x => dossierDe(x) === d).map(refDe).filter(Boolean);
    const nomsM = [...new Set([t0.morceau, ...(tour ? reelsDe(tour) : []).map(r => r.morceau)].filter(Boolean))];
    const libM = nomsM.length ? 'Moodboard de « ' + nomsM.join(' », « ') + ' » (Drive)' : 'Moodboard du Drive';
    const optsPdf = []; if (tour) { cles.forEach(d => { const n = dosImgs(d).length; if (n) optsPdf.push({ k: d, lib: d, n }); }); if ((t0.moodboard || []).length) optsPdf.push({ k: '@drive', lib: libM, n: t0.moodboard.length }); }
    const cleSel = 'tournage.pdfImgs.' + t0.id; let choix = BK.reglage(cleSel, null); if (!Array.isArray(choix)) choix = ['Moodboard'];
    // « Ajouter des médias » : tous les médias (images) du Drive qui portent une étiquette choisie (ex. « Photoshoot »)
    const etqImgs = k => (T.fichiers || []).filter(f => /^image\//.test(f.mimeType || '') && BK.etiquettes.liste(T.tags || {}, f.id).includes(k)).map(f => BK.img.ref(f.id));
    const moodDe = () => [...new Set(choix.flatMap(k => k === '@drive' ? t0.moodboard || [] : k.startsWith('e:') ? etqImgs(k.slice(2)) : k.startsWith('x:') ? [BK.img.ref(k.slice(2))] : dosImgs(k)).filter(Boolean))];
    const leT = () => tour ? { ...t0, type: nomJ(t0), moodboard: moodDe() } : t0, faits = {}; let mode = BK.reglage('tournage.pdfMode', 'couleur'), orient = BK.reglage('tournage.pdfOrient', 'v');
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = `<div class="stopbox pdf-box"><span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
      <span class="dymo" style="align-self:center">📄 PDF · ${esc(t0.titre || 'Tournage')}</span>
      <div class="pdf-barre"><div class="seg" id="pdfMode"><button data-m="couleur">🎨 Couleur</button><button data-m="nb">⚫ Noir et blanc</button></div>
        <div class="seg" id="pdfOr" title="Sens des pages du PDF"><button data-o="v">▯ Vertical</button><button data-o="h">▭ Horizontal</button></div>
        ${tour ? `<span class="pdf-lab-z"><button class="btn sm" id="pdfLabB" title="Ajoute au moodboard tous les médias d'une étiquette (ex. Photoshoot)">🏷 Labels <em id="pdfLabN"></em> ▾</button><div class="pdf-lab" id="pdfLab" hidden><div class="pdf-lab-r" id="pdfLabR"></div><div class="pdf-lab-s" id="pdfLabS"></div></div></span>
        <button class="btn sm" id="pdfMed" title="Choisis toi-même une ou plusieurs images dans Médias">＋ Ajouter des médias <em id="pdfMedN"></em></button><button class="btn xs hidden" id="pdfMedX" title="Retirer les médias ajoutés à la main">✕</button>` : ''}
        <span class="vfd" id="pdfEtat">…</span></div>
      ${optsPdf.length ? `<div class="pdf-barre pdf-imgs"><b>Images du moodboard :</b>${optsPdf.map(o => `<label class="pdf-cas"><input type="checkbox" data-k="${esc(o.k)}"${choix.includes(o.k) ? ' checked' : ''}> ${esc(o.lib)} (${o.n})</label>`).join('')}</div>` : ''}
      <div class="pdf-zone"><div class="pdf-pages" id="pdfVue"></div><div class="pdf-attente" id="pdfAttente"><span class="spin"></span> Fabrication du PDF…</div></div>
      <div class="stopbox-btns pdf-btns"><button class="btn pri" id="pdfSave" title="Dans Documents › BEESKOT Studio › Tournages PDF et dans le Drive (dossier « Tournages PDF »)">💾 Enregistrer</button>
        <button class="btn" id="pdfOuvrir" title="Ouvre le PDF dans ton lecteur PDF (Acrobat, Edge…)">📂 Ouvrir dans le lecteur PDF</button>
        <button class="btn" id="pdfImp">🖨 Imprimer</button><button class="btn" id="pdfFermer">Fermer</button></div></div>`;
    document.body.appendChild(v);
    const q = s2 => v.querySelector(s2), etat = x => { q('#pdfEtat').textContent = String(x).toUpperCase(); };
    const fabriquer = async m0 => { const t = leT(), m = m0 + '|' + orient + '|' + (tour ? t.moodboard.join(',') : ''); if (!faits[m]) faits[m] = BK.pdfTournage({ t, reels: tour ? reelsDe(tour) : [], membres: T.membres, dateFr, mode: m0, orient }).then(r => ({ ...r, url: URL.createObjectURL(new Blob([r.bytes], { type: 'application/pdf' })) })); return faits[m]; };
    const montrer = async () => { $$('#pdfMode button', v).forEach(b => b.classList.toggle('on', b.dataset.m === mode)); $$('#pdfOr button', v).forEach(b => b.classList.toggle('on', b.dataset.o === orient)); majBoutons(); q('#pdfAttente').hidden = false; etat('Fabrication…');
      try { const r = await fabriquer(mode); await BK.pdfApercu(r.bytes, q('#pdfVue'), Math.min(820, q('#pdfVue').clientWidth - 40)); etat(`${r.pages} page(s) · ${mode === 'nb' ? 'noir et blanc' : 'couleur'}`); }
      catch (e) { console.error(e); etat('PDF impossible : ' + (e.message || e)); }
      q('#pdfAttente').hidden = true; };
    // enregistrer : Documents + Drive ; renvoie le chemin sur ce PC (pour l'ouvrir)
    const enregistrer = async () => { const r = await fabriquer(mode), blob = new Blob([r.bytes], { type: 'application/pdf' }), ou = []; let ch = '';
      if (BK.estExe) { try { const dos = BK.chemin(await BK.T.path.documentDir(), 'BEESKOT Studio', 'Tournages PDF'); await BK.fichier.creerDossier(dos); ch = BK.chemin(dos, r.nom); await BK.fichier.ecrireOctets(ch, r.bytes); ou.push('Documents › BEESKOT Studio › Tournages PDF'); } catch (e) { console.warn(e); ch = ''; } }
      else { const a = document.createElement('a'); a.href = r.url; a.download = r.nom; document.body.appendChild(a); a.click(); a.remove(); ou.push('téléchargé'); }
      if (BK.drive.relie() && !r.envoye) { try { const dos = await BK.drive.dossier('Tournages PDF', await BK.drive.racine()); await BK.drive.envoyerBlob(new File([blob], r.nom, { type: 'application/pdf' }), r.nom, dos); r.envoye = true; ou.push('Drive › Tournages PDF'); } catch (e) { console.warn(e); } }
      return { ch, ou }; };
    const lierCases = () => v.querySelectorAll('.pdf-cas input').forEach(c => c.onchange = () => { choix = [...choix.filter(k => ![...v.querySelectorAll('.pdf-cas input')].some(x => x.dataset.k === k)), ...[...v.querySelectorAll('.pdf-cas input:checked')].map(x => x.dataset.k)]; BK.regler(cleSel, choix); montrer(); if (q('#pdfLab') && !q('#pdfLab').hidden) dessinerMenu(); });
    lierCases();
    const NOMS_C = { tournage: 'Tournage (général)', outfits: 'Tenues', moodboard: 'Moodboard', lumiere: 'Light show', scenographie: 'Scénographie', live: 'Live / concert', cover: 'Covers', insta: 'Posts Instagram', story: 'Stories', reel: 'Reels / TikTok', affiche: 'Affiches / flyers', presse: 'Presse / EPK', ref: 'Références / inspiration' };
    const RUBS = [['morceaux', '🎵 Morceaux'], ['tournage', '🎬 Tournage'], ['lumiere', '💡 Lumière / scène'], ['reseaux', '📣 Réseaux'], ['membres', '◉ Membres']];
    let menuEtq = null, rubOuverte = 'tournage';
    function majBoutons() {
      const ne = choix.filter(k => k.startsWith('e:')).length, nx = choix.filter(k => k.startsWith('x:')).length;
      if (q('#pdfLabN')) q('#pdfLabN').textContent = ne ? '(' + ne + ')' : '';
      if (q('#pdfMedN')) q('#pdfMedN').textContent = nx ? '(' + nx + ')' : '';
      if (q('#pdfMedX')) q('#pdfMedX').classList.toggle('hidden', !nx);
    }
    // toutes les étiquettes des images du Drive, rangées par rubrique (comme le menu de Médias)
    const chargerEtq = async () => {
      if (menuEtq) return menuEtq;
      if (!T.fichiers || !T.tags) { T.tags = await BK.etiquettes.tous(); T.fichiers = await BK.dossiers.tousFichiers(); }
      const morceaux = await BK.db.liste('morceaux').catch(() => []), compte = {};
      for (const f of T.fichiers) if (/^image\//.test(f.mimeType || '')) for (const k of BK.etiquettes.liste(T.tags, f.id)) if (k && k !== '-') compte[k] = (compte[k] || 0) + 1;
      const perso = k => (BK.etiquettes.PERSO || []).find(x => x.k === k);
      const rubDe = k => /^t:/.test(k) ? 'tournage' : /^c:m-/.test(k) ? 'membres' : /^c:(lumiere|scenographie|live)$/.test(k) ? 'lumiere' : /^c:(tournage|outfits|moodboard)$/.test(k) ? 'tournage'
        : /^c:/.test(k) ? ((perso(k) || {}).rub === 'tournage' ? 'tournage' : (perso(k) || {}).rub === 'live' ? 'lumiere' : 'reseaux') : 'morceaux';
      const nom = k => {
        if (/^t:/.test(k)) { const x = T.liste.find(y => 't:' + y.id === k); return x ? (x.titre || 'Tournage') : null; }
        if (/^c:m-/.test(k)) return k.slice(4).replace(/^./, c => c.toUpperCase());
        if (/^c:/.test(k)) return NOMS_C[k.slice(2)] || (perso(k) || {}).nom || null;
        const m = morceaux.find(y => y.id === k); return m ? m.nom : (perso(k) || {}).nom || null; };
      menuEtq = {}; for (const [r] of RUBS) menuEtq[r] = [];
      for (const k of Object.keys(compte)) { const n = nom(k); if (n) menuEtq[rubDe(k)].push({ k, n, c: compte[k] }); }
      for (const r in menuEtq) menuEtq[r].sort((a, b) => a.n.localeCompare(b.n));
      return menuEtq; };
    const dessinerMenu = async () => {
      const R = q('#pdfLabR'), S = q('#pdfLabS'); if (!R) return;
      try { await chargerEtq(); } catch (e) { S.innerHTML = '<span class="nt">Médias injoignables (Drive relié ?)</span>'; return; }
      const nSel = r => menuEtq[r].filter(x => choix.includes('e:' + x.k)).length;
      R.innerHTML = RUBS.map(([r, t]) => `<button data-r="${r}" class="${r === rubOuverte ? 'on' : ''}">${t}${nSel(r) ? ` <b>${nSel(r)}</b>` : ''}</button>`).join('');
      S.innerHTML = menuEtq[rubOuverte].length
        ? menuEtq[rubOuverte].map(x => `<label class="pdf-cas"><i style="background:${BK.couleurTag(x.k)}"></i><input type="checkbox" data-k="e:${esc(x.k)}"${choix.includes('e:' + x.k) ? ' checked' : ''}> ${esc(x.n)} <em>${x.c}</em></label>`).join('')
        : '<span class="nt">Aucune image avec une étiquette ici.</span>';
      lierCases(); majBoutons(); };
    if (q('#pdfLabB')) {
      q('#pdfLabB').onclick = e => { e.stopPropagation(); const m = q('#pdfLab'); m.hidden = !m.hidden; if (!m.hidden) dessinerMenu(); };
      q('#pdfLabR').onclick = e => { const b = e.target.closest('[data-r]'); if (b) { rubOuverte = b.dataset.r; dessinerMenu(); } };
      v.addEventListener('click', e => { if (!e.target.closest('.pdf-lab-z')) q('#pdfLab').hidden = true; });
      q('#pdfMed').onclick = async () => {
        const l = await BK.choisirDansMedias({ titre: 'Images pour le moodboard du PDF', bouton: 'Ajouter', type: 'image' }); if (!l || !l.length) return;
        const ids = l.filter(x => x && x.id && !x.file && !x.dc).map(x => 'x:' + x.id); if (!ids.length) return msg('Il faut des images qui sont dans le Drive (Médias › Drive)');
        choix = [...new Set([...choix, ...ids])]; BK.regler(cleSel, choix); montrer(); };
      q('#pdfMedX').onclick = () => { choix = choix.filter(k => !k.startsWith('x:')); BK.regler(cleSel, choix); montrer(); };
      if (choix.some(k => k.startsWith('e:'))) chargerEtq().then(montrer).catch(() => {}); }
    q('#pdfOr').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.dataset.o === orient) return; orient = b.dataset.o; BK.regler('tournage.pdfOrient', orient); montrer(); };
    q('#pdfMode').onclick = e => { const b = e.target.closest('[data-m]'); if (!b || b.dataset.m === mode) return; mode = b.dataset.m; BK.regler('tournage.pdfMode', mode); montrer(); };
    q('#pdfSave').onclick = async () => { const b = q('#pdfSave'); b.disabled = true; etat('Enregistrement…'); const { ou } = await enregistrer(); etat(ou.length ? 'Enregistré ✓' : 'Pas enregistré'); msg(ou.length ? 'PDF : ' + ou.join(' + ') : 'PDF pas enregistré (Drive ou dossier injoignable)'); b.disabled = false; };
    q('#pdfOuvrir').onclick = async () => { etat('Ouverture…'); const { ch } = await enregistrer(); if (ch) { try { await BK.T.opener.openPath(ch); etat('Ouvert ✓'); } catch (e) { etat('Ouverture impossible'); } } else { const r = await fabriquer(mode); window.open(r.url, '_blank'); } };
    q('#pdfImp').onclick = async () => { etat('Préparation de l\'impression…'); try { await BK.pdfImprimer((await fabriquer(mode)).bytes, orient); etat('Impression'); } catch (e) { etat('Impression impossible : ouvre le PDF'); } };
    q('#pdfFermer').onclick = () => { Object.values(faits).forEach(p => p.then(r => URL.revokeObjectURL(r.url)).catch(() => {})); v.remove(); };
    montrer();
  }

  // =====================================================================
  // 🔗 LIEN CAMERAMAN — les tournages cochés, en lecture seule, sur une page web (Cloudflare).
  //   Le lien : https://ecoute.beeskot-music.workers.dev/t/<id du fichier du lien dans le Drive>
  //   Une fiche « partages » (type 'tournage') contient une photo de la page (le même HTML que le logiciel,
  //   en mode lecture, sans boutons) ; Cloudflare l'affiche avec les mêmes styles. Les images passent par
  //   Cloudflare (__IMG__/n) : l'adresse du Drive n'est jamais montrée. Mise à jour toute seule quand
  //   quelqu'un du groupe modifie un tournage du lien. « Révoquer » = la page ne répond plus.
  // =====================================================================
  const PORTE_T = 'https://ecoute.beeskot-music.workers.dev/t/';
  // les champs → comme le mode lecture du logiciel (rien n'est modifiable, les vides sont cachés)
  function lectureWeb(z) {
    z.querySelectorAll('.to-vrac, .to-fiche-barre, [data-sans], .mi-prop, input[type=file]').forEach(e => e.remove());
    z.querySelectorAll('button[data-itiurl]').forEach(b => { const a = document.createElement('a'); a.className = b.className; a.href = b.dataset.itiurl; a.target = '_blank'; a.rel = 'noopener'; a.textContent = b.textContent; b.replaceWith(a); });
    z.querySelectorAll('button.to-tph-qui').forEach(b => { if (b.classList.contains('vide')) return b.remove(); const sp = document.createElement('span'); sp.className = b.className; sp.textContent = b.textContent; b.replaceWith(sp); });   // qui porte la tenue : écrit sous la photo
    z.querySelectorAll('button:not([data-tw])').forEach(b => b.remove());
    z.querySelectorAll('[draggable]').forEach(e => e.removeAttribute('draggable'));
    z.querySelectorAll('.box').forEach(b => { b.classList.add('lecture'); b.classList.remove('a-edit'); });
    // ce qui est vide ne s'affiche pas (passage pas choisi, pas de références, modules sans rien dedans)
    z.querySelectorAll('.to-pas').forEach(e => { if (/À choisir/.test(e.textContent)) e.remove(); });
    z.querySelectorAll('.to-refs').forEach(e => { if (!e.querySelector('.to-ref')) e.remove(); });
    const rempli = b => [...b.querySelectorAll('input.fld:not([type=file]), textarea.fld')].some(i => (i.tagName === 'TEXTAREA' ? i.textContent : i.getAttribute('value') || '').trim())
      || !!b.querySelector('[data-ref], img, .to-img, .to-tph[data-med], .to-doc, .to-vig, .to-ref, .to-plans tbody tr, .tt-reel, .tt-iti, .to-pas, select.fld option[selected]:not([value=""])');
    z.querySelectorAll('.box').forEach(b => { if (!b.classList.contains('tt-reels') && !rempli(b)) b.remove(); });
    z.querySelectorAll('table.to-plans').forEach(t => { const d = document.createElement('div'); d.className = 'tw-defile'; t.before(d); d.appendChild(t); });   // sur téléphone : le découpage défile de côté
    z.querySelectorAll('input.fld, textarea.fld, select.fld').forEach(f => {
      const v = f.tagName === 'SELECT' ? ((f.querySelector('option[selected]') || {}).textContent || '') : f.tagName === 'TEXTAREA' ? f.textContent : (f.getAttribute('value') || '');
      const l = f.closest('label, .to-tenue2'); if (l && !String(v).trim() && !(l.querySelector('[data-ref], img'))) l.classList.add('vide-l');
      if (f.type === 'date' || f.type === 'time') { const t = f.type === 'date' ? (v ? dateFr(v) : '') : String(v).replace(':', ' h '); const sp = document.createElement('span'); sp.className = 'lect-v'; sp.textContent = t; f.replaceWith(sp); return; }
      // en texte (et plus en champ) : ça passe à la ligne au lieu d'être coupé, surtout sur téléphone
      const sp = document.createElement('span'); sp.className = f.className + ' lect-txt'; sp.textContent = v; f.replaceWith(sp);
    });
  }
  // la « photo » HTML des tournages choisis : { html, images: [ids Drive] }
  async function htmlWeb(ids, avant) {
    const trs = (ids || []).map(id => T.liste.find(x => x.id === id && estTour(x))).filter(Boolean).sort((a, b) => (a.date || '9').localeCompare(b.date || '9'));
    const tmp = document.createElement('div'), sons = [];
    tmp.innerHTML = trs.map(tr => { const img = tr.couverture || '';
      return `<div class="tw-tour"><div class="to-affiche tt-aff on${img ? '' : ' sans'}${tr.fini ? ' fini' : ''}"${couvBg(tr)}><span class="to-af-voile"></span><span class="to-af-txt"><span class="eng">${esc(nomJ(tr))}${tr.fini ? ' · ✓ fait' : ''}</span><b class="dymo">${esc(tr.titre || 'Tournage')}</b>
        <span class="nt">${esc(jourFr(tr.date))}${tr.heure ? ' · ' + esc(tr.heure) : ''}${tr.lieu ? ' · ' + esc(tr.lieu) : ''}</span></span></div>
        <div class="to-deplie">${corpsTournage(tr, reelsDe(tr), '')}</div></div>`; }).join('');
    for (const el of tmp.querySelectorAll('.tt-reel[data-rid]')) { const r = T.liste.find(x => x.id === el.dataset.rid); if (!r) continue;
      el.classList.add('ouvert'); const c = document.createElement('div'); c.className = 'tt-reel-corps'; c.innerHTML = corpsFiche(r, true); el.appendChild(c);
      // le passage du morceau : un vrai petit lecteur (le son ★ du morceau, de début à fin), lu par Cloudflare
      const pe = c.querySelector('.to-pas'), p = pasDe(r); if (!pe) continue; if (!p) { pe.remove(); continue; }
      const m = (T.fiches || []).find(x => x.nom === r.morceau); let src = null; try { src = m ? await BK.sonDuMorceau(m, T.fiches) : null; } catch (e) {}
      const k = src && src.drive ? (sons.includes(src.drive) ? sons.indexOf(src.drive) : sons.push(src.drive) - 1) : -1;
      pe.className = 'large to-pas tw-pas';
      pe.innerHTML = `<span class="eng">🎵 Passage du morceau${r.morceau ? ' · ' + esc(r.morceau) : ''}</span><div class="to-pas-l">`
        + (k >= 0 ? `<button class="btn to-pas-play tw-play" data-tw data-son="__SON__/${k}" data-debut="${p.debut}" data-fin="${p.fin}" title="Écouter le passage">▶</button>` : '')
        + `<span class="vfd tw-pas-t">${esc(tpsC(p.debut))} → ${esc(tpsC(p.fin))}</span><span class="nt">${Math.round(p.fin - p.debut)} s${k < 0 ? ' · le son n\'est pas dans le Drive' : ''}</span></div>`; }
    lectureWeb(tmp);
    // chaque image garde son numéro d'une mise à jour à l'autre (sinon le navigateur du cameraman, qui garde
    // les images en mémoire, montre l'ancienne image n° n quand la liste change → mauvaises photos)
    // (une image qui n'est plus utilisée laisse une place vide : son numéro ne sert plus jamais à une autre)
    let images = (avant || []).map(x => typeof x === 'string' ? x : ''); const vues = new Set();
    for (const el of tmp.querySelectorAll('[data-ref]')) { const id = BK.img.estDrive(el.dataset.ref) ? BK.img.id(el.dataset.ref) : ''; el.removeAttribute('data-ref'); if (!id) continue;
      let n = images.indexOf(id); if (n < 0) { n = images.length; images.push(id); } vues.add(id);
      if (el.tagName === 'IMG') el.setAttribute('src', '__IMG__/' + n); else el.style.backgroundImage = `url('__IMG__/${n}')`; }
    images = images.map(x => vues.has(x) ? x : '');
    tmp.querySelectorAll('img[src^="blob:"]').forEach(i => i.removeAttribute('src'));
    tmp.querySelectorAll('[style*="blob:"]').forEach(e => { e.style.backgroundImage = ''; });
    // les sons passent après les images dans la liste des fichiers du lien (Cloudflare : /i/n pour une image, /s/n pour un son)
    const css = cssWeb(), html = (css ? `<style>${css}</style>` : '') + tmp.innerHTML.replace(/__SON__\/(\d+)"/g, (x, k) => '__SON__/' + (images.length + +k) + '"');
    return { html, images, sons, n: trs.length };
  }
  // l'habillage autour (les mêmes boîtes que dans le logiciel, pour que les styles s'appliquent pareil)
  // les règles de style plus récentes que la copie lue par la page web (Tenues en rangée, qui la porte, nom de tournage…)
  const CSS_WEB = /\.(to-tph|to-tenue|tt-tenues|tt-note|to-af-txt|to-plans|tw-defile)/;
  function cssWeb() {
    const out = [];
    for (const f of document.styleSheets) { if (!/\/style\/[\w.-]+\.css/.test(f.href || '')) continue; let rs; try { rs = f.cssRules; } catch (e) { continue; }
      for (const r of rs) { if (r.selectorText && CSS_WEB.test(r.selectorText)) out.push(r.cssText);
        else if (r.media && r.cssRules) { const d = [...r.cssRules].filter(x => x.selectorText && CSS_WEB.test(x.selectorText)).map(x => x.cssText); if (d.length) out.push('@media ' + r.media.mediaText + '{' + d.join('') + '}'); } } }
    return out.join('\n').replace(/<\//g, '<\\/');
  }
  function habillageWeb() {
    const chaine = []; let e = $('#toFiche');
    while (e && e !== document.body) { chaine.unshift({ t: e.tagName.toLowerCase(), c: String(e.className || '').split(/\s+/).filter(x => x && x !== 'hidden').join(' '), id: e.id || '' }); e = e.parentElement; }
    return { chaine, corps: String(document.body.className || '').split(/\s+/).filter(x => /^look-/.test(x)).join(' '),
      css: [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.getAttribute('href')).filter(h => /^style\/[\w.-]+\.css$/.test(h || '')) };
  }
  const liensT = async () => (await BK.db.liste('partages')).filter(l => l.type === 'tournage');
  // refait la photo et l'enregistre (seulement si elle a changé) ; ouvre / ferme les accès du lien et de ses images
  async function garderT(l, forcer) {
    const w = await htmlWeb(l.tournages, l.imgFixes ? l.images : (l.images || []).map(() => '')), h = habillageWeb();   // 1re fois : numéros tout neufs
    const neuf = { html: w.html, images: w.images, sons: w.sons, elements: [...w.images.map(id => ({ image: id })), ...w.sons.map(id => ({ fichier: id }))], section: 'orga', imgFixes: true, ...h };
    const change = forcer || !l.imgFixes || ['html', 'images', 'sons', 'css', 'corps'].some(k => JSON.stringify(neuf[k]) !== JSON.stringify(l[k])) || JSON.stringify(neuf.chaine) !== JSON.stringify(l.chaine);
    if (!change) return false;
    Object.assign(l, neuf); l.type = 'tournage'; l.maj = new Date().toISOString();
    await BK.db.ecrire('partages', l, { sansAnnuler: true });
    if (!l.doc) { l.doc = await BK.drive.idFichier('partages', l.id); if (!l.doc) throw new Error('Le lien n\'a pas été rangé dans le Drive'); await BK.db.ecrire('partages', l, { sansAnnuler: true }); }
    const pb = await BK.externe.synchroAcces(await BK.db.liste('partages')); if (pb.length) throw new Error(pb[0]);
    return true;
  }
  // quelqu'un modifie un tournage : les liens qui le montrent se mettent à jour (8 s après la dernière modif)
  let tRafr = 0;
  // (aussi quand un morceau change — son ★ — et à chaque ouverture de Tournages : la page web suit toujours la dernière version du BS)
  const rafrBientot = (ms = 8000) => { clearTimeout(tRafr); tRafr = setTimeout(rafraichirT, ms); };
  window.addEventListener('bk:change', e => { if (e.detail && /^(tournages|morceaux|reels)$/.test(e.detail.col)) rafrBientot(); });
  async function rafraichirT() {
    if (!BK.drive || !BK.drive.relie() || !T.liste.length) return;
    if (T.rafrEnCours) { T.rafrEncore = true; return; }                  // une modif pendant une mise à jour : on en refait une juste après (rien n'est oublié)
    T.rafrEnCours = true; T.rafrEncore = false;
    try { for (const l of (await liensT()).filter(x => x.actif !== false)) await garderT(l).catch(err => console.warn('lien cameraman', err)); }
    catch (err) { console.warn('lien cameraman', err); } finally { T.rafrEnCours = false; if (T.rafrEncore) rafrBientot(2000); }
  }
  async function fenetreLien() {
    if (!BK.drive || !BK.drive.relie()) return BK.avis('Relie d\'abord le Drive (Réglages › Drive) : le lien passe par le Drive du groupe.');
    const v = document.createElement('div'); v.className = 'voile ec-voile';
    v.innerHTML = `<div class="stopbox ecp-box"><span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
      <button class="btn xs rt-x" id="twX" title="Fermer">✕</button>
      <span class="dymo" style="align-self:center">Lien cameraman</span>
      <p class="nt ecp-aide">Coche les tournages à montrer. La personne voit ces tournages comme dans le logiciel (infos, reels, découpage, moodboard, tenues, itinéraire, matériel), en lecture seule, et rien d'autre. Le lien se met à jour tout seul quand vous modifiez ces tournages.</p>
      <div class="ecp-cols">
        <div class="ecp-col"><span class="lb">Tournages</span><div class="ecp-m" id="twT"></div>
          <div class="ecp-cree"><input class="fld" id="twNom" maxlength="40" placeholder="Pour qui ? (ex. Cameraman)">
            <button class="btn sm pri" id="twOk">Créer le lien</button><button class="btn sm hidden" id="twAnnul">Annuler</button></div></div>
        <div class="ecp-col"><span class="lb">Les liens</span><div class="ecp-l" id="twL"><span class="nt">Chargement…</span></div></div>
      </div><span class="vfd" id="twEtat">PRÊT</span></div>`;
    document.body.appendChild(v);
    const q = x => v.querySelector(x), etat = t => { q('#twEtat').textContent = String(t).toUpperCase(); };
    let liens = [], choix = new Set(), edite = null;
    const lienDe = l => PORTE_T + l.doc;
    const dessinerT = () => { const trs = tournagesL();
      q('#twT').innerHTML = trs.length ? trs.map(tr => `<label class="ecp-ligne"><input type="checkbox" data-t="${tr.id}"${choix.has(tr.id) ? ' checked' : ''}><span class="ecp-ph"${BK.img.bg(tr.couverture || '')}></span><span class="ecp-t"><b>${esc(tr.titre || 'Tournage')}</b><em>${esc(nomJ(tr))} · ${esc(jourFr(tr.date))} · ${reelsDe(tr).length} reel(s)</em></span></label>`).join('') : '<span class="nt">Aucun tournage.</span>';
      BK.img.remplir(q('#twT'));
      v.querySelectorAll('[data-t]').forEach(c => c.onchange = () => { c.checked ? choix.add(c.dataset.t) : choix.delete(c.dataset.t); }); };
    const nomsDe = l => (l.tournages || []).map(id => (T.liste.find(x => x.id === id) || {}).titre).filter(Boolean).join(', ') || '—';
    const dessinerL = () => {
      q('#twL').innerHTML = liens.length ? liens.slice().sort((a, b) => (b.cree || '').localeCompare(a.cree || '')).map(l => { const coupe = l.actif === false;
        return `<div class="ecp-lien${coupe ? ' coupe' : ''}${edite === l ? ' edite' : ''}"><div class="ecp-lt"><b>${esc(l.nom || 'Sans nom')}</b><em>${esc(nomsDe(l))}${coupe ? ' · révoqué' : ''}</em></div>
          <div class="ecp-lb">${coupe ? '' : `<button class="btn xs pri" data-copier="${l.id}">Copier le lien</button><button class="btn xs" data-voir="${l.id}">Ouvrir</button>`}<button class="btn xs" data-modif="${l.id}">Modifier</button>
          <button class="btn xs" data-couper="${l.id}">${coupe ? 'Réactiver' : 'Révoquer'}</button><button class="btn xs" data-suppr="${l.id}" title="Supprimer ce lien pour toujours">✕</button></div></div>`; }).join('')
        : '<span class="nt">Aucun lien pour l\'instant.</span>';
      const trouve = id => liens.find(x => x.id === id);
      v.querySelectorAll('[data-copier]').forEach(b => b.onclick = async () => { const u = lienDe(trouve(b.dataset.copier)); try { await navigator.clipboard.writeText(u); etat('Lien copié'); } catch (e) { prompt('Copie ce lien :', u); } });
      v.querySelectorAll('[data-voir]').forEach(b => b.onclick = () => BK.ouvrirLien(lienDe(trouve(b.dataset.voir))));
      v.querySelectorAll('[data-modif]').forEach(b => b.onclick = () => { edite = trouve(b.dataset.modif); choix = new Set(edite.tournages || []); q('#twNom').value = edite.nom || ''; q('#twOk').textContent = 'Mettre à jour'; q('#twAnnul').classList.remove('hidden'); dessinerT(); dessinerL(); });
      v.querySelectorAll('[data-couper]').forEach(b => b.onclick = async () => { const l = trouve(b.dataset.couper); if (!l) return; b.disabled = true; etat('Un instant…');
        l.actif = l.actif === false; try { await garderT(l, true); etat(l.actif ? 'Lien réactivé' : 'Lien révoqué : il ne marche plus (moins d\'une minute)'); } catch (e) { etat('Problème : ' + (e.message || e)); } dessinerL(); });
      v.querySelectorAll('[data-suppr]').forEach(b => b.onclick = async () => { const l = trouve(b.dataset.suppr); if (!l) return;
        if (b.dataset.sur !== '1') { b.dataset.sur = '1'; b.textContent = 'Sûr ?'; setTimeout(() => { if (b.isConnected) { b.dataset.sur = ''; b.textContent = '✕'; } }, 3000); return; }
        b.disabled = true; etat('Suppression…');
        try { l.actif = false; await garderT(l, true); await BK.db.supprimer('partages', l.id, { sansAnnuler: true }); liens = liens.filter(x => x !== l); if (edite === l) edite = null;
          await BK.externe.synchroAcces(await BK.db.liste('partages')); etat('Lien supprimé'); } catch (e) { etat('Problème : ' + (e.message || e)); }
        dessinerL(); });
    };
    const remettre = () => { edite = null; choix = new Set(); q('#twNom').value = ''; q('#twOk').textContent = 'Créer le lien'; q('#twAnnul').classList.add('hidden'); dessinerT(); dessinerL(); };
    q('#twAnnul').onclick = () => { remettre(); etat('Prêt'); };
    q('#twX').onclick = () => v.remove();
    q('#twOk').onclick = async () => { const b = q('#twOk'); b.disabled = true;
      try { if (!choix.size) throw new Error('Coche au moins un tournage');
        etat(edite ? 'Mise à jour…' : 'Création du lien…');
        const l = edite || { id: 'tw-' + BK.db.nouvelId(), cree: new Date().toISOString(), actif: true };
        l.nom = q('#twNom').value.trim().slice(0, 40) || 'Cameraman'; l.tournages = tournagesL().filter(t => choix.has(t.id)).map(t => t.id);
        await garderT(l, true); if (!liens.includes(l)) liens.push(l);
        try { await navigator.clipboard.writeText(lienDe(l)); } catch (e) {}
        etat(edite ? 'Lien mis à jour' : 'Lien créé et copié'); remettre();
      } catch (e) { console.error(e); etat('Problème : ' + (e.message || e)); }
      b.disabled = false; };
    dessinerT();
    try { liens = await liensT(); } catch (e) { q('#twL').innerHTML = '<span class="nt">Drive injoignable.</span>'; return; }
    dessinerL();
  }
  $('#toLienCam').onclick = fenetreLien;
  BK.tournageWeb = { htmlWeb, habillageWeb, fenetre: fenetreLien, rafraichir: rafraichirT, bientot: rafrBientot };

  BK.surOuvrir = BK.surOuvrir || {}; BK.surOuvrir.tournage = charger;
  charger();
});
})();
