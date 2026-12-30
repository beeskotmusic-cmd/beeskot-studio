// =====================================================================
// QUOI DE NEUF — l'écran qui s'affiche une fois, juste après une mise à jour.
// Pour une nouvelle version : ajouter un bloc EN HAUT de la liste. Une ligne courte par point : « Onglet : ce qui change. »
// =====================================================================
BK.NOUVEAUTES = [
  { v: '0.9.170', titre: 'Reels : la page Finis', l: [
    ['✅', 'Reels : nouvelle page « Finis » pour les reels terminés, pas encore publiés.'],
    ['✋', 'Glisse une carte sur un onglet (Finis, Publiés, Edited) pour l\'y ranger. Aussi par clic droit (appui long sur téléphone).'],
  ] },
  { v: '0.9.169', titre: 'Nouveau morceau : on peut écrire', l: [
    ['✏️', 'Bibliothèque › Nouveau morceau : le champ du nom laisse de nouveau écrire (les lettres étaient bloquées).'],
  ] },
  { v: '0.9.168', titre: 'Pochettes carrées, références à retirer', l: [
    ['🖼', 'Bibliothèque : la pochette d\'un morceau est maintenant bien carrée, elle n\'est plus coupée sur les côtés.'],
    ['📱', 'Téléphone : dans le lecteur en grand, la pochette est carrée et entière.'],
    ['✕', 'Tournages › Références : la petite ✕ pour retirer un lien est maintenant visible (en mode ✎ Modifier). Ctrl+Z le ramène.'],
  ] },
  { v: '0.9.167', titre: 'Social Photo : couper une photo en 3, 4, 5, 6', l: [
    ['✂', 'Social Photo : « ✂ Couper ▾ » coupe une photo en 2, 3, 4, 5 ou 6 images qui se suivent quand on swipe (panorama, raccords invisibles).'],
    ['⛓', 'Sur une photo déjà coupée : le même menu change le nombre de morceaux, ou ⛓ Réunir.'],
  ] },
  { v: '0.9.166', titre: 'Reels : clic droit sur une carte', l: [
    ['🎬', 'Reels › Suivi : clic droit sur une carte = les actions importantes : ouvrir la fiche, lire ou ajouter la vidéo finie, ouvrir dans le Drive, délier, changer l\'image, supprimer le reel.'],
    ['✕', 'Supprimer un reel : clic droit → « Supprimer le reel » (confirmation ; Ctrl+Z le ramène ; sa vidéo reste dans le Drive).'],
    ['📱', 'Téléphone : appui long sur une carte = le même menu.'],
  ] },
  { v: '0.9.165', titre: 'Reels : la vidéo finie est reliée à son reel', l: [
    ['🔗', 'Reels › Edited : « + Reel fini » demande « C\'est quel reel ? ». La vidéo se relie à la carte du reel (même nom, même morceau, mêmes étapes) ; « Monté » se coche tout seul.'],
    ['🎬', 'Un reel relié quitte « En cours » et passe dans « Edited ». Les boutons : Edited, En cours, Tous, Publiés.'],
    ['▶', 'Edited : un clic sur la carte lit la vidéo en plein écran ; ✎ ouvre la fiche. Dans la fiche : « Vidéo finie » (▶ Lire, ↗ Drive, Délier, ou + Vidéo finie).'],
    ['✓', 'Les vidéos déjà dans Edited gardent leur carte, avec un bouton « Relier à un reel ».'],
  ] },
  { v: '0.9.164', titre: 'Téléphone : les morceaux se chargent', l: [
    ['🎵', 'Téléphone : un morceau dont l\'export ★ est rangé sur un PC (ex. One Point Perspective, Mother) se joue maintenant depuis sa copie sur le Drive (même nom de fichier, sinon le meilleur export du Drive). Pareil sur un autre PC que celui qui a le fichier.'],
  ] },
  { v: '0.9.163', titre: 'Reels : les reels finis (Edited) et l\'ordre des cartes', l: [
    ['🎬', 'Reels › Suivi : nouvelle section « Edited » (entre En cours et Tous) pour les reels finis. « + Reel fini » ouvre la fenêtre Médias (Drive ou ce PC).'],
    ['▶', 'Edited : un clic sur une carte = la vidéo en plein écran, et elle joue. ← → : le reel d\'à côté · Espace : pause · Échap : fermer. ↗ sur la carte : l\'ouvrir dans le Drive (lecteur de Google).'],
    ['🖼', 'Reels › Suivi : glisse une carte pour changer l\'ordre (PC). L\'ordre est le même pour tout le groupe ; un nouveau reel arrive en premier.'],
  ] },
  { v: '0.9.162', titre: 'Pain Ture sur téléphone, lien cameraman et PDF', l: [
    ['📱', 'Pain Ture marche sur téléphone : même écran (membres, ambiances, références, idée). « Générer » envoie la demande à un PC du groupe où BEESKOT Studio est ouvert ; l\'image arrive dans Images pour tout le groupe. La demande s\'affiche avec son état (en attente, en fabrication, erreur).'],
    ['💻', 'Pain Ture sur PC : un PC prêt fabrique tout seul les demandes envoyées par les téléphones (une à la fois).'],
    ['🔗', 'Lien cameraman : les tenues en une rangée de photos, avec qui la porte écrit dessous ; sur téléphone, le découpage en petites cartes lisibles.'],
    ['📄', 'PDF des tournages : les tenues en une rangée de photos, avec qui la porte écrit dessous (comme dans le logiciel).'],
  ] },
  { v: '0.9.161', titre: 'Téléphone : découpage lisible', l: [
    ['📱', 'Téléphone › Tournages : le découpage n\'est plus un tableau écrasé : chaque plan est une petite carte (cadrage et durée en haut, ce qu\'on voit et les notes en entier, les images dessous). Tenues et Matériel l\'un sous l\'autre. « Cadrer » la couverture reste sur PC.'],
  ] },
  { v: '0.9.160', titre: 'Téléphone : Tournages', l: [
    ['📱', 'Téléphone › Tournages : le nom des reels n\'est plus coupé (les boutons passent en dessous), et ↑ ↓ pour changer leur ordre au doigt. Rien ne change sur PC.'],
  ] },
  { v: '0.9.159', titre: 'Médias : filtre en menu, nouvelles étiquettes', l: [
    ['🏷', 'Médias : « Filtrer » est maintenant un menu déroulant (prend moins de place). Le filtre choisi s\'affiche à côté, ✕ pour l\'enlever. Glisser des médias sur « Filtrer » l\'ouvre tout seul pour les lâcher sur une étiquette.'],
    ['＋', 'Médias : on peut créer de nouvelles étiquettes (Tournage, Lumière, Réseaux, Membres) : « ＋ Nouvelle étiquette » dans le menu Filtrer, ou dans le clic droit sur un fichier (elle est mise tout de suite sur les fichiers choisis).'],
    ['↰', 'Médias : le bouton retour n\'a plus que la flèche.'],
  ] },
  { v: '0.9.158', titre: 'Pain Ture : images partagées 3 jours, envoi depuis Tournages', l: [
    ['⏳', 'Pain Ture : la barre de progression ne reste plus bloquée à 95 % : elle avance toujours, de plus en plus doucement, jusqu\'à ce que l\'image arrive.'],
    ['👥', 'Pain Ture : les images restent 3 jours dans la page, pour tout le groupe (qui l\'a faite, quand, combien de temps il reste). ☁ Garder = rangée pour de bon ; sinon elle part dans la corbeille du Drive au bout de 3 jours. 🗑 Jeter l\'enlève pour tout le monde.'],
    ['🖼', 'Tournages : « Prompts Veo 3 » devient « → Pain Ture ». Choisis « Tout le reel » ou un plan : Pain Ture s\'ouvre déjà rempli (lieu, ambiance, plan, morceau, membres avec une tenue, mots des tenues, une photo de tenue s\'il reste de la place).'],
  ] },
  { v: '0.9.157', titre: 'Pain Ture : les membres, les ambiances, la barre', l: [
    ['👥', 'Pain Ture : boutons Pierre, Yacine, Baptiste. Un clic = il est dans l\'image (sa photo de référence apparaît dans la boîte Références). ✎ = sa fiche : photo, taille, vêtements, attributs. Tout le groupe partage les fiches.'],
    ['📸', 'Pain Ture : les fiches de Pierre (1,73 m), Yacine (1,92 m) et Baptiste (1,80 m) sont déjà remplies avec une photo de référence. ✎ pour changer.'],
    ['✨', 'Pain Ture : boutons d\'ambiance tout prêts (Le groupe joue, Rétro 70s, Artistique, Néons la nuit, Lumière dorée, Pochette d\'album, Coulisses, Au studio). ＋ pour créer le vôtre, clic droit pour le modifier.'],
    ['🖼', 'Pain Ture : la boîte Références (3 max) : ＋ pour ajouter un lieu ou un objet depuis le PC ou Médias.'],
    ['⏳', 'Pain Ture : une barre de progression pendant la fabrication (elle apprend le temps moyen toute seule).'],
  ] },
  { v: '0.9.156', titre: 'Pain Ture : une idée → une image', l: [
    ['🖼', 'Nouvel onglet Pain Ture (PC) : écris une idée, choisis le format, ✨ Générer. L\'image arrive en 1 minute environ, gratuitement, avec le compte Google BEESKOT. Jusqu\'à 3 photos de Médias en référence pour garder nos têtes.'],
    ['☁', 'Pain Ture : ☁ Garder envoie l\'image dans Médias › Photos/Vidéos › Pain Ture. La 1re fois sur un PC : Installer, Se connecter, Vérifier (tout est expliqué dans l\'onglet).'],
    ['🎧', 'Reels Audio s\'appelle maintenant Slice.'],
    ['👕', 'Tournages › Tenues : toutes les photos sur une seule rangée, et sous chacune qui la porte (« Yacine », « Pierre, Baptiste »…). Clique les noms pour changer. En ajoutant une photo, une petite fenêtre demande « Qui la porte ? ».'],
  ] },
  { v: '0.9.155', titre: 'Médias : colonnes et dossiers favoris', l: [
    ['▥', 'Médias (PC) : nouveau bouton ▥ à côté de ☰ / ▦ : les dossiers s\'ouvrent en colonnes, comme dans le Finder. Un dossier ouvert = une colonne de plus à droite, les fichiers restent à droite avec toutes leurs actions.'],
    ['★', 'Médias : clique ☆ sur un dossier (ou « ☆ Ce dossier ») pour l\'épingler dans la barre des favoris en haut. Clic = y aller, ✕ = retirer, glisse pour changer l\'ordre. Chacun a ses propres favoris.'],
  ] },
  { v: '0.9.154', titre: 'Passages : une seule liste partout', l: [
    ['🎵', 'Passages : Reels Audio, TOAST2 / Light Toast, Synch bread, Reels et Tournages montrent maintenant TOUS les mêmes passages. Un passage ajouté n\'importe où apparaît partout, avec une petite icône qui dit d\'où il vient (🎬 Tournage, 🎞 Reels, 📋 PLAN, 💬 Discord, 🍞 Synch bread).'],
    ['🎬', 'Tournages : un passage tapé dans un reel est partagé même si le reel n\'a pas encore de carte dans l\'onglet Reels.'],
    ['🔗', 'Lien cameraman : une modification faite pendant une mise à jour n\'est plus oubliée, et supprimer quelque chose met aussi le lien à jour.'],
    ['🅱', 'Retours : le bouton B est lisible (texte foncé quand il n\'est pas choisi).'],
    ['🧹', 'Tournages : un seul bouton « + Nouveau tournage » (celui de droite). Storyline : plus de ralentissement qui s\'accumule à force de l\'ouvrir.'],
    ['🏷', 'Tournages : un nom de tournage très long reste sur une ligne (plus de blocs blancs dans l\'étiquette). Téléphone › Social photo : « En deux » ne sort plus de l\'écran.'],
  ] },
  { v: '0.9.153', titre: 'Lien cameraman : les bonnes photos', l: [
    ['🖼', 'Lien cameraman : les photos ne se mélangent plus quand on change l\'ordre des reels ou qu\'on ajoute des images. Chaque photo garde sa place.'],
  ] },
  { v: '0.9.152', titre: 'Tournages : cadrer la photo de couverture', l: [
    ['✥', 'Tournages : passe la souris sur un tournage › « ✥ Cadrer », glisse la photo pour choisir la partie qu\'on voit, puis « ✓ OK ». Le lien cameraman garde le même cadrage.'],
  ] },
  { v: '0.9.151', titre: 'Tournages : changer l\'ordre des reels', l: [
    ['↕', 'Tournages › Les reels de ce tournage : attrape un reel et glisse-le au-dessus ou en dessous d\'un autre pour changer l\'ordre. Un trait jaune montre où il va tomber.'],
  ] },
  { v: '0.9.150', titre: 'TOAST2 : caméra en contre-plongée', l: [
    ['🎥', 'TOAST2 › Studio 3D : la caméra peut maintenant passer en contre-plongée (regarder d\'en bas), sans jamais descendre sous le sol.'],
  ] },
  { v: '0.9.149', titre: 'TOAST2 : palette façon Adobe Color, menus pliables, montage comme Premiere', l: [
    ['🎨', 'TOAST2 › Inspecteur : la palette du morceau remplace l\'ancienne roue. La 1re couleur (plus grosse) est la principale. Clic = choisir. Double-clic = une roue façon Adobe Color : un point par couleur, et les règles Analogue, Monochrome, Triade, Complémentaire, Composée, Carré ou Libre.'],
    ['📂', 'TOAST2 : tous les menus de l\'Inspecteur et de la Bibliothèque se plient / déplient. Tout est plié à l\'ouverture de TOAST2.'],
    ['✂', 'TOAST2 : un seul tube choisi se bouge ou se raccourcit sans toucher les autres tubes de la même couleur. Plusieurs clips choisis : tirer un bord les allonge tous d\'autant, comme Premiere.'],
    ['🌗', 'TOAST2 : transitions sur les effets et fonds = leur fondu d\'entrée / de sortie (glisser « Fondu » sur le bord, ou clic droit). On tire le petit bloc pour changer sa durée.'],
    ['⌫', 'TOAST2 : Suppr / Retour arrière efface le point clé choisi. Clic droit sur la règle (la tête de lecture) = ajouter un marqueur. La tête de lecture et sa ligne sont de nouveau alignées.'],
    ['💾', 'TOAST2 : un projet n\'est gardé que si on appuie sur « Enregistrer ». En rouvrant TOAST2, on retrouve le dernier projet enregistré (ou ouvert). Avant de quitter un projet modifié, TOAST2 demande.'],
    ['🎵', 'TOAST2 : changer la musique pour un AUTRE morceau crée un nouveau projet (au lieu d\'écraser le projet en cours). Pour le même morceau (nouveau mix), elle est remplacée et calée ; si TOAST2 ne sait pas, il demande. Le message « calée de … s » s\'affiche maintenant.'],
    ['🎸', 'TOAST2 › Studio 3D : l\'Explorer (jaune) est dans les mains du guitariste. « Lumières » s\'appelle « Globe light » et se ferme quand on clique ailleurs. Le plein écran est en haut à droite ; « Éditer 3D » n\'apparaît qu\'en plein écran.'],
  ] },
  { v: '0.9.148', titre: '', l: [
    ['🔗', 'Lien cameraman : se remet à jour aussi quand on ouvre Tournages et quand un morceau change (son ★), pas seulement quand on modifie un tournage. La page web : titre centré, tout replié au départ.'],
  ] },
  { v: '0.9.147', titre: '', l: [
    ['☰', 'Médias : bouton ☰ (à côté de − +) pour voir les fichiers en liste, comme sur téléphone. ▦ pour revenir aux vignettes. Le choix est gardé.'],
  ] },
  { v: '0.9.146', titre: 'TOAST2 : transitions, courbes par lumière, outil Main, studio 3D placé', l: [
    ['🎸', 'TOAST2 › Studio 3D : la basse, les membres (dont les places du piano et de la guitare) et les objets sont à la place réglée par Dari. Le bouton provisoire « Éditer 3D » reste là pour l\'instant (caler la guitare du guitariste).'],
    ['🎤', 'TOAST2 › Studio 3D : le chanteur ne glisse plus. Son animation (le moment où il reste sur place) est jouée en miroir, à l\'endroit puis à l\'envers, sans saut.'],
    ['✋', 'TOAST2 : outil Main (H) pour glisser la timeline à gauche / à droite (garder H appuyé = le temps de l\'appui). Le clic du milieu glissé fait pareil.'],
    ['⇥', 'TOAST2 : la tête de lecture, un clip ou son bord poussés contre le bord de la timeline la font défiler dans ce sens, comme dans Premiere.'],
    ['📈', 'TOAST2 : chaque lumière se déplie (petite flèche ▸) : sa courbe d\'intensité avec des points, comme Lum. générale. Lum. générale, Force effets, Lum. pêches et Vitesse se replient aussi. Les curseurs fixes « Intensité des lumières » sont enlevés.'],
    ['🔀', 'TOAST2 : TRANSITIONS dans la Bibliothèque (fondu, passage au sombre / au clair / par une couleur, flash, balayage, cascade, clignotement). On la glisse sur la coupure entre deux calques, ou clic droit sur une coupure = transition par défaut (fondu). On tire ses bords pour sa durée.'],
    ['🎞', 'TOAST2 › Exporter : les passages des Reels du morceau sont proposés dans « Quoi », même pour un ancien projet de Pierre (le morceau est retrouvé par son nom).'],
    ['🎬', 'TOAST2 : le choix du passage est dans la barre (sous le moniteur) : les passages des Reels et de Synch bread du morceau. En choisir un pose I / O, et Exporter sort ce passage seulement.'],
    ['🐢', 'TOAST2 : si le passage a une vitesse de tournage (×0,5…), un bouton « Vitesse tournage » joue et exporte à cette vitesse (la vidéo devient 2 fois plus longue à ×0,5). La vitesse est maintenant gardée avec les passages de Reels Audio.'],
    ['🥁', 'TOAST2 : les stems sont en haut de la timeline, avec un bouton + (Médias : Drive, Discord ou ce PC). Leur forme d\'onde s\'affiche, et leurs coups font réagir les lumières avec les déclencheurs.'],
    ['🖱', 'TOAST2 › timeline : molette = monter / descendre dans les pistes. Alt + molette = zoom (avant = agrandir, arrière = rétrécir). Ctrl + molette = avancer / reculer dans le temps. La barre de défilement est plus visible.'],
    ['✏', 'TOAST2 : double-clic sur le nom d\'un stem pour le renommer. Quand on ajoute plusieurs stems d\'un coup, le début commun de leurs noms (« OPP_BEESKOT_… ») est enlevé tout seul.'],
    ['🏷', 'TOAST2 › Studio 3D : plus de noms au-dessus des membres.'],
    ['🎚', 'TOAST2 : « Réagir à » dans l\'Inspecteur de chaque calque, effet ou fond : choisis un stem, puis « Au volume » (la force suit le volume) ou « Aux coups » (l\'effet repart à chaque coup : stroboscope, scintillement…). Les anciens « déclencheurs » ne se posent plus (ceux des anciens projets marchent toujours).'],
    ['☀', 'TOAST2 : deux nouveaux effets, Éclaircir et Assombrir (parfaits avec « Réagir à » au volume d\'un stem).'],
    ['🚩', 'TOAST2 : marqueurs comme Premiere. M pose un marqueur, clic = y aller, glisser = le déplacer, double-clic = son nom, clic droit = couleur ou supprimer. ↑ / ↓ sautent aussi de marqueur en marqueur.'],
    ['➕', 'TOAST2 : plusieurs pistes Pêches (bouton + sur la piste du haut). Double-clic sur le nom d\'une piste (effets, fonds, pêches) pour la renommer.'],
    ['🎵', 'TOAST2 : remplacer la musique (nouveau mix) la cale toute seule sur l\'ancienne : tout le projet est décalé d\'autant (au millième de seconde), et un message dit de combien. Ctrl+Z pour annuler.'],
    ['↨', 'TOAST2 : Alt + molette sur le nom d\'une piste = plus haute / plus basse (comme Premiere). Chaque PC garde ses hauteurs.'],
    ['🎨', 'TOAST2 : chaque famille de pistes a sa teinte de fond : courbes plus sombres, fonds plus clairs, effets plus bleus, stems plus roses.'],
    ['⇿', 'TOAST2 : une petite barre discrète sous la timeline pour aller à gauche / à droite dans le morceau (glisser, ou cliquer à côté pour y aller).'],
    ['🔍', 'TOAST2 : en tenant la tête de lecture, glisser vers le bas = zoom, vers le haut = dézoom (comme Premiere). La tête de lecture reste en place.'],
    ['📂', 'TOAST2 › Bibliothèque : Couleur, Palette, Transitions, Overlays et Mouvements sont des menus déroulants (clic sur le titre). Le texte d\'aide en bas est enlevé.'],
    ['🚫', 'TOAST2 : plus de menu « Enregistrer l\'image sous… » au clic droit (Studio 3D, moniteur…).'],
    ['◆', 'TOAST2 : un point de courbe ne passe plus derrière son voisin, il s\'arrête juste avant (comme Premiere).'],
    ['⎘', 'TOAST2 : Alt + glisser un calque, un effet ou un fond = le dupliquer (l\'original reste à sa place).'],
  ] },
  { v: '0.9.145', titre: 'TOAST2 : bi-color, dégradé, clic droit, modules à la taille voulue', l: [
    ['🌈', 'TOAST2 : deux nouveaux blocs sous « Calque de couleur ». Bi-color : la lumière coupée en parts égales, une couleur par part (bouton + pour en ajouter). Dégradé : une couleur en haut qui passe doucement à l\'autre en bas.'],
    ['🔲', 'TOAST2 : quand on glisse un bloc, la surbrillance montre juste la place qu\'il va prendre.'],
    ['🖱', 'TOAST2 : clic droit sur un calque, un effet ou un déclencheur : cocher ses lumières (une ou plusieurs), couper, dupliquer, supprimer. Clic droit dans le vide : ajouter un calque ici (couleur, bi-color, dégradé, effet).'],
    ['🖱', 'TOAST2 : molette avant = zoom, molette arrière = dézoom dans la timeline. Ctrl + molette pour avancer dans le temps.'],
    ['↔', 'TOAST2 : on glisse les séparations pour agrandir ou réduire la Bibliothèque, le Moniteur, l\'Inspecteur et la timeline (double-clic = taille de départ).'],
    ['🎤', 'TOAST2 › Studio 3D : le chanteur reste sur place (il garde seulement le moment de son animation où il ne se promène pas).'],
    ['⏯', 'TOAST2 › Studio 3D : à côté de chaque membre, ▶ = il joue pendant la lecture, ⏸ = il reste figé (gardé par morceau). Remplace le petit curseur.'],
    ['⛶', 'TOAST2 : en plein écran, une barre de lecture en bas (⏮ ▶ ⏭, le temps, une ligne pour aller ailleurs). Elle s\'efface quand la souris ne bouge plus.'],
    ['🚪', 'TOAST2 › Studio 3D : la porte et le panneau noir du fond disparaissent quand la caméra est derrière le mur. Le bois couvre tout le mur des fenêtres.'],
    ['🛠', 'TOAST2 : bouton provisoire « Éditer 3D » pour déplacer les objets et les membres, et caler les instruments. « Copier le placement » puis le coller à Claude.'],
    ['🍞', 'Synch bread : la croix enlève aussi les passages venus du PLAN, des Tournages, de Reels ou de Discord (ils restent là-bas). Enlevés pour tout le groupe ; « Montrer les passages enlevés » permet de les remettre.'],
  ] },
  { v: '0.9.144', titre: 'TOAST2 : export vidéo, calques de couleur', l: [
    ['🎞', 'TOAST2 : bouton « Exporter ». Il fabrique la vidéo .mp4 pour les lumières (1920 × 1080), pour le morceau entier ou le passage choisi, avec la musique et le clic du décompte si on veut. Ça se fait en fond, on peut continuer à travailler. Le fichier va sur le PC, et dans le Drive (Light Toast / Vidéos) si la case est cochée.'],
    ['💡', 'TOAST2 : les lumières sont numérotées comme au studio. 1 et 2 à gauche, 3 = le panneau du plafond, 4 et 5 à droite. Dans la vidéo, le panneau est la 3e bande. Les projets déjà faits et les anciens projets Light Toast suivent tout seuls.'],
    ['🎨', 'TOAST2 : nouveau bloc « Calque de couleur » dans la Bibliothèque. On le glisse sur une lumière, puis on coche dans l\'Inspecteur les lumières qu\'il allume (elles n\'ont pas besoin de se toucher). Un nouveau projet démarre vide (lumières éteintes) : il n\'y a que les calques qu\'on pose, rien derrière.'],
    ['↔', 'TOAST2 : tout ce qu\'on glisse dure au moins 1 seconde. Un clip choisi montre deux poignées : on les tire pour changer sa durée.'],
    ['🔆', 'TOAST2 : intensité par calque de couleur (Inspecteur du calque) et par lumière pour tout le morceau (Inspecteur › Projet › Intensité des lumières).'],
    ['⎵', 'TOAST2 : la barre Espace ne lance plus aussi le petit lecteur de BEESKOT Studio.'],
    ['✎', 'Synch bread : un passage créé ici peut être modifié (nom, entrée, sortie) avec le petit crayon, ou supprimé avec la croix.'],
  ] },
  { v: '0.9.143', titre: '', l: [
    ['🎵', 'Lien cameraman : le passage du morceau de chaque reel s\'écoute (▶ joue du début à la fin du passage, avec le son ★ du morceau).'],
    ['▾', 'Lien cameraman : on replie / déplie comme dans le logiciel (les reels, chaque encadré, le tournage), et les images s\'ouvrent en grand avec zoom.'],
  ] },
  { v: '0.9.142', titre: 'TOAST2 : beaucoup plus léger', l: [
    ['⚡', 'TOAST2 : le Studio 3D ne fait plus ramer le PC. Chargement petit à petit avec un message, qualité Low par défaut (image de taille fixe, comme l\'ancien Light Toast), modèles trois fois plus légers, moins d\'images par seconde (Low 20, Mid 30, High 60), ombres recalculées seulement quand quelque chose bouge.'],
    ['📂', 'TOAST2 : « Ouvrir… » cherche les projets Light Toast dans tout le Drive (par exemple le dossier LIGHTSHOW).'],
    ['⛶', 'TOAST2 : bouton plein écran dans le moniteur (Échap pour sortir).'],
    ['🕺', 'TOAST2 : en Mid et High, les membres jouent leur animation pendant la lecture. En Low, ils restent sur leur pose.'],
    ['💾', 'TOAST2 : les poses sont gardées sur le PC après la première fois.'],
  ] },
  { v: '0.9.141', titre: 'TOAST2 : anciens projets, morceaux, qualité', l: [
    ['📂', 'TOAST2 : « Ouvrir… » montre aussi les projets de l\'ancien Light Toast et les convertit (couleurs par tube, fonds, pêches, effets les plus proches, courbes, musique). Les automations ne sont pas reprises.'],
    ['🎵', 'TOAST2 : la liste des morceaux est dans la Bibliothèque. Un clic = un nouveau projet avec la musique du morceau.'],
    ['🎚', 'TOAST2 : « ajouter un stem » ouvre Médias.'],
    ['🖥', 'TOAST2 : qualité de la vue 3D au choix, Low (rapide) / Mid / High (lent), gardée sur chaque PC.'],
    ['🎸', 'TOAST2 : la guitare et la basse ne sont en main que si quelqu\'un a ce rôle. Les poses viennent du Drive toutes seules (plus de bouton).'],
    ['⚡', 'Plus léger : Synch bread ne travaille plus en fond quand son onglet est caché, et TOAST2 s\'arrête de lire quand on le quitte.'],
  ] },
  { v: '0.9.140', titre: 'TOAST2 : le nouveau Light Toast', l: [
    ['🎬', 'Light Toast est remplacé par TOAST2, fait comme un logiciel de montage : Bibliothèque, Moniteur, Inspecteur, et une timeline avec des pistes (une ligne par tube et pour le panneau, des calques d\'effets, les stems).'],
    ['🎨', 'Couleurs avec la roue chromatique et les couleurs qui vont ensemble. Les effets (flamme, strobo, balayage…) suivent le tempo. Les stems peuvent déclencher des flashs, des changements de couleur ou de luminosité.'],
    ['🎵', 'La musique vient de la Bibliothèque (morceau → version), de Médias ou du PC. Les passages de Reels Audio sont proposés.'],
    ['🏠', 'Vue « Studio 3D » : le studio 200 aux vraies mesures, avec les instruments, les lampes (bouton « Lumières »), et les 3 membres qui jouent. « Charger les poses » une seule fois : elles vont dans le Drive pour tout le monde.'],
    ['💾', 'Nouveau / Ouvrir / Enregistrer en haut à droite : les projets sont dans le Drive (Light Toast / TOAST2).'],
    ['⏳', 'Pas encore : la sortie de la vidéo .mp4 pour les tubes (prochaine version).'],
  ] },
  { v: '0.9.139', titre: '', l: [
    ['🔗', 'Tournages : bouton « 🔗 Lien cameraman » (en bas). On coche des tournages, on obtient un lien web : la personne voit ces tournages comme dans le logiciel (infos, reels, découpage, moodboard, tenues, itinéraire, matériel), en lecture seule, et rien d\'autre. Le lien se met à jour tout seul quand vous modifiez ces tournages. « Révoquer » le coupe.'],
  ] },
  { v: '0.9.138', titre: 'Synch bread : écouter avant de garder', l: [
    ['▶', 'Synch bread : « Nouveau passage » a son petit lecteur, comme Reels Audio. Écouter, toucher la forme d\'onde, I / O pour placer l\'entrée et la sortie, écouter le passage en boucle. Toi seul l\'entends.'],
    ['📍', 'Synch bread : une barre montre où en est la lecture sur la forme d\'onde.'],
    ['🔊', 'Synch bread : l\'interrupteur « Synchro » s\'appelle « Audio on / Audio off ».'],
    ['🔢', 'Synch bread : tous les chiffres prennent la police des afficheurs de Reels Audio.'],
    ['🎞', 'Synch bread : quand on joue un export, son nom s\'affiche (« Export entier » au lieu de « Morceau entier »).'],
    ['✂', 'Synch bread : chaque téléphone retrouve lui-même les passages prévus dans Reels Audio.'],
  ] },
  { v: '0.9.137', titre: 'Synch bread', l: [
    ['🍞', 'L\'onglet Live s\'appelle maintenant Synch bread, avec les couleurs de la section Show (comme Light Toast).'],
    ['🎚', 'Synch bread : bouton SYNCHRONISER sur chaque appareil. Ton téléphone écoute l\'écouteur du lead témoin et le tien, et se cale tout seul.'],
    ['👑', 'Synch bread : le « chef » s\'appelle le lead témoin. C\'est lui qui lance, et c\'est sur son son que les autres se calent.'],
    ['✂', 'Synch bread : les passages déjà proposés dans Reels Audio s\'affichent sous « Morceau entier ». « + Nouveau passage » est toujours là, même sur un export.'],
  ] },
  { v: '0.9.136', titre: 'Live : le playback des tournages', l: [
    ['🎧', 'Nouvel onglet Live (Show) : tout le monde entend le même morceau, au même moment, dans ses écouteurs. Sur PC et sur téléphone.'],
    ['🎬', 'Live : le chef lance, arrête, reprend. Tout le monde peut prendre la main.'],
    ['✂', 'Live : choisis un passage, crée-en un nouveau, ou joue un export de Reels Audio. Décompte, élan, vitesse, boucle.'],
    ['📱', 'Live : « Inviter » affiche un QR code pour le cameraman ou le chef op. Rien à installer, iPhone ou Android.'],
    ['🎚', 'Live : « Réglage des écouteurs » en début de tournage. Un appareil écoute les autres et les cale tout seul ; sinon, à l\'oreille.'],
    ['⬇', 'Téléphone : nouvelle appli Android (bouton « Mettre à jour ») pour que le téléphone puisse servir d\'arbitre avec son micro.'],
  ] },
  { v: '0.9.135', titre: 'Téléphone : le petit lecteur', l: [
    ['🎧', 'Téléphone : quand un morceau joue, un petit lecteur apparaît sur l\'écran verrouillé et en haut de l\'écran (pause, suivant, barre pour avancer). La musique continue même quand l\'appli est fermée. Il faut la nouvelle appli Android : le bouton « Mettre à jour » apparaît tout seul.'],
    ['🖼', 'Téléphone : la fenêtre « Photo de… » prend tout l\'écran. Les images s\'affichent en grand, le bouton « Choisir » reste en bas, et « Du téléphone… » ouvre ta galerie.'],
    ['👁', 'Téléphone · Réel visuel et Post visuel : quand tu descends dans les réglages, l\'aperçu devient un petit aperçu dans un coin. Touche-le pour remonter, ✕ pour le cacher.'],
    ['⏺', 'Téléphone · Réel visuel : pour caler les sous-titres, un gros bouton « Phrase suivante » apparaît pendant le calage.'],
  ] },
  { v: '0.9.134', titre: '', l: [
    ['👥', 'En ligne : un petit picto à côté de chaque prénom montre s\'il est sur ordinateur, sur téléphone, ou les deux.'],
    ['📱', 'Téléphone : tu apparais en ligne seulement quand l\'appli est à l\'écran.'],
    ['⬇', 'Téléphone : quand l\'appli Android doit être mise à jour, un bouton « Mettre à jour » apparaît dans l\'appli (plus besoin du QR code).'],
    ['🔴', 'Notifications : la petite icône est maintenant le rond DARI.'],
    ['🧵', 'Notifications : le rond DARI brodé, en couleur, à droite de chaque notification (avec la nouvelle appli Android).'],
    ['🎬', 'Storyline - Mood sur le téléphone : on regarde seulement (se déplacer, zoomer, lire). Les modifications se font sur le PC.'],
  ] },
  { v: '0.9.133', titre: 'Téléphone : plus léger', l: [
    ['📱', 'Téléphone : tout est plus petit et plus simple. Le bandeau du haut est fin et se cache quand on descend. Sur le PC, rien ne change.'],
    ['▶', 'Téléphone : le lecteur du bas tient sur une ligne. Touche-le : il s\'ouvre en grand, et tu glisses le doigt sur la barre pour te balader dans le morceau.'],
    ['⬇', 'Téléphone : « Garder sur le téléphone » (lecteur en grand, ou Bibliothèque › Outils) : le morceau démarre tout de suite, même sans réseau.'],
    ['🎵', 'Téléphone, Bibliothèque : un morceau par ligne, les filtres sur une ligne. Les outils (nouveau morceau…) sont derrière le bouton en haut à droite et le bouton +.'],
    ['✅', 'Téléphone, To-do : les blocs ne se montent plus dessus. « Miette propose » et « Déjà fait » sont repliés, le bouton + ajoute une tâche.'],
    ['📱', 'Téléphone, Accueil : seulement la prochaine release, le fil du groupe et l\'avancement.'],
    ['📸', 'Téléphone, Social Photo : l\'aperçu prend la bonne forme (story, portrait, carré, paysage).'],
    ['📁', 'Téléphone, Médias : une liste au lieu des grosses vignettes.'],
    ['🔧', 'Téléphone : un écran de chargement à l\'ouverture, et un morceau ne reste plus collé à l\'écran (on ne glisse plus les morceaux au doigt).'],
  ] },
  { v: '0.9.132', titre: '', l: [
    ['🔔', 'Notifications sur le téléphone (appli Android) : une tâche pour toi, un rendez-vous ajouté ou déplacé, des notes sur un mix ou une vidéo, un morceau qui avance.'],
    ['⏰', 'Calendrier : rappel sur le téléphone la veille à 18 h.'],
    ['📱', 'Téléphone : mets l\'appli à jour (Réglages › BEESKOT Mobile › QR code), puis accepte les notifications.'],
    ['⚙', 'Réglages › BEESKOT Mobile › Notifications : qui est inscrit, et un bouton d\'essai.'],
  ] },
  { v: '0.9.131', titre: '', l: [
    ['💰', 'Budget : les comptes étaient faux. Un remboursement dont la dépense avait été supprimée comptait encore. Il ne compte plus, et supprimer une dépense retire maintenant aussi ses remboursements.'],
    ['👀', 'Budget : les remboursements apparaissent dans la liste des dépenses (avec ✕ pour en retirer un). Ce qui ne compte plus est grisé.'],
    ['🧹', 'Budget : bouton « Clean » (en haut de Remboursements) pour remettre tous les comptes à 0. Deux clics pour confirmer. Rien n\'est effacé : les anciennes dépenses restent visibles, en grisé. Ctrl+Z pour annuler.'],
  ] },
  { v: '0.9.130', titre: '', l: [
    ['📱', 'Téléphone : c\'est maintenant le même logiciel que sur le PC, rangé en une colonne. Tous les onglets y sont, sauf Light Toast et Ableton Live (il lui faut un PC).'],
    ['☰', 'Téléphone : le menu s\'ouvre avec le bouton en haut à gauche (ou en glissant depuis le bord gauche). Le fil du groupe et « Tout replier » sont en haut du menu.'],
    ['👆', 'Téléphone : appui long = clic droit, deux appuis = double-clic, pincer = zoomer, appui tenu puis glisser = déplacer.'],
    ['⌨', 'Téléphone : des boutons Espace, Maj et Ctrl apparaissent en bas dans les onglets qui s\'en servent (Reels, Retours, Calendrier, Médias).'],
    ['🎬', 'Téléphone : dans Reels Vidéo, Social Photo et Reels Audio, l\'aperçu reste en haut pendant que tu règles dessous.'],
    ['🎧', 'Téléphone : un morceau déjà écouté repart tout de suite, même sans réseau. Lecture / pause depuis l\'écran verrouillé.'],
    ['📱', 'Téléphone : rien à réinstaller, l\'appli et le QR code « Lier au téléphone » restent les mêmes.'],
    ['💻', 'PC : rien ne change.'],
  ] },
  { v: '0.9.129', titre: '', l: [
    ['🗑', 'Le très vieux look (d\'avant le nouveau look) est retiré. Ceux qui l\'avaient passent sur « Ancien look » (les boutons avec relief de la 0.9.126).'],
  ] },
  { v: '0.9.128', titre: '', l: [
    ['🟥', 'Nouveau look : tous les boutons et onglets ont la forme du logo BEESKOT, à plat, sans dégradé. Une couleur par section : rouge du logo (Musique, Contenus), or du tweed (Organisation), vert du tapis (Accueil, Réglages), turquoise (Show). Le menu de gauche est gris foncé.'],
    ['▶', 'Les lecteurs (fiche de la Bibliothèque, mini-lecteur en bas, Retours, Light Toast) suivent le même style.'],
    ['↩', 'Réglages › Apparence : « Ancien look » = le look d\'avant cette version (celui de la 0.9.126/0.9.127).'],
  ] },
  { v: '0.9.127', titre: '', l: [
    ['✨', 'Les nouvelles animations (boutons, sections, tiroirs, barres de lecture) sont réservées au Nouveau look. L\'Ancien look reste exactement comme avant.'],
  ] },
  { v: '0.9.126', titre: '', l: [
    ['✨', 'Animations plus douces, sans rien changer au look : les boutons s\'enfoncent et reviennent en douceur, le contenu d\'une section arrive en fondu léger, les tiroirs de la Bibliothèque se déplient, et les barres de lecture avancent sans saccades. Rien ne bouge si Windows est réglé sur « moins d\'animations ».'],
  ] },
  { v: '0.9.125', titre: '', l: [
    ['🎧', 'Partager l\'écoute › Les liens : les écoutes sont maintenant une liste dépliante avec TOUS les morceaux du lien, même ceux qui n\'ont pas été écoutés (ex. One Point Perspective 2 · Mother 0 · Moon Blue 0).'],
  ] },
  { v: '0.9.124', titre: '', l: [
    ['☁', 'Clic droit sur un dossier ou un fichier dans les fenêtres « Choisir dans le Drive » (export d\'un morceau, choisir un son, une vidéo, une image…) : « Ouvrir sur le Drive ». Aussi sur le fil du haut et dans le vide de la liste (ouvre le dossier où tu es), et sur les dossiers de Médias.'],
    ['🎵', 'Médias : dans les fenêtres « Choisir dans Médias » (photo de morceau, etc.), tu peux enfin glisser un fichier de ton PC dessus. Les boutons Vidéos / Musiques qui n\'ont pas de sens (on cherche une photo) sont cachés, au lieu de montrer une page vide.'],
  ] },
  { v: '0.9.123', titre: '', l: [
    ['🎧', 'Bibliothèque › Partager l\'écoute : chaque lien montre combien de fois chaque morceau a été écouté (une écoute = 10 s jouées), et la date de la dernière écoute.'],
    ['✂', 'Partager l\'écoute : un lien peut ne faire écouter qu\'un extrait (le début du morceau) : 30, 42, 60 s ou la durée de ton choix. Impossible d\'écouter plus loin, même en bidouillant. Modifier un lien pour changer la durée.'],
  ] },
  { v: '0.9.122', titre: '', l: [
    ['📋', 'Notes et retours (audio et vidéo) › Copier : le texte copié ne contient plus aucun nom. Il commence par « Retours pour … le (date) », puis le nom du fichier, puis une ligne par retour : le timecode et le retour, dans l\'ordre du temps. L\'écran ne change pas.'],
  ] },
  { v: '0.9.121', titre: '', l: [
    ['🎬', 'Tournage › Assets : un bouton « ＋ Ajouter » (toujours visible, même panneau vide) pour choisir des médias dans Médias et les mettre dans les Assets du tournage. Les ✕ sont maintenant toujours visibles pour retirer un média (il reste dans Médias et le Drive).'],
  ] },
  { v: '0.9.120', titre: '', l: [
    ['🔗', 'Notes et retours / Notes vidéos › Externe : la page des invités ne passe plus par Google (fini « Impossible d\'ouvrir le fichier » avec plusieurs comptes Google) et prend le style de l\'appli. Fais un nouveau lien : les anciens gardent l\'ancienne page.'],
    ['↗', 'Partager l\'écoute : les pochettes s\'affichent aussi pour les morceaux dont la photo était une ancienne image collée dans la fiche (elle est rangée une fois dans le Drive).'],
    ['💰', 'Budget : la liste des dépenses montre tout par défaut (plus seulement le mois en cours).'],
    ['💰', 'Budget : clic sur l\'intitulé d\'une dépense que tu as créée pour le changer (Entrée pour garder, Échap pour annuler).'],
    ['💰', 'Budget : les remboursements ne s\'affichent plus dans la liste des dépenses (ils comptent toujours dans le calcul).'],
  ] },
  { v: '0.9.119', titre: '', l: [
    ['↗', 'Bibliothèque : « Partager l\'écoute » fabrique un lien pour faire écouter des morceaux à l\'extérieur (pochette, titre, version ★ ; pas de téléchargement). Le lien suit toujours la ★ ; on peut le copier, le modifier, le révoquer ou le supprimer.'],
    ['⏳', 'Partager l\'écoute : on peut choisir une date d\'expiration (7 jours, 30 jours ou une date) ; le lien s\'éteint tout seul, même si aucun PC n\'est allumé.'],
  ] },
  { v: '0.9.118', titre: '', l: [
    ['📄', 'PDF de tournage : le bouton « 🏷 Labels » ouvre un menu déroulant comme dans Médias (Morceaux, Tournage, Lumière, Réseaux, Membres) ; tu y coches les étiquettes dont les images vont dans le moodboard.'],
    ['📄', 'PDF de tournage : « ＋ Ajouter des médias » ouvre la fenêtre Médias pour choisir toi-même une ou plusieurs images à insérer.'],
    ['📄', 'PDF de tournage : choix « Vertical / Horizontal » pour les pages (aperçu, enregistrement et impression).'],
  ] },
  { v: '0.9.117', titre: '', l: [
    ['📄', 'Tournages : dans la fenêtre du PDF, un bouton « ＋ Ajouter des médias » liste toutes les étiquettes de Médias (le tournage, les morceaux, Tenues, Moodboard…) avec le nombre d\'images ; coche-en une (ex. « Photoshoot ») et toutes ses images vont dans le moodboard du PDF.'],
    ['🔍', 'La petite loupe qui apparaissait sur les images (Médias, affiches) est retirée.'],
  ] },
  { v: '0.9.116', titre: '', l: [
    ['📄', 'Tournages : dans la fenêtre du PDF, tu coches les dossiers dont les images vont dans le moodboard (Moodboard, Tenues, Lumière / déco, Divers, ou le moodboard du Drive). Le choix est retenu pour chaque tournage.'],
    ['🎚️', 'Lecteur du bas : il prend la matière et les couleurs de chaque section (velours blanc en Musique, cuir rouge en Contenus, tweed doré en Organisation, tissu violet et turquoise en Show, bois à l\'Accueil).'],
    ['🎨', 'Musique, Contenus et Show : les petits restes de jaune (textes, bordures, lueurs, boutons, afficheurs) prennent la couleur de leur section — crème en Musique, rouge en Contenus, turquoise en Show. Organisation et Accueil gardent leur or.'],
    ['🏠', 'Accueil : le cadre « Pour démarrer » est retiré de « En bref ».'],
    ['🔍', 'Tournages : un clic sur une tenue, une image du moodboard, un asset ou une image de plan l\'ouvre en grand. Molette = zoom (vers la souris), glisser = déplacer, double-clic = taille normale, ← → = image d\'à côté, Échap = fermer.'],
    ['⏯️', 'Partout : la barre Espace met le son en pause et le relance (sauf quand tu écris dans un champ, ou dans Notes vidéos et Reels Vidéo qui l\'utilisent déjà).'],
    ['⚪', 'Bibliothèque : les boutons ▶ sont blancs et le lecteur a une nouvelle plaque de velours, avec une barre blanche, pour mieux aller avec le rouge.'],
  ] },
  { v: '0.9.115', titre: '', l: [
    ['📄', 'Tournages : le PDF d\'un tournage met dans le Moodboard exactement les photos du dossier Moodboard de ses Assets (ce qu\'on voit à l\'écran). Un bouton « + Ajouter le moodboard de « morceau » » dans la fenêtre du PDF ajoute aussi les images rangées par Miette depuis le dossier Moodboards du Drive.'],
  ] },
  { v: '0.9.114', titre: '', l: [
    ['🧵', 'Musique et Organisation : le velours et le tweed du fond se répètent sans jointure visible.'],
    ['⚪', 'Barre du haut : les 5 patchs (☰, cloche, ⤢, Miette, STOP) sont alignés sur la même ligne.'],
    ['🎛️', 'Contenus : la barre BEESKOT du haut est plus foncée que le fond, pour bien la détacher.'],
    ['🅰️', 'Retours : A et B deviennent de vraies touches comme sur le mobile. A reste bleu, B reste rouge ; celle qui joue est enfoncée, l\'autre relevée et plus pâle.'],
    ['🧶', 'Musique : le fond passe en petit tweed rouge bordeaux (le même tissu qu\'Organisation).'],
    ['⬜', 'Menu de gauche : les boutons sont gris neutres dans toutes les sections.'],
    ['🎬', 'Show : fond en tissu tissé bleu canard, modules et titre en tissu violet foncé (plus de métal, plus de zones noires).'],
  ] },
  { v: '0.9.113', titre: '', l: [
    ['🔴', 'Contenus : plus de jaune dans Reels Audio. L\'onde, le bloc du passage, la règle du temps, le bouton Écouter, les volumes et le petit lecteur du bas passent au rouge.'],
    ['🎛️', 'Contenus : tout le fond de la page (menu compris) passe en cuir d\'ampli noir, comme la barre du haut.'],
    ['🎭', 'Musique : tout le fond de la page passe en velours bordeaux sombre.'],
    ['🧶', 'Organisation : tout le fond de la page passe en petit tweed sombre.'],
    ['⤢', 'Un seul bouton ⤢ dans la barre du haut replie tout d\'un coup (menu, colonne de droite, barre du bas) ; il devient doré quand tout est replié, un autre clic déplie tout. Les petites languettes sur les bords disparaissent. Ctrl + Maj + F marche toujours.'],
    ['🪡', 'Barre du haut : le menu ☰, la cloche et le bouton ⤢ deviennent des patchs brodés ronds, comme Miette et STOP.'],
    ['🔁', 'Musique et Organisation échangent leur décor : Musique prend le velours bordeaux, Organisation prend le tweed d\'ampli, le bois et la ligne or.'],
    ['⬛', 'Show : les modules de Light Toast et la plaque du titre passent au tissu tissé violet foncé ; les lignes sous la barre et sous le titre prennent les couleurs des vagues ; tout le fond de la page passe au tissu tissé de la barre, sur un bleu canard très foncé.'],
  ] },
  { v: '0.9.112', titre: '', l: [
    ['🎭', 'Organisation : velours côtelé bordeaux sur la barre BEESKOT du haut.'],
    ['↕️', 'Quand on change de section, la barre du haut glisse vers le haut ou vers le bas (selon le sens dans le menu) avec un léger flou de mouvement, et la ligne dessous change de couleur en douceur. La ligne a maintenant la même épaisseur partout.'],
  ] },
  { v: '0.9.111', titre: '', l: [
    ['🎬', 'Show : nouveau décor. Longues vagues bleu canard et violet sur la barre BEESKOT du haut, avec une texture de tissu ; fond en métal brossé ; modules en violet foncé métal ; accents bleu canard dans Light Toast.'],
  ] },
  { v: '0.9.110', titre: '', l: [
    ['🎸', 'Musique : nouveau décor. Tweed d\'ampli sur la barre BEESKOT du haut, bois en fond, modules transparents avec leurs petites vis et une ligne or.'],
  ] },
  { v: '0.9.109', titre: '', l: [
    ['🎛️', 'Contenus : nouveau décor. Cuir d\'ampli sur la barre BEESKOT du haut, tissu d\'ampli en transparence sur le bois, modules transparents avec leurs petites vis.'],
    ['🔴', 'Contenus : le rouge BEESKOT devient la couleur d\'accent (lignes, afficheurs, champs, boutons principaux) à la place du jaune.'],
    ['🎚️', 'Reels : les boutons de durée et de vitesse sont de vrais potards d\'ampli.'],
  ] },
  { v: '0.9.108', titre: '', l: [
    ['☰', 'Le menu Miette (tout relire, actualiser, qui est là) a son propre bouton, bien visible, à gauche de la cloche, à la place de la petite flèche.'],
    ['🔧', 'Corrigé : ce menu dépassait à droite de l\'écran et était coupé.'],
  ] },
  { v: '0.9.107', titre: '', l: [
    ['🔔', 'Cloche : chaque changement retient exactement ce qui a été modifié, donc un clic va droit au bon reel ou tournage, sans chercher.'],
    ['🔧', 'Corrigé : après un clic sur la cloche, la fenêtre glissait vers le haut et coupait le tapis. Elle reste maintenant en place.'],
  ] },
  { v: '0.9.106', titre: '', l: [
    ['🔔', 'Cloche, tournages : un clic sur « a modifié un tournage » déplie le bon tournage, ouvre le reel et le met en surbrillance.'],
  ] },
  { v: '0.9.105', titre: '', l: [
    ['🔔', 'Cloche : un clic sur une ligne du fil ouvre l\'endroit et met en surbrillance ce qui vient d\'être ajouté (le menu de la section clignote aussi).'],
    ['🟢', 'ONLINE : tout en haut, une petite languette discrète.'],
  ] },
  { v: '0.9.104', titre: '', l: [
    ['🟢', 'L\'écran ONLINE est au milieu du haut, à la place des macarons.'],
    ['🪵', 'Le bois prend doucement la couleur de la section où tu es.'],
  ] },
  { v: '0.9.103', titre: '', l: [
    ['🌈', 'Accueil et Miette AI : la bande arc-en-ciel de l\'ancien look revient (bordeaux, rouille, orange, moutarde, bleu canard), pour ne plus ressembler à Bibliothèque.'],
    ['🎨', 'Contenus : le tapis passe au bleu, avec l\'ambiance bleutée.'],
    ['🏠', 'Accueil et Miette AI réunis : une seule entrée « Accueil » dans le menu, avec deux sous-onglets.'],
    ['🟢', 'En haut : le petit écran ONLINE revient (qui est sur le logiciel et où), à la place des macarons.'],
  ] },
  { v: '0.9.102', titre: '', l: [
    ['🔒', 'Miette : la clé Gemini et le code du bot Discord sont maintenant gardés sur chaque PC. Quand les 3 PC ont ouvert cette version, Réglages › Miette › « Retirer les clés du Drive ».'],
    ['📱', 'Sur le téléphone : un écran « Aujourd\'hui » à l\'ouverture (prochains rendez-vous, mes tâches, prochaine sortie, retours à régler).'],
    ['⚡', '« ↶ Annuler » ne relit plus que l\'onglet affiché ; les autres se relisent quand on les ouvre.'],
  ] },
  { v: '0.9.101', titre: '', l: [
    ['📱', 'Sur le téléphone : un écran « Notes vidéos » pour lire les retours laissés sur les vidéos (à régler / toutes).'],
    ['💬', 'Discord : si Gemini a un souci pendant une lecture, Miette relit ces messages à la prochaine ronde au lieu de les sauter.'],
    ['🇫🇷', 'Bibliothèque : « Next release » et « Work in progress » deviennent « Prochaine sortie » et « En chantier ».'],
  ] },
  { v: '0.9.100', titre: '', l: [
    ['🎬', 'Tournages : les plans cochés sur un téléphone pendant le tournage ont un ✓ dans le découpage du PC.'],
    ['▶', 'Storyline : les vidéos YouTube, Vimeo, Instagram et TikTok se lisent à nouveau dans la page.'],
    ['🔧', 'Petites finitions de fiabilité (Discord, Prépa mix, synchro entre PC).'],
  ] },
  { v: '0.9.99', titre: 'BEESKOT Mobile grandit', l: [
    ['📱', 'Sur le téléphone : un écran Reels pour cocher l\'étape de chaque reel (Idée → Publié), un écran Budget (qui doit à qui + noter une dépense tout de suite), et « + Ajouter un rendez-vous » dans le Calendrier.'],
    ['🎬', 'Sur un tournage : touche le numéro d\'un plan quand il est dans la boîte, il se coche pour tous les téléphones.'],
    ['📶', 'L\'appli du téléphone s\'ouvre même sans réseau, et ce que tu as noté hors connexion part tout seul quand le réseau revient.'],
    ['↩', 'Le bouton Retour du téléphone ferme d\'abord le panneau ouvert, le scanner ou la fiche dépliée.'],
  ] },
  { v: '0.9.98', titre: 'Grand contrôle technique', l: [
    ['🛡', 'Sécurité : un texte piégé (venu de Discord, du Drive ou de l\'IA) ne peut plus rien lancer dans le logiciel. Et le logiciel n\'ouvre jamais un programme (.exe, .bat…).'],
    ['⚡', 'Plus rapide : le Drive est lu moins souvent au démarrage, les fiches se téléchargent 6 à la fois, Prépa mix ne relit plus le Drive toutes les 2 s, et rien ne tourne quand la fenêtre est réduite.'],
    ['🔁', 'Fiable : ce qui attendait la connexion n\'est plus perdu, les changements des autres arrivent même si l\'horloge du PC est en avance, et ceux reçus pendant que tu écris s\'affichent dès que tu quittes le champ.'],
    ['👁', 'Plus lisible : petits textes plus grands et plus contrastés, onglet choisi en encre foncée sur la couleur de la section, Réglages au même style que les autres pages.'],
    ['🗑', 'Pour retirer ou effacer, « Non » est choisi d\'office : Entrée ne supprime plus rien par erreur.'],
    ['📅', 'Calendrier : une heure mal écrite (ex. « 14h ») ne casse plus tout le mois, et les rendez-vous tiennent sur 2 lignes.'],
  ] },
  { v: '0.9.97', titre: '', l: [
    ['🎧', 'Retours › A/B : le bouton A est bleu et le B rouge, comme leurs courbes.'],
    ['🎬', 'Tournages : un clic sur un tournage l\'ouvre tout de suite (avant, il attendait le Drive).'],
    ['🎨', 'Nouveau look : chaque section a une ambiance plus marquée. Musique ambre, Contenus vert sarcelle, Organisation rouge, Show violet.'],
    ['🔘', 'Le pin S (Studio) rejoint Y, P et B en haut. Plus aucun bouton ne dépasse de son cadre (ex. « Par date » dans les notes).'],
  ] },
  { v: '0.9.96', titre: '', l: [
    ['🗺', 'Tournages, itinéraire : Google Maps reçoit maintenant les adresses exactes (plus de « 2173 » au lieu de « 2175 », plus de détour en Californie). Les adresses sont cherchées au Québec seulement ; celles qu\'on ne trouve pas sont mises de côté. Recalcule l\'itinéraire une fois.'],
    ['🎬', 'Nouveau look : Tournages retrouve sa propre entrée dans le menu, juste sous Planning.'],
  ] },
  { v: '0.9.95', titre: '', l: [
    ['🧰', 'Nouveau look : l\'adresse de l\'agenda Google (Calendrier) et les dossiers de ce PC à fouiller (Bibliothèque) sont rangés dans Réglages › Pages. Les pages sont plus légères, tout marche pareil.'],
  ] },
  { v: '0.9.94', titre: '', l: [
    ['🗂', 'Nouveau look : le menu passe à 11 entrées. Reels (Suivi · Audio · Montage), Retours (Mix · Vidéo) et Planning (Calendrier · Tournages · To-do · Budget) ont leurs sous-onglets en haut de la page. Chaque entrée rouvre le dernier sous-onglet utilisé.'],
  ] },
  { v: '0.9.93', titre: '', l: [
    ['🍞', 'Nouveau look : le viseur Miette. Un clic sur Miette en haut : le curseur devient Miette et les cadres qu\'elle sait remplir s\'entourent de pointillés. Clique celui que tu veux, elle s\'y met. Échap pour sortir. Les boutons « Trouver / Proposer » ne chargent plus les pages.'],
    ['▾', 'La petite flèche à côté de Miette : son menu habituel (tout relire, actualiser, qui est là).'],
  ] },
  { v: '0.9.92', titre: '', l: [
    ['🔔', 'Nouveau look : la cloche en haut. Son badge compte ce que les autres ont fait depuis ta dernière visite ; elle ouvre le fil du groupe (qui est là, puis tout, jour par jour). Un clic sur une ligne t\'emmène au bon endroit.'],
    ['🏠', 'Nouveau look : l\'Accueil montre aussi les dernières lignes du fil du groupe.'],
  ] },
  { v: '0.9.91', titre: 'Nouveau look', l: [
    ['✨', 'BEESKOT Studio fait peau neuve (au choix, sur chaque PC) : menu rangé en Musique, Contenus, Organisation, Show ; un tapis et une couleur pour chaque section ; tout plus compact ; les barres vides disparaissent.'],
    ['👥', 'Nouveau look : les pins brodés du groupe en haut. Allumé = sur BEESKOT Studio en ce moment (survol : dans quel onglet). Le tien se clique pour changer de nom.'],
    ['⚙', 'Réglages › Ce PC › Apparence : nouveau look ou ancien, quand tu veux. Aucune fonction n\'a été retirée.'],
  ] },
  { v: '0.9.90', titre: '', l: [
    ['⬇', 'Mobile : ⬇ à côté d\'une version la garde sur le téléphone. Elle se lit tout de suite, même sans réseau. Réglages › Sons sur ce téléphone : la place prise, retirer, ou « Télécharger toutes les ★ » (Wi-Fi conseillé).'],
    ['✓', 'Mobile : la To-do complète. « + Ajouter une tâche » (pour qui, quand, quel morceau), toucher une tâche pour la modifier ou la supprimer, appui long puis glisser pour changer l\'ordre (le même que sur le PC).'],
  ] },
  { v: '0.9.89', titre: '', l: [
    ['🐞', 'Le soir, le logiciel ne croit plus qu\'on est déjà demain : tâches « en retard », jour surligné du Calendrier, tournage du jour, dates données à Miette… tout est à l\'heure de Montréal.'],
    ['✏', 'Ce que tu tapes (paroles, une tâche…) n\'est plus effacé par le rafraîchissement automatique de chaque minute.'],
    ['🐞', 'To-do : « Paniers » et « Déjà fait » se rouvrent toujours après avoir été repliés. Menu Miette › Actualiser ne dit plus « Drive injoignable » quand tout va bien. La lumière Ableton ne s\'éteint plus en changeant de réglage.'],
    ['✨', 'Partout : ce qu\'on clique s\'enfonce un peu (onglets, tuiles, posters, cases), le texte ne se sélectionne plus en cliquant vite, de nouveaux pictos tampon à la place des emojis, et un contour ambre au clavier.'],
    ['🚀', 'Plus léger : une seule lecture du Drive quand plusieurs onglets demandent la même chose, vignettes de Médias 3 par 3 (et arrêtées si on change de dossier), animations qui ne font plus travailler l\'ordinateur, listes de To-do et Accueil qui ne remontent plus en haut.'],
  ] },
  { v: '0.9.88', titre: '', l: [
    ['🗺', 'Tournages : un « Lieu » (une adresse) par plan dans le découpage. Dans le tournage, « Itinéraire du jour » trouve l\'ordre le plus court pour tout tourner sans repasser au même endroit (départ facultatif), avec un bouton qui ouvre tout le trajet dans Google Maps. Merci Pierre.'],
    ['🗺', 'L\'itinéraire est aussi dans le PDF du tournage et dans l\'appli mobile (avec le bouton GPS).'],
  ] },
  { v: '0.9.87', titre: '', l: [
    ['📱', 'Réglages › BEESKOT Mobile : un onglet à part. « Télécharger l\'application » (QR code + bouton) et « Lier au téléphone » (QR code vert, ou « Copier le lien »).'],
    ['📱', 'Mobile : dans l\'appli, « Scanner le QR code du PC » ouvre la caméra et relie le téléphone tout seul. Plus besoin de passer par Chrome. (Réinstalle l\'appli une fois : elle demande la caméra.)'],
  ] },
  { v: '0.9.86', titre: '', l: [
    ['📱', 'Mobile : glisser vers le bas ne recharge plus la page ; un bouton ↻ en haut relit le Drive quand tu veux.'],
    ['📱', 'Mobile : les écrans s\'ouvrent tout de suite (la dernière copie connue), le Drive se relit derrière sans rien faire sauter. Déplier, cocher, filtrer ne remonte plus en haut.'],
    ['📱', 'Mobile : tout répond sous le doigt (boutons, cartes, cases), les pictos maison partout, fini le texte qui se sélectionne à l\'appui long.'],
  ] },
  { v: '0.9.85', titre: '', l: [
    ['📱', 'BEESKOT Mobile (essai) : Réglages › Aide › « Relier un téléphone » affiche un QR code. Scanné avec le téléphone, il ouvre la page mobile déjà reliée au Drive.'],
    ['🎧', 'Mobile : Bibliothèque (écouter chaque version, paroles), Calendrier, To-do (cocher), Notes et retours (écouter, noter, répondre), Tournages (passage à écouter, moodboard, découpage, fiche PDF).'],
    ['🗓', 'Calendrier : chaque PC dépose une copie de l\'agenda Google dans le Drive, pour que les téléphones la voient.'],
  ] },
  { v: '0.9.84', titre: '', l: [
    ['📌', 'Tournages : quand tu ajoutes une image, un plan, une tenue… la page reste exactement où tu étais, au lieu de remonter tout en haut (merci Pierre).'],
  ] },
  { v: '0.9.83', titre: '', l: [
    ['🎵', 'Tournages › reels : la ligne « Passage du morceau » (début → fin) dans Infos. Tape les temps ou choisis un passage déjà gardé, et « ▶ Écouter » joue juste cet extrait (2e clic : pause). Le passage est partagé avec l\'onglet Reels, affiché sur la carte du reel, dans le PDF et dans les prompts Veo 3.'],
  ] },
  { v: '0.9.82', titre: '', l: [
    ['🗓', 'Tournages : chaque journée a un « Type de journée » (Tournage, Photoshoot, Live, Répétition, Autre) : l\'en-tête, le bouton « … fini » et le PDF utilisent ce mot. Plus de « 0 reel(s) ».'],
    ['🖼', 'Tournages : plus de photo choisie au hasard en fond. « Image de couverture » pour en mettre une toi-même (facultatif).'],
    ['🔒', 'Tournages et Reels : ce qui est déjà rempli s\'affiche en lecture (propre, sans cases). « ✎ Modifier » pour changer, « ✓ OK » pour refermer. Un reel tout neuf s\'ouvre directement en formulaire.'],
    ['▦', 'Tournages : la liste des tournages en cartes, 2 ou 3 par ligne, la plus récente en premier. Un clic sur une carte déplie le tournage juste en dessous, un 2e clic le replie (plus de « ← Tous les tournages »).'],
    ['📄', 'Tournages : « PDF / Imprimer » ouvre une fenêtre BEESKOT : l\'aperçu des vraies pages, Couleur ou Noir et blanc (logo BEESKOT en haut), puis Enregistrer (Documents + Drive), Ouvrir dans le lecteur PDF, ou Imprimer (exactement les pages de l\'aperçu).'],
    ['🔴', 'Tournages et Storyline : une petite pastille à la couleur de la personne montre qui a ajouté une photo, un plan du découpage ou un élément du board (au survol : son nom). Seulement pour ce qui est ajouté à partir de maintenant.'],
    ['🎬', 'Prompts Veo 3 : un prompt par plan du découpage, prêt à coller dans Google Flow pour tester un reel en IA avant de tourner. « Miette réécrit » les met en bon anglais de cinéma.'],
    ['🎬', 'Reels : un reel déjà envoyé affiche « Voir dans Tournages ».'] ] },
  { v: '0.9.81', titre: '', l: [
    ['📄', 'Tournages : « Créer le PDF » fabrique un vrai fichier PDF (A4, propre, sans date ni adresse en haut), rangé dans Documents › BEESKOT Studio › Tournages PDF et dans le Drive (dossier « Tournages PDF »), puis l\'ouvre tout seul. Un tournage entier = une page de départ, puis chaque reel sur sa page.'],
    ['🖨', 'Tournages : le bouton « Imprimer » attend maintenant que toutes les images soient arrivées (avant, elles sortaient blanches).'],
    ['🎨', 'Le nom de Pierre est maintenant en bleu (le vert reste pour Miette).'] ] },
  { v: '0.9.80', titre: '', l: [
    ['📄', 'Tournages : la fenêtre « Depuis Médias » du moodboard montre aussi les PDF du Drive (ils arrivent en 📄 sous les images).'],
    ['👕', 'Tournages : on peut enfin retirer une photo d\'une tenue (✕ en passant la souris dessus, avec une question pour confirmer). Elle reste dans le Drive.'] ] },
  { v: '0.9.79', titre: '', l: [
    ['☁', 'Partout : clic droit sur une image, un fichier ou une version venue du Drive (moodboards, fiches, Bibliothèque…) = « Ouvrir sur le Drive ».'],
    ['📄', 'PDF : tu peux en ajouter dans Storyline - Mood (carte avec miniature), dans le moodboard d\'un tournage (📄 en dessous des images) et dans Médias.'],
    ['🖱', 'Storyline - Mood : clic droit sur un lien = « Ouvrir sur YouTube » (ou Instagram, TikTok…) ; sur une image ou un PDF = « Ouvrir en grand dans le navigateur » ; sur un média = « Ouvrir sur le Drive ».'] ] },
  { v: '0.9.78', titre: '', l: [
    ['🎧', 'Notes et retours : les notes sont liées au fichier choisi en A. Tu changes de fichier (nouvelle version du mix) : la liste repart à zéro. Les anciennes notes restent dans l\'onglet « Notes ».'],
    ['🔄', 'Actualiser : si le Drive ne répond pas, le message dit maintenant quoi faire (internet, puis Réglages › Drive › Importer une carte d\'accès).'] ] },
  { v: '0.9.77', titre: '', l: [
    ['🖱', 'Storyline - Mood : clic droit sur le board = le menu « Ajouter », et l\'élément arrive là où tu as cliqué. Clic droit sur un élément = écrire, mettre devant, dupliquer, retirer.'],
    ['🎨', 'Storyline - Mood : une barre au-dessus de l\'élément choisi : 12 couleurs + couleur libre, taille du texte (P, M, G, XL), gras, rond / rectangle plein ou contour, épaisseur des flèches, ✎ Écrire.'],
    ['📍', 'Storyline - Mood : écoute la chanson du board (choix de la version) et pose des marqueurs sur le son (📍 Marquer ou touche M). Chaque marqueur arrive sur le board : clique son ▶ pour réécouter à partir de là. Espace = lecture / pause.'],
    ['▴', 'Partout : la languette du haut replie aussi le grand titre de la page (plus de place).'] ] },
  { v: '0.9.76', titre: '', l: [
    ['🖼', 'Storyline - Mood : les images et les miniatures gardent leur forme d\'origine (plus d\'images écrasées ou coupées). Maj + coin orange pour déformer volontairement.'] ] },
  { v: '0.9.75', titre: '', l: [
    ['🎬', 'Tournages : nouveau sous-onglet « Storyline - Mood » : un grand board par chanson (ou Général). « ＋ Ajouter » : média (Drive / Médias / PC), lien (YouTube, reel Insta, TikTok, site), texte, rond, rectangle, flèche.'],
    ['▶', 'Storyline - Mood : les vidéos YouTube et du Drive se lisent directement dans le board ; tout se glisse, se redimensionne (coin orange), molette = zoom presque infini. Les ronds et rectangles emportent ce qu\'il y a dedans.'],
    ['👥', 'Storyline - Mood : tout le groupe voit le même board (enregistré dans le Drive, mis à jour toutes les 15 secondes).'],
    ['☑', 'To-do : une tâche peut être pour plusieurs personnes : bouton 👥 sur la tâche, puis coche les noms (ou Ctrl + glisser vers un autre panier). Cochée par l\'un = faite pour tous.'] ] },
  { v: '0.9.74', titre: '', l: [
    ['💡', 'Light Toast : même look que le reste du logiciel (mêmes polices, tailles, touches, cases et pictos), chaque colonne défile toute seule.'],
    ['🎵', 'Light Toast : la musique se choisit depuis la Bibliothèque (morceau → version), depuis Médias ou depuis ce PC. Les pistes audio en plus aussi depuis Médias.'],
    ['▶', 'Light Toast : barre de lecture sous les vidéos (lecture / pause, arrêt, glisser dans le morceau, temps), onglets Les deux / Tubes LED / Vue 3D, et Plein écran.'],
    ['🎸', 'Light Toast : vue 3D « STUDIO BEESKOT » (le studio, ses 4 tubes et le panneau LED) et bouton « Membres » : Yacine, Baptiste et Pierre en silhouettes (0 à 6 membres), pose, instrument, tenue (tous les jours ou scène 70s) et orientation de chacun.'],
    ['✎', 'Light Toast : « ✎ Éditer le décor » : clique sur un membre, un tube, le panneau LED (▲ ▼ pour sa hauteur), la batterie ou un meuble, glisse-le pour le déplacer, molette pour le tourner. Gardé dans le projet, pour chaque modèle 3D.'] ] },
  { v: '0.9.73', titre: '', l: [
    ['📸', 'Social Photo : change l\'ordre des photos du carrousel en les glissant-déposant (les boutons ‹ › marchent toujours).'],
    ['🔴', 'Externe : si le lien ne peut pas se créer, une fenêtre t\'explique pourquoi et la case à remplir brille en rouge.'],
    ['🅰', 'Externe : avec 2 morceaux (ou 2 vidéos), « Proposer en A/B » : l\'invité bascule entre A et B sans perdre sa place, et ses notes sont marquées (A) ou (B). Il faut recoller la page chez Google (voir LISEZ-MOI).'] ] },
  { v: '0.9.72', titre: '', l: [
    ['💡', 'Show : nouvel onglet « Light Toast » : TOAST by Beeskot (musique → vidéo pour les bandes LED) directement dans le logiciel, avec la vue 3D et l\'export mp4.'],
    ['🥁', 'Light Toast : « Pistes audio en plus » : charge un stem (KICK, caisse claire…) : toutes les pêches possibles s\'affichent sur la frise, puis « Créer les pêches » les pose d\'un coup.'],
    ['☁', 'Light Toast : le projet et la vidéo s\'enregistrent au choix sur ce PC ou dans le Drive du groupe (Light Toast / Projets et Vidéos), et « Ouvrir depuis le Drive ».'] ] },
  { v: '0.9.71', titre: '', l: [
    ['↔', 'Tournages : les colonnes du découpage se règlent (tire la bordure d\'un titre), et les textes longs s\'affichent en entier.'],
    ['🖼', 'Tournages : les images du moodboard sont numérotées ; glisse-en une sur un plan, ou clique le petit ＋ du plan (moodboard ou Médias). Elles s\'impriment avec le plan.'],
    ['🗑', 'Tournages : « Retirer » directement sur chaque tournage et chaque reel de la liste (corbeille du Drive, rien n\'est perdu).'] ] },
  { v: '0.9.70', titre: '', l: [
    ['🗑', 'Externe : un bouton « Supprimer » sur chaque lien (il va dans la corbeille du Drive, les notes déjà reçues restent).'],
    ['Aa', 'Externe : le droit du lien (Voir + écrire…) s\'écrit maintenant dans une police simple et lisible.'] ] },
  { v: '0.9.69', titre: '', l: [
    ['🔗', 'Externe : le lien à envoyer est maintenant court (une petite porte d\'entrée gratuite chez Cloudflare), et le code secret est plus court. Les anciens liens marchent toujours.'] ] },
  { v: '0.9.68', titre: '', l: [
    ['🔗', 'Notes et retours, Notes vidéos : nouveau sous-onglet « Externe » : des liens secrets pour l\'ingé son, un caméraman… qui écoutent / regardent et laissent des notes.'],
    ['🎧', 'Externe : l\'invité écrit son prénom, lit le fichier directement depuis le Drive (rien n\'est recopié), et ses notes arrivent ici marquées « Externe · prénom ».'],
    ['🎬', 'Externe : sur une vidéo, l\'invité peut dessiner sur l\'image, comme dans Notes vidéos.'],
    ['✕', 'Externe : trois droits par lien (voir + écrire, écrire seulement, lire seulement), couper un lien, cacher une note.'],
    ['👍', 'Notes : pouce / croix sous chaque note, et clic droit = une couleur pour la marquer.'] ] },
  { v: '0.9.67', titre: '', l: [
    ['›', 'Une languette sur chaque bord (haut, gauche, droite, bas) replie ce qui est à côté, pour plus de place.'],
    ['⤢', 'Tout replier d\'un coup : Ctrl + Maj + F, ou double-clic sur le titre de la page.'],
    ['📸', 'Social Photo : le preset choisi reste affiché (« modifié » si tu retouches).'],
    ['✂', 'Social Photo : couper une photo en deux images qui se suivent (panorama), raccord invisible.'],
    ['💾', 'Social Photo : « Enregistrer pour plus tard » et un onglet « Posts enregistrés » (dans le Drive, pour tout le groupe).'] ] },
  { v: '0.9.66', titre: '', l: [
    ['✨', 'Nouveaux pictos maison (tampon, brodé) à la place des emojis, partout dans le logiciel.'],
    ['🎧', 'Notes et retours : si on change de morceau ou de version vite, le son qui joue est toujours celui affiché (plus de Glamorous Sky à la place d\'OPP).'] ] },
  { v: '0.9.65', titre: '', l: [
    ['✓', 'Notes et retours, Notes vidéos : une note « réglée » ne s\'écrase plus sur les autres.'],
    ['▶', 'Historique des notes : « Ouvrir » est juste sous le nom du morceau.'],
    ['🎵', 'Reels Audio : un clic sur la forme du son (même dans le passage) place la lecture là, et si ça joue, ça repart de là.'],
    ['🔁', 'Reels Audio : la boucle seulement quand on écoute DANS le passage choisi ; ailleurs, la lecture continue.'] ] },
  { v: '0.9.64', titre: '', l: [
    ['🎬', 'Notes vidéos : la vidéo prend toute la place, à sa forme (plus de grandes bandes noires), et les boutons sont plus petits.'],
    ['🎨', 'Notes vidéos : 6 couleurs pour dessiner, et ↶ (Ctrl + Z) pour enlever le dernier trait.'],
    ['⇥', 'Notes vidéos : I et O pour choisir un passage.'] ] },
  { v: '0.9.63', titre: '', l: [
    ['🎧', 'Notes et retours : le nom des versions A et B est de nouveau lisible (le volume prenait toute la place).'],
    ['🎧', 'Notes et retours : A = le dernier export (fiche ou dossier CL du Drive), B = celui d\'avant.'],
    ['🎵', 'Bibliothèque : boutons A / B aussi sur les exports du Drive.'],
    ['◢', 'Notes et retours et Reels Audio : le volume est un petit triangle, comme le lecteur du bas.'],
    ['⚖', 'Notes et retours : « Normaliser » met A et B au même volume, pour comparer le mix et pas le volume.'],
    ['🔁', 'Reels Vidéo : la lecture tourne en boucle entre le début et la fin choisis.'],
    ['🎧', 'Notes et retours : deux sous-onglets. « A/B » : le double lecteur, avec les notes en colonne à droite. « Notes » : toutes les notes de tous les morceaux, par version.'],
    ['🎬', 'Nouvel onglet Notes vidéos (Show) : des notes minutées sur une vidéo, avec un dessin sur l\'image, et un historique par morceau ou tournage.'] ] },
  { v: '0.9.62', titre: '', l: [
    ['🎧', 'Notes et retours : B = l\'avant-dernier export de la fiche, et un B choisi est gardé pour tout le groupe.'],
    ['🎧', 'Notes et retours : la barre d\'espace relance bien la lecture.'],
    ['🔊', 'Notes et retours : un volume pour A et un pour B. Reels Audio : un volume aussi.'],
    ['🔁', 'Notes et retours et Reels Audio : la zone choisie tourne en boucle.'],
    ['📝', 'Notes : tri « Par membre » d\'abord, dossiers repliés ; note « Tout le morceau » ; ✎ pour modifier sa note.'],
    ['⌁', 'Plugins manquants : une liste simple par membre, projet par projet.'],
    ['📸', 'Social Photo : double-clic sur un réglage = sa valeur par défaut.'],
    ['📜', 'Bouton de Miette : « Voir les updates des membres ». Accueil : la dernière action faite.'],
    ['💤', 'Un membre sans rien faire pendant 20 min passe hors ligne.'],
    ['🍞', 'Miette annonce les nouveaux retours dans #annonce-miette sur Discord.'],
    ['📁', 'Médias : tous les dossiers du Drive (Recording aussi) ; clic droit : Ouvrir dans le Drive, Envoyer vers.'],
    ['🎵', 'Reels Audio : après un export, « Créer ce reel dans Reels » pour un nouveau passage.'],
    ['★', 'Reels : un reel publié s\'allume, et sa fiche devient « Statistiques » (TikTok, Instagram).'],
    ['⚡', 'Les changements des autres arrivent plus vite (toutes les 15 s).'] ] },
  { v: '0.9.61', titre: '', l: [
    ['🎧', 'L\'onglet Écoute s\'appelle maintenant « Notes et retours ».'],
    ['🎧', 'Notes et retours : A = l\'export le plus récent, B = celui d\'avant (un nouvel export prend la place de A tout seul).'],
    ['🎧', 'Bibliothèque : boutons A / B sur les exports, pour choisir les versions par défaut dans Notes et retours.'],
    ['📝', 'Notes et retours : on note seulement A ; chaque note garde le nom des deux versions comparées.'],
    ['📂', 'Notes : trier dans le morceau, par date ou par membre, avec des dossiers qui se replient.'],
    ['⤢', 'Notes : une poignée pour agrandir les notes, et « Agrandir » pour leur laisser toute la place.'],
    ['📋', 'Notes : « Copier » met toutes les notes avec leurs timecodes dans le presse-papier.'],
    ['▾', 'Partout : clic sur le titre d\'un cadre pour le replier, et tire son bord du bas pour l\'agrandir.'],
    ['🍞', 'Le bouton de Miette en haut : Tout relire, Actualiser ce que les autres ont fait, et qui est en ligne.'],
    ['🎛', 'Ableton Live : des cartes au lieu des onglets, et « Plugins manquants » membre par membre.'],
    ['🔌', 'Plugins manquants : ce qu\'il te manque pour ouvrir les projets des autres, à envoyer dans la To-do.'],
    ['■', 'Bibliothèque : Arrêt, morceau précédent / suivant, et le volume à la molette sur le lecteur.'],
    ['♪', 'Médias : Tout / Images / Vidéos / Musiques, pour voir aussi les sons et les vidéos.'],
    ['🖨', 'Tournages : le PDF d\'un tournage entier, avec tous ses reels.'],
    ['📸', 'Social Photo : le téléphone a la bonne taille dès l\'ouverture, et une photo d\'exemple au lieu du texte.'],
    ['🍞', 'Miette AI : l\'onglet s\'ouvre sur Miette.'],
    ['🏠', 'Accueil : plus de photo du jour, plus de place pour le reste.'],
    ['🎵', 'Bibliothèque : « Notes du mix » devient un lien vers Notes et retours.'],
    ['✓', 'Le bouton ✓ d\'enregistrement aussi dans Lumières et Miette AI.'] ] },
  { v: '0.9.60', titre: '', l: [
    ['🎬', 'Reels : la fiche d\'un reel devient un formulaire simple (morceau, extrait, lieu, cadrage, équipement, outfit, notes).'],
    ['🎵', 'Reels : l\'extrait se tape en début / fin, il est gardé et revient dans le menu « Passage ».'],
    ['🚀', 'Reels : la sortie prévue peut être une date ou une période (« début novembre »).'],
    ['📋', 'Reels : « Envoyer dans Tournages » le range avec toutes ses infos, prêt à glisser dans la bonne journée.'],
    ['🖼', 'Médias : un titre trop long ne déborde plus en haut de la fenêtre.'] ] },
  { v: '0.9.59', titre: '', l: [
    ['🎬', 'Tournages : un tournage = une journée ; dedans, les reels qu\'on y tourne, qui se déplient (infos, moodboard, découpage, tenues).'],
    ['👕', 'Tournages : glisse une photo sur la tenue de Pierre ou de Yacine : elle est étiquetée toute seule (tenue, membre, morceau).'],
    ['👕', 'Tenues et matériel du tournage = pour tous ses reels ; dans un reel = rien que pour lui.'],
    ['📋', 'Le PLAN.xlsx crée le tournage et un reel par ligne.'],
    ['♪', 'Bibliothèque : la barre du haut se remplit à moitié pour une étape en cours, et le bout brille.'],
    ['⟳', 'Social Photo : une molette pour pencher la photo, et des quarts de tour.'],
    ['📱', 'Social Photo : en Story et en Portrait, le téléphone tient en entier dans la fenêtre.'],
    ['🏷', 'Médias : les étiquettes s\'affichent tout de suite (le Drive enregistre derrière, même s\'il est coupé un moment).'],
    ['✋', 'Médias : glisse un média sur un onglet du menu (Social Photo, Reels Vidéo, Tournages, Écoute, Reels, Bibliothèque), il s\'ouvre : lâche-la là où elle va.'],
    ['＋', 'Médias : « + Créer un dossier », et les questions s\'ouvrent dans le logiciel (plus de fenêtre Windows bizarre).'],
    ['📁', 'Médias : « Ajouter un dossier du Drive » montre un dossier qui existe déjà (Musiques, Exports…), pour tout le groupe.'],
    ['♪', 'Médias : les sons aussi (Drive et Discord), avec un bouton pour les écouter.'],
    ['✋', 'On peut aussi glisser un média dans Écoute, Reels Audio, Reels (affiche) et la Bibliothèque (photo ou export).'],
  ] },
  { v: '0.9.58', titre: '', l: [
    ['⟳', 'Social Photo : bouton « Tourner » (quart de tour).'],
    ['⚡', 'Miette répond plus vite : si Gemini est saturé, elle passe tout de suite par un autre modèle.'],
    ['🍞', 'Quand Miette réfléchit, un petit cercle tourne autour de son patch (en haut et sur ses boutons).'],
    ['🎬', 'Reels Audio : les passages déjà trouvés restent, une nouvelle recherche ne les efface plus.'],
    ['🎧', 'Écoute : un seul mix → la case B se grise et la forme du son prend toute la hauteur.'],
    ['📅', 'Calendrier : « Je ne suis pas là », et « Autres disponibilités ▸ » pour marquer Pierre, Baptiste ou tout le monde.'],
    ['🍞', 'Calendrier : Miette repère les absences dites sur Discord (pointillés) ; un clic droit pour valider.'],
    ['✓', 'Bibliothèque : petit ✓ dans Paroles, Infos et Notes (orange = pas encore enregistré, vert = enregistré).'],
    ['🏠', 'Accueil : à droite, une photo du jour (affiche ou presse) façon Polaroid et une phrase qui motive selon l\'avancement des releases.'],
    ['🏠', 'Accueil : la liste À faire se déroule jusqu\'en bas.'],
    ['🎬', 'Reels : les cartes sont en noir et blanc sur papier d\'affiche, en couleur au survol (la vidéo du reel se lance si elle existe).'],
    ['📜', 'Social Photo et Reels Vidéo : nouvel effet « Papier poster ».'],
    ['🍞', 'Miette AI : une aide pour parler à Miette sur Discord (réaction 🍞 : tape « bread » ; 🥖 « baguette » marche aussi).'],
    ['🍞', 'Tout ce que Miette ajoute est en vert transparent : vérifie, puis ✓ pour valider (To-do, Budget, Bibliothèque, Calendrier, Tournages).'],
    ['🍞', 'To-do list : « Dis-le à Miette » sous Ajouter, elle comprend qui fait quoi et pour quand.'],
    ['🍞', 'Budget : bouton « Chercher les dépenses », Miette relit Discord et propose les paiements.'],
    ['✦', 'Médias : nouvelle étiquette « Références / inspiration ».'],
    ['◉', 'Médias : étiquettes Yacine, Pierre et Baptiste (rubrique Membres).'],
    ['🍞', 'Reels : bouton « Chercher les reels », Miette crée une carte (en vert) pour chaque reel dont vous avez parlé sur Discord.'],
    ['🎬', 'Tournages : des journées de tournage (« Tournage · date ») ; glisse un tournage dedans, la journée va dans le Calendrier.'],
    ['🎬', 'Tournages : bouton « → Reels » pour créer la carte du reel avec les infos du tournage.'],
    ['🎬', 'Tournages : « ＋ Ajouter un média » à droite ; glisse l\'image sur un tournage (moodboard) ou sur une journée.'],
    ['🎬', 'Tournages : chaque journée a ses Assets, rangés en petits dossiers (Tenues, Moodboard, Audio…) ; ce que Médias connaît déjà arrive en vert.'],
    ['🎬', 'Tournages et Reels reliés : bouton « Tournage fini » (le reel passe à Tourné), et le titre, le morceau et l\'idée se suivent.'],
    ['♪', 'Bibliothèque : clic droit sur une étape d\'Avancement → « Mettre en cours » (la moitié de l\'étape).'],
    ['▶', 'Écoute, Reels Audio et Reels Vidéo : la lecture coupe la Bibliothèque et s\'affiche dans le lecteur du bas.'],
    ['🍞', 'Médias : « Étiqueter les photos » ne regarde que là où tu es (ce dossier, ou Discord).'],
    ['＋', 'Réglages › Drive : créer vos propres étiquettes pour Médias.'],
    ['▸', 'Menu : catégorie « Show » avec Lumières, et Répète et Concert (incoming).'],
  ] },
  { v: '0.9.57', titre: '', l: [
    ['⌂', 'Médias : bouton Maison, les étiquettes du bas filtrent le dossier ouvert.'],
    ['🔍', 'Médias : « Voir tout ▾ » montre une étiquette dans tout Médias.'],
    ['📅', 'Calendrier : dispo en vert, pas dispo en rouge, contour à la couleur de chacun.'],
    ['📅', 'Calendrier : enlever une dispo, et un événement sur toute une période.'],
    ['🎧', 'Écoute : un seul mix possible (B = Aucun).'],
    ['🇬🇧', 'Écoute : Miette traduit les notes en anglais pour l\'ingé son (le français reste).'],
    ['📚', 'Bibliothèque : fiche rangée en Fichiers, Orga, Retours (les notes du mix par version).'],
    ['🍞', 'Bibliothèque : bouton « Faire le point Discord » dans Notes du groupe.'],
    ['🎵', 'Reels Vidéo : la musique peut venir d\'un morceau de la Bibliothèque.'],
    ['🔧', 'Calendrier : « Planning de promo seulement » refiltre bien.'],
    ['☁', 'Bibliothèque : le Drive d\'abord ; « Scanner ce PC » passe dans les dossiers de ce PC.'],
    ['🔌', 'Ableton Live : les plugins manquants du projet, PC par PC, et « Envoyer dans les tâches ».'],
    ['📱', 'Réglages : le QR code de BEESKOT Studio Mobile (l\'appli arrive avec la V1).'],
  ] },
  { v: '0.9.56', titre: '', l: [
    ['🎧', 'Nouvel onglet Écoute : mix A/B, notes minutées pour tout le groupe.'],
    ['🔍', 'Social Photo et Reels Vidéo : zoom possible sous 0 %.'],
    ['📷', 'Reels Photo s\'appelle maintenant Social Photo, sous Ableton Live.'],
    ['🎞', 'Social Photo : 10 effets en plus (fuites de lumière, Polaroid, Super 8…) et leur intensité.'],
    ['⇅', 'Menu : Ableton Live en premier dans Assistant tools.'],
    ['🖼', 'Social Photo : cadres d\'époque (Polaroid, pellicule, diapo…) à la taille voulue.'],
    ['✨', 'Social Photo : menu Preset (couleur, effet, réglages et cadre d\'un coup), zoom avec les réglages.'],
    ['🍞', 'Miette a un nouveau patch brodé, aussi en photo sur Discord.'],
    ['🍞', 'Miette passe au vert olive : foncé en Rapide, clair en Intelligent.'],
    ['⏺', 'Bouton du haut : le losange DARI remplace le « ? ».'],
    ['‹', 'Menu de gauche repliable (languette au bord) : plus de place pour la page.'],
    ['📅', 'Calendrier : les dispos de chacun (clic droit, Maj pour une période).'],
    ['🍞', 'Discord : « Miette ? … » → elle répond sous le message.'],
    ['🍞', 'Discord : réaction 🍞 ou « Miette, … » → rangé dans le logiciel, ✅ sur Discord.'],
    ['🎤', 'Reels Audio : les paroles exactes du passage.'],
    ['💾', 'Ableton : sauvegarde automatique des projets dans le Drive.'],
    ['🧹', 'Médias : Miette fait le ménage (doublons, fichiers vides).'],
    ['🎬', 'Reels : Moodboard puis Médias, avec « ＋ Insérer » (fenêtre Médias).'],
    ['💡', 'Miette AI : idées de questions selon vos morceaux, tâches, tournages.'],
    ['🧠', 'Miette AI : Rapide, Normal ou Intelligent, à côté de « Demander ».'],
    ['🎉', 'Sorties : chaque PC fête un morceau qui sort.'],
    ['🔎', 'Médias : « Tout » enlève le filtre, les étiquettes s\'ouvrent en dessous.'],
    ['🏠', 'Accueil : « La semaine dernière, résumée par Miette ».'],
    ['🖱', 'Boutons grisés : plus de souris qui tourne, et on dit pourquoi.'],
  ] },
  { v: '0.9.55', titre: '', l: [
    ['🏷', 'Médias : une seule sorte d\'étiquettes (en couleur sur l\'image).'],
    ['🔎', 'Fenêtre Médias : « Filtrer », les choix juste en dessous.'],
    ['＋', 'Reels Vidéo : un seul bouton « Importer » (photos et vidéos).'],
    ['🎚', 'Reels Photo et Vidéo : contraste, lumière, saturation.'],
    ['🔧', 'Fenêtre Médias : réparée quand on l\'ouvre plusieurs fois.'],
    ['🛡', 'Drive : un nouveau PC ne peut plus écraser le travail du groupe.'],
  ] },
  { v: '0.9.54', titre: '', l: [
    ['🎛', 'Outils Reels et Ableton : seuls les exports sont partagés en direct.'],
    ['🖼', 'Reels Photo et Vidéo : on importe depuis une fenêtre Médias (étiquettes en haut).'],
    ['▾', 'Reels Photo et Vidéo : « De quoi parle… » en menu déroulant.'],
    ['🖼', 'Tournages, posters, photos des morceaux : choisis aussi dans Médias.'],
    ['🍞', 'Partout : la biscotte jaune montre où Miette peut aider.'],
    ['🍞', 'Tournages : Miette trouve les moodboards et les références (bouton biscotte « Trouver »).'],
    ['↰', 'Médias : bouton Retour plus visible.'],
    ['🔌', 'AI Miette coupée : toutes ses aides disparaissent.'],
    ['📋', 'Améliorer : les mots exacts sont gardés, bouton pour les copier.'],
  ] },
  { v: '0.9.53', titre: '', l: [
    ['🔍', 'Bouton rouge (?) : vérifier les mises à jour.'],
    ['📖', 'Tuto : pas à pas, questions fréquentes, recherche.'],
    ['🍞', 'Miette : répond aux questions sur le logiciel.'],
  ] },
  { v: '0.9.52', titre: '', l: [
    ['⚡', 'Démarrage : le logiciel s\'ouvre plus vite.'],
    ['🟢', 'Bandeau : ONLINE se met à jour quand on ouvre ou ferme le logiciel.'],
    ['☁', 'Photos : lues depuis le Drive, plus recopiées dans les fiches.'],
    ['🪶', 'Réglages : « Alléger les fiches » range les vieilles photos dans le Drive.'],
    ['🏷', 'Médias : barre des étiquettes fine, repliable avec ▾.'],
    ['📂', 'Médias : s\'ouvre toujours sur « Tous les dossiers ».'],
    ['🗂', 'Réglages : rangés en onglets.'],
    ['🎞', 'Reels Vidéo : photos et vidéos mélangées, une durée par fichier.'],
    ['✨', 'Reels Vidéo : animations, transitions et effets vintage.'],
    ['🎨', 'Reels Vidéo : cadrage et couleur comme dans Reels Photo.'],
    ['📼', 'Reels Photo : effets vintage (grain, poussière, VHS…).'],
    ['🟢', 'Bandeau : le nom du PC (Yacine, Studio…) au lieu de « Ce PC ».'],
    ['📅', 'Calendrier : les dates de Miette ne s\'effacent plus, et on voit ce qu\'elle a lu.'],
    ['🍞', 'Accueil : résumé de la semaine avec les mails et où on en est.'],
  ] },
  { v: '0.9.51', titre: '', l: [
    ['🎨', 'Bibliothèque : une couleur par étape.'],
    ['📖', 'Réglages : tuto de tout le logiciel.'],
    ['✨', 'Réglages : revoir les nouveautés.'],
    ['🎬', 'Reels : noms courts et étiquette du morceau sur les posters.'],
    ['🖼', 'Reels Vidéo : une vidéo avec des photos et une musique.'],
    ['🎵', 'Reels Vidéo : musique depuis ce PC.'],
    ['📸', 'Reels Photo : 9:16 par défaut.'],
    ['🍞', 'Médias : Discord ne se recharge plus tout seul.'],
    ['⚡', 'Partout : moins de processeur et de mémoire utilisés.'],
  ] },
  { v: '0.9.50', titre: '', l: [
    ['🔧', 'Tournages : problème graphique réglé.'],
    ['🍞', 'Bouton jaune : Miette met à jour les BPM.'],
    ['🍞', 'Bibliothèque : vérifier les infos avec Miette.'],
    ['👕', 'Tournages : tenues en photos.'],
    ['🖱', 'Médias : clic droit en cascade.'],
    ['🎨', 'Reels Photo : réglages plus clairs.'],
    ['🎬', 'Reels : image modifiable sur le poster.'],
    ['⏭', 'Mises à jour : toujours la dernière.'],
  ] },
];

