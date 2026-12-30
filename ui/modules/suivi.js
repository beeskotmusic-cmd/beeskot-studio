// =====================================================================
// REELS — le suivi de chaque reel, de l'idée à la publication.
// Une carte par reel : le morceau, le passage audio (Reels Audio), le jour de
// tournage (fiche Tournages : heure, lieu, moodboard, tenues), les médias
// étiquetés, et où on en est. Tout est rangé dans le Drive (collection « reels »).
// « Edited » : les reels FINIS. La vidéo montée (dans le Drive) est RELIÉE à son reel : r.fini = { fid, nom, mime, taille, duree }
// (seulement son adresse dans le Drive, jamais la vidéo elle-même). Un reel relié quitte « En cours » et passe dans « Edited ».
// Une vidéo pas encore reliée attend dans la collection « reelsfinis » (carte « à relier »).
// L'ordre des cartes (glisser-déposer) : une seule petite fiche partagée (config « ordre-reels »).
// =====================================================================
(() => {
const ETAPES = [
  { k: 'idee',    nom: 'Idée',      ic: '💡' },
  { k: 'audio',   nom: 'Audio prêt', ic: '🎵' },
  { k: 'tourne',  nom: 'Tourné',    ic: '🎬' },
  { k: 'monte',   nom: 'Monté',     ic: '🎞' },
  { k: 'publie',  nom: 'Publié',    ic: '🚀' },
];
const TYPES_R = ['Reel', 'TikTok', 'Clip', 'Post', 'Story', 'Live', 'Autre'];
const R = { l: [], finis: [], ordre: { id: 'ordre-reels', l: [], e: [] }, morceaux: [], tournages: [], exports: [], tags: {}, fichiers: [], filtre: BK.reglage('suivi.filtre', 'encours'), ouvert: BK.reglage('suivi.ouvert', '') || null };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const date = d => d ? new Date(d.length === 10 ? d + 'T12:00' : d).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }) : '';
const t2 = s => BK.audio.temps(s).replace(/\.\d$/, '');

