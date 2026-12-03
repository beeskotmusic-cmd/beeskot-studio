// =====================================================================
// RÉGLAGES — propres à CE PC (onglets visibles, nom du PC, taille)
// =====================================================================
// le lien de l'appli Android : la dernière version publiée sur GitHub (le fichier s'appellera toujours pareil)
BK.LIEN_APK = 'https://github.com/beeskotmusic-cmd/beeskot-studio/releases/download/mobile/BEESKOT-Studio-Mobile.apk';   // la release « mobile », toujours la dernière APK
// la page mobile (pour l'instant une page web, installable sur l'écran d'accueil du téléphone)
BK.LIEN_MOBILE = 'https://beeskotmusic-cmd.github.io/beeskot-studio/mobile/';
// le lien qui relie un téléphone : la page mobile + la clé du Drive (après le #, elle ne part jamais sur Internet)
BK.lienRelier = () => { const c = BK.drive.conf() || {};
  const j = JSON.stringify({ i: c.client_id, s: c.client_secret, r: c.refresh_token });
  return BK.LIEN_MOBILE + '#k=' + btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
// un vrai QR code, dans les couleurs du logiciel (brun sur crème par défaut ; « Lier » est en vert pour ne pas les confondre)
function qrVrai(texte, encre = '#2a1d12', fond = '#efe4cc') {
  try { const q = qrcode(0, 'M'); q.addData(texte); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace(/fill="(white|#ffffff)"/gi, 'fill="' + fond + '"').replace(/fill="(black|#000000)"/gi, 'fill="' + encre + '"'); }
  catch (e) { return qrFactice(7); }
}
const VERT_QR = '#1f4d2e';
// un faux QR code (gris) en attendant l'appli mobile : juste pour la place
function qrFactice(graine) {
  let h = graine * 99991; const r = () => (h = (h * 16807) % 2147483647) / 2147483647, n = 25, c = [];
  const coin = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!coin(x, y) && r() > 0.52) c.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
  const oeil = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#efe4cc"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="-2 -2 29 29" shape-rendering="crispEdges"><rect x="-2" y="-2" width="29" height="29" fill="#efe4cc"/><g fill="#2a1d12">${c.join('')}${oeil(0, 0)}${oeil(n - 7, 0)}${oeil(0, n - 7)}</g></svg>`;
}
BK.module('reglages', function (page) {
  $('.sub', page).textContent = 'Ce qui est réglé ici ne concerne que cet ordinateur';
  const choix = BK.onglets.filter(o => !o.fixe);
  $('.grid', page).innerHTML = `
    <div class="rg-tabs" id="rgTabs"><button data-rgt="aide">🍞 Aide</button><button data-rgt="pc">💻 Ce PC</button><button data-rgt="mobile">📱 BEESKOT Mobile</button><button data-rgt="onglets">🗂 Onglets</button><button data-rgt="miette">🍞 Miette & Discord</button><button data-rgt="drive">☁ Drive</button><button data-rgt="ableton">🎛 Ableton</button><button data-rgt="outils" id="rgTabOutils" class="hidden">🧰 Pages</button></div>
    <section class="pane rg-corps" id="rgCorps">
        <div data-rgo="aide" class="box"><span class="lb">Aide</span>
          <div class="chips" style="margin-top:8px"><button class="btn sm pri" id="rgNouveau">✨ Quoi de neuf ?</button><button class="btn sm" id="rgTuto">📖 Tuto : tout le logiciel</button></div>
          <button class="btn sm" id="rgGuide" style="margin-top:8px;align-self:flex-start">🍞 Revoir le guide de démarrage</button></div>
        <div data-rgo="aide" class="box"><span class="lb">Version du logiciel</span>
          <span class="vfd" style="margin-top:6px;align-self:flex-start">${String(BK.version || '').replace(/[<>&]/g, '')}</span>
          <button class="btn sm" id="rgMaj" style="margin-top:8px">🔍 Vérifier les mises à jour</button>
          <span class="nt" id="rgMajTxt">Le logiciel regarde tout seul au démarrage, puis toutes les 20 minutes.</span></div>
        <div data-rgo="mobile" class="box rg-mobile"><div class="ligne-titre"><span class="lb">Télécharger l'application</span><span class="dymo sm">Android</span></div>
          <span class="nt">BEESKOT Studio sur le téléphone : le même logiciel que sur le PC (tous les onglets, sauf Light Toast et Ableton Live). Mêmes fiches que le PC, par le Drive.</span>
          <div class="rg-mob-l">
            <div class="rg-qr-img vrai" title="Scanne-moi avec l'appareil photo du téléphone">${qrVrai(BK.LIEN_APK)}</div>
            <div class="rg-mob-t">
              <button class="rg-store" id="rgStore" title="Télécharger l'appli (fichier APK)"><span class="rg-store-p">▶</span><span class="rg-store-t"><small>TÉLÉCHARGER L'APPLI</small><b>BEESKOT Studio Mobile</b></span></button>
              <span class="nt"><b>1.</b> Scanne le QR code avec l'appareil photo du téléphone (ou clique le bouton pour avoir le fichier ici).<br><b>2.</b> Chrome demande d'autoriser l'installation : accepte, puis « Installer ».<br>L'appli se met à jour toute seule ensuite.</span>
              <span class="nt">Sans l'appli, la page marche aussi dans Chrome : <a href="#" data-url="${BK.LIEN_MOBILE}">${BK.LIEN_MOBILE.replace(/^https:\/\//, '')}</a></span>
            </div></div></div>
        <div data-rgo="mobile" class="box rg-mobile rg-lier"><div class="ligne-titre"><span class="lb">Lier au téléphone</span><span class="dymo sm vert">Clé du Drive</span></div>
          <span class="nt">Dans l'appli : <b>Relier ce téléphone › Scanner le QR code du PC</b>. Ce QR code contient la clé du Drive BEESKOT : ne le montre qu'aux membres du groupe.</span>
          <div class="rg-mob-l">
            <div class="rg-qr-img lier" id="rgQrCle">${qrFactice(13)}</div>
            <div class="rg-mob-t">
              <div class="chips"><button class="btn sm pri" id="rgRelierTel"${BK.drive && BK.drive.relie() ? '' : ' disabled title="Relie d\'abord ce PC au Drive"'}>Afficher le QR code</button><button class="btn sm" id="rgCopierLien"${BK.drive && BK.drive.relie() ? '' : ' disabled'}>Copier le lien</button></div>
              <span class="nt" id="rgQrTxt">Le QR code s'affiche 2 minutes, le temps de le scanner. « Copier le lien » : si la caméra du téléphone ne marche pas, colle-le dans l'appli (« Ça ne marche pas ? »).</span>
            </div></div></div>
        <div data-rgo="mobile" class="box rg-mobile" id="rgNotif"><span class="lb">Notifications</span></div>
        <div data-rgo="pc" class="box"><span class="lb">Qui utilise cet ordinateur ?</span>
          <span class="nt">Ton prénom (Yacine, Pierre, Baptiste) ou « Studio ». C'est à ce nom que partent les tâches que tu coches et les reels que tu fais avancer.</span>
          <input class="fld" id="rgNom" style="margin-top:10px" maxlength="16" placeholder="ton prénom, ou Studio" value="${BK.reglage('nomPc', '')}">
          <div class="chips" style="margin-top:8px" id="rgNoms">${['Yacine', 'Pierre', 'Baptiste', 'Studio'].map(n => `<button class="chip${BK.reglage('nomPc', '') === n ? ' on' : ''}" data-nom="${n}">${n}</button>`).join('')}</div></div>
        <div data-rgo="pc" class="box"><span class="lb">Apparence</span>
          <span class="nt">Le nouveau look : menu rangé (Musique, Contenus, Organisation, Show), un tapis et une couleur par section, les pins du groupe en haut, tout plus compact. Seulement sur ce PC.</span>
          <div class="chips" style="margin-top:10px"><button class="chip${BK.look && BK.look.ecusson() ? ' on' : ''}" data-look="neuf">Nouveau look</button><button class="chip${BK.look && !BK.look.ecusson() ? ' on' : ''}" data-look="neuf1">Ancien look</button></div></div>
        <div data-rgo="pc" class="box"><span class="lb">Taille de l'interface</span>
          <div class="knobs" style="justify-content:center"><div class="kb">
            <input id="rgZoom" type="range" min="80" max="130" step="5" value="${BK.reglage('zoom', 100)}" class="knobify" data-ticks="80,,,,,130" data-fmt="{} %"><span class="lb">Zoom</span></div></div></div>
        <div data-rgo="onglets" class="box"><span class="lb">Onglets affichés</span>
          <span class="nt">Allume seulement ce qui sert sur cet ordinateur (ex. Lumières : au studio et chez Pierre).</span>
          <div class="interrupteurs">${choix.map(o => `
            <button class="inter${BK.ongletVisible(o) ? ' on' : ''}" data-id="${o.id}">
              <span class="led ${BK.ongletVisible(o) ? 'grn' : ''}"></span>
              <span class="nchip" style="--c:${o.couleur}"></span>
              <span class="t"><span class="lab">${o.titre}</span><span class="nsub">${(c => c.titre || c.nom)(BK.cotes.find(c => c.id === o.cote))}${o.pret ? '' : ' · bientôt'}</span></span>
            </button>`).join('')}
          </div></div>
        <div data-rgo="drive" class="box"><span class="lb">Drive BEESKOT</span><div id="rgDriveZone"></div></div>
        <div data-rgo="drive" class="box rg-etiq"><span class="lb">Étiquettes des Médias</span>
          <span class="nt">Crée une étiquette pour tout le groupe. Elle apparaît dans Médias, dans la rubrique choisie.</span>
          <div class="rg-etiq-l"><input class="fld" id="rgEtNom" placeholder="ex. Pochettes vinyle" maxlength="40">
            <select class="fld" id="rgEtRub"><option value="reseaux">Promo, réseaux et le reste</option><option value="tournage">Tournage</option><option value="live">Live / lumière</option></select>
            <button class="btn sm pri" id="rgEtCreer">+ Créer l'étiquette</button></div>
          <div class="chips" id="rgEtListe" style="margin-top:8px"></div></div>
        <div data-rgo="drive" class="box grow rg-dos"><div class="ligne-titre"><span class="lb">Vos dossiers du Drive</span>
            <button class="btn xs" id="rgDetecter" style="margin-left:auto">↻ Chercher à nouveau</button><button class="btn xs" id="rgPlan">Copier le plan du Drive</button></div>
          <span class="nt">Le logiciel lit ces dossiers (il ne déplace et ne renomme rien). « Changer… » si un dossier n'est pas le bon. Pour tout le groupe.</span>
          <div class="rg-dos-liste" id="rgDos"></div></div>
        <div data-rgo="ableton" class="box"><span class="lb">Ableton Live</span>
          <span class="nt">Un clic : le logiciel trouve Ableton et installe le pont tout seul. Il restera juste à le choisir dans Ableton.</span>
          <div class="chips" style="margin-top:10px"><button class="chip" id="rgAbleton">Relier Ableton (automatique)</button></div></div>
        <div data-rgo="ableton" class="box" id="rgSauv"></div>
        <div data-rgo="outils" class="box" id="rgOutilsTete"><span class="lb">Les réglages des pages</span><span class="nt">À régler une seule fois : rangés ici pour alléger le Calendrier et la Bibliothèque.</span></div>
    </section>
    <div class="pane abar"><span class="vfd" id="rgMsg">PRÊT</span></div>`;

  // ---------- les onglets de Réglages : un seul groupe à la fois ----------
  const RG = ['aide', 'pc', 'mobile', 'onglets', 'miette', 'drive', 'ableton', 'outils'];
  const montrerRg = BK.reglagesOnglet = (k = BK.reglage('reglages.onglet', 'aide')) => { if (!RG.includes(k) || (k === 'outils' && !(BK.look && BK.look.neuf()))) k = 'aide'; BK.regler('reglages.onglet', k);
    $$('#rgTabs button', page).forEach(b => b.classList.toggle('on', b.dataset.rgt === k));
    $$('#rgCorps > [data-rgo]', page).forEach(x => x.classList.toggle('hidden', x.dataset.rgo !== k));
    if (k === 'mobile' && BK.notif) BK.notif.dessiner($('#rgNotif', page)); };                    // la case Notifications se met à jour quand on ouvre cet onglet
  $$('#rgTabs button', page).forEach(b => b.onclick = () => montrerRg(b.dataset.rgt));
  // nouveau look : les cadres « à régler une fois » des pages (adresse de l'agenda Google, dossiers de ce PC) vont ici
  //   (on déplace le vrai cadre : ses boutons marchent pareil ; l'ancien look ne bouge pas)
  const rangerOutils = () => { if (!BK.look || !BK.look.neuf()) return; $('#rgTabOutils', page).classList.remove('hidden');
    [['#agIcs', 'Calendrier'], ['#biDossiers', 'Bibliothèque']].forEach(([id, d]) => { const x = document.querySelector(id), b = x && x.closest('.box');
      if (!b || b.dataset.rgo) return; b.dataset.rgo = 'outils'; const lb = b.querySelector('.lb'); lb && lb.insertAdjacentHTML('afterbegin', `<small class="nt rg-de">${d} · </small>`);
      $('#rgCorps', page).appendChild(b); });
    montrerRg(); };
  rangerOutils(); setTimeout(rangerOutils, 0); setTimeout(rangerOutils, 1500);
  $$('.inter', page).forEach(b => b.onclick = () => {
    const o = BK.onglets.find(x => x.id === b.dataset.id), v = !BK.ongletVisible(o);
    BK.regler('visible.' + o.id, v);
    b.classList.toggle('on', v); $('.led', b).classList.toggle('grn', v);
    BK.construireMenu(); BK.ouvrir('reglages');
    $('#rgMsg', page).textContent = (o.titre + (v ? ' AFFICHÉ' : ' CACHÉ')).toUpperCase();
  });
  BK.sauvegardes && BK.sauvegardes.case($('#rgSauv', page));
  $('#rgMaj', page).onclick = () => BK.verifierMajBouton($('#rgMaj', page), $('#rgMajTxt', page));
  $('#rgNouveau', page).onclick = () => BK.nouveautes.montrer(BK.NOUVEAUTES.slice(0, 3));
  const lm = $('.rg-mobile a[data-url]', page); if (lm) lm.onclick = e => { e.preventDefault(); BK.ouvrirLien(lm.dataset.url); };
  $('#rgStore', page).onclick = () => BK.ouvrirLien(BK.LIEN_APK);
  // lier au téléphone : le vrai QR code (avec la clé) s'affiche 2 minutes, puis se cache
  const rt = $('#rgRelierTel', page), TXT_LIER = $('#rgQrTxt', page).textContent;
  if (rt) rt.onclick = () => { const q = $('#rgQrCle', page), t = $('#rgQrTxt', page);
    q.innerHTML = qrVrai(BK.lienRelier(), VERT_QR); q.classList.add('vrai', 'grand'); rt.disabled = true; t.textContent = 'Scanne-le maintenant depuis l\'appli (il se cache dans 2 minutes).';
    clearTimeout(BK.qrTelT); BK.qrTelT = setTimeout(() => { q.innerHTML = qrFactice(13); q.classList.remove('vrai', 'grand'); rt.disabled = false; t.textContent = TXT_LIER; }, 120000); };
  $('#rgCopierLien', page).onclick = async () => { try { await navigator.clipboard.writeText(BK.lienRelier()); $('#rgMsg', page).textContent = 'LIEN COPIÉ · IL CONTIENT LA CLÉ : MESSAGE PRIVÉ SEULEMENT'; } catch (e) { $('#rgMsg', page).textContent = 'COPIE IMPOSSIBLE'; } };
  $('#rgTuto', page).onclick = () => BK.nouveautes.tuto();
  $('#rgGuide', page).onclick = () => BK.bienvenue.ouvrir(true);
  const nomPc = n => { BK.regler('nomPc', n); $('#rgNom', page).value = n; BK.majNomPc(); $$('#rgNoms .chip', page).forEach(c => c.classList.toggle('on', c.dataset.nom === n));
    BK.presence && BK.presence.maj(true); BK.look && BK.look.pins(BK.presence && BK.presence.derniers); $('#rgMsg', page).textContent = n ? 'CET ORDINATEUR : ' + n.toUpperCase() : 'PRÊT'; };
  $('#rgNom', page).onchange = e => nomPc(e.target.value.trim());
  $$('[data-look]', page).forEach(c => c.onclick = () => BK.look && BK.look.choisir(c.dataset.look));   // le logiciel se recharge dans le look choisi
  $$('#rgNoms .chip', page).forEach(c => c.onclick = () => nomPc(c.dataset.nom));
  // ---------- TIME MACHINE : remettre des fiches comme elles étaient avant une heure donnée ----------
  const COLS_RETOUR = [
    { c: 'morceaux', n: 'Bibliothèque (les morceaux)' }, { c: 'taches', n: 'To-do list' },
    { c: 'evenements', n: 'Calendrier' }, { c: 'tournages', n: 'Tournages' }, { c: 'reels', n: 'Reels' }, { c: 'reelsfinis', n: 'Reels : Edited' },
    { c: 'depenses', n: 'Budget : dépenses' }, { c: 'abonnements', n: 'Budget : abonnements' },
    { c: 'exportsaudio', n: 'Slice : les exports' }, { c: 'notesmix', n: 'Écoute : les notes sur les mix' }, { c: 'partages', n: 'Notes et retours : les liens externes' },
    { c: 'inventaires', n: 'Fichiers repérés sur les PC' }, { c: 'config', n: 'Étiquettes et réglages partagés' },
  ];
  function panneauRetour() {
    const v = document.createElement('div'); v.className = 'voile';
    const d = new Date(Date.now() - 3 * 36e5 - new Date().getTimezoneOffset() * 60e3).toISOString().slice(0, 16);
    v.innerHTML = `<div class="stopbox" style="width:520px;align-items:stretch">
      <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
      <button class="btn xs rt-x" id="rtX" title="Fermer">✕</button>
      <span class="dymo" style="align-self:center">⏪ Time Machine</span>
      <span class="nt">Google garde les versions précédentes de chaque fiche pendant 30 jours. On remet tout un onglet comme il était avant l'heure choisie. <b>Rien n'est effacé</b> : on réécrit par-dessus, et on peut refaire un retour en arrière après.</span>
      <label style="margin-top:10px"><span class="eng">Quoi</span><select class="fld" id="rtCol">${COLS_RETOUR.map(x => `<option value="${x.c}">${x.n}</option>`).join('')}</select></label>
      <label style="margin-top:8px"><span class="eng">Comme c'était avant le</span><input class="fld" type="datetime-local" id="rtQuand" value="${d}"></label>
      <span class="nt" id="rtMsg" style="min-height:18px;margin-top:8px"></span>
      <div class="stopbox-btns"><button class="btn pri" id="rtGo">⏪ Remettre comme avant</button><button class="btn" id="rtNon">Annuler</button></div></div>`;
    document.body.appendChild(v);
    const fermer = () => { v.remove(); document.removeEventListener('keydown', echap); };
    v.querySelector('#rtNon').onclick = fermer;
    v.querySelector('#rtX').onclick = fermer;
    function echap(e) { if (e.key === 'Escape') fermer(); }
    document.addEventListener('keydown', echap);
    v.addEventListener('click', e => { if (e.target === v) fermer(); });
    v.querySelector('#rtGo').onclick = async () => {
      const col = v.querySelector('#rtCol').value, q = v.querySelector('#rtQuand').value;
      if (!q) return v.querySelector('#rtMsg').textContent = 'Choisis une date et une heure';
      const nom = (COLS_RETOUR.find(x => x.c === col) || {}).n;
      if (!await BK.confirmer(`Remettre « ${nom} » comme avant le ${new Date(q).toLocaleString('fr-CA')} ?`)) return;
      const b = v.querySelector('#rtGo'), m = v.querySelector('#rtMsg');
      b.disabled = true; b.innerHTML = '<span class="spin"></span>…';
      try {
        const n = await BK.drive.restaurer(col, new Date(q).toISOString(), t => m.textContent = t);
        m.textContent = n ? n + ' fiche(s) remises comme avant' : 'Aucune version plus ancienne trouvée';
        BK.db.cache[col] = null; BK.regler('drive.cache.' + col, {}); if (BK.drive.memo) delete BK.drive.memo[col];
        window.dispatchEvent(new CustomEvent('bk:distant', { detail: { cols: [col] } }));
        for (const f of ['biblioRecharger', 'tachesRecharger', 'agendaRecharger', 'budgetRecharger', 'tournagesRecharger', 'suiviRecharger', 'mediasRecharger']) try { BK[f] && BK[f](); } catch (e) {}
        rmsg(n ? n + ' fiche(s) récupérées' : 'rien à récupérer');
      } catch (e) { m.textContent = 'Problème : ' + (e.message || e); }
      b.disabled = false; b.textContent = '⏪ Remettre comme avant';
    };
  }

  // ---------- Drive : 3 états (rien / fichier client importé / relié) ----------
  const rmsg = t => $('#rgMsg', page).textContent = String(t).toUpperCase();
  function zoneDrive() {
    const c = BK.drive.conf(), z = $('#rgDriveZone', page);
    if (!BK.estExe) { z.innerHTML = '<span class="nt">Disponible dans le logiciel installé.</span>'; return; }
    if (BK.drive.relie()) z.innerHTML = `<span class="nt">✅ Relié. Les fiches sont partagées avec tous les PC (dossier « BEESKOT Studio » du Drive).</span>
      <div class="chips" style="margin-top:10px"><button class="btn sm pri" data-d="carte">🎫 Fabriquer la carte d'accès</button><button class="chip" data-d="sync">↻ Relire le Drive</button><button class="chip" data-d="retour">⏪ Time Machine</button><button class="chip" data-d="alleger" title="Les vieilles photos recopiées dans les fiches sont rangées dans le Drive : les fiches deviennent légères">🪶 Alléger les fiches</button><button class="chip" data-d="off">Déconnecter</button></div>
      <span class="nt">La carte d'accès relie les autres PC du groupe en un clic : le Drive <b>et</b> les codes de Miette. Elle se range sur ton Bureau. Ne l'envoie qu'aux membres (message privé).</span>`;
    else z.innerHTML = `<span class="nt"><b>Chez Yacine (1 fois)</b> : importe le fichier client Google, puis connecte-toi.<br><b>Autres PC</b> : importe la carte d'accès.</span>
      <div class="chips" style="margin-top:10px">
        <button class="chip" data-d="client">${c && c.client_id ? '✓ Fichier client importé' : '1. Importer le fichier client…'}</button>
        <button class="chip" data-d="connecter" ${c && c.client_id ? '' : 'disabled'}>2. Se connecter au Drive</button></div>
      <div class="chips" style="margin-top:8px"><button class="chip" data-d="importer">Importer une carte d'accès…</button></div>`;
    $$('[data-d]', z).forEach(b => b.onclick = async () => {
      const a = b.dataset.d;
      try {
        if (a === 'client') { if (await BK.drive.importerClient()) rmsg('Fichier client importé'); }
        if (a === 'connecter') { rmsg('Autorise BEESKOT Studio dans la page Google…'); await BK.drive.connecter(); rmsg('Drive relié'); BK.pousser(); }
        if (a === 'importer') { if (await BK.drive.importerCarte()) { rmsg('Drive relié avec la carte'); BK.pousser(); } }
        if (a === 'carte') { const p = await BK.drive.exporterCarte(); if (p) { rmsg('Carte enregistrée sur le Bureau'); BK.drive.derniereCarte = p; } }
        if (a === 'sync') { rmsg('Lecture du Drive…'); await BK.pousser(); rmsg('Drive relu'); }
        if (a === 'retour') { panneauRetour(); return; }
        if (a === 'alleger') {
          rmsg('Je compte les photos…');
          const [ms, rs, ts] = await Promise.all(['morceaux', 'reels', 'tournages'].map(c => BK.db.liste(c)));
          const n = BK.img.combienDeCopies(ms, rs, ts);
          if (!n) { rmsg('Déjà léger : toutes les photos sont lues depuis le Drive'); return; }
          if (!await BK.confirmer(`${n} photo(s) sont recopiées dans les fiches.\n\nOn les range dans le Drive (dossier « BEESKOT Studio / Images des fiches ») et les fiches gardent juste leur adresse.\nUne sauvegarde est faite avant. Rien n'est effacé.\n\nOn y va ?`)) { rmsg('Rien changé'); return; }
          const k = await BK.img.alleger((p, nom) => rmsg(`Rangement des photos… ${Math.round(p * 100)} %`));
          rmsg(`✓ ${k} photo(s) rangée(s) dans le Drive · fiches allégées`); return; }
        if (a === 'off') { if (await BK.confirmer('Déconnecter ce PC du Drive BEESKOT ? (rien n\'est effacé)')) { BK.drive.deconnecter(); rmsg('Déconnecté'); } }
      } catch (e) { console.error(e); rmsg('Problème : ' + (e.message || e)); }
      zoneDrive(); BK.etatDrive();
      if (BK.drive.derniereCarte) { const c = BK.drive.derniereCarte, dos = c.replace(/[\\/][^\\/]+$/, '');
        $('#rgDriveZone', page).insertAdjacentHTML('beforeend', `<div class="box" style="margin-top:8px"><span class="nt" style="color:#ffb23e">✓ Carte enregistrée ici :<br><span class="mono" style="white-space:normal">${c.replace(/[<>&]/g, '')}</span></span>
          <div class="chips" style="margin-top:8px"><button class="chip" id="rgCarteDos">📂 Ouvrir le dossier</button></div></div>`);
        const bd = $('#rgCarteDos', page); if (bd) bd.onclick = () => BK.fichier.ouvrir(dos);
        BK.drive.derniereCarte = null; }
    });
  }
  zoneDrive();

  // ---------- vos dossiers du Drive ----------
  async function rendreDossiers() {
    const z = $('#rgDos', page);
    if (!BK.drive.relie()) { z.innerHTML = '<span class="nt">Relie d\'abord le Drive (à droite).</span>'; return; }
    const c = await BK.dossiers.config();
    z.innerHTML = BK.dossiers.ROLES.map(r => { const d = c.roles[r.id];
      return `<div class="rg-dos-l"><span class="eng">${r.nom}</span><span class="nt mono">${d ? '📁 ' + (d.chemin || d.nom).replace(/[<>&]/g, '') : '— pas trouvé —'}${d && d.manuel ? ' ✋' : ''}</span>
        <button class="btn xs" data-role="${r.id}">Changer…</button></div>`; }).join('');
    $$('[data-role]', z).forEach(b => b.onclick = async () => {
      const d = await BK.explorerDrive({ titre: 'Dossier « ' + BK.dossiers.ROLES.find(r => r.id === b.dataset.role).nom + ' »', mode: 'dossier' });
      if (d) { await BK.dossiers.regler(b.dataset.role, d); rmsg('Dossier enregistré'); rendreDossiers(); }
    });
  }
  $('#rgDetecter', page).onclick = async () => {
    if (!BK.drive.relie()) return rmsg('Relie d\'abord le Drive');
    try { const t = await BK.dossiers.detecter(rmsg); rmsg(Object.keys(t).length + ' dossier(s) trouvés'); } catch (e) { rmsg('Problème : ' + e.message); }
    rendreDossiers();
  };
  $('#rgPlan', page).onclick = async () => {
    if (!BK.drive.relie()) return rmsg('Relie d\'abord le Drive');
    rmsg('Lecture du plan…');
    try { const t = await BK.dossiers.plan(); await navigator.clipboard.writeText(t); rmsg('Plan copié (noms des dossiers seulement)'); } catch (e) { rmsg('Problème : ' + e.message); }
  };
  BK.surOuvrir = BK.surOuvrir || {};
  // ---------- étiquettes créées par le groupe ----------
  const escE = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  async function rendreEtiq() {
    const l = await BK.etiquettes.chargerPerso().catch(() => []), z = $('#rgEtListe', page); if (!z) return;
    const rub = { reseaux: 'réseaux', tournage: 'tournage', live: 'live' };
    z.innerHTML = l.length ? l.map(x => `<span class="chip" style="--c:${BK.couleurTag(x.k)}"><i class="rg-et-pt" style="background:${BK.couleurTag(x.k)}"></i>${escE(x.nom)} <small class="nt" style="margin:0 4px">${rub[x.rub] || ''}</small><button class="md-x" data-etx="${escE(x.k)}" title="Retirer l'étiquette (les fichiers ne sont pas touchés)">✕</button></span>`).join('')
      : '<span class="nt">Pas encore d\'étiquette créée par le groupe.</span>';
    $$('[data-etx]', z).forEach(b => b.onclick = async () => { if (!(await BK.confirmer('Retirer cette étiquette ? (Les fichiers ne sont pas supprimés.)'))) return;
      await BK.etiquettes.retirerPerso(b.dataset.etx); rmsg('Étiquette retirée'); rendreEtiq(); });
  }
  $('#rgEtCreer', page).onclick = async () => { try { await BK.etiquettes.creerPerso($('#rgEtNom', page).value, $('#rgEtRub', page).value); $('#rgEtNom', page).value = ''; rmsg('Étiquette créée : elle est dans Médias'); rendreEtiq(); } catch (e) { rmsg(e.message); } };
  $('#rgEtNom', page).addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') $('#rgEtCreer', page).click(); });
  BK.surOuvrir.reglages = async () => { if (BK.drive.relie()) await BK.dossiers.assurer(); rendreDossiers(); rendreEtiq(); };
  rendreDossiers();
  $('#rgAbleton', page).onclick = async () => {
    if (!BK.estExe) { $('#rgMsg', page).textContent = 'DISPONIBLE DANS LE LOGICIEL INSTALLÉ'; return; }
    try { const d = await BK.ableton.installerPont(); if (d) BK.ableton.fenetre(d); } catch (e) { $('#rgMsg', page).textContent = 'INSTALLATION IMPOSSIBLE'; }
  };
  $('#rgZoom', page).onchange = e => { BK.regler('zoom', +e.target.value); BK.appliquerZoom(+e.target.value); };
});