// =====================================================================
// LE TUTO — tout le logiciel, onglet par onglet : à quoi ça sert, comment faire (pas à pas), bon à savoir.
// + une FAQ. Miette le lit aussi pour répondre aux questions sur le logiciel.
// À METTRE À JOUR à chaque push si une fonction apparaît, change ou disparaît.
//   o : nom de l'onglet · quoi : à quoi il sert · comment : [question, réponse pas à pas] · astuces : petites phrases
// =====================================================================
BK.TUTO = [
  { o: 'Pour commencer', ic: '👋', quoi: 'BEESKOT Studio rassemble tout le travail du groupe : morceaux, photos, reels, tournages, rendez-vous, tâches, budget. Tout est rangé dans le Google Drive BEESKOT, donc chaque membre voit la même chose sur son PC.',
    comment: [
      ['Relier un nouveau PC', 'Demande à Dari la « carte d\'accès » (un petit fichier, envoyé en message privé) → Réglages › Drive › Importer une carte d\'accès → choisis le fichier. C\'est fini : le Drive et Miette sont reliés.'],
      ['Dire qui utilise ce PC', 'Clique la case « PC : » en haut à droite (ou Réglages › Ce PC) → choisis Yacine, Pierre, Baptiste ou Studio. C\'est ce nom qui apparaît dans ONLINE et sur ce que tu fais.'],
      ['Mettre à jour le logiciel', 'Quand une version sort, une fenêtre s\'ouvre toute seule : « Installer maintenant ». Pour vérifier toi-même : bouton rouge (?) en haut → 🔍 Vérifier les mises à jour.'],
      ['Annuler une erreur', 'Ctrl + Z annule la dernière action. Pour revenir plus loin en arrière (des heures, des jours) : Réglages › Drive › ⏪ Time Machine.'] ],
    astuces: [
      'Un bouton vert olive avec le petit patch de Miette (ex. « Trouver », « Qui porte quoi ? »), partout dans le logiciel = Miette peut t\'aider ici. Son vert dit comment elle réfléchit : foncé = rapide, olive = normal, clair = intelligent.',
      'Interrupteur « AI Miette » en bas du menu : coupé, toutes les aides de Miette disparaissent (ce que vous avez déjà validé reste).',
      'Bouton rouge au losange DARI : version, mises à jour, nouveautés, relancer, fermer.',
      'ONLINE (en haut) : qui est connecté. EN CE MOMENT (en bas de chaque page) : ce que font les autres.',
      'Ce que tu fais arrive sur les autres PC en moins d\'une minute. Pour aller plus vite : clic sur le patch de Miette en haut → 🔄 Actualiser.',
      'Clic sur le patch de Miette en haut : 📖 Tout relire, 🔄 Actualiser, 📜 Voir les updates des membres (« 10h25 · Pierre a ajouté des notes dans Notes et retours »), et qui est en ligne. Un membre qui ne fait rien pendant 20 min passe hors ligne.',
      'Chaque cadre avec un titre se replie d\'un clic sur ce titre (▾ / ▸). Tire son bord du bas pour l\'agrandir ; double-clic sur ce bord = taille normale. C\'est gardé sur ton PC.',
      'Chaque titre du menu de gauche (Audiovisuel, Organisation…) se replie d\'un clic.',
      'La petite languette ‹ au bord du menu le replie : il ne reste que les traits de couleur, la page prend plus de place. La languette devient jaune : clique dessus pour redéplier. Passe la souris sur un trait pour voir le nom de l\'onglet.',
      'Une languette sur chaque bord replie ce qui est juste à côté : en haut le bandeau, à gauche le menu, à droite la colonne de droite, en bas la barre du bas. Repliée, elle devient jaune : clique pour redéplier. C\'est gardé sur ton PC.',
      'Tout replier ou tout déplier d\'un coup : Ctrl + Maj + F, ou double-clic sur le titre de la page.' ] },
  { o: 'Accueil', ic: '🏠', quoi: 'Le résumé du moment : la dernière action faite par un membre, ce qui s\'est passé cette semaine (Discord et mails), le prochain rendez-vous, la prochaine sortie et ce qu\'il reste à faire.',
    comment: [
      ['Mettre le résumé de la semaine à jour', 'Clique ↻ dans la case « Cette semaine », ou la biscotte jaune. Miette relit les messages et les mails des 7 derniers jours.'],
      ['Cocher une tâche faite', 'Dans « À faire », coche la case : elle passe dans « Déjà fait » de la To-do list.'],
      ['Garder la place pour l\'essentiel', 'Clic sur le titre d\'un cadre pour le replier.'] ],
    astuces: [
      '« La semaine dernière, résumée par Miette » : ce qu\'on s\'est dit, où on en est, ce qui ressort à faire.',
      'Prochaine release : les 2 prochains morceaux qui sortent, avec leur avancement.' ] },
  { o: 'Miette AI', ic: '🍞', quoi: 'Miette est l\'assistante du groupe. Elle lit Discord (et les mails recopiés par le bot), répond aux questions et propose des tâches, des dates et des dépenses.',
    comment: [
      ['Ce qui est en vert', 'Tout ce que Miette ajoute toute seule (tâches, dépenses, BPM, notes, rendez-vous, références) est en vert transparent : elle prépare, vous validez avec ✓.'],
      ['Pointer un message à Miette sur Discord', 'Réaction « pain » 🍞 sous le message : « Ajouter une réaction » → tape bread (Discord cherche en anglais). La baguette 🥖 (baguette) marche aussi. Ou commence ton message par « Miette, … ». Elle met ✅ quand c\'est rangé.'],
      ['Choisir si Miette va vite ou réfléchit', 'À côté de « Demander » : ⚡ Rapide (quelques secondes), Normal (conseillé) ou 🧠 Intelligent (plus fin, plus lent). C\'est le même réglage pour tout le groupe.'],
      ['Trouver une bonne question', '💡 Idées de questions ▾ : un menu qui se déroule (Le groupe, Les morceaux, Les tâches, Les tournages, Les rendez-vous). Les questions changent avec ce que vous avez : « Mother · reste avant la sortie ? », « Appeler la salle · Pierre »… Un clic la met dans la case, tu peux la modifier, puis Demander.'],
      ['Poser une question', 'Écris ta question (« quand est le tournage de Mother ? », « comment on exporte un reel ? ») → Demander. Miette répond avec les messages Discord et ce qu\'elle sait du logiciel.'],
      ['Valider ce que Miette a repéré', 'Dans « À valider » : ✓ pour accepter (ça va dans la To-do, le Calendrier ou le Budget), ✕ pour refuser.'],
      ['Signaler un problème ou une idée', 'Choisis « 🔧 Améliorer BEESKOT Studio » → écris ou 🎤 dicte ce qui ne va pas → Ranger en note. Tes mots exacts sont gardés dans le Drive tout de suite (même sans AI). Dari récupère tout avec 📋 Copier les mots exacts.'],
      ['Envoyer une info de Discord dans le logiciel', 'Sur Discord, mets la réaction 🍞 sous un message (même celui de quelqu\'un d\'autre, ou un mail recopié), ou écris un message qui commence par « Miette, … » (ex. « Miette, tournage de Mother le 12 novembre au studio »). Dès qu\'un PC a BEESKOT Studio ouvert, Miette range l\'info au bon endroit (Calendrier, To-do, fiche du morceau, Références, Budget) et met ✅ sous le message. ❓ = elle n\'a rien trouvé à ranger.'],
      ['Choisir les salons Discord à lire', 'Réglages › Miette & Discord → coche les salons (pense au salon des mails).'] ],
    astuces: [
      '« 👁 Ce que Miette a lu » : la liste des salons et des mails qu\'elle a vraiment lus.',
      'Miette ne crée jamais rien toute seule : elle propose, vous acceptez.',
      'Il faut la clé Gemini (gratuite) et l\'interrupteur « AI Miette activée » allumé en bas du menu.' ] },
  { o: 'Bibliothèque', ic: '🎵', quoi: 'Une fiche par morceau : ses exports audio, ses projets Ableton, ses paroles, sa photo, son tempo et son avancement (maquette → sortie).',
    comment: [
      ['Projets perso dans À ranger', '« ✕ Pas BEESKOT » les retire de la liste sur ce PC (le fichier n\'est pas touché). « ↺ Les remettre » en bas pour annuler.'],
      ['Une étape en cours', 'Avancement : clic droit sur une étape → « Mettre en cours » (la barre avance de la moitié de l\'étape) ou « Retirer en cours ».'],
      ['S\'y retrouver dans une fiche', 'Avancement tout en haut. Puis 3 ensembles : FICHIERS (Exports, Projets Ableton), ORGA (Paroles, Infos, Étiquettes, Notes du groupe), RETOURS (Notes du mix : un lien qui ouvre ce morceau dans Notes et retours).'],
      ['Faire le point Discord sur un morceau', 'Orga › Notes du groupe → bouton biscotte « Faire le point Discord » : Miette relit tout ce que le groupe a dit sur ce morceau et résume où il en est.'],
      ['Créer une fiche', '« + Créer la fiche » à droite. Les fichiers du Drive se relient tout seuls (↻ Relire le Drive en bas pour les voir tout de suite) ; « À ranger » propose ce qui n\'est pas encore relié. Les dossiers de ce PC (Scanner ce PC) ne servent que pour ce qui n\'est pas encore dans le Drive.'],
      ['Choisir le bon export d\'un morceau', 'Ouvre la fiche → clique ☆ à côté de l\'export : il devient ★. C\'est lui qu\'utilisent Slice et les autres onglets.'],
      ['Changer l\'avancement', 'Ouvre la fiche → clique l\'étape (maquette, enregistrement, mixage, master, sortie, promo).'],
      ['Changer la photo', 'Clique la photo de la fiche → la fenêtre Médias s\'ouvre sur les photos du morceau → double-clic sur la photo. Elle reste dans le Drive : la fiche garde juste son adresse.'],
      ['Mettre le bon BPM', 'Écris-le dans la fiche : ce que vous écrivez passe avant tout. Sinon : 🎛 Ableton (le tempo du projet), ou le bouton biscotte « Vérifier les infos des morceaux » (ce qui a été dit sur Discord).'],
      ['Être sûr que c\'est enregistré', 'Dans Paroles, Infos et Notes du groupe : le petit ✓ devient orange dès que tu écris (clique dessus pour enregistrer), et vert une fois que c\'est sauvé. Ça s\'enregistre aussi tout seul quand tu cliques ailleurs.'],
      ['Copier les paroles pour le distributeur', 'Ouvre la fiche → Paroles → Copier pour le distributeur.'],
      ['Écouter les morceaux', '▶ dans la fiche : l\'export ★. ■ = Arrêt (on revient au début). ⏮ / ⏭ = le morceau d\'avant / d\'après dans la liste (⏮ revient d\'abord au début s\'il joue depuis plus de 3 s). Les mêmes boutons sont dans le lecteur en bas. Molette sur le lecteur = volume.'] ],
    astuces: [
      'Next release, Work in progress, Sortis : glisse une fiche pour changer son statut ou son ordre. Quand un morceau passe en Sorti, tous les PC le fêtent 🎉.',
      'Orga › Étiquettes : tout ce qui concerne le morceau (audio, projets, photos), rangé par type.',
      'Une couleur par étape : maquette rouge, enregistrement orange, mixage jaune, master bleu-vert, sortie bleu, promo vert.' ] },
  { o: 'Médias', ic: '🖼', quoi: 'Toutes les photos, vidéos et musiques du groupe : les dossiers du Drive, plus celles postées sur Discord. Partout dans le logiciel, on importe une photo ou une vidéo depuis une fenêtre Médias. On les range avec des étiquettes (un morceau, un tournage, Instagram…), sans jamais déplacer les fichiers.',
    comment: [
      ['Envoyer un fichier ailleurs', 'Clic droit sur le fichier → ☁ Ouvrir dans le Drive, ou ↗ Envoyer vers ▸ Notes et retours, Slice, Social Photo, Reels Vidéo, Tournages, Reels, Bibliothèque (selon le type de fichier).'],
      ['Voir seulement les musiques (ou les vidéos)', 'En haut : Tout / Images / Vidéos / Musiques. Dans un dossier, ça trie ce dossier ; tout en haut (« Tous les dossiers »), ça cherche dans tout Médias (Musiques : aussi les sons postés sur Discord). ▶ sur un son pour l\'écouter.'],
      ['Envoyer un média vers un autre outil', 'Attrape la photo (ou plusieurs), garde-la une demi-seconde sur l\'onglet voulu dans le menu (Social Photo, Reels Vidéo, Tournages) : il s\'ouvre. Lâche-la là où elle va. Les onglets grisés ne prennent pas de média.'],
      ['Créer une étiquette', 'Réglages › Drive › « Étiquettes des Médias » : écris le nom, choisis la rubrique, « + Créer l\'étiquette ». Elle apparaît pour tout le groupe.'],
      ['Étiqueter des photos', 'Choisis les photos (clic, Ctrl+clic pour en ajouter, Maj+clic pour une suite) → clic droit → Morceaux ▸ / Tournage ▸ / Réseaux ▸ → l\'étiquette. Ou glisse-les sur une étiquette dans la barre du bas.'],
      ['Filtrer le dossier ouvert', 'Barre du bas « Filtrer » : clic sur Morceaux = tout ce qui a une étiquette de morceau dans ce dossier ; clic sur Moon Blue = seulement Moon Blue. Pareil pour Tournage (tenues, moodboard…), Lumière (light show, scénographie, live), Réseaux. Re-clic sur ce qui est allumé = on enlève le filtre. Tout en haut (« Tous les dossiers »), le filtre cherche dans tout Médias.'],
      ['Retrouver les photos d\'un morceau partout', '« Voir tout ▾ » en haut → Morceaux ▸ Moon Blue : tout ce qui est étiqueté Moon Blue dans TOUT Médias, quel que soit le dossier. « — Rien » pour revenir au dossier.'],
      ['Ajouter des photos de ce PC', 'Ouvre le dossier du Drive voulu → glisse les fichiers sur la page, ou « + Choisir des fichiers ». Ils partent dans ce dossier du Drive.'],
      ['Faire le ménage du Drive', 'Bouton biscotte « Faire le ménage » (à droite) : Miette cherche les fichiers en double (même nom, même taille) et les fichiers vides. Tu coches ce qui part : ça va dans la corbeille de BEESKOT Studio, rien n\'est effacé.'],
      ['Laisser Miette étiqueter', 'Bouton biscotte « Étiqueter les photos » (à droite) : elle regarde les photos sans étiquette et propose où les ranger.'] ],
    astuces: [
      'Médias s\'ouvre toujours sur « Tous les dossiers ». ⌂ = tout en haut d\'un coup, ↰ Retour = le dossier d\'avant.',
      'Avec des photos choisies, un clic sur une étiquette du bas les étiquette (au lieu de filtrer). Glisser des photos sur une étiquette marche toujours.',
      'Discord (pas sur le Drive) : chargé une fois, puis ↻ Actualiser Discord pour les nouvelles images.',
      '− + : taille des vignettes. 🙈 : voir les fichiers masqués. ▾ : replier la barre des étiquettes.' ] },
  { o: 'Reels', ic: '🎬', quoi: 'Le suivi de chaque reel : un poster par reel, et une fiche simple (morceau, extrait, lieu, cadrage, équipement, outfit, notes, sortie) qu\'on envoie dans Tournages.',
    comment: [
      ['Retrouver les reels dont on a parlé', 'Bouton « Chercher les reels » : Miette relit Discord et crée une carte verte par reel. ✓ sur la carte pour la valider.'],
      ['Voir un reel en couleur', 'Les cartes sont en noir et blanc : passe la souris dessus pour la couleur. Si le reel a une vidéo étiquetée, elle se lance (sans le son).'],
      ['Créer un reel', 'À droite, « Nouveau reel » : choisis le morceau → + Créer le reel. Un poster apparaît.'],
      ['Remplir un reel', 'Clique le poster : la fiche s\'ouvre dessous. Choisis le morceau (ou « Autre… »), puis remplis lieu, cadrage, équipement, outfit et notes. Tout s\'enregistre seul.'],
      ['Choisir l\'extrait audio', 'Tape le Début et la Fin (ex. 0:08.0 et 0:30.0) puis Entrée : l\'extrait est gardé pour ce morceau et revient dans le menu « Passage ». ▶ pour l\'écouter, « → Slice » pour en faire l\'export.'],
      ['Envoyer dans Tournages', 'Bouton « Envoyer dans Tournages » : le reel arrive dans Tournages (Reels sans tournage) avec toutes ses infos. Glisse-le ensuite dans la bonne journée. Ce que tu changes ensuite dans la fiche suit dans Tournages.'],
      ['Changer l\'image du poster', '🖼 sur le poster → la fenêtre Médias s\'ouvre sur le morceau → choisis l\'image. ↺ revient à l\'image automatique.'],
      ['Prévoir la sortie', 'Sortie prévue : tape une période (« début novembre ») ou clique 📅 pour une date. Une date va toute seule dans le Calendrier.'],
      ['Supprimer un reel', 'Clic droit sur sa carte → « Supprimer le reel » → Oui. (Ou : ouvre la fiche, puis ✕ en haut à droite.) Rien n\'est perdu : Ctrl+Z le ramène, et sa vidéo finie reste dans le Drive.'],
      ['Aller plus vite : le clic droit', 'Clic droit sur une carte : ouvrir la fiche, lire la vidéo finie (ou l\'ajouter), l\'ouvrir dans le Drive, la délier, changer l\'image, supprimer le reel. Sur une vidéo en attente (pointillés) : lire, relier à un reel, retirer.'],
      ['Changer l\'ordre des cartes', 'Sur PC : attrape une carte et glisse-la sur une autre. Un trait montre où elle va se poser (avant ou après). L\'ordre est enregistré pour tout le groupe ; un nouveau reel arrive en premier.'],
      ['Ajouter un reel fini', 'Bouton « Edited » → « + Reel fini » : la fenêtre Médias s\'ouvre. Choisis la vidéo dans le Drive, ou « Ce PC… » (elle est alors envoyée dans le dossier REELS du Drive). Puis « C\'est quel reel ? » : clique le reel (ou « + Nouveau reel », ou « Plus tard »). Le reel passe de « En cours » à « Edited », et « Monté » se coche.'],
      ['Ajouter la vidéo depuis la fiche', 'Ouvre le reel → en bas, « Vidéo finie » → « + Vidéo finie ». « Délier » la détache : le reel revient dans En cours, la vidéo reste dans Edited (à relier).'],
      ['Regarder un reel fini', 'Dans « Edited », clique la carte : la vidéo se charge puis joue en plein écran. ← → pour le reel d\'à côté, Espace pour la pause, Échap pour fermer. 📄 sur la carte ouvre la fiche. Fichier lourd ou qui ne joue pas : ↗ l\'ouvre dans le Drive (lecteur de Google).'],
      ['Relier une vidéo en attente', 'Une carte en pointillés dans « Edited » = une vidéo pas encore reliée. « Relier à un reel » → choisis le reel. ✕ la retire de Edited (elle reste dans le Drive).'] ],
    astuces: [ 'Chaque étape cochée (Idée, Audio, Tourné, Monté, Publié) va dans la To-do de la personne.', 'Edited lit les vidéos en H.264 (.mp4 ou .mov). Une vidéo lourde met quelques secondes à se charger (une barre montre l\'avancement).', 'Un reel « Publié » s\'allume, et sa fiche devient « Statistiques » : colle le lien TikTok et le lien Instagram, puis « ↻ Actualiser les stats » (vues, j\'aime, commentaires, partages ; les commentaires écrits d\'Instagram). Il faut d\'abord relier TikTok et Instagram (⚙ Relier) avec les applis validées chez Meta et TikTok.' ] },
  { o: 'Calendrier', ic: '📅', quoi: 'Les rendez-vous du groupe (tournages, shootings, enregistrements, sorties…), les tâches avec une date, et les dates que Miette a repérées sur Discord et dans les mails.',
    comment: [
      ['Ajouter un rendez-vous', 'Clique le jour → remplis type, titre, heure, lieu → + Ajouter. « Ajouter à Google Agenda ↗ » le met aussi dans Google.'],
      ['Ajouter un événement sur plusieurs jours', 'Clic sur le 1er jour, Maj + clic sur le dernier → clic droit → ＋ Ajouter un événement sur cette période → remplis à droite → + Ajouter. Il s\'étale sur tous les jours (↔). Tu peux aussi remplir « Jusqu\'au » à la main.'],
      ['Garder une date repérée par Miette', 'Dans « Repéré par Miette » : ✎ remplit le formulaire → vérifie → + Ajouter. ✕ l\'ignore pour de bon.'],
      ['Dire quand je suis dispo', 'Clic sur un jour (Maj + clic sur un autre jour = toute la période) → clic droit → Je suis dispo, ou Pas dispo. L\'initiale de chacun s\'affiche sur le jour : pastille verte = dispo, rouge = pas dispo, et le contour a la couleur de la personne (voir la légende sous le calendrier). Le jour devient vert quand tout le monde est dispo.'],
      ['Marquer quelqu\'un d\'autre', 'Clic droit sur les jours → « Autres disponibilités ▸ » → Dispo ou Pas dispo → Pierre, Baptiste ou Tout le monde.'],
      ['Les absences repérées par Miette', 'Quand quelqu\'un dit sur Discord qu\'il n\'est pas là, Miette met une pastille en pointillés sur ces jours. Clic droit → « ✓ Valider » pour la confirmer.'],
      ['Enlever une dispo', 'Choisis le ou les jours → clic droit → « Enlever ma dispo » (ou celle de quelqu\'un d\'autre, si besoin).'],
      ['Comprendre pourquoi une date manque', 'Regarde la ligne « 🍞 Dernière lecture » : combien de messages et de mails Miette a lus, combien de dates elle a trouvées. 0 mail = le salon des mails n\'est pas coché dans Réglages.'] ],
    astuces: [ 'Pointillés = date possible (pas encore décidée). Trait plein = décidé.', 'Bouton biscotte « Trouver les dates » (en haut) : relit Discord et les mails tout de suite, sans attendre la biscotte.' ] },
  { o: 'To-do list', ic: '✅', quoi: 'Qui fait quoi : un panier par membre, plus « BEESKOT » (tout le groupe) et « Déjà fait ».',
    comment: [
      ['Demander à Miette', 'Écris dans « Dis-le à Miette » (ex. « Pierre réserve le studio avant vendredi ») puis « Miette l\'ajoute ». Ses tâches sont en vert : ✓ pour valider.'],
      ['Ajouter une tâche', 'Écris-la en haut (morceau et date si besoin) → + Ajouter ou Entrée. Elle arrive dans « Tâches en vrac ». Avec une date, elle apparaît aussi dans le Calendrier.'],
      ['Donner une tâche à quelqu\'un', 'Attrape la tâche et lâche-la dans son panier.'],
      ['Une tâche pour plusieurs personnes', 'Clique 👥 sur la tâche et coche les noms : elle apparaît dans le panier de chacun (« avec … » en dessous). Ou Ctrl + glisser la tâche vers un autre panier. Cochée par l\'un = faite pour tous.'],
      ['Marquer comme fait', 'Glisse-la dans « Déjà fait », ou coche-la dans l\'Accueil.'] ],
    astuces: [ 'Miette propose : les tâches repérées sur Discord et dans les mails, à accepter ou non.' ] },
  { o: 'Budget', ic: '💰', quoi: 'Les dépenses du groupe, qui a payé, et les remboursements entre vous.',
    comment: [
      ['Trouver les dépenses avec Miette', 'Bouton « Chercher les dépenses » à côté du mois : Miette relit Discord des 2 derniers mois et propose les paiements en vert. ✓ pour les ajouter.'],
      ['Noter une dépense', 'Titre, montant, qui a payé, pour qui → + Ajouter la dépense.'],
      ['Dire que j\'ai remboursé ma part', 'Sur la dépense : ↩ Ma part. (Ça utilise le nom de ce PC : règle-le en haut à droite.)'],
      ['Ajouter un abonnement', '↻ Chaque mois ou ↻ Chaque année : il revient tout seul. « Arrêter » pour le stopper.'],
      ['Voir qui doit rembourser qui', 'Encadré « Remboursements » : qui fait un virement à qui. ✓ Virement fait quand c\'est payé.'] ],
    astuces: [ 'Les petites sommes (moins de 0,50 $) sont ignorées.' ] },
  { o: 'Notes et retours', ic: '🎧', quoi: 'Comparer deux versions d\'un mix (A en bleu, B en rouge) au même endroit, et laisser des notes minutées sur A, que tout le groupe voit.',
    comment: [
      ['Écouter un seul mix', 'Choisis le morceau et la version A, et mets B sur « — Aucun ». Tu écoutes et tu laisses tes notes, sans comparaison.'],
      ['Les deux sous-onglets', '« A/B » : choisis le morceau, écoute A et B, et écris tes notes dans la colonne de droite (tire la poignée pour l\'élargir). « Notes » : toutes les notes de tous les morceaux ; à gauche le morceau, en haut la version (ou toutes).'],
      ['Comparer deux mix', 'Choisis le morceau : A = l\'export le plus récent de la fiche, B = celui d\'avant. ▶ (ou Espace) → Tab (ou les boutons A / B) pour passer de l\'une à l\'autre au même endroit. Si tu changes B, il est gardé pour tout le groupe, jusqu\'au prochain nouvel export.'],
      ['Régler le volume', 'Le petit triangle à côté de A et de B : clique ou glisse dedans, ou molette dessus (double-clic = normal). « Normaliser » (à côté de Recaler B) : le plus fort des deux est baissé au niveau de l\'autre ; re-clic = volumes normaux.'],
      ['Écouter un passage en boucle', 'Cliquer-glisser sur la forme du son : la zone choisie tourne en boucle. Un simple clic ailleurs enlève la zone.'],
      ['Choisir les versions par défaut', 'Bibliothèque › fiche du morceau › Exports : boutons A et B sur la ligne d\'un export. Re-clic = automatique.'],
      ['Les deux versions ne commencent pas pareil', '« Caler tout seul » cherche le décalage. Sinon, glisse la souris sur la case « Recaler B » (en secondes).'],
      ['Laisser une note', 'Clique sur la forme du son à l\'endroit voulu (ou cliquer-glisser pour un passage) → écris ta note → Entrée. « Tout le morceau » : une note générale, sans timecode (pas de trait sur la forme du son). La note va toujours sur A et garde le nom de A et de B.'],
      ['Modifier ma note', '✎ à côté de ta note → change le texte → Entrée. Échap pour annuler.'],
      ['Trier les notes', '« Par membre » (le tri de départ) : un dossier par personne, replié ; clique-le pour l\'ouvrir. « Dans le morceau » : dans l\'ordre des timecodes. « Par date » : un dossier par jour, les plus anciennes en haut.'],
      ['Prévenir le groupe', 'Rien à faire : 10 minutes après ta dernière note, Miette poste dans #annonce-miette sur Discord « Yacine a fait des retours sur… ».'],
      ['Voir les notes en grand', 'Tire la poignée entre le lecteur et les notes (double-clic = taille normale). « ⤢ Agrandir » : les notes prennent toute la place, ▶ et A / B restent en haut. « ⤡ Réduire » pour revenir.'],
      ['Répondre ou dire que c\'est réglé', '💬 pour répondre sous une note, ○ / ✓ réglé quand c\'est fait.'],
      ['Traduire pour un ingé son anglais', 'Bouton biscotte « Traduire en anglais » : Miette traduit les notes (et les réponses) en langage de studio. Le français reste, l\'anglais s\'affiche dessous.'],
      ['Copier les notes', '📋 Copier : toutes les notes affichées, avec leurs timecodes, dans l\'ordre du tri choisi, vont dans le presse-papier (✓ devant celles qui sont réglées). Colle-les dans un mail, sur Discord ou sur Fiverr. Si tout est traduit, c\'est l\'anglais qui est copié.'],
      ['Garder la meilleure version', '★ à côté de A ou B : elle devient l\'export principal du morceau (Bibliothèque, Reels…).'],
      ['Réagir à une note', '👍 (j\'aime) ou ✕ (pas d\'accord) sous la note ; re-clic pour enlever. Les petits ronds disent qui a réagi.'],
      ['Marquer une note d\'une couleur', 'Clic droit sur la note → choisis une couleur (✕ pour l\'enlever). La couleur se voit pour tout le groupe et pour l\'invité.'],
      ['Faire écouter à quelqu\'un de l\'extérieur', 'Sous-onglet « Externe » → Pour qui, le droit, un ou plusieurs morceaux (une version qui est dans le Drive, ＋ Ajouter) → 🔗 Créer le lien. Rien n\'est fabriqué : le fichier du Drive devient lisible avec le lien, et le lien est copié : envoie-le en message privé. « Où ? » : ajouter un morceau à un lien qui existe déjà (ex. le même lien avec un morceau et une vidéo). L\'invité écrit son prénom et laisse des notes, qui arrivent ici marquées « Externe · prénom ».'],
      ['Proposer un A/B', 'Mets 2 morceaux (ou 2 vidéos) dans le lien, puis coche « Proposer en A/B ». L\'invité a deux gros boutons A et B, change de version sans perdre sa place, et ses notes arrivent marquées (A) ou (B). Si ça bloque, une fenêtre explique quoi remplir et la case brille en rouge.'],
      ['Les trois droits d\'un lien', 'Voir + écrire : l\'invité voit les notes laissées via son lien et vos réponses. Écrire seulement : il ne voit que les siennes. Lire seulement : il écoute et lit, sans écrire. On change le droit à tout moment sur la carte du lien.'],
      ['Couper un lien ou cacher une note', 'Carte du lien → ✕ Couper (il ne marche plus tout de suite, ↻ Réactiver pour le rallumer). 🗑 Supprimer : le lien disparaît de la liste (corbeille du Drive), les notes reçues restent. Sur une note externe → « Cacher » : l\'invité ne la voit plus, vous la voyez encore en grisé. Rien n\'est jamais effacé.'],
      ['La page web des invités (une fois)', 'Elle tourne chez Google, gratuitement, avec le Gmail BEESKOT. Mode d\'emploi pas à pas : dossier partage-externe du dépôt, fichier LISEZ-MOI. Le lien envoyé à l\'invité est court : il passe par la petite page du dossier porte (hébergée gratuitement chez Cloudflare) qui renvoie vers la page Google. Ensuite, colle son adresse dans Externe › La page web, et la clé gratuite Google dans Externe › Clé gratuite (étape 7 du LISEZ-MOI), et c\'est bon pour tous les PC.'] ],
    astuces: [ 'Espace = lecture / pause. Un clic sur le timecode d\'une note = l\'écouter à cet endroit.', 'Les notes des invités ont un trait cuivré et sont rangées dans un dossier « Externe : notes de … ». Elles n\'ont jamais accès aux notes du groupe.', 'Toutes les notes se retrouvent aussi dans la Bibliothèque : fiche du morceau › Retours › Notes du mix, rangées par version.', 'Couleurs : Yacine jaune, Pierre vert, Baptiste violet (le nom vient de la case « PC : » en haut).' ] },
  { o: 'Notes vidéos', ic: '🎬', quoi: 'Comme Notes et retours, mais pour une vidéo (clip, reel, live) : la vidéo à gauche, les retours à droite, comme Frame.io. On peut dessiner sur l\'image pour montrer de quoi on parle.',
    comment: [
      ['Ouvrir une vidéo', '« 🎬 Choisir dans Médias… » (Drive, Discord) ou « 💻 Ce PC… », ou glisse-la sur la page. Dans Médias : clic droit sur une vidéo › Envoyer vers › Notes vidéos. Puis « Relié à » : le morceau ou le tournage.'],
      ['Laisser une note', 'Clique sur la ligne sous la vidéo pour aller à un moment (ou cliquer-glisser, ou les touches I et O, pour un passage qui tourne en boucle) → écris ta note → Entrée. « Toute la vidéo » : une note générale.'],
      ['Dessiner sur l\'image', '✏ Dessiner : la vidéo se met en pause, choisis une couleur (6 pastilles), dessine sur l\'image, puis écris ta note : le dessin part avec elle. ↶ (ou Ctrl + Z) enlève le dernier trait, ⌫ efface tout. Un clic sur une note avec ✏ : la vidéo s\'arrête sur cette image, avec le dessin.'],
      ['Répondre, régler, modifier', '💬 répondre, ○ / ✓ réglé, ✎ modifier ta note, ✕ la retirer. 📋 Copier : toutes les notes avec leurs timecodes.'],
      ['Retrouver toutes les notes', 'Sous-onglet « Historique de notes » : à gauche les morceaux et tournages, à droite leurs notes, triées par vidéo (menu en haut). « ▶ Ouvrir la vidéo » (sous le nom du morceau) pour la revoir.'],
      ['Faire regarder à quelqu\'un de l\'extérieur', 'Sous-onglet « Externe » → Pour qui, le droit → 🎥 Choisir dans Médias (une vidéo du Drive), relié à un morceau ou un tournage → 🔗 Créer le lien. L\'invité regarde, dessine sur l\'image et laisse ses notes : elles arrivent ici, marquées « Externe · prénom ». Mêmes boutons que dans Notes et retours (droits, ✕ Couper, Cacher).'],
      ['Réagir ou marquer une note', '👍 / ✕ sous la note ; clic droit = une couleur pour la marquer.'] ],
    astuces: [ 'Espace = lecture / pause. La vidéo tourne en boucle.', 'Miette annonce les nouveaux retours vidéo dans #annonce-miette sur Discord.', 'Une vidéo de ce PC : les autres voient les notes, mais pour la regarder il faut qu\'ils aient le fichier (mieux : passer par Médias / Drive).' ] },
  { o: 'Tournages', ic: '🎥', quoi: 'Une fiche par tournage ou shooting : l\'idée, le moodboard, des références, le découpage plan par plan, les tenues, le matériel. On l\'imprime en PDF pour l\'équipe.',
    comment: [
      ['Faire une image du reel', '🖼 → Pain Ture (en bas) : choisis « Tout le reel » ou un plan. Pain Ture s\'ouvre déjà rempli avec le lieu, l\'ambiance, le plan, les membres et leurs tenues : relis, puis ✨ Générer.'],
      ['Storyline - Mood (le grand board)', 'Sous-onglet en haut. Choisis la chanson (ou Général), puis « ＋ Ajouter » : média, lien externe, texte, rond, rectangle ou flèche. Clic droit sur le fond = ajouter à cet endroit. Glisse les éléments où tu veux ; coin orange = agrandir ; double-clic = écrire. Clique un élément : la barre au-dessus change la couleur, la taille du texte, le gras, plein / contour, l\'épaisseur des flèches ; ⇡ met devant, ⧉ duplique, ✕ retire. Glisse le fond pour te déplacer, molette pour zoomer, « Tout voir » pour tout recadrer. Mets plusieurs éléments dans un rond ou un rectangle : ils bougent avec lui. Tu peux aussi glisser des fichiers du PC sur le board. Tout le groupe voit le même board.'],
      ['Écouter la chanson et poser des marqueurs', 'Sur le board d\'une chanson, la ligne « Son » : choisis la version, ▶ pour écouter (Espace aussi). Au bon moment, 📍 Marquer (ou touche M) : un marqueur avec le temps arrive sur le board, écris son nom puis Entrée. Clique le ▶ du marqueur (ou son trait rouge sur la barre du son) pour réécouter à partir de là. Relie-le à une image avec une flèche.'],
      ['Un tournage, ses reels', 'Un tournage = une journée (date, heure, lieu : il va dans le Calendrier). Clique son affiche : tu vois ses reels. Chaque reel se déplie (infos, moodboard, découpage, tenues, matériel). Glisse un reel sur l\'affiche d\'un tournage pour l\'y mettre.'],
      ['Préparer l\'itinéraire de la journée', 'Découpage : écris le « Lieu » (une adresse) de chaque plan. Dans le tournage, bloc « Itinéraire du jour » : un départ si tu veux, puis « Calculer l\'itinéraire ». Il range les lieux dans l\'ordre le plus court (distances à vol d\'oiseau) et « Ouvrir dans Google Maps » donne la vraie route. À refaire (« Recalculer ») si un lieu change. Visible aussi dans le PDF et sur le téléphone.'],
      ['Les tenues', 'Toutes les photos de tenues sont sur une rangée ; sous chacune, qui la porte (« Yacine », « Pierre, Baptiste »…). Clique les noms pour changer. Glisse une photo dans la zone (ou ＋ Photo) : une petite fenêtre demande « Qui la porte ? ». Dans le tournage = pour tous les reels ; dans un reel = rien que pour lui.'],
      ['Ce qui est déjà dans Médias', 'Les photos déjà étiquetées pour ce tournage ou ce reel arrivent en vert à leur place : ✓ pour valider.'],
      ['Envoyer dans les Reels', '« → Reels » sur un reel : la carte est créée dans l\'onglet Reels, déjà reliée. « Tournage fini » : ses reels passent à « Tourné ».'],
      ['Créer un tournage', '+ Nouveau tournage (à droite) → titre, type (Clip, Reel, Shooting), morceau, date, lieu. 📅 Mettre au Calendrier pour la date.'],
      ['Remplir le moodboard', '＋ Ajouter des images → la fenêtre Médias s\'ouvre sur l\'étiquette Moodboard (clique une autre étiquette ou un dossier si besoin) → choisis → Ajouter au moodboard. Elles sont étiquetées « moodboard » et « ce tournage » toutes seules.'],
      ['Ajouter les tenues', '＋ Photo (la fenêtre Médias s\'ouvre sur l\'étiquette Tenues), puis coche qui la porte. Ou le bouton biscotte « Qui porte quoi ? » pour que Miette trouve les photos de tenues sur Discord.'],
      ['Laisser Miette remplir le moodboard et les références', 'Bouton biscotte « Trouver » du Moodboard : les images du dossier Moodboards du Drive et de Discord qui parlent de ce tournage. Bouton biscotte « Trouver » des Références : les liens Instagram, TikTok, YouTube donnés sur Discord. Tu coches ce que tu gardes.'],
      ['Faire le découpage', '+ Ajouter un plan pour chaque plan (cadrage, ce qu\'on voit, durée), ou le bouton biscotte « Proposer » : Miette propose un découpage.'],
      ['Régler le découpage et lier des images', 'Tire la bordure d\'un titre de colonne pour la régler (retenu sur ce PC). Chaque image du moodboard a un numéro : glisse-la sur un plan, ou clique le ＋ de la colonne Images (le moodboard, ou ＋ Depuis Médias). Un clic sur la petite image l\'agrandit, la croix la détache du plan. Elles sortent dans le PDF.'],
      ['Retirer un tournage ou un reel', '🗑 Retirer sur la carte, dans la liste : le tournage part dans la corbeille du Drive, ses reels restent (dans « pas encore dans un tournage »).'],
      ['Imprimer la fiche', 'Dans un reel : Imprimer / PDF → « Enregistrer au format PDF » ou ton imprimante.'],
      ['Imprimer tout un tournage', 'Ouvre le tournage (son affiche) → Imprimer / PDF : la journée (date, lieu, tenues, matériel), la liste des reels, puis chaque reel sur sa page.'] ],
    astuces: [ 'Chaque encadré se replie d\'un clic sur son titre.', 'Les images restent dans le Drive : la fiche garde juste leur adresse.' ] },
  { o: 'Ableton Live', ic: '🎛', quoi: 'Prépare un projet Ableton pour l\'envoyer au mixeur (noms des pistes, couleurs, gel, zip daté dans le Drive), et dit à chacun les plugins qui lui manquent. Six cartes en haut : Ableton, Renommer, Trier, Geler, Zip + envoi, Plugins manquants. Clique une carte, elle s\'ouvre dessous.',
    comment: [
      ['Voir les plugins qui me manquent', 'Carte « Plugins manquants » → clique un nom (Yacine, Pierre, Baptiste, Studio). La liste dit, projet par projet (« One Point Perspective › OPP_WET_mix.als »), les plugins qu\'il n\'a pas, un par ligne. « Rien ne manque chez Yacine » quand tout est là ; « pas encore vérifié » si son PC n\'a pas encore envoyé sa liste (il le fait tout seul une fois par jour). « 📋 Envoyer dans la To-do list » : une tâche « Installer : … » à son nom.'],
      ['Le projet ouvert sur ce PC', 'Sous la liste : ce qui manque à chaque PC pour le projet ouvert dans Ableton (comme avant).'],
      ['Relier Ableton (une fois par PC)', 'Réglages › Ableton › Relier Ableton → dans Ableton : Préférences › Link/Tempo/MIDI › Control Surface → choisis « BEESKOT ».'],
      ['Les sauvegardes automatiques', 'Toutes les 30 min, les projets Ableton de ce PC qui ont changé sont copiés dans le Drive (BEESKOT Studio / Sauvegardes Ableton), avec la date et l\'heure dans le nom. Seulement le fichier .als, rien n\'est effacé. Case « 💾 Sauvegardes automatiques » pour couper ou sauvegarder tout de suite.'],
      ['Préparer pour le mixage', 'Ouvre le projet dans Ableton → Lire les pistes → Trier / Couleurs par groupe / Geler automatiquement → Appliquer dans Ableton → Zipper le projet → Envoyer dans le Drive.'] ],
    astuces: [ 'Le tempo lu dans Ableton peut aller dans la fiche du morceau (🎛 dans la Bibliothèque).' ] },
  { o: 'Slice', ic: '🎧', quoi: 'Coupe le bon passage d\'un morceau pour un reel, à la bonne durée, et prépare la version ralentie ou accélérée pour le tournage.',
    comment: [
      ['Faire l\'audio d\'un reel', 'Choisis le morceau (son export ★) → place le passage (glisse le bloc, ou I / O) → durée → Exporter.'],
      ['Tourner au ralenti', 'Règle la vitesse de tournage (ex. 50 %) : l\'export donne 2 fichiers, MONTAGE (vitesse normale) et TOURNAGE (à jouer pendant le tournage).'],
      ['Voir les paroles du passage', 'Sous « Écouter » : les paroles exactes chantées pendant le passage, avec leur minutage. La 1re fois, cale les paroles du morceau : ⏺ Caler (Espace au début de chaque phrase) ou le bouton biscotte « Caler » (Miette écoute le morceau). Clic sur une ligne = l\'écouter pour vérifier. 📋 Copier.'],
      ['Faire un reel avec ce passage', 'Après l\'export, si le passage est nouveau : « → Créer ce reel dans Reels ». La carte arrive dans Reels avec l\'extrait.'],
      ['Régler le volume, écouter en boucle', 'Le petit triangle à côté du bouton d\'écoute (molette dessus, double-clic = normal). La version pour le Reel tourne en boucle. Espace = écouter à partir de là où tu as cliqué ; si c\'est dans le passage choisi, il tourne en boucle.'],
      ['Reprendre un passage dit sur Discord', 'Bouton biscotte « Trouver les passages » : les timings donnés sur Discord pour ce morceau arrivent dans la liste des passages.'] ],
    astuces: [ 'Après l\'export : 📂 Ouvrir le dossier, ⇪ Upload Drive → ☁ Ouvrir le dossier du Drive.' ] },
  { o: 'Pain Ture', ic: '🖼', quoi: 'Fabrique une image à partir d\'une idée (pour dépanner un reel, un moodboard…). Gratuit, avec le compte Google BEESKOT. PC seulement.',
    comment: [
      ['Les images du groupe', 'Chaque image fabriquée reste 3 jours dans la page, pour tout le groupe (qui l\'a faite, quand). ☁ Garder la range pour de bon ; sinon elle part dans la corbeille du Drive au bout de 3 jours.'],
      ['Préparer le PC (une seule fois)', '① Installer : l\'outil Google s\'installe tout seul. ② Se connecter : une fenêtre noire s\'ouvre ; appuie sur Entrée jusqu\'à « Login with Google », choisis le compte BEESKOT, copie le code de la page Google, colle-le dans la fenêtre noire (clic droit) puis Entrée, et ferme-la. ③ Vérifier : un petit essai, et c\'est prêt.'],
      ['Faire une image', 'Écris ton idée (en français, ça marche), choisis le format (9:16 pour un reel), puis ✨ Générer. Environ 1 minute. Une image à la fois.'],
      ['Mettre nos têtes', 'Clique Pierre, Yacine ou Baptiste au-dessus de l\'idée : sa photo de référence arrive dans la boîte Références et sa description (taille, vêtements, attributs) part avec l\'idée. ✎ à côté du nom = sa fiche (une fois pour tout le groupe).'],
      ['Les ambiances', 'Les boutons (Rétro 70s, Néons la nuit…) ajoutent un bout de description tout prêt. On peut en allumer plusieurs. ＋ = créer un bouton ; clic droit sur un bouton = le modifier ou le retirer. Partagé avec tout le groupe.'],
      ['Les références', '3 photos maximum en tout (limite de Google) : celles des membres allumés + ce que tu ajoutes avec ＋ (un lieu, un objet…), depuis le PC ou Médias.'],
      ['Garder, refaire, jeter', '☁ Garder : l\'image part dans le Drive (Médias › Photos/Vidéos › Pain Ture). ↻ Refaire : la même idée, une autre image. 🗑 Jeter : elle disparaît de la liste. Clic sur l\'image : elle s\'ouvre en grand.'] ],
    astuces: [ '« Pas de texte ni de logo inventé » est coché par défaut : sinon l\'image invente souvent des enseignes ou des noms de groupe.', 'Le quota gratuit est partagé par tout le groupe : s\'il est épuisé, il revient au bout de quelques heures (parfois quelques jours).' ] },
  { o: 'Social Photo', ic: '📸', quoi: 'Prépare des photos ou un carrousel Instagram : format, cadrage, couleur, effet vintage, légende.',
    comment: [
      ['Faire un post', '+ Ajouter des photos → la fenêtre Médias s\'ouvre (dossiers, Discord, et « Filtrer » en haut : clique une rubrique puis une étiquette en dessous pour voir ce qu\'elle contient) → choisis les photos → Ajouter au post. Puis De quoi parle le post ? ▾, le format (Story 9:16, Portrait 4:5, Carré, Paysage), règle chaque photo → Exporter les images.'],
      ['Régler une photo', 'Clique-la dans la bande → Cadrage (Entière, Remplir, Centrer), Zoom (glisse la souris sur la case), glisse l\'image dans l\'aperçu pour la déplacer. Double-clic sur un réglage (zoom, contraste, lumière, saturation, intensité, taille du cadre) = sa valeur par défaut ; tape un chiffre pour l\'écrire.'],
      ['Mettre une couleur ou un effet', 'Preset : un menu de looks tout prêts (Été 70, Souvenir Polaroid, Super 8, Diapo 70, Coucher de soleil, Vieux sépia…) qui règle couleur, effet, contraste, lumière, saturation et cadre d\'un coup ; tu peux tout retoucher après. Si tu avais déjà réglé des choses à la main, le logiciel te demande avant de les remplacer. Réglages : contraste, lumière, saturation (glisse la souris sur la case). Couleur : un filtre ou ta LUT, avec son intensité. Effet : vintage, délavé années 70, Polaroid, Super 8, sépia, noir et blanc, fuites de lumière (orange, dorée, rose), pellicule brûlée, halo, grain, VHS… À côté, Intensité : de 0 % (rien) à 100 % (plein effet). L\'effet va sur toutes les photos du carrousel. Cadre : la photo posée dans un Polaroid, une vieille photo, une pellicule 35 mm, un négatif scanné ou une diapositive ; Taille : un cadre fin ou épais.'],
      ['Garder le preset en vue', 'Le preset choisi reste écrit dans la case. Si tu retouches un réglage ensuite, il devient « (modifié) ».'],
      ['Couper une photo en plusieurs (panorama)', 'Clique la photo dans la bande → ✂ Couper ▾ → En 2, 3, 4, 5 ou 6 images : elles se suivent quand on swipe. Zoom, glisser, preset, couleur, effet et cadre vont sur la grande image entière : le raccord est invisible. Sur une photo déjà coupée, le même menu change le nombre de morceaux ou ⛓ Réunir pour revenir à une seule photo. Les morceaux bougent et s\'effacent ensemble.'],
      ['Enregistrer un post pour plus tard', 'En bas, 💾 Enregistrer pour plus tard : photos, ordre, réglages et légende vont dans le Drive BEESKOT. En haut, « Posts enregistrés » : tout le groupe les retrouve, Ouvrir pour continuer, ✕ pour retirer (rangé dans la corbeille). Réenregistrer un post ouvert le met à jour.'],
      ['Trouver une légende', '✨ Idées de légende : Miette en propose. Copier la légende pour la coller sur Instagram.'] ],
    astuces: [ 'Tourner : la molette pour pencher la photo (double-clic = droite), ⟲ / ⟳ pour un quart de tour.', 'Sans photo, le téléphone montre une photo du groupe un peu effacée, pour voir le rendu : clique dessus pour ajouter tes photos.' ] },
  { o: 'Reels Vidéo', ic: '🎞', quoi: 'Monte une vidéo verticale (1080×1920) : couper, recadrer, couleur, effet, sous-titres calés sur la musique, export MP4.',
    comment: [
      ['Importer', 'De quoi parle la vidéo ? ▾ → ＋ Importer… → la fenêtre Médias (ou Ce PC) → choisis. 1 vidéo seule : elle se charge directement. Des photos ou plusieurs fichiers : la fenêtre du montage s\'ouvre déjà remplie.'],
      ['Faire une vidéo avec des photos et des vidéos', '＋ Importer… → choisis plusieurs fichiers → 🖼 Depuis Médias… ou 💻 Ce PC… → pour chacun : durée et animation (zoom avant, zoom arrière, glisser, fixe) → Transition et Effet → Importer ces fichiers.'],
      ['Mettre la musique', 'À droite, Musique : un export de Slice, le passage ouvert dans Slice, un morceau de la Bibliothèque (Morceau ▸ la version ; ★ = l\'export principal), ou une musique de ce PC.'],
      ['Ajouter des sous-titres', 'Choisis les paroles d\'un morceau → ⏺ Caler en écoutant → appuie sur Espace au début de chaque phrase.'],
      ['Exporter', 'Exporter en MP4 → 📂 Ouvrir le dossier ou ⇪ Upload Drive.'],
      ['Revoir en boucle', '▶ Lire : la vidéo tourne en boucle entre le début et la fin choisis (I / O). ■ Stop pour arrêter.'] ],
    astuces: [ 'Le son des vidéos importées n\'est pas gardé : la musique se choisit à droite.', 'Gabarit Instagram / TikTok : les zones hachurées seront cachées par l\'appli.' ] },
  { o: 'Lumières', ic: '💡', quoi: 'Le Light Show (LED de Pierre, TouchDesigner) et les lampes Globe du studio, depuis le PC.',
    comment: [
      ['Lancer le Light Show', '▶ Ouvrir dans TouchDesigner, ou ▶ Autre programme LED (ce PC).'],
      ['Piloter les lampes Globe', 'Enregistrer et chercher les lampes (une fois) → Allumer / Éteindre chaque lampe.'] ],
    astuces: [ 'À afficher seulement sur les PC qui en ont besoin (Réglages › Onglets).' ] },
  { o: 'Synch bread', ic: '🎧', quoi: 'Le playback des tournages sans enceinte : chacun met ses écouteurs, et tout le monde entend le même morceau au même moment. Chaque appareil joue sa propre copie du morceau ; une « salle commune » sur Internet donne le départ à tout le monde.',
    comment: [
      ['Entrer', 'Ouvre l\'onglet Synch bread (section Show) → « Entrer ». Mets tes écouteurs. Garde l\'onglet ouvert : l\'écran reste allumé tout seul.'],
      ['Choisir le morceau', 'Le lead témoin choisit le morceau en haut à gauche. Chaque appareil le télécharge : dans « Connectés », attends que tout le monde soit « prêt ».'],
      ['Le lead témoin', 'Un seul lead témoin à la fois : c\'est lui qui lance, et c\'est sur son son que les autres se calent. « Prendre la main » pour le devenir, « Passer la main à… » pour la donner. Tout le monde peut appuyer sur STOP.'],
      ['Lancer une prise', 'LANCER : un décompte (4 coups), puis la musique part chez tout le monde. STOP arrête tout. REPRENDRE relance le même passage. Sur PC : la barre d\'espace.'],
      ['Synchroniser (début de tournage)', 'Sur ton appareil : SYNCHRONISER → tiens ton écouteur et celui du lead témoin tout près du micro de ton téléphone → « Synchroniser maintenant ». 6 secondes, et ton téléphone est calé. À refaire si tu changes d\'écouteurs. Secours : « Lancer les clics » et le curseur, à l\'oreille.'],
      ['Les passages', 'À gauche : le morceau entier, les passages déjà proposés dans Slice (tournages, PLAN, gardés, Discord), et ceux créés ici. « + Nouveau passage » : donne un nom, glisse les deux bords sur la forme d\'onde → Garder. Tout le groupe le voit.'],
      ['Les exports', 'Onglet « Exports » : les fichiers déjà exportés par Slice. Ils sont joués tels quels ; tu peux aussi changer leur vitesse et y créer des passages.'],
      ['Décompte, élan, vitesse, boucle', 'Sous les boutons (le lead témoin les règle). Élan = la musique démarre quelques secondes avant le passage. Vitesse : la musique change de hauteur, comme un disque. Boucle = le passage se rejoue tout seul.'],
      ['Inviter le cameraman', '« Inviter (QR code) » → il scanne avec son téléphone (iPhone ou Android), écrit son prénom, et entre. Il peut prendre la main et lancer. « Fermer les invitations » à la fin du tournage.'],
      ['Couper la synchro sur un appareil', 'L\'interrupteur « Synchro » en haut à droite : cet appareil ne suit plus la musique. Les autres le voient « synchro coupée ».'],
      ['Si ça coince', 'Voyant rose = le morceau n\'est pas encore chargé. Voyant violet = prêt mais pas synchronisé. « Salle injoignable » = pas de réseau. Dernier recours : le même fichier sur chaque téléphone et un « 3, 2, 1, play ».'],
    ] },
  { o: 'Light Toast', ic: '💡', quoi: 'TOAST by Beeskot : tu charges un morceau, tu poses des pêches (éclairs, flashs) et des effets sur la frise, tu vois le résultat sur les tubes LED et sur la vue 3D, puis tu exportes la vidéo (.mp4) pour les lumières.',
    comment: [
      ['Faire un light show', '1) Choisis le morceau (section 1 : Bibliothèque, Médias ou Ce PC). 2) Choisis les couleurs (palette). 3) Pose des pêches et des effets sur la frise (touche +, pavé numérique), ou « Suggérer une vidéo ». 4) ▶ sous les vidéos pour voir, puis Exporter (.mp4).'],
      ['Les membres en 3D', 'Vue 3D → modèle « STUDIO BEESKOT ». Bouton « 👥 Membres » au-dessus des vidéos : combien sur scène (0 à 6), puis pour chacun : qui, pose (debout, bras levés, chante, guitare, basse, batterie, piano, congas…), tenue et « Tourner ». Le batteur se met tout seul derrière la batterie, le chanteur au centre. Tout est gardé dans le projet.'],
      ['Éditer le décor 3D', 'Bouton « ✎ Éditer le décor » : clique sur un objet (un anneau orange apparaît dessous), glisse-le (gauche / droite = de côté, haut / bas = plus loin / plus près), molette = le tourner. Panneau LED : ▲ ▼ pour le monter ou le descendre. « Réinitialiser » remet le modèle comme au départ, « Terminé » referme l\'éditeur.'],
      ['Regarder les vidéos', 'Onglets au-dessus : Les deux, Tubes LED ou Vue 3D. La barre en dessous : ▶ / ❚❚ lecture et pause (ou barre d\'espace), ⏹ revient au début, glisse le curseur pour aller n\'importe où. « Plein écran » montre les vidéos choisies en grand avec la barre (Échap pour sortir).'],
      ['Voir les pêches d\'un stem (KICK…)', 'Section « 1b · Pistes audio en plus » → choisis le fichier du stem : de petits repères de couleur montrent toutes les attaques sur la frise. Sensibilité = plus ou moins de repères, Écart mini = on fusionne les repères trop proches. « Créer les pêches » les pose toutes (Ctrl+Z pour annuler).'],
      ['Enregistrer et retrouver', 'Enregistrer sur : Ce PC ou Drive du groupe (dossier Light Toast, dans le Drive BEESKOT). Enregistrer le projet garde tout ; « Ouvrir depuis le Drive » liste les projets du groupe. La vidéo exportée peut aussi partir au Drive.'] ],
    astuces: [ 'Le stem n\'est pas gardé dans le projet : seuls ses repères le sont (ré-importe le stem pour changer la sensibilité).', ] },
  { o: 'Réglages', ic: '⚙', quoi: 'Ce qui est propre à cet ordinateur, plus le Drive, Miette et Ableton. Rangé en onglets : Aide, Ce PC, BEESKOT Mobile, Onglets, Miette & Discord, Drive, Ableton.',
    comment: [
      ['Revenir en arrière après une erreur', 'Drive › ⏪ Time Machine → choisis l\'onglet et l\'heure d\'avant l\'erreur → Remettre comme avant. Google garde 30 jours d\'historique.'],
      ['Alléger les fiches', 'Drive › 🪶 Alléger les fiches : les vieilles photos recopiées dans les fiches sont rangées dans le Drive. Une seule fois, sur un seul PC.'],
      ['Fabriquer une carte d\'accès', 'Drive › 🎫 Fabriquer la carte d\'accès → elle arrive sur le Bureau. Ne l\'envoie qu\'aux membres, en message privé.'],
      ['Cacher un onglet sur ce PC', 'Onglets → éteins l\'interrupteur de l\'onglet.'],
      ['Le viseur Miette (nouveau look)', 'Clic sur Miette en haut, puis sur le cadre à remplir (pointillés). Échap ou clic à côté : on sort. La flèche ▾ à côté d\'elle : tout relire, actualiser, qui est là.'],
      ['Changer de look', 'Ce PC › Apparence : « Nouveau look » (menu par sections, un tapis et une couleur par section, les pins du groupe) ou « Ancien look ». Seulement sur ce PC.'],
      ['Écouter avec l\'appli fermée (téléphone)', 'Lance un morceau dans l\'appli Android : un petit lecteur BEESKOT apparaît sur l\'écran verrouillé et quand tu tires le haut de l\'écran. Pause, suivant, barre pour avancer, et les boutons des écouteurs marchent. La musique continue appli fermée. Le ✕ du mini-lecteur (ou balayer le petit lecteur en pause) l\'arrête.'],
      ['Recevoir les notifications sur le téléphone', 'Il faut l\'appli Android à jour (BEESKOT Mobile › Télécharger l\'application). À l\'ouverture, accepte « Autoriser les notifications ». Tu es prévenu quand on te donne une tâche, quand un rendez-vous est ajouté, déplacé ou retiré (avec un rappel la veille à 18 h), quand quelqu\'un laisse des notes sur un mix ou une vidéo, et quand un morceau avance. Tu ne reçois jamais tes propres actions. BEESKOT Mobile › Notifications montre qui est inscrit ; « Envoyer un essai » fait sonner tous les téléphones.'],
      ['Mettre BEESKOT Studio sur un téléphone', 'BEESKOT Mobile › Télécharger l\'application : scanne le QR code avec l\'appareil photo (Android). Puis Lier au téléphone › Afficher le QR code, et dans l\'appli : Scanner le QR code du PC. Sur le téléphone, c\'est le même logiciel que sur le PC (tous les onglets sauf Light Toast et Ableton Live) : le menu s\'ouvre avec le bouton en haut à gauche. Appui long = clic droit, pincer = zoomer, et des boutons Espace / Maj / Ctrl apparaissent en bas quand un onglet s\'en sert.'],
      ['Sur le téléphone : outils, lecteur, garder un morceau', 'Le bandeau du haut se cache quand on descend dans la page et revient quand on remonte. Dans Bibliothèque, Médias et Reels, les outils du PC (colonne Réglages) sont derrière le bouton en haut à droite ; le bouton rond + lance l\'action principale (nouveau morceau, nouvelle tâche, nouveau reel). Le lecteur du bas tient sur une ligne : touche-le pour l\'ouvrir en grand, puis glisse le doigt sur la barre pour avancer ou reculer. « Garder sur le téléphone » (dans le lecteur en grand, ou Bibliothèque › Outils › Sur ce téléphone) garde le morceau : il démarre tout de suite, même sans réseau.'] ],
    astuces: [ 'Taille de l\'interface : Ce PC › Zoom.', 'Le QR code « Lier » contient la clé du Drive : seulement aux membres du groupe.' ] },
  { o: 'Questions fréquentes', ic: '❓', quoi: 'Les questions qu\'on se pose le plus souvent.',
    comment: [
      ['Je ne vois pas ce qu\'un autre a fait', 'Attends une minute (le partage se fait toutes les minutes). Sinon Réglages › Drive › ↻ Relire le Drive.'],
      ['Je n\'ai pas eu la fenêtre de mise à jour', 'Bouton rouge au losange DARI → 🔍 Vérifier les mises à jour. Le logiciel vérifie aussi tout seul au démarrage, puis toutes les 20 minutes.'],
      ['J\'ai effacé ou cassé quelque chose', 'Ctrl + Z tout de suite. Sinon Réglages › Drive › ⏪ Time Machine. Rien n\'est jamais vraiment effacé : ça part dans la corbeille du Drive.'],
      ['Le patch de Miette en haut, il fait quoi ?', 'Miette relit Discord (et les mails), le Drive, fait le résumé de la semaine, propose des tâches, des dépenses et des tournages, place les dates au Calendrier, reprend les BPM et remplit les moodboards vides. Elle ne valide rien toute seule.'],
      ['Miette ne répond pas', 'Vérifie l\'interrupteur « AI Miette activée » en bas du menu, et la clé Gemini dans Réglages › Miette & Discord. Si Gemini est occupé, réessaie dans une minute.'],
      ['Une date ou un mail n\'apparaît pas', 'Calendrier › ligne « Dernière lecture » : si 0 mail, coche le salon des mails dans Réglages › Miette & Discord, puis appuie sur la biscotte.'],
      ['Le PC rame', 'Le logiciel est fait pour ne jamais bloquer le PC : les gros exports vont plus lentement exprès. Ferme les onglets Médias / Reels Vidéo si tu ne t\'en sers pas.'],
      ['Où sont mes exports ?', 'Après chaque export : 📂 Ouvrir le dossier. Sur le Drive : ⇪ Upload Drive → ☁ Ouvrir le dossier du Drive.'],
      ['Poser une question à Miette depuis Discord', 'Écris « Miette ? c\'est quand le tournage de Mother ? ». Dès qu\'un PC a le logiciel ouvert, Miette répond juste sous le message. Interrupteur dans Réglages › Miette & Discord.'],
      ['Comment dire à Miette de noter quelque chose depuis Discord ?', 'Réaction 🍞 sous le message, ou un message qui commence par « Miette, ». Le ✅ apparaît sous le message quand c\'est rangé (dès qu\'un PC a le logiciel ouvert).'],
      ['Le Drive dit « non relié »', 'Réglages › Drive › Importer une carte d\'accès (demande-la à Dari).'] ] },
];