BK.module('suivi', function (page) {
  $('.sub', page).textContent = 'Chaque reel : l\'audio, le tournage, les médias, où on en est';
  $('.hdr .right', page).innerHTML = `<div><span class="eng" style="font-size:9px">En cours</span><span class="vfd" id="suNb">00</span></div>
    <div><span class="eng" style="font-size:9px">Publiés</span><span class="vfd" id="suPub">00</span></div>`;
  $('.grid', page).innerHTML = `
    <div class="cols">
      <section class="pane vit">
        <div class="ligne-titre">
          <div class="seg" id="suFiltre"><button data-f="edited" title="Les reels finis (la vidéo montée)">Edited</button><button data-f="finis" title="Les reels terminés, pas encore publiés">Finis</button><button data-f="encours">En cours</button><button data-f="tout">Tous</button><button data-f="publie">Publiés</button></div>
          <button class="btn sm pri hidden" id="suFini" style="margin-left:auto" title="Ajoute une vidéo finie : la fenêtre Médias s'ouvre (Drive ou ce PC)">+ Reel fini</button>
          <button class="btn sm miette-aide" id="suMiette" style="margin-left:auto" title="Miette relit Discord et crée une carte pour chaque reel dont vous avez parlé (en vert : à valider)">Chercher les reels</button>
          <button class="btn sm" id="suImport" title="Crée une carte pour chaque reel des fiches de tournage">📋 Depuis les tournages</button>
        </div>
        <div class="box grow su-liste" id="suListe"></div>
      </section>
      <section class="pane reg" style="width:300px"><span class="ptitle">② Nouveau reel</span>
        <div class="box">
          <div class="form-rdv">
            <label><span class="eng">Titre</span><input class="fld" id="suTitre" placeholder="ex. Reel refrain Mother"></label>
            <label><span class="eng">Morceau</span><select class="fld" id="suMorceau"><option value="">—</option></select></label>
          </div>
          <button class="btn sm pri" id="suAjout" style="margin-top:10px;width:100%;justify-content:center">+ Créer le reel</button></div>
        <div class="box grow"><span class="lb">Comment ça marche</span>
          <span class="nt">Ouvre une carte et remplis : le morceau, l'extrait (début / fin), le lieu, le cadrage, l'équipement, l'outfit, les notes et la sortie prévue.<br><br>« Envoyer dans Tournages » le range dans Tournages avec tout ça : glisse-le ensuite dans la bonne journée.<br><br>Clique une étape pour dire où vous en êtes.</span></div>
      </section>
    </div>
    <div class="pane abar"><span class="vfd" id="suMsg">PRÊT</span></div>`;
  const msg = t => $('#suMsg').textContent = String(t).toUpperCase().slice(0, 90);

  BK.surAnnule(page, () => charger());
  // (changements des autres PC : js/miette.js appelle BK.suiviRecharger)
  async function charger() {
    let conf = [];
    [R.l, R.morceaux, R.tournages, R.finis, conf] = await Promise.all([BK.db.liste('reels'), BK.db.liste('morceaux'), BK.db.liste('tournages'), BK.db.liste('reelsfinis').catch(() => []), BK.db.liste('config').catch(() => [])]);
    const o = conf.find(x => x.id === 'ordre-reels'); R.ordre = { id: 'ordre-reels', l: (o && o.l) || [], e: (o && o.e) || [] };
    R.exports = await BK.exportsAudio.tous();
    $('#suMorceau').innerHTML = '<option value="">—</option>' + R.morceaux.map(m => `<option value="${m.id}">${esc(m.nom)}</option>`).join('');
    if (BK.drive.relie()) { try { R.tags = await BK.etiquettes.tous(); R.fichiers = await BK.dossiers.tousFichiers(); } catch (e) {} }
    rendre();
  }
  BK.suiviRecharger = charger;
  // l'ordre changé sur un autre PC : on ne relit que cette petite fiche (pas tout l'onglet), et on ne redessine que si l'ordre a vraiment bougé
  BK.suiviOrdre = async () => { try { const o = (await BK.db.liste('config')).find(x => x.id === 'ordre-reels'); if (!o || R.tire) return;
    const neuf = { id: 'ordre-reels', l: o.l || [], e: o.e || [] }; if (JSON.stringify(neuf) === JSON.stringify(R.ordre)) return; R.ordre = neuf; rendre(); } catch (e) {} };
  // une image glissée depuis Médias sur la carte d'un reel : elle devient son affiche
  page.addEventListener('dragover', e => { if (BK.glisse.actif() && R.filtre !== 'edited' && e.target.closest('.su-aff')) e.preventDefault(); });
  page.addEventListener('drop', async e => { const c = e.target.closest('.su-aff[data-id]'); if (!BK.glisse.actif() || !c || R.filtre === 'edited') return; e.preventDefault();
    const x = BK.glisse.items.find(y => /^image\//.test(y.mime || '')); if (!x) return msg('Ici, il faut une image'); if (x.dc) return msg('Range d\'abord cette image de Discord dans le Drive (Médias)');
    const r = R.l.find(y => y.id === c.dataset.id); if (!r) return; r.affiche = BK.img.ref(x.id); await BK.db.ecrire('reels', r); msg('Nouvelle affiche pour « ' + (r.titre || 'ce reel') + ' »'); rendre(); });
  BK.suiviOuvrir = async id => { R.ouvert = id; BK.regler('suivi.ouvert', id); R.filtre = 'tout'; BK.ouvrir('suivi'); await charger(); };

  const morceauDe = r => R.morceaux.find(m => m.id === r.morceau);
  const tournageDe = r => R.tournages.find(t => t.id === r.tournage) ||
    R.tournages.find(t => (t.plans || []).some(p => BK.inv.trouverMorceau(p.reel || '', R.morceaux) && (BK.inv.trouverMorceau(p.reel, R.morceaux) || {}).id === r.morceau));
  const audioDe = r => { const m = morceauDe(r); if (!m) return null;
    return R.exports.find(e => e.id === r.audio) || R.exports.find(e => BK.inv.normaliser(e.morceau || '') === BK.inv.normaliser(m.nom)) || null; };
  const mediasDe = r => { const m = morceauDe(r); if (!m) return [];
    return R.fichiers.filter(f => { const l = BK.etiquettes.liste(R.tags, f.id); return l.includes(m.id) || (r.tournage && l.includes('t:' + r.tournage)); })
      .filter(f => /^(image|video)\//.test(f.mimeType || '')); };

  // l'image du poster : d'abord le moodboard du tournage, sinon la photo du morceau,
  // sinon (chargée après coup) une image étiquetée pour ce reel
  function imageDe(r) {
    const t = tournageDe(r), m = morceauDe(r);
    return r.affiche || (t && (t.moodboard || [])[0]) || (m && m.photo) || '';
  }

  // ---------- le POSTER vertical ----------
  const nomCourt = r => { if (r.nom) return r.nom;
    if (r.titre && r.titre.length <= 18) return r.titre;
    const n = [...R.l].sort((a, b) => String(a.id).localeCompare(String(b.id))).findIndex(x => x.id === r.id) + 1;
    return (r.type || 'Reel') + ' ' + n; };
  function affiche(r) {
    const m = morceauDe(r), t = tournageDe(r), a = audioDe(r), md = mediasDe(r);
    const i = ETAPES.findIndex(e => e.k === (r.statut || 'idee'));
    const choisi = R.ouvert === r.id;
    const img = imageDe(r);
    const pas = r.passage || (a && a.duree ? { debut: a.debut || 0, fin: (a.debut || 0) + a.duree } : null);
    const fini = r.fini && r.fini.fid, joue = fini && (R.filtre === 'edited' || R.filtre === 'finis');     // relié à sa vidéo finie ; dans Edited, un clic sur la carte la joue (la fiche : 📄)
    return `<button class="su-aff${choisi ? ' on' : ''}${r.miette ? ' mi-prop' : ''}${r.statut === 'publie' ? ' sorti' : ''}${joue ? ' su-fini' : ''}" ${joue ? 'data-joue' : 'data-ouv'}="${r.id}" data-id="${r.id}" data-ord="l"
        ${fini ? `data-fid="${esc(r.fini.fid)}" data-secours="${esc(img)}"` : BK.img.bg(img) + ` data-mdimg="${(md.find(f => /^image\//.test(f.mimeType || '')) || {}).id || ''}" data-vid="${(md.find(f => /^video\//.test(f.mimeType || '')) || {}).id || ''}"`}
        title="${esc(r.titre || 'Reel')}${joue ? ' · clic : lire en plein écran' : ''}">
      ${img && !fini ? '' : '<span class="su-aff-vide">🎬</span>'}${joue ? '<span class="su-fini-play">▶</span>' : ''}
      <span class="su-aff-jauge"><i style="width:${Math.round((i + 1) / ETAPES.length * 100)}%"></i></span>
      <span class="su-aff-bas">
        <span class="su-aff-type">${esc(r.type || 'Reel')}</span>
        <span class="su-aff-t">${esc(nomCourt(r))}</span>
        ${m ? `<span class="su-aff-m"><em style="--tc:${BK.couleurTag(m.id)}">♪ ${esc(m.nom)}</em></span>` : ''}
        <span class="su-aff-pas">${ETAPES.map((e, k) => `<i class="${k <= i ? 'faite' : ''}"></i>`).join('')}<em>${esc(ETAPES[Math.max(0, i)].nom)}</em></span>
      </span>
      ${pas ? '<span class="su-aff-son">♪</span>' : ''}
      <span class="su-aff-outils">${r.miette ? `<span class="mi-val" data-reval="${r.id}" title="Trouvé par Miette sur Discord${r.pourquoi ? ' : « ' + esc(r.pourquoi) + ' »' : ''} — c'est bon ?">✓</span>` : ''}${fini ? (joue ? `<span class="su-aff-o" data-ouv="${r.id}" title="Ouvrir la fiche du reel">📄</span>` : `<span class="su-aff-o" data-joue="${r.id}" title="Lire la vidéo finie en plein écran">▶</span>`) + `<span class="su-aff-o" data-fdr="${r.id}" title="Ouvrir dans le Drive (le lecteur de Google)">↗</span>`
        : `<span class="su-aff-o" data-affiche="${r.id}" title="Changer l'image">🖼</span>${r.affiche ? `<span class="su-aff-o" data-imgx="${r.id}" title="Revenir à l'image automatique (moodboard)">↺</span>` : ''}`}</span>
      ${r.sortie ? `<span class="su-aff-date sortie" title="Sortie prévue">🚀 ${esc(date(r.sortie))}</span>` : t && t.date ? `<span class="su-aff-date" title="Tournage">${esc(date(t.date))}</span>` : ''}
    </button>`;
  }

  // ---------- le panneau qui s'ouvre en dessous : exactement la même ligne qu'avant ----------
  function carte(r) {
    const m = morceauDe(r), t = tournageDe(r), a = audioDe(r);
    const i = ETAPES.findIndex(e => e.k === (r.statut || 'idee'));
    const tp = t && t.parent ? R.tournages.find(x => x.id === t.parent) : null;     // le tournage (la journée) où ce reel est tourné
    const pas = r.passage || (a && a.duree ? { debut: a.debut || 0, fin: (a.debut || 0) + a.duree } : null);
    if (r.statut === 'publie') return carteStats(r, i);
    return `<div class="su-c ouverte" data-id="${r.id}">
      <div class="su-tete">
        <input class="fld su-nom" data-nom="${r.id}" value="${esc(nomCourt(r))}" title="Le nom sur le poster" placeholder="ex. Reel 1">
        <button class="su-titre" data-ouv="${r.id}">${r.titre && r.titre !== nomCourt(r) ? `<span class="nt su-long">${esc(r.titre)}</span>` : ''}${m ? `<span class="su-m">${esc(m.nom)}</span>` : ''}</button>
        <select class="fld su-type" data-type="${r.id}" title="C'est quoi ?">${TYPES_R.map(x => `<option${(r.type || 'Reel') === x ? ' selected' : ''}>${x}</option>`).join('')}</select>
        <div class="su-etapes">${ETAPES.map((e, k) => `<button class="su-e${k <= i ? ' ok' : ''}${k === i ? ' on' : ''}" data-st="${r.id}|${e.k}" title="${e.nom}">${e.ic}</button>`).join('')}</div>
        <button class="btn xs" data-ouv="${r.id}" title="Replier">▾ Fermer</button>
        <button class="btn xs" data-sx="${r.id}" title="Retirer">✕</button></div>
      <div class="su-form">
        <label class="su-f-m"><span class="eng">♪ Morceau</span>
          <select class="fld" data-fm="${r.id}"><option value="">—</option>${R.morceaux.map(x => `<option value="${x.id}"${r.morceau === x.id ? ' selected' : ''}>${esc(x.nom)}</option>`).join('')}<option value="autre"${!r.morceau && r.morceauAutre != null ? ' selected' : ''}>Autre…</option></select>
          ${!r.morceau && r.morceauAutre != null ? `<input class="fld" data-f="morceauAutre" value="${esc(r.morceauAutre)}" placeholder="Lequel ?">` : ''}</label>
        <div class="su-f-audio"><span class="eng">🎵 Extrait audio</span>
          <div class="su-tc"><span class="eng">Début</span><input class="fld vfd-in" data-tc="debut" value="${pas ? BK.audio.temps(pas.debut) : ''}" placeholder="0:00.0"></div>
          <div class="su-tc"><span class="eng">Fin</span><input class="fld vfd-in" data-tc="fin" value="${pas ? BK.audio.temps(pas.fin) : ''}" placeholder="0:30.0"></div>
          <select class="fld su-pass" data-pass="${r.id}"><option value="">Passage…</option></select>
          <button class="btn xs" data-play="${r.id}" title="Écouter l'extrait"${pas ? '' : ' disabled'}>▶</button>
          <button class="btn xs" data-au="${r.id}" title="Ouvre Slice avec ce passage">→ Slice</button>
          ${a ? `<span class="nt">✓ export : ${esc(a.nom)}</span>` : ''}</div>
        <label><span class="eng">📍 Localisation</span><input class="fld" data-f="lieu" value="${esc(r.lieu || '')}" placeholder="ex. extérieur, paysage d'automne, montagne au loin"></label>
        <label><span class="eng">🎥 Cadrage</span><input class="fld" data-f="cadrage" value="${esc(r.cadrage || '')}" placeholder="ex. plan fixe, plein pied"></label>
        <label><span class="eng">🎸 Équipement</span><input class="fld" data-f="equipement" value="${esc(r.equipement || '')}" placeholder="ex. tous les instruments, pour faire un vrai live"></label>
        <label><span class="eng">👕 Outfit</span><input class="fld" data-f="outfit" value="${esc(r.outfit || '')}" placeholder="ex. chill rétro, pull en laine, poncho"></label>
        <label class="su-f-large"><span class="eng">📝 Notes</span><textarea class="fld" data-f="notes" rows="2" placeholder="ex. tout le monde joue, regard vers la gauche, sous-titre au milieu">${esc(r.notes || '')}</textarea></label>
        <label><span class="eng">🚀 Sortie prévue</span><span class="su-sortie-l"><input class="fld" data-sortie="${r.id}" value="${esc(r.sortie || '')}" placeholder="une date ou « début novembre »"><button class="btn xs" data-cal="${r.id}" title="Choisir une date">📅</button><input type="date" data-cald="${r.id}" hidden></span>
          <span class="nt">${/^\d{4}-\d{2}-\d{2}$/.test(r.sortie || '') ? (r.evenement ? '✓ dans le Calendrier' : '') : r.sortie ? 'période : pas dans le Calendrier' : ''}</span></label>
      </div>
      ${ligneFini(r)}
      <div class="su-pied">${t ? `<span class="nt">🎬 Dans Tournages${tp ? ' · ' + esc(tp.titre || 'Tournage') : ' · pas encore dans une journée'}${t.fini ? ' · ✓ tourné' : ''}</span><button class="btn sm pri" data-to="${r.id}">🎬 Voir dans Tournages</button>`
        : `<button class="btn sm pri" data-envt="${r.id}" title="Crée le reel dans Tournages avec ces infos (tu pourras le glisser dans la bonne journée)">🎬 Envoyer dans Tournages</button>`}</div>
    </div>`;
  }

  function ligneFini(r) {
    return `<div class="su-vfinie"><span class="eng">🎬 Vidéo finie</span>${r.fini && r.fini.fid
      ? `<span class="nt">${esc(r.fini.nom || '')}</span><button class="btn xs" data-joue="${r.id}" title="Lire en plein écran">▶ Lire</button><button class="btn xs" data-fdr="${r.id}" title="Ouvrir dans le Drive (le lecteur de Google)">↗ Drive</button><button class="btn xs" data-delier="${r.id}" title="La vidéo n'est plus reliée à ce reel (elle reste dans le Drive, et dans Edited « à relier »)">Délier</button>`
      : `<span class="nt">Pas encore.</span><button class="btn xs" data-finir="${r.id}" title="Choisis la vidéo montée dans Médias : ce reel passe dans Edited">+ Vidéo finie</button>`}</div>`;
  }

  // ---------- un reel SORTI : sa page devient « Statistiques » (liens TikTok / Instagram, chiffres, commentaires) ----------
  const nb = x => x == null ? '—' : x >= 1e6 ? (x / 1e6).toFixed(1).replace('.0', '') + ' M' : x >= 1e4 ? Math.round(x / 1e3) + ' k' : String(x);
  function carteStats(r, i) {
    const st = r.stats || {}, L = r.liens || {};
    const bloc = (k, nom, lien) => { const s = st[k];
      return `<div class="su-st-b"><div class="ligne-titre"><span class="lb">${nom}</span>${lien ? `<button class="btn xs" data-url="${esc(lien)}" style="margin-left:auto">↗ Ouvrir</button>` : ''}</div>
        <input class="fld" data-lien="${k}" value="${esc(lien || '')}" placeholder="Colle le lien du ${nom === 'TikTok' ? 'TikTok' : 'post Instagram'}">
        ${s ? `<div class="su-st-ch">${[['Vues', s.vues], ['J\'aime', s.likes], ['Commentaires', s.comms], ['Partages', s.partages], ['Enregistrés', s.enreg]].filter(([, v]) => v != null).map(([n, v]) => `<div><span class="vfd">${nb(v)}</span><span class="eng">${n}</span></div>`).join('')}</div>
          <span class="nt">Mis à jour ${esc(new Date(s.t).toLocaleString('fr-CA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))}</span>`
          : `<span class="nt">${lien ? 'Pas encore de chiffres : « ↻ Actualiser les stats ».' : 'Colle le lien pour voir les chiffres ici.'}</span>`}</div>`; };
    const comms = (st.insta && st.insta.commentaires) || [];
    return `<div class="su-c ouverte su-stats" data-id="${r.id}">
      <div class="su-tete">
        <span class="su-sorti-b">★ SORTI</span><input class="fld su-nom" data-nom="${r.id}" value="${esc(nomCourt(r))}" title="Le nom sur le poster">
        <span class="lb" style="margin:0">📈 Statistiques</span>
        <div class="su-etapes">${ETAPES.map((e, k) => `<button class="su-e${k <= i ? ' ok' : ''}${k === i ? ' on' : ''}" data-st="${r.id}|${e.k}" title="${e.nom}">${e.ic}</button>`).join('')}</div>
        <button class="btn xs" data-ouv="${r.id}" title="Replier">▾ Fermer</button></div>
      <div class="su-st">${bloc('tiktok', 'TikTok', L.tiktok)}${bloc('insta', 'Instagram', L.insta)}</div>
      ${ligneFini(r)}
      <div class="su-pied"><span class="nt" id="suApi">${BK.reseaux && BK.reseaux.relie() ? '' : 'Les chiffres arrivent tout seuls une fois TikTok et Instagram reliés (⚙ Relier).'}</span>
        <button class="btn sm" data-relier="1">⚙ Relier TikTok / Instagram</button><button class="btn sm pri" data-stats="${r.id}">↻ Actualiser les stats</button></div>
      ${comms.length ? `<div class="box"><span class="lb">Commentaires Instagram (${comms.length})</span><div class="su-comms">${comms.map(c => `<div class="su-comm"><b>${esc(c.qui)}</b> ${esc(c.texte)}<span class="nt">${esc(new Date(c.t).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }))}</span></div>`).join('')}</div></div>` : ''}
    </div>`;
  }
  function rendre() {
    $$('#suFiltre button').forEach(b => b.classList.toggle('on', b.dataset.f === R.filtre));
    const fin = R.filtre === 'edited', relie = r => !!(r.fini && r.fini.fid);
    $('#suFini').classList.toggle('hidden', !fin); $('#suMiette').classList.toggle('hidden', fin); $('#suImport').classList.toggle('hidden', fin);
    // En cours : pas encore de vidéo finie · Edited : la vidéo finie est reliée (et les vidéos « à relier ») · Publiés : sortis · Tous : tous les reels
    const dans = r => R.filtre === 'tout' ? true : R.filtre === 'publie' ? r.statut === 'publie' : R.filtre === 'finis' ? r.termine && r.statut !== 'publie' : fin ? relie(r) && !r.termine && r.statut !== 'publie' : r.statut !== 'publie' && !relie(r) && !r.termine;
    const l = ranger(R.l.filter(dans), R.ordre.l), seules = fin ? finisTries() : [];
    $('#suNb').textContent = String(R.l.filter(r => r.statut !== 'publie' && !relie(r) && !r.termine).length).padStart(2, '0');
    $('#suPub').textContent = String(R.l.filter(r => r.statut === 'publie').length).padStart(2, '0');
    if (R.ouvert && !l.some(r => r.id === R.ouvert)) R.ouvert = null;
    const choisi = l.find(r => r.id === R.ouvert);
    $('#suListe').innerHTML = l.length || seules.length
      ? `<div class="su-affs">${seules.map(afficheFini).join('')}${l.map(affiche).join('')}</div>${choisi ? carte(choisi) : ''}`
      : `<span class="nt" style="padding:20px">${fin ? 'Aucun reel fini pour l\'instant. « + Reel fini » en haut à droite : choisis la vidéo dans Médias (Drive ou ce PC), puis dis de quel reel il s\'agit.' : R.filtre === 'finis' ? 'Aucun reel fini. Glisse une carte sur l\'onglet « Finis » (ou clic droit › Mettre dans Finis).' : R.filtre === 'publie' ? 'Aucun reel publié pour l\'instant.' : 'Aucun reel. Crée-en un à droite, ou reprends ceux des fiches de tournage.'}</span>`;
    brancher(); brancherFinis(); lectureForm();
  }

  // ---------- L'ORDRE des cartes : celui qu'on a choisi en glissant ; ce qui est nouveau (pas encore rangé) passe devant ----------
  function ranger(l, ordre) {
    const pos = new Map((ordre || []).map((id, k) => [id, k])), p = x => pos.has(x.id) ? pos.get(x.id) : -1;
    return [...l].sort((a, b) => p(a) - p(b) || (b.maj || '').localeCompare(a.maj || ''));
  }
  // glisser une carte sur une autre : elle se pose juste avant (moitié gauche) ou juste après (moitié droite). Sur PC seulement.
  function brancherOrdre(z) {
    if (window.BK_MOBILE) return;
    const net = () => $$('.su-aff.depot-av,.su-aff.depot-ap', z).forEach(x => x.classList.remove('depot-av', 'depot-ap'));
    const ok = b => R.tire && R.tire.id !== b.dataset.id && R.tire.quoi === b.dataset.ord;
    $$('.su-aff[data-id][data-ord]', z).forEach(b => { b.draggable = true;
      b.addEventListener('dragstart', e => { R.tire = { id: b.dataset.id, quoi: b.dataset.ord }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/bk-reel', b.dataset.id); } catch (er) {}
        b._dessus = false; const v = b.querySelector('video'); if (v) { v.pause(); v.remove(); } setTimeout(() => b.classList.add('tire'), 0); });
      b.addEventListener('dragend', () => { R.tire = null; b.classList.remove('tire'); net(); });
      b.addEventListener('dragover', e => { if (!ok(b)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move';
        const r = b.getBoundingClientRect(), apres = e.clientX > r.left + r.width / 2;
        if (!b.classList.contains(apres ? 'depot-ap' : 'depot-av')) { net(); b.classList.add(apres ? 'depot-ap' : 'depot-av'); } });
      b.addEventListener('drop', e => { if (!ok(b)) return; e.preventDefault(); e.stopPropagation();
        const apres = b.classList.contains('depot-ap'), t = R.tire; R.tire = null; net(); deplacer(t.quoi, t.id, b.dataset.id, apres); });
    });
  }
  async function deplacer(quoi, id, cible, apres) {
    const ids = ranger(quoi === 'e' ? R.finis : R.l, R.ordre[quoi]).map(x => x.id).filter(x => x !== id), k = ids.indexOf(cible); if (k < 0) return;
    ids.splice(k + (apres ? 1 : 0), 0, id);
    const avant = R.ordre[quoi]; R.ordre[quoi] = ids; rendre();
    try { const c = (await BK.db.liste('config')).find(x => x.id === 'ordre-reels') || { id: 'ordre-reels' };       // l'autre liste (reels / edited) vient du Drive : on ne l'écrase pas
      await BK.db.ecrire('config', { ...c, id: 'ordre-reels', l: quoi === 'l' ? ids : (c.l || R.ordre.l), e: quoi === 'e' ? ids : (c.e || R.ordre.e) }); msg('Ordre enregistré'); }
    catch (e) { R.ordre[quoi] = avant; rendre(); msg('Ordre pas enregistré (Drive injoignable)'); }
  }

  // ---------- EDITED : les reels finis. La vidéo est reliée à son reel (r.fini) ; un clic sur la carte = plein écran, et ça joue ----------
  // (une vidéo ajoutée sans dire de quel reel il s'agit attend ici, en carte « à relier »)
  const finisTries = () => ranger(R.finis, R.ordre.e);
  const lienDrive = x => 'https://drive.google.com/file/d/' + encodeURIComponent(x.fid) + '/view';
  const nomFini = x => x.titre || String(x.nom || 'Reel').replace(/\.[a-z0-9]{2,4}$/i, '');
  const dureeFini = x => x.duree ? Math.floor(x.duree / 60) + ':' + String(Math.round(x.duree % 60)).padStart(2, '0') : '';
  const poidsFini = x => x.taille ? (x.taille >= 1e9 ? (x.taille / 1e9).toFixed(1).replace('.', ',') + ' Go' : Math.max(1, Math.round(x.taille / 1e6)) + ' Mo') : '';
  const sansVideo = () => ranger(R.l.filter(r => !(r.fini && r.fini.fid)), R.ordre.l);
  function afficheFini(x) {
    return `<button class="su-aff su-fini su-seule" data-fini="${x.id}" data-id="${x.id}" data-ord="e" data-fid="${esc(x.fid)}" title="${esc(x.nom || 'Reel fini')} · pas encore reliée à un reel · clic : lire en plein écran">
      <span class="su-aff-vide">🎬</span>
      <span class="su-fini-play">▶</span>
      <span class="su-aff-bas">
        <span class="su-aff-type">Edited</span>
        <span class="su-aff-t">${esc(nomFini(x))}</span>
        <span class="su-fini-info">${esc([dureeFini(x), poidsFini(x)].filter(Boolean).join(' · '))}</span>
        <span class="btn xs su-relier" data-relier-f="${x.id}" title="Dis de quel reel il s'agit : la vidéo se relie à sa carte">🔗 Relier à un reel</span>
      </span>
      <span class="su-aff-outils"><span class="su-aff-o" data-fd="${x.id}" title="Ouvrir dans le Drive (le lecteur de Google : démarre tout de suite, lit tous les formats)">↗</span><span class="su-aff-o" data-fx="${x.id}" title="Retirer de Edited (la vidéo reste dans le Drive)">✕</span></span>
    </button>`;
  }
  // « C'est quel reel ? » → { r } (un reel sans vidéo) · { neuf: true } · { tard: true } (à relier plus tard) · null (annulé)
  function quelReel(nomVideo, { tard = true } = {}) {
    return new Promise(ok => { const l = sansVideo(), v = document.createElement('div'); v.className = 'voile'; let rendu = false;
      v.innerHTML = `<div class="stopbox su-quel"><button class="btn xs rt-x" data-q="x" title="Annuler">✕</button><span class="dymo" style="align-self:center">C'est quel reel ?</span>
        <span class="nt su-quel-n">${esc(nomVideo)}</span>
        <div class="su-quel-l">${l.map(r => { const m = morceauDe(r); return `<button class="btn sm" data-q="r:${r.id}"><b>${esc(nomCourt(r))}</b>${m ? `<span class="nt">${esc(m.nom)}</span>` : ''}</button>`; }).join('') || '<span class="nt">Aucun reel sans vidéo pour l\'instant.</span>'}</div>
        <div class="stopbox-btns">${tard ? '<button class="btn" data-q="tard" title="La vidéo va dans Edited, « à relier »">Plus tard</button>' : ''}<button class="btn pri" data-q="neuf" title="Crée un reel pour cette vidéo">+ Nouveau reel</button></div></div>`;
      const fin = x => { if (rendu) return; rendu = true; document.removeEventListener('keydown', touche, true); v.remove(); ok(x); };
      const touche = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fin(null); } };
      document.addEventListener('keydown', touche, true);
      v.onclick = e => { const b = e.target.closest('[data-q]'); if (e.target === v || (b && b.dataset.q === 'x')) return fin(null); if (!b) return;
        fin(b.dataset.q === 'neuf' ? { neuf: true } : b.dataset.q === 'tard' ? { tard: true } : { r: R.l.find(r => 'r:' + r.id === b.dataset.q) }); };
      document.body.appendChild(v); });
  }
  // relier une vidéo à un reel : le reel passe dans Edited, et « Monté » se coche (comme si on cliquait l'étape)
  async function lier(r, film) {
    r.fini = { fid: film.fid, nom: film.nom || '', mime: film.mime || '', taille: +film.taille || 0, duree: +film.duree || 0 };
    const seule = R.finis.find(y => y.fid === film.fid);                        // elle attendait « à relier » : sa petite fiche n'a plus lieu d'être
    if (seule) { R.finis = R.finis.filter(y => y !== seule); try { await BK.db.supprimer('reelsfinis', seule.id, { sansAnnuler: true }); } catch (e) {} }
    if (ETAPES.findIndex(e => e.k === (r.statut || 'idee')) < ETAPES.findIndex(e => e.k === 'monte')) await etape(r, 'monte'); else await BK.db.ecrire('reels', r);
  }
  // ranger un reel dans une page : glissé sur son onglet, ou par le clic droit
  async function envoyer(r, ou) { if (!r) return;
    const relie = r.fini && r.fini.fid, rang = k => ETAPES.findIndex(e => e.k === k), ici = rang(r.statut || 'idee');
    if (ou === 'encours' && relie) return msg('Ce reel a sa vidéo finie : délie-la d\'abord');
    if (ou === 'finis') r.termine = true; else if (ou !== 'publie') delete r.termine;
    if (ou === 'publie') await etape(r, 'publie');
    else if (r.statut === 'publie' || (ou === 'finis' && ici < rang('monte'))) await etape(r, 'monte');
    else await BK.db.ecrire('reels', r);
    rendre(); msg('« ' + nomCourt(r) + ' » → ' + { finis: 'Finis', publie: 'Publiés', edited: 'Edited', encours: 'En cours' }[ou]);
    if (ou === 'edited' && !relie) videoPour(r);
  }
  async function delier(r) {
    const f = r.fini; if (!f) return; delete r.fini; await BK.db.ecrire('reels', r);
    if (f.fid && !R.finis.some(y => y.fid === f.fid)) R.finis.push(await BK.db.ecrire('reelsfinis', { ...f }, { sansAnnuler: true }));     // la vidéo n'est pas perdue : elle revient « à relier »
  }
  async function demanderDelier(r) { if (!r || !r.fini) return;
    if (!await BK.confirmer(`Délier la vidéo de « ${nomCourt(r)} » ? Le reel revient dans En cours ; la vidéo reste dans Edited, à relier.`, { danger: false })) return;
    await delier(r); msg('Vidéo déliée'); rendre(); }
  async function videoPour(r) { if (!r) return;
    if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
    const l = await BK.choisirDansMedias({ titre: 'Vidéo finie · ' + nomCourt(r), bouton: 'Relier à ce reel', type: 'video' }); if (l && l[0]) await ajouterFinis([l[0]], r); }
  // supprimer un reel : jamais effacé pour de bon (corbeille de BEESKOT Studio, Ctrl+Z le ramène) ; sa vidéo finie reste dans le Drive
  async function supprimerReel(r) { if (!r) return;
    if (!await BK.confirmer(`Supprimer le reel « ${nomCourt(r)} » ?${r.fini && r.fini.fid ? ' Sa vidéo finie reste dans le Drive.' : ''} (Ctrl+Z pour le récupérer)`)) return;
    R.l = R.l.filter(x => x !== r); if (R.ouvert === r.id) R.ouvert = null; await BK.db.supprimer('reels', r.id); msg('Reel supprimé'); rendre(); }
  const ouvrirFiche = id => { R.ouvert = id; BK.regler('suivi.ouvert', id); rendre(); setTimeout(() => { const c = $('#suListe .su-c'); c && c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60); };

  // ---------- CLIC DROIT sur une carte (appui long sur téléphone) : les actions les plus importantes ----------
  page.addEventListener('contextmenu', e => {
    const c = e.target.closest && e.target.closest('#suListe .su-aff[data-id]'); if (!c) return;
    e.preventDefault(); $$('.md-menu').forEach(m => m.remove());
    const seule = c.dataset.ord === 'e', r = seule ? null : R.l.find(x => x.id === c.dataset.id), x = seule ? R.finis.find(y => y.id === c.dataset.id) : null; if (!r && !x) return;
    const relie = r && r.fini && r.fini.fid, clic = sel => { const b = c.isConnected && c.querySelector(sel); b && b.click(); };
    const l = seule ? [
      ['▶ Lire la vidéo', () => lireFini(x.id)],
      ['🔗 Relier à un reel', () => clic('[data-relier-f]')],
      ['↗ Ouvrir dans le Drive', () => BK.ouvrirLien(lienDrive(x))],
      null,
      ['✕ Retirer de Edited', () => clic('[data-fx]'), 'danger'],
    ] : [
      ['📄 Ouvrir la fiche', () => ouvrirFiche(r.id)],
      relie ? ['▶ Lire la vidéo', () => lireFini(r.id)] : ['🎬 + Vidéo finie', () => videoPour(r)],
      relie ? ['↗ Ouvrir dans le Drive', () => BK.ouvrirLien(lienDrive(r.fini))] : ['🖼 Changer l\'image', () => clic('[data-affiche]')],
      relie ? ['Délier la vidéo', () => demanderDelier(r)] : 0,
      null,
      r.statut !== 'publie' && !r.termine ? ['✅ Mettre dans Finis', () => envoyer(r, 'finis')] : 0,
      r.termine && r.statut !== 'publie' ? ['↩ Sortir de Finis', () => envoyer(r, relie ? 'edited' : 'encours')] : 0,
      r.statut !== 'publie' ? ['🚀 Mettre dans Publiés', () => envoyer(r, 'publie')] : 0,
      null,
      ['✕ Supprimer le reel', () => supprimerReel(r), 'danger'],
    ];
    const m = document.createElement('div'); m.className = 'md-menu su-menu';
    m.innerHTML = `<span class="md-menu-t">${esc(seule ? nomFini(x) : nomCourt(r))}</span>` + l.map((a, i) => a === null ? '<span class="md-menu-sep"></span>' : a ? `<button data-a="${i}"${a[2] ? ' class="' + a[2] + '"' : ''}>${a[0]}</button>` : '').join('');
    document.body.appendChild(m);
    m.style.left = Math.max(6, Math.min(e.clientX, innerWidth - m.offsetWidth - 8)) + 'px'; m.style.top = Math.max(6, Math.min(e.clientY, innerHeight - m.offsetHeight - 8)) + 'px';
    m.onclick = ev => { const b = ev.target.closest('button[data-a]'); if (!b) return; m.remove(); l[+b.dataset.a][1](); };
    const ferme = ev => { if (ev.type === 'keydown' ? ev.key === 'Escape' : !m.contains(ev.target)) { m.remove(); document.removeEventListener('pointerdown', ferme, true); document.removeEventListener('keydown', ferme, true); } };
    setTimeout(() => { document.addEventListener('pointerdown', ferme, true); document.addEventListener('keydown', ferme, true); }, 0);
  });

  function brancherFinis() {
    const z = $('#suListe');
    $$('[data-fini]', z).forEach(b => b.onclick = e => { if (e.target.closest('.su-aff-outils,[data-relier-f]')) return; lireFini(b.dataset.fini); });
    $$('[data-fd]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const x = R.finis.find(y => y.id === b.dataset.fd); if (x) BK.ouvrirLien(lienDrive(x)); });
    $$('[data-fx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const x = R.finis.find(y => y.id === b.dataset.fx); if (!x) return;
      if (!await BK.confirmer(`Retirer « ${nomFini(x)} » de Edited ? La vidéo reste dans le Drive.`)) return;
      R.finis = R.finis.filter(y => y !== x); await BK.db.supprimer('reelsfinis', x.id); msg('Retiré de Edited'); rendre(); });
    $$('[data-relier-f]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const x = R.finis.find(y => y.id === b.dataset.relierF); if (!x) return;
      const c = await quelReel(x.nom || 'Reel fini', { tard: false }); if (!c) return;
      const r = c.neuf ? { titre: nomFini(x), nom: nomFini(x).slice(0, 24), morceau: '', statut: 'idee', notes: '' } : c.r; if (!r) return;
      await lier(r, x); if (c.neuf) R.l.push(r); msg('« ' + nomFini(x) + ' » relié à « ' + nomCourt(r) + ' »'); rendre(); });
    // un reel relié : ▶ (ou un clic sur sa carte dans Edited) joue sa vidéo ; ↗ l'ouvre dans le Drive ; depuis sa fiche : + Vidéo finie / Délier
    $$('[data-joue]', z).forEach(b => b.onclick = e => { if (b.classList.contains('su-aff') && e.target.closest('.su-aff-outils')) return; e.stopPropagation(); lireFini(b.dataset.joue); });
    $$('[data-fdr]', z).forEach(b => b.onclick = e => { e.stopPropagation(); const r = R.l.find(y => y.id === b.dataset.fdr); if (r && r.fini) BK.ouvrirLien(lienDrive(r.fini)); });
    $$('[data-delier]', z).forEach(b => b.onclick = () => demanderDelier(R.l.find(y => y.id === b.dataset.delier)));
    $$('[data-finir]', z).forEach(b => b.onclick = () => videoPour(R.l.find(y => y.id === b.dataset.finir)));
    // les vignettes : celle de la vidéo dans le Drive (demandée une fois, gardée en mémoire) ; pas encore prête → l'image du poster
    const pose = (b, u) => { b.style.backgroundImage = `url('${String(u).replace(/[()'"\\\s]/g, c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))}')`; const v = b.querySelector('.su-aff-vide'); v && v.remove(); };
    (async () => { for (const b of $$('.su-aff[data-fid]', z)) { if (!b.isConnected) return;
      const u = await vignetteFini({ fid: b.dataset.fid }); if (!b.isConnected) continue;
      if (u) pose(b, u); else if (b.dataset.secours) BK.img.url(b.dataset.secours).then(u2 => { if (u2 && b.isConnected && !b.style.backgroundImage) pose(b, u2); }).catch(() => {}); } })();
  }
  const VIGN = {};
  function vignetteFini(x) {
    if (BK.drive.vignettes[x.fid]) return Promise.resolve(BK.drive.vignettes[x.fid]);
    if (VIGN[x.fid]) return VIGN[x.fid];
    if (!BK.drive.relie()) return Promise.resolve('');
    const p = VIGN[x.fid] = BK.drive.api(`/files/${x.fid}?fields=id,thumbnailLink`).then(r => r.json()).then(f => BK.drive.vignette(f)).catch(() => '');
    p.then(u => { if (!u) setTimeout(() => { if (VIGN[x.fid] === p) delete VIGN[x.fid]; }, 60e3); });   // vidéo toute neuve : le Drive n'a pas encore sa vignette, on redemandera
    return p;
  }
  // le dossier du Drive où ranger une vidéo qui vient du PC : « REELS » (celui du groupe, pas celui des WAV de BEESKOT Studio), sinon Photos / Vidéos
  async function dossierFinis() {
    try { const c = await BK.dossiers.carte();
      const l = Object.entries(c).filter(([, d]) => /^reels?$/i.test(BK.dossiers.joli(d.name)) && !(d.parent && c[d.parent] && /^BEESKOT Studio$/i.test(c[d.parent].name)))
        .sort((a, b) => (c[a[1].parent] ? 1 : 0) - (c[b[1].parent] ? 1 : 0));                                // d'abord celui posé directement dans « Mon Drive »
      if (l[0]) return l[0][0]; } catch (e) {}
    return BK.img.dossier('photovideo');
  }
  // une image de la vidéo qu'on envoie, pour avoir sa vignette tout de suite (le Drive met quelques minutes à fabriquer la sienne)
  function imageDuFichier(fichier) {
    return new Promise(ok => { const u = URL.createObjectURL(fichier), v = document.createElement('video'); let fini = false;
      const fin = r => { if (fini) return; fini = true; URL.revokeObjectURL(u); ok(r); };
      v.muted = true; v.preload = 'auto'; v.src = u; setTimeout(() => fin(''), 8000); v.onerror = () => fin('');
      v.onloadeddata = () => { try { v.currentTime = Math.min(1, (v.duration || 2) / 2); } catch (e) { fin(''); } };
      v.onseeked = () => { try { const k = Math.min(1, 400 / Math.max(v.videoWidth, v.videoHeight, 1)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); c.toBlob(b => fin(b ? { url: URL.createObjectURL(b), duree: v.duration || 0 } : ''), 'image/jpeg', 0.8); } catch (e) { fin(''); } }; });
  }
  // ce qu'on a choisi dans la fenêtre Médias (ou glissé depuis l'onglet Médias) → on demande de quel reel il s'agit, puis la vidéo se relie.
  // Du PC : envoyée d'abord dans le Drive. Déjà dans le Drive : rien n'est déplacé. « pour » = le reel est déjà connu (bouton « + Vidéo finie » de sa fiche).
  async function ajouterFinis(l, pour) {
    let n = 0;
    for (const x of l) {
      try {
        if (x.dc) { msg('Range d\'abord cette vidéo de Discord dans le Drive (Médias)'); continue; }
        const video = (type, nom) => /^video\//.test(type || '') || /\.(mp4|mov|m4v|webm)$/i.test(nom || '');
        if (x.fichier ? !video(x.fichier.type, x.nom) : (x.mime || (x.f && x.f.mimeType)) && !video(x.mime || x.f.mimeType, x.nom)) { msg('Ici, il faut une vidéo'); continue; }
        const fid0 = x.fichier ? '' : (x.f && x.f.id) || x.id, deja = fid0 && R.l.find(r => r.fini && r.fini.fid === fid0);
        if (deja) { msg('Déjà reliée à « ' + nomCourt(deja) + ' »'); continue; }
        const c = pour ? { r: pour } : await quelReel(x.nom || (x.f && x.f.name) || 'vidéo'); if (!c) continue;       // on demande AVANT l'envoi (qui peut être long)
        let f = x.f || null, duree = 0;
        if (x.fichier) {
          const img = imageDuFichier(x.fichier);
          const env = await BK.drive.envoyerBlob(x.fichier, x.nom, await dossierFinis(), p => msg(`Envoi de « ${x.nom} » · ${Math.round(p * 100)} %`));
          f = { id: env.id, name: x.nom, mimeType: x.fichier.type || 'video/mp4', size: x.fichier.size };
          const i = await img; if (i) { BK.drive.vignetteGarder(f.id, i.url); duree = i.duree; }
        } else if (!f && x.id) f = await (await BK.drive.api(`/files/${x.id}?fields=id,name,mimeType,size,videoMediaMetadata(durationMillis)`)).json();
        if (!f || !f.id) continue;
        if (!video(f.mimeType, f.name)) { msg('Ici, il faut une vidéo'); continue; }
        duree = duree || ((f.videoMediaMetadata || {}).durationMillis || 0) / 1000;
        const film = { fid: f.id, nom: f.name || x.nom || 'Reel', mime: f.mimeType || '', taille: +f.size || 0, duree: Math.round(duree * 10) / 10 };
        if (c.tard) { if (!R.finis.some(y => y.fid === film.fid)) R.finis.push(await BK.db.ecrire('reelsfinis', film)); }
        else { const r = c.neuf ? { titre: nomFini(film), nom: nomFini(film).slice(0, 24), morceau: '', statut: 'idee', notes: '' } : c.r; await lier(r, film); if (c.neuf) R.l.push(r); }
        n++;
      } catch (e) { console.warn('reel fini', e); msg('« ' + (x.nom || 'vidéo') + ' » : envoi impossible'); }
    }
    if (n) { try { BK.dossiers.oublier && BK.dossiers.oublier(); } catch (e) {} msg(n + ' reel(s) fini(s) dans Edited'); }
    rendre();
  }
  $('#suFini').onclick = async () => {
    if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
    const l = await BK.choisirDansMedias({ titre: 'Reel fini', bouton: 'Ajouter dans Edited', type: 'video' });
    if (l && l.length) await ajouterFinis(l);
  };
  // une vidéo glissée depuis l'onglet Médias sur la section Edited : elle s'y ajoute
  page.addEventListener('dragover', e => { if (BK.glisse.actif() && R.filtre === 'edited' && e.target.closest('#suListe')) e.preventDefault(); });
  page.addEventListener('drop', async e => { if (!BK.glisse.actif() || R.filtre !== 'edited' || !e.target.closest('#suListe')) return; e.preventDefault();
    const l = BK.glisse.items.filter(y => /^video\//.test(y.mime || '')); if (!l.length) return msg('Ici, il faut une vidéo');
    if (!BK.drive.relie()) return msg('Relie d\'abord le Drive'); await ajouterFinis(l.map(y => ({ id: y.id, nom: y.nom, mime: y.mime, dc: y.dc }))); });

  // ---------- le LECTEUR plein écran : la vidéo est téléchargée du Drive (barre d'avancement), puis elle joue. ← → : le reel d'à côté · Espace : lecture / pause · Échap : fermer ----------
  const FILMS = new Map();                                             // les 3 dernières vidéos lues restent en mémoire (pas de 2e téléchargement)
  async function film(x, avance, signal) {
    if (FILMS.has(x.fid)) { const u = FILMS.get(x.fid); FILMS.delete(x.fid); FILMS.set(x.fid, u); return u; }
    const r = await BK.drive.api(`/files/${x.fid}?alt=media`, signal ? { signal } : {});
    const total = +(r.headers && r.headers.get('Content-Length')) || x.taille || 0, type = /quicktime/i.test(x.mime || '') || !x.mime ? 'video/mp4' : x.mime;   // un .mov H.264 se lit comme un .mp4
    let blob;
    if (r.body && r.body.getReader) { const lec = r.body.getReader(), bouts = []; let n = 0;
      for (;;) { const { done, value } = await lec.read(); if (done) break; bouts.push(value); n += value.length; avance(total ? Math.min(1, n / total) : 0, n); }
      blob = new Blob(bouts, { type }); }
    else blob = new Blob([await r.arrayBuffer()], { type });
    const u = URL.createObjectURL(blob); FILMS.set(x.fid, u);
    while (FILMS.size > 3) { const [k, vieux] = FILMS.entries().next().value; FILMS.delete(k); URL.revokeObjectURL(vieux); }
    return u;
  }
  // ce qu'on peut lire depuis l'écran affiché : les vidéos « à relier » puis les reels reliés, dans l'ordre des cartes (← → passent de l'une à l'autre)
  function films() {
    const fin = R.filtre === 'edited', relie = r => !!(r.fini && r.fini.fid);
    const dans = r => R.filtre === 'tout' ? true : R.filtre === 'publie' ? r.statut === 'publie' : R.filtre === 'finis' ? r.termine && r.statut !== 'publie' : fin ? !r.termine && r.statut !== 'publie' : false;
    return [...(fin ? finisTries().map(x => ({ ...x })) : []), ...ranger(R.l.filter(r => relie(r) && dans(r)), R.ordre.l).map(r => ({ ...r.fini, id: r.id, titre: nomCourt(r) }))];
  }
  function lireFini(id) {
    let liste = films(), k = liste.findIndex(x => x.id === id);
    if (k < 0) { const r = R.l.find(y => y.id === id); if (!r || !r.fini) return; liste = [{ ...r.fini, id: r.id, titre: nomCourt(r) }]; k = 0; }
    document.querySelectorAll('.voir-voile').forEach(x => x.remove());
    try { for (const s of BK.mini.sources) if (!s.el.paused) s.el.pause(); const a = BK.mini.actuel; if (a && a.ext && a.joue()) a.pause(); } catch (e) {}   // la musique se tait
    const v = document.createElement('div'); v.className = 'voile voir-voile su-lect';
    v.innerHTML = `<video class="su-lect-vid" playsinline controls hidden></video>
      <div class="su-lect-att"><span class="su-lect-nom"></span><span class="su-lect-barre"><i></i></span><span class="nt su-lect-pc"></span><button class="btn sm hidden" data-drive="1">↗ Ouvrir dans le Drive</button></div>
      <button class="voir-x" title="Fermer (Échap)">✕</button><button class="voir-p" title="Précédent (←)">‹</button><button class="voir-s" title="Suivant (→)">›</button><span class="voir-n"></span>`;
    document.body.appendChild(v);
    const vid = v.querySelector('video'), att = v.querySelector('.su-lect-att'), barre = v.querySelector('.su-lect-barre'), pc = v.querySelector('.su-lect-pc'), drive = v.querySelector('[data-drive]');
    let tour = 0, coupe = null;
    const rate = t => { vid.hidden = true; att.hidden = false; barre.hidden = true; pc.textContent = t; drive.classList.remove('hidden'); };
    const montre = async () => {
      const x = liste[k], moi = ++tour; if (coupe) try { coupe.abort(); } catch (e) {} coupe = window.AbortController ? new AbortController() : null;
      vid.pause(); vid.removeAttribute('src'); vid.load(); vid.hidden = true; att.hidden = false; barre.hidden = false; drive.classList.remove('hidden');
      v.querySelector('.su-lect-nom').textContent = nomFini(x); barre.firstElementChild.style.width = '0%'; pc.textContent = 'Chargement…';
      v.querySelector('.voir-n').textContent = liste.length > 1 ? (k + 1) + ' / ' + liste.length : ''; v.querySelector('.voir-p').hidden = v.querySelector('.voir-s').hidden = liste.length < 2;
      drive.onclick = () => BK.ouvrirLien(lienDrive(x));
      if (!BK.drive.relie()) return rate('Relie d\'abord le Drive pour lire cette vidéo.');
      try {
        const u = await film(x, (p, n) => { if (moi !== tour) return; barre.firstElementChild.style.width = Math.round(p * 100) + '%'; pc.textContent = 'Chargement… ' + (p ? Math.round(p * 100) + ' %' : Math.round(n / 1e6) + ' Mo'); }, coupe && coupe.signal);
        if (moi !== tour || !v.isConnected) return;
        vid.onerror = () => { if (moi === tour) rate('Cette vidéo ne se lit pas ici (format non reconnu). Exporte-la en .mp4 H.264, ou ouvre-la dans le Drive.'); };
        vid.src = u; att.hidden = true; vid.hidden = false; vid.play().catch(() => {});
      } catch (e) { if (moi === tour && v.isConnected) rate('Vidéo introuvable ou Drive injoignable.'); }
    };
    const ferme = () => { tour++; if (coupe) try { coupe.abort(); } catch (e) {} document.removeEventListener('keydown', touche, true); vid.pause(); vid.removeAttribute('src'); v.remove(); };
    const va = d => { k = (k + d + liste.length) % liste.length; montre(); };
    const touche = e => { if (!v.isConnected) return document.removeEventListener('keydown', touche, true);
      if (e.key === 'Escape') { if (document.fullscreenElement) return; e.preventDefault(); e.stopPropagation(); ferme(); }
      else if (e.key === 'ArrowLeft' && liste.length > 1) { e.preventDefault(); e.stopPropagation(); va(-1); }
      else if (e.key === 'ArrowRight' && liste.length > 1) { e.preventDefault(); e.stopPropagation(); va(1); }
      else if (e.key === ' ' && !vid.hidden) { e.preventDefault(); e.stopPropagation(); vid.paused ? vid.play().catch(() => {}) : vid.pause(); } };
    document.addEventListener('keydown', touche, true);
    v.addEventListener('click', e => { if (e.target === v) ferme(); });
    v.querySelector('.voir-x').onclick = ferme; v.querySelector('.voir-p').onclick = () => va(-1); v.querySelector('.voir-s').onclick = () => va(1);
    montre();
  }

  // ---------- le formulaire d'un reel déjà rempli : en LECTURE (« ✎ Modifier » pour changer) ; un reel tout neuf : en édition ----------
  R.edits = R.edits || new Set(); R.neufs = R.neufs || new Set();
  function lectureForm() {
    const c = $('#suListe .su-c[data-id]'), f = c && c.querySelector('.su-form'); if (!f) return;
    const id = c.dataset.id, fm = f.querySelector('[data-fm]');
    const plein = [...f.querySelectorAll('input.fld:not([type=date]), textarea.fld')].some(i => i.value.trim()) || !!(fm && fm.value);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn xs su-edit'; f.appendChild(b);
    const appliquer = lect => { f.classList.toggle('lecture', lect); b.textContent = lect ? '✎ Modifier' : '✓ OK'; b.title = lect ? 'Modifier ce reel' : 'Fini : revenir en lecture';
      f.querySelectorAll('input.fld, textarea.fld').forEach(i => { i.readOnly = lect; i.tabIndex = lect ? -1 : 0; });
      f.querySelectorAll('select.fld').forEach(i => { i.disabled = lect; });
      f.querySelectorAll(':scope > label').forEach(l => { const x = l.querySelector('input.fld:not([type=date]), textarea.fld, select.fld'); l.classList.toggle('vide-l', lect && !!x && !String(x.value || '').trim()); });
      const au = f.querySelector('.su-f-audio'); if (au) au.classList.toggle('vide-l', lect && ![...au.querySelectorAll('input.fld')].some(i => i.value.trim()) && !au.querySelector('.nt'));
      f.querySelectorAll('textarea.fld').forEach(a => { a.style.height = ''; if (lect) a.style.height = (a.scrollHeight + 2) + 'px'; }); };
    appliquer(plein && !R.neufs.has(id) && !R.edits.has(id));
    b.onclick = e => { e.stopPropagation(); const lect = !f.classList.contains('lecture'); if (lect) R.edits.delete(id); else R.edits.add(id); appliquer(lect); };
  }

  // ---------- écouter le passage : on va chercher l'export, sinon le meilleur fichier du Drive ----------
  const lect = new Audio(); let lectFin = 0;
  BK.mini.suivre(lect, { page: 'suivi', titre: () => lect.titre || 'Passage du reel' });
  lect.addEventListener('timeupdate', () => { if (lectFin && lect.currentTime >= lectFin) lect.pause(); });
  const sources = {};
  async function jouerPassage(r) {
    const pas = r.passage || (() => { const a = audioDe(r); return a && a.duree ? { debut: a.debut || 0, fin: (a.debut || 0) + a.duree } : null; })();
    const m = morceauDe(r);
    if (!lect.paused && lect.dataset.r === r.id) { lect.pause(); return msg('Pause'); }
    msg('Chargement…');
    try {
      let url = sources[r.id];
      if (!url) {
        const a = audioDe(r);
        if (a && (BK.reelsExports || {})[a.id]) url = BK.reelsExports[a.id];
        else {                                          // sinon : l'export ★ de la fiche du morceau
          const src = await BK.sonDuMorceau(m, R.morceaux);
          if (!src) return msg('Aucun export dans la fiche de ' + (m ? m.nom : 'ce morceau'));
          msg('Chargement de ' + src.nom + '…');
          const oct = src.drive ? await BK.drive.telecharger(src.drive) : await BK.fichier.lireOctets(src.chemin);
          url = URL.createObjectURL(new Blob([oct], { type: 'audio/wav' }));
        }
        if (!url) return msg('Aucun son à écouter : choisis le passage dans Slice');
        sources[r.id] = url;
      }
      if (lect.dataset.r !== r.id) { lect.src = url; lect.dataset.r = r.id; }
      lect.titre = (m ? m.nom + ' · ' : '') + (r.titre || 'Reel');
      lect.currentTime = (pas && pas.debut) || 0; lectFin = pas ? pas.fin : 0;
      await lect.play(); msg(pas ? `▶ ${t2(pas.debut)} → ${t2(pas.fin)}` : '▶ lecture');
    } catch (e) { console.error(e); msg('Lecture impossible'); }
  }

  // la vidéo d'un reel, téléchargée une fois (seulement si elle n'est pas trop lourde) et gardée pendant la session
  const VIDS = {};
  function videoDe(id) {
    if (VIDS[id] !== undefined) return VIDS[id];
    const f = R.fichiers.find(x => x.id === id);
    if (!f || (f.size && +f.size > 80e6)) return VIDS[id] = Promise.resolve('');
    return VIDS[id] = BK.drive.api(`/files/${id}?fields=size`).then(r => r.json()).then(x => { if (+x.size > 80e6) throw 0; return BK.drive.api(`/files/${id}?alt=media`); }).then(r => r.blob()).then(b => URL.createObjectURL(b)).catch(() => (delete VIDS[id], ''));
  }

  // ---------- l'extrait audio et le lien avec Tournages ----------
  const enSec = txt => { const t = String(txt || '').trim().replace(',', '.'); if (!t) return null;
    const m = t.match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/); return m ? (+(m[1] || 0)) * 60 + +m[2] : null; };
  // les passages d'un morceau : la liste commune de tout le logiciel (BK.passagesDuMorceau) + les exports de Reels Audio
  async function passagesDe(r) { const m = morceauDe(r); if (!m) return [];
    const l = [], vu = new Set(), ajout = p => { if (!p || !(p.fin > p.debut)) return; const k = Math.round(p.debut) + '-' + Math.round(p.fin); if (!vu.has(k)) { vu.add(k); l.push(p); } };
    (await BK.passagesDuMorceau(m).catch(() => [])).forEach(ajout);
    R.exports.filter(e => BK.inv.normaliser(e.morceau || '') === BK.inv.normaliser(m.nom) && e.duree).forEach(e => ajout({ debut: e.debut || 0, fin: (e.debut || 0) + e.duree }));
    return l.sort((a, b) => a.debut - b.debut); }
  async function passage(r, p) {
    r.passage = { debut: Math.round(p.debut * 10) / 10, fin: Math.round(p.fin * 10) / 10 }; delete sources[r.id];
    await BK.db.ecrire('reels', r);
    const m = morceauDe(r);
    if (m) await BK.garderPassage(m, r.passage);
    await versTournage(r); msg(`Extrait ${BK.audio.temps(r.passage.debut)} → ${BK.audio.temps(r.passage.fin)} gardé`); rendre();
  }
  // le reel dans Tournages : créé au premier envoi (dans « Reels sans tournage »), puis tenu à jour
  async function versTournage(r, creer) {
    let t = R.tournages.find(x => x.id === r.tournage);
    if (!t && !creer) return;
    const m = morceauDe(r), pas = r.passage ? BK.audio.temps(r.passage.debut).replace(/\.\d$/, '') + ' – ' + BK.audio.temps(r.passage.fin).replace(/\.\d$/, '') : '';
    const infos = { titre: nomCourt(r), morceau: m ? m.nom : (r.morceauAutre || ''), lieu: r.lieu || '', materiel: r.equipement || '', idee: r.notes || '',
      outfit: r.outfit || '', audio: pas };
    if (!t) t = { niveau: 'reel', parent: '', ordre: 0, type: r.type || 'Reel', date: '', heure: '', moodboard: [], tenues: {}, notes: '', plans: [] };
    // l'outfit va dans les notes du tournage (une ligne « Outfit : … » qu'on remplace)
    t.notes = [r.outfit ? 'Outfit : ' + r.outfit : '', ...String(t.notes || '').split('\n').filter(l => l && !/^Outfit : /.test(l))].filter(Boolean).join('\n');
    Object.assign(t, infos); t.passage = r.passage ? { debut: r.passage.debut, fin: r.passage.fin } : t.passage;
    t.plans = t.plans || []; if (r.cadrage || pas) { if (!t.plans.length) t.plans.push({ cadrage: '', action: '', duree: '', notes: '' }); t.plans[0].action = t.plans[0].action || r.cadrage || ''; t.plans[0].audio = pas; }
    t = await BK.db.ecrire('tournages', t);
    if (!R.tournages.includes(t)) R.tournages = R.tournages.filter(x => x.id !== t.id).concat(t);
    if (r.tournage !== t.id) { r.tournage = t.id; await BK.db.ecrire('reels', r); }
    BK.tournagesRecharger && BK.tournagesRecharger();
  }

  // changer l'étape d'un reel : la fiche, le tournage (tourné ou pas) et la To-do suivent
  async function etape(r, k) {
    const avant = r.id ? ETAPES.findIndex(e => e.k === (r.statut || 'idee')) : 0;
    r.statut = k; await BK.db.ecrire('reels', r);
    const t = tournageDe(r), apres = ETAPES.findIndex(e => e.k === r.statut), kt = ETAPES.findIndex(e => e.k === 'tourne');
    if (t && r.tournage === t.id && !!t.fini !== (apres >= kt)) { t.fini = apres >= kt; await BK.db.ecrire('tournages', t); BK.tournagesRecharger && BK.tournagesRecharger(); }
    await noterDansTodo(r, avant, apres);
  }
  function brancher() {
    const z = $('#suListe');
    brancherOrdre(z);
    $$('[data-ouv]', z).forEach(b => b.onclick = () => { R.ouvert = R.ouvert === b.dataset.ouv ? null : b.dataset.ouv; BK.regler('suivi.ouvert', R.ouvert || ''); rendre();
      if (R.ouvert) setTimeout(() => { const c = $('.su-c', z); c && c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60); });
    $$('[data-lien]', z).forEach(i => { i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); });
      i.onchange = async () => { const r = R.l.find(x => x.id === i.closest('.su-c').dataset.id); r.liens = { ...(r.liens || {}), [i.dataset.lien]: i.value.trim() }; await BK.db.ecrire('reels', r); msg('Lien enregistré'); rendre(); }; });
    $$('.su-stats [data-url]', z).forEach(b => b.onclick = () => BK.ouvrirLien(b.dataset.url));
    $$('[data-relier]', z).forEach(b => b.onclick = () => BK.reseaux && BK.reseaux.fenetre());
    $$('[data-stats]', z).forEach(b => b.onclick = async () => { const r = R.l.find(x => x.id === b.dataset.stats); b.disabled = true; b.innerHTML = '<span class="spin"></span>Stats…';
      try { const n = await BK.reseaux.actualiser(r); await BK.db.ecrire('reels', r); msg(n ? 'Stats à jour' : 'Rien à lire : relie TikTok / Instagram, et colle les liens'); }
      catch (e) { msg(e.message || 'Stats impossibles'); } rendre(); });
    $$('[data-reval]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = R.l.find(x => x.id === b.dataset.reval); if (!r) return;
      delete r.miette; await BK.db.ecrire('reels', r); msg('Reel validé'); rendre(); });
    $$('[data-play]', z).forEach(b => b.onclick = e => { e.stopPropagation(); jouerPassage(R.l.find(x => x.id === b.dataset.play)); });
    // la vignette : une image des médias du reel si la fiche du morceau n'en a pas
    (async () => { for (const b of $$('.su-aff[data-mdimg]', z)) { if (b.style.backgroundImage || b.dataset.img || b.classList.contains('img-charge') || !b.dataset.mdimg) continue;
      const f = R.fichiers.find(x => x.id === b.dataset.mdimg); if (!f) continue;
      try { const u = await BK.drive.vignette(f); if (u) { b.style.backgroundImage = `url(${u})`; const v = b.querySelector('.su-aff-vide'); v && v.remove(); } } catch (e) {} } })();
    // souris sur une carte : s'il y a une vidéo du reel, elle passe en priorité (sans le son, en boucle)
    $$('.su-aff[data-vid]', z).forEach(b => { if (!b.dataset.vid) return;
      b.addEventListener('mouseenter', async () => { b._dessus = true;
        try { const u = await videoDe(b.dataset.vid); if (!u || !b._dessus || b.querySelector('video')) return;
          const v = document.createElement('video'); v.className = 'su-aff-vid'; v.src = u; v.muted = true; v.loop = true; v.playsInline = true;
          b.prepend(v); await v.play().catch(() => {}); } catch (e) {} });
      b.addEventListener('mouseleave', () => { b._dessus = false; const v = b.querySelector('video'); if (v) { v.pause(); v.remove(); } }); });
    $$('[data-st]', z).forEach(b => b.onclick = async () => { const [id, k] = b.dataset.st.split('|'); const r = R.l.find(x => x.id === id);
      await etape(r, r.statut === k ? (ETAPES[Math.max(0, ETAPES.findIndex(e => e.k === k) - 1)] || {}).k || 'idee' : k);
      msg(ETAPES.find(e => e.k === r.statut).nom); rendre(); });
    // la sortie prévue : une date (→ rendez-vous « Publication » dans le Calendrier) ou une période en mots (« début novembre »)
    const estDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d || '');
    const sortie = async (r, d) => {
      d = String(d || '').trim().slice(0, 40); r.sortie = d;
      if (estDate(d)) { const m = morceauDe(r);
        const ev = { id: r.evenement || undefined, type: 'promo', titre: 'Sortie du reel : ' + nomCourt(r), morceau: m ? m.nom : '', date: d, heure: '', lieu: '', reel: r.id };
        const e = await BK.db.ecrire('evenements', ev); r.evenement = e.id; }
      else if (r.evenement) { try { await BK.db.supprimer('evenements', r.evenement); } catch (e) {} delete r.evenement; }
      await BK.db.ecrire('reels', r); BK.agendaRecharger && BK.agendaRecharger();
      msg(!d ? 'Sortie prévue enlevée' : estDate(d) ? 'Sortie le ' + date(d) + ' · dans le Calendrier ✓' : 'Sortie prévue : ' + d); rendre();
    };
    $$('[data-sortie]', z).forEach(i => { i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }); i.onchange = () => sortie(R.l.find(x => x.id === i.dataset.sortie), i.value); });
    $$('[data-cal]', z).forEach(b => b.onclick = () => { const d = $(`[data-cald="${b.dataset.cal}"]`, z); const r = R.l.find(x => x.id === b.dataset.cal);
      if (estDate(r.sortie)) d.value = r.sortie; d.onchange = () => d.value && sortie(r, d.value); try { d.showPicker(); } catch (e) { d.hidden = false; d.focus(); } });
    // les champs du formulaire : enregistrés dans le reel, et recopiés dans Tournages s'il y est déjà
    const champ = async (r, k, v) => { r[k] = v; await BK.db.ecrire('reels', r); await versTournage(r); msg('Enregistré'); };
    $$('[data-f]', z).forEach(i => { const r = R.l.find(x => x.id === i.closest('.su-c').dataset.id);
      i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' && i.tagName === 'INPUT') i.blur(); });
      i.onchange = () => champ(r, i.dataset.f, i.value.trim()); });
    $$('[data-fm]', z).forEach(sel => sel.onchange = async () => { const r = R.l.find(x => x.id === sel.dataset.fm);
      if (sel.value === 'autre') { r.morceau = ''; r.morceauAutre = r.morceauAutre || ''; } else { r.morceau = sel.value; delete r.morceauAutre; }
      await BK.db.ecrire('reels', r); await versTournage(r); rendre(); if (sel.value === 'autre') setTimeout(() => { const x = $('[data-f="morceauAutre"]', z); x && x.focus(); }, 30); });
    // l'extrait : début / fin tapés à la main, gardés en mémoire pour ce morceau (menu « Passage »)
    $$('[data-tc]', z).forEach(i => { const c = i.closest('.su-c'), r = R.l.find(x => x.id === c.dataset.id);
      i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); });
      i.onchange = async () => { const d = enSec($('[data-tc="debut"]', c).value), f = enSec($('[data-tc="fin"]', c).value);
        if (d == null || f == null) return msg(d == null && f == null ? 'Tape un temps, ex. 0:08.0' : 'Il manque ' + (d == null ? 'le début' : 'la fin'));
        if (f <= d) return msg('La fin doit être après le début');
        await passage(r, { debut: d, fin: f }); }; });
    $$('[data-pass]', z).forEach(sel => { const r = R.l.find(x => x.id === sel.dataset.pass);
      passagesDe(r).then(l => { sel._l = l; sel.innerHTML = `<option value="">${l.length ? 'Passage… (' + l.length + ')' : 'Aucun passage gardé'}</option>` + l.map((p, k) => `<option value="${k}">${BK.audio.temps(p.debut)} → ${BK.audio.temps(p.fin)}${p.nom ? ' · ' + esc(String(p.nom).slice(0, 40)) : ''}</option>`).join(''); });
      sel.onchange = async () => { const p = (sel._l || [])[+sel.value]; if (p) await passage(r, { debut: p.debut, fin: p.fin }); }; });
    $$('[data-envt]', z).forEach(b => b.onclick = async () => { const r = R.l.find(x => x.id === b.dataset.envt); b.disabled = true;
      try { await versTournage(r, true); msg('« ' + nomCourt(r) + ' » est dans Tournages (Reels sans tournage) : glisse-le dans la bonne journée'); rendre(); }
      catch (e) { b.disabled = false; msg('Envoi impossible'); } });
    $$('[data-nom]', z).forEach(i => { i.onclick = e => e.stopPropagation(); i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); });
      i.onchange = async () => { const r = R.l.find(x => x.id === i.dataset.nom); r.nom = i.value.trim().slice(0, 24); await BK.db.ecrire('reels', r); msg('Nom : ' + nomCourt(r)); rendre(); }; });
    $$('[data-type]', z).forEach(sel => { sel.onclick = e => e.stopPropagation(); sel.onchange = async () => { const r = R.l.find(x => x.id === sel.dataset.type); r.type = sel.value; await BK.db.ecrire('reels', r); msg('Type : ' + r.type); rendre(); }; });
    $$('[data-imgx]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = R.l.find(x => x.id === b.dataset.imgx); delete r.affiche; delete r.afficheIA; await BK.db.ecrire('reels', r); msg('Image automatique'); rendre(); });
    $$('[data-affiche]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = R.l.find(x => x.id === b.dataset.affiche), m = morceauDe(r);
      const image = f => /^image\//.test(f.mimeType || '');
      const reduire = async (blob) => { const b = BK.ia.reduireImage ? await BK.ia.reduireImage(blob, 900) : blob;      // petite, rangée dans la fiche
        return new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); }); };
      const fin = async (v) => { if (!v) return; r.affiche = v; r.afficheIA = false; await BK.db.ecrire('reels', r); msg('Image du poster enregistrée'); rendre(); };
      if (!BK.drive.relie()) {                                    // sans Drive : une image de ce PC
        const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
        inp.onchange = async () => { if (inp.files[0]) fin(await reduire(inp.files[0])); }; return inp.click(); }
      const l = await BK.choisirDansMedias({ titre: 'Image du poster · ' + nomCourt(r), bouton: 'Choisir cette image', type: 'image', sujet: m ? m.id : '' });
      if (!l || !l[0]) return;
      msg('Image du poster…');
      try { fin((await BK.img.depuisChoix(l[0], 'photovideo')).ref); } catch (e) { msg('Image illisible'); }
    });
    $$('[data-sx]', z).forEach(b => b.onclick = () => supprimerReel(R.l.find(x => x.id === b.dataset.sx)));
    $$('[data-au]', z).forEach(b => b.onclick = async () => { const r = R.l.find(x => x.id === b.dataset.au), m = morceauDe(r);
      if (!m) return msg(r.morceauAutre != null ? 'Slice ne marche qu\'avec un morceau de la Bibliothèque' : 'Choisis d\'abord le morceau');
      BK.suiviEnCours = r.id;
      if (r.passage) BK.reelsPasser({ morceau: m, debut: r.passage.debut, fin: r.passage.fin });
      else { BK.ouvrir('reels'); BK.reelsPasser({ morceau: m }); } });
    $$('[data-tfini]', z).forEach(b => b.onclick = async () => { const r = R.l.find(x => x.id === b.dataset.tfini), t = tournageDe(r); if (!t) return;
      t.fini = !t.fini; await BK.db.ecrire('tournages', t); const kt = ETAPES.findIndex(e => e.k === 'tourne');
      if (t.fini && ETAPES.findIndex(e => e.k === (r.statut || 'idee')) < kt) { r.statut = 'tourne'; await BK.db.ecrire('reels', r); }
      BK.tournagesRecharger && BK.tournagesRecharger(); msg(t.fini ? 'Tourné ✓' : 'Tournage remis à faire'); rendre(); });
    $$('[data-to]', z).forEach(b => b.onclick = async () => { const r = R.l.find(x => x.id === b.dataset.to); let t = tournageDe(r);
      if (!t) { const m = morceauDe(r);
        t = await BK.db.ecrire('tournages', { titre: r.titre || 'Tournage', type: 'Reel', morceau: m ? m.nom : '', date: '', heure: '', lieu: '', idee: r.notes || '', moodboard: [], plans: [], tenues: {}, materiel: '', notes: '' });
        r.tournage = t.id; await BK.db.ecrire('reels', r); R.tournages.push(t); msg('Fiche de tournage créée'); }
      BK.tournageOuvrir ? BK.tournageOuvrir(t.id) : BK.ouvrir('tournage'); });
    // ＋ Insérer : la fenêtre Médias (jamais l'onglet Médias) ; ce qu'on choisit est étiqueté pour ce reel
    const assurerTournage = async r => { let t = tournageDe(r); if (t) return t; const m = morceauDe(r);
      t = await BK.db.ecrire('tournages', { titre: r.nom || r.titre || 'Tournage', type: 'Reel', morceau: m ? m.nom : '', date: '', heure: '', lieu: '', idee: '', moodboard: [], plans: [], tenues: {}, materiel: '', notes: '' });
      r.tournage = t.id; await BK.db.ecrire('reels', r); R.tournages.push(t); return t; };
    $$('[data-moodins]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = R.l.find(x => x.id === b.dataset.moodins);
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      const l = await BK.choisirDansMedias({ titre: 'Moodboard · ' + nomCourt(r), bouton: 'Ajouter au moodboard', type: 'image', sujet: 'c:moodboard' }); if (!l || !l.length) return;
      const t = await assurerTournage(r); t.moodboard = t.moodboard || []; msg('Ajout au moodboard…');
      for (const x of l) { try { const d = await BK.img.depuisChoix(x, 'moodboard'); if (d.ref && !t.moodboard.includes(d.ref)) t.moodboard.push(d.ref);
        if (d.id) for (const k of ['t:' + t.id, 'c:moodboard', 'c:tournage']) await BK.etiquettes.basculer(d.id, k, true); } catch (er) { console.warn(er); } await BK.audio.pause(); }
      await BK.db.ecrire('tournages', t); msg(l.length + ' image(s) dans le moodboard'); rendre(); });
    $$('[data-medins]', z).forEach(b => b.onclick = async e => { e.stopPropagation(); const r = R.l.find(x => x.id === b.dataset.medins), m = morceauDe(r);
      if (!BK.drive.relie()) return msg('Relie d\'abord le Drive');
      const l = await BK.choisirDansMedias({ titre: 'Médias · ' + nomCourt(r), bouton: 'Ajouter au reel', type: 'tous', sujet: m ? m.id : '' }); if (!l || !l.length) return;
      msg('Étiquetage…'); const cles = [...(m ? [m.id] : []), ...(r.tournage ? ['t:' + r.tournage] : []), 'c:reel'];
      for (const x of l) { try { const d = await BK.img.depuisChoix(x, 'photovideo'); if (d.id) for (const k of cles) await BK.etiquettes.basculer(d.id, k, true); } catch (er) { console.warn(er); } await BK.audio.pause(); }
      R.tags = await BK.etiquettes.tous(); try { BK.dossiers.oublier && BK.dossiers.oublier(); R.fichiers = await BK.dossiers.tousFichiers(); } catch (er) {}
      msg(l.length + ' média(s) étiqueté(s) pour ce reel'); rendre(); });
  }

  // ---------- le lien avec la To-do list : ce qui est fait part dans le panier de la personne ----------
  // Chaque étape franchie devient une tâche déjà cochée, au nom de l'ordinateur (donc de la personne).
  async function noterDansTodo(r, avant, apres) {
    const qui = BK.reglage('nomPc', '').trim();
    const membres = (((await BK.db.liste('config')).find(c => c.id === 'membres') || {}).liste) || ['Yacine', 'Pierre', 'Baptiste'];
    const aLui = membres.find(m => m.toLowerCase() === qui.toLowerCase()) || '';
    const m = morceauDe(r), titre = r.titre || 'Reel';
    for (let i = 1; i < ETAPES.length; i++) {
      const e = ETAPES[i], id = 'reel-' + r.id + '-' + e.k, fait = i <= apres;
      const deja = (await BK.db.liste('taches')).find(t => t.id === id);
      if (fait && !deja) await BK.db.ecrire('taches', { id, texte: `${e.ic} ${e.nom} — ${titre}`, qui: aLui, morceau: m ? m.nom : '',
        fait: true, faitLe: new Date().toISOString(), faitPar: qui || 'ce PC', ordre: Date.now(), reel: r.id });
      else if (!fait && deja) await BK.db.supprimer('taches', id);
    }
    BK.tachesRecharger && BK.tachesRecharger();
    if (apres > avant && aLui) msg(ETAPES[apres].nom + ' · noté pour ' + aLui);
  }

  // ---------- créer ----------
  $('#suAjout').onclick = async () => {
    const titre = $('#suTitre').value.trim(), mid = $('#suMorceau').value;
    const m = R.morceaux.find(x => x.id === mid);
    if (!titre && !m) return msg('Donne un titre ou choisis un morceau');
    const r = await BK.db.ecrire('reels', { titre: titre || ('Reel ' + (m ? m.nom : '')), morceau: mid, statut: 'idee', notes: '' });
    R.neufs.add(r.id); R.l.push(r); $('#suTitre').value = ''; msg('Reel créé'); rendre();
  };
  $('#suTitre').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') $('#suAjout').click(); });
  $('#suMiette').onclick = async () => {
    const b = $('#suMiette'), avant = b.innerHTML; b.disabled = true; b.innerHTML = '<span class="spin"></span>Miette cherche…';
    try {
      await BK.discord.ronde(() => {}, true).catch(() => {});
      const l = await BK.discord.reelsTrouver(), n0 = BK.inv.normaliser; let n = 0;
      for (const x of l) {
        if (R.l.some(r => n0(r.titre || '') === n0(x.titre))) continue;
        const m = BK.inv.trouverMorceau(x.morceau || '', R.morceaux);
        const st = ETAPES.some(e => e.k === x.statut) ? x.statut : 'idee';
        R.l.push(await BK.db.ecrire('reels', { titre: String(x.titre).slice(0, 80), morceau: m ? m.id : '', statut: st, notes: x.idee || '', pourquoi: x.pourquoi || '', miette: true })); n++;
      }
      rendre(); msg(n ? `Miette a trouvé ${n} reel(s) : en vert, à valider` : 'Pas de nouveau reel trouvé sur Discord');
    } catch (e) { msg(e.message || 'Miette n\'a pas pu chercher'); }
    finally { b.disabled = false; b.innerHTML = avant; }
  };
  $('#suImport').onclick = async () => {
    let n = 0;
    for (const t of R.tournages) for (const p of (t.plans || [])) {
      const m = BK.inv.trouverMorceau(p.reel || '', R.morceaux); if (!m) continue;
      if (R.l.some(r => r.tournage === t.id && r.morceau === m.id)) continue;
      const ps = String(p.audio || '').replace(/\s*[:'’]\s*/g, ':').match(/(\d{1,2}):(\d{2})\s*[-–—à>]+\s*(\d{1,2}):(\d{2})/);
      R.l.push(await BK.db.ecrire('reels', { titre: (p.plans || p.action || 'Reel') + ' · ' + m.nom, morceau: m.id, tournage: t.id, statut: 'idee',
        passage: ps ? { debut: +ps[1] * 60 + +ps[2], fin: +ps[3] * 60 + +ps[4] } : null, notes: p.notes || '' }));
      n++;
    }
    msg(n ? n + ' reel(s) repris des tournages' : 'Rien de nouveau dans les fiches de tournage'); rendre();
  };
  $$('#suFiltre button').forEach(b => b.onclick = () => { R.filtre = b.dataset.f; BK.regler('suivi.filtre', R.filtre); rendre(); });
  // glisser une carte sur un onglet : le reel va dans cette page
  $$('#suFiltre button').forEach(b => { const ok = () => R.tire && R.tire.quoi === 'l' && b.dataset.f !== 'tout' && b.dataset.f !== R.filtre;
    b.addEventListener('dragover', e => { if (!ok()) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; b.classList.add('depot'); });
    b.addEventListener('dragleave', () => b.classList.remove('depot'));
    b.addEventListener('drop', e => { b.classList.remove('depot'); if (!ok()) return; e.preventDefault(); e.stopPropagation();
      const t = R.tire; R.tire = null; envoyer(R.l.find(r => r.id === t.id), b.dataset.f); }); });
  (BK.surOuvrir = BK.surOuvrir || {}).suivi = charger;
  charger();
});
})();