BK.nouveautes = {
  // le tuto : un onglet à la fois, une ligne par fonction
  tuto(depart) {
    if (document.getElementById('tuVoile')) return;
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let i = Math.max(0, BK.TUTO.findIndex(x => x.o === depart)), cherche = '';
    const v = document.createElement('div'); v.className = 'voile'; v.id = 'tuVoile';
    const bloc = (q, r) => `<details class="tu-q"><summary>${esc(q)}</summary><p>${esc(r).replace(/ → /g, ' <b>→</b> ')}</p></details>`;
    const contenu = () => {
      if (cherche) {                                              // la recherche : dans tout le tuto et la FAQ
        const n = t => BK.inv ? BK.inv.normaliser(t) : String(t).toLowerCase(), m = n(cherche);
        const r = BK.TUTO.flatMap(t => [...(t.comment || []).filter(([q, x]) => n(q + ' ' + x).includes(m)).map(([q, x]) => bloc(t.ic + ' ' + q, x)),
          ...(t.astuces || []).filter(x => n(x).includes(m)).map(x => `<p class="tu-a">${t.ic} ${esc(x)}</p>`)]);
        return `<b>🔍 « ${esc(cherche)} »</b>${r.length ? r.join('') : '<p class="nt">Rien trouvé. Essaie un autre mot, ou pose la question à Miette.</p>'}`;
      }
      const t = BK.TUTO[i];
      return `<b>${t.ic} ${esc(t.o)}</b><p class="tu-quoi">${esc(t.quoi || '')}</p>
        ${(t.comment || []).length ? `<span class="eng tu-t">${t.o === 'Questions fréquentes' ? 'Clique une question' : 'Comment faire…'}</span>${t.comment.map(([q, r]) => bloc(q, r)).join('')}` : ''}
        ${(t.astuces || []).length ? `<span class="eng tu-t">Bon à savoir</span>${t.astuces.map(x => `<p class="tu-a">• ${esc(x)}</p>`).join('')}` : ''}
        <div class="tu-nav">${i > 0 ? `<button class="btn sm" data-tu="${i - 1}">◀ ${esc(BK.TUTO[i - 1].o)}</button>` : '<span></span>'}${i < BK.TUTO.length - 1 ? `<button class="btn sm pri" data-tu="${i + 1}">${esc(BK.TUTO[i + 1].o)} ▶</button>` : '<button class="btn sm pri" data-tu="x">Fini ✓</button>'}</div>`;
    };
    const dessiner = () => {
      v.innerHTML = `<div class="stopbox tu-box">
        <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
        <button class="btn xs rt-x" data-tu="x" title="Fermer">✕</button>
        <span class="dymo" style="align-self:center">Tuto</span>
        <div class="tu-cols"><div class="tu-menu"><input class="fld tu-cherche" id="tuCherche" placeholder="Chercher…" value="${esc(cherche)}">
            ${BK.TUTO.map((x, k) => `<button class="${k === i && !cherche ? 'on' : ''}" data-tu="${k}">${x.ic} ${esc(x.o)}</button>`).join('')}</div>
          <div class="tu-c" id="tuC">${contenu()}</div></div></div>`;
      const c = v.querySelector('#tuCherche');
      c.addEventListener('keydown', e => e.stopPropagation());
      c.oninput = () => { cherche = c.value.trim(); v.querySelector('#tuC').innerHTML = contenu(); lier(); v.querySelectorAll('.tu-menu [data-tu]').forEach(b => b.classList.toggle('on', !cherche && +b.dataset.tu === i)); };
      lier(); };
    const lier = () => v.querySelectorAll('[data-tu]').forEach(b => b.onclick = () => { if (b.dataset.tu === 'x') return v.remove(); i = +b.dataset.tu; cherche = ''; dessiner(); });
    document.body.appendChild(v); dessiner();
    v.addEventListener('click', e => { if (e.target === v) v.remove(); });
  },
  // tout le tuto en texte simple : Miette s'en sert pour répondre aux questions sur le logiciel
  texteGuide() {
    return BK.TUTO.map(t => `## ${t.o}\n${t.quoi || ''}\n${(t.comment || []).map(([q, r]) => `- ${q} : ${r}`).join('\n')}\n${(t.astuces || []).map(x => `- ${x}`).join('\n')}`).join('\n\n');
  },
  num: v => String(v || '').replace(/[^\d.]/g, ''),
  // à l'ouverture : si la version a changé depuis la dernière fois, on montre ce qui est neuf
  verifier() {
    const ici = BK.nouveautes.num(BK.version); let vu = BK.reglage('nouveautes.vu', '');
    if (!vu) {
      if (!BK.reglage('bienvenue.vue', false)) { BK.regler('nouveautes.vu', ici); return; }   // tout premier lancement : le guide de bienvenue suffit
      vu = '0.9.49';                                                  // le logiciel était déjà là avant que cet écran existe
    }
    if (vu === ici) return;
    BK.regler('nouveautes.vu', ici);
    const l = BK.NOUVEAUTES.filter(n => BK.nouveautes.plusRecent(n.v, vu) && !BK.nouveautes.plusRecent(n.v, ici));
    if (l.length) setTimeout(() => BK.nouveautes.montrer(l), 1200);
  },
  plusRecent(a, b) { const x = a.split('.').map(Number), y = String(b).split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; },
  montrer(l = BK.NOUVEAUTES.slice(0, 1)) {
    if (document.getElementById('nvVoile')) return;
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const v = document.createElement('div'); v.className = 'voile'; v.id = 'nvVoile';
    v.innerHTML = `<div class="stopbox nv-box">
      <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
      <button class="btn xs rt-x" data-nv="x" title="Fermer">✕</button>
      <span class="dymo" style="align-self:center">Quoi de neuf ?</span>
      <div class="nv-l">${l.map(n => `<div class="nv-v"><span class="vfd">${esc(n.v)}</span>${n.titre ? `<b>${esc(n.titre)}</b>` : ''}</div>
        ${n.l.map(([ic, t]) => `<div class="nv-i"><span>${ic}</span><p>${esc(t)}</p></div>`).join('')}`).join('')}</div>
      <button class="btn pri" data-nv="ok" style="width:100%;justify-content:center">C'est parti ▶</button></div>`;
    document.body.appendChild(v);
    const fermer = () => v.remove();
    v.querySelectorAll('[data-nv]').forEach(b => b.onclick = fermer);
    v.addEventListener('click', e => { if (e.target === v) fermer(); });
  },
};
