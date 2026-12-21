# KinéKlic – saisie de bilans de kinésithérapie, 100 % locale

## À quoi sert KinéKlic ?
**KinéKlic** est un logiciel libre et gratuit pour **saisir, suivre et imprimer des bilans de kinésithérapie**. Il tient dans un simple dossier (HTML + JavaScript), s'ouvre dans Chrome ou Edge et enregistre tout dans un fichier JSON : **pas de serveur, pas d'abonnement, pas de compte, pas de connexion Internet**. Les données de santé restent sur votre ordinateur ou votre clé USB.

### Le but
Remplacer les bilans papier, les tableurs et les documents Word recopiés à chaque patient par **un outil de saisie rapide, structuré et réutilisable**, que le kiné maîtrise entièrement : ses modèles, ses données, ses sauvegardes.

### Comment ça marche
1. **Le patient** : on crée une fiche (contexte, anamnèse, morphostatique…).
2. **Le bilan** : on choisit un modèle dans le catalogue (bilan par articulation, testing musculaire complet, neurologie, périnéal, respiratoire, rachis, prévention, scores validés…). On coche, on mesure, on note ; chaque saisie est enregistrée immédiatement.
3. **Le suivi** : on duplique ou on reprend un bilan précédent pour refaire les mesures, puis l'écran **Évolution** compare les valeurs dans le temps (tableaux et graphiques, avec la norme pour les angles).
4. **Le compte rendu** : export **PDF** mis en page, avec schémas goniométriques, valeurs de référence, photos légendées et annexes détaillant chaque test.

### Ce que ça apporte
- **Confidentialité** : aucune donnée ne quitte le dossier ; rien n'est envoyé en ligne.
- **Simplicité** : aucune installation, ni base de données ; on copie le dossier et on ouvre `index.html`.
- **Gain de temps** : modèles prêts à l'emploi, mode express, reprise d'un bilan précédent, calculs automatiques des scores.
- **Suivi objectivé** : mesures comparées d'un bilan à l'autre, avec graphiques et valeurs de référence.
- **Personnalisable** : modèles modifiables, import de tests supplémentaires, références d'amplitudes ajustables.
- **Sécurité des données** : copie quotidienne, copie tournante, sauvegarde complète en un clic et restauration guidée.
- **Libre** : licence GPL v3, code lisible et modifiable.

> Aide intégrée : ouvrez `aide.html` (mode d'emploi). KinéKlic est un outil d'aide à la saisie : il ne remplace ni le jugement clinique ni les obligations légales de conservation des dossiers.


## Installation (5 minutes)
1. **Télécharger** : sur la page GitHub du projet, cliquez sur le bouton vert **Code**, puis sur **Download ZIP**.
2. **Décompresser** : faites un clic droit sur le fichier `.zip` téléchargé, puis **Extraire tout…** (Windows) ou double-cliquez dessus (Mac). Vous obtenez un dossier `KineKlic-main`.
3. **Ranger le dossier** à l'endroit où vous voulez garder vos données : sur le disque du PC, ou sur une clé USB (par exemple `E:\KinéKlic`). Évitez la racine de la clé et les dossiers synchronisés dans le cloud. Vous pouvez renommer le dossier.
4. **Ouvrir** `index.html` avec **Google Chrome** ou **Microsoft Edge** (double-clic, ou glisser le fichier dans la fenêtre du navigateur). Firefox et Safari ne conviennent pas : ils ne peuvent pas écrire dans le dossier.
5. **Autoriser le dossier** : au premier lancement, cliquez sur **Choisir le dossier KinéKlic…**, sélectionnez le dossier qui contient `index.html`, puis acceptez que le site **modifie les fichiers**.
6. **Créer la base** : la page propose de créer une base neuve (fichier `gsaisie.json`). Créez ensuite votre fiche praticien, puis votre premier patient.

Pas besoin d'installer quoi que ce soit d'autre : ni serveur, ni logiciel, ni Internet.

**Pour mettre à jour** : téléchargez à nouveau le ZIP, puis remplacez `index.html`, `aide.html`, `js/`, `img/` et `modeles-a-importer/` par les nouveaux, **sans toucher à `gsaisie.json`, à `sauvegardes/` ni à `image/`** (vos données).

**Bon à savoir** : n'utilisez pas la navigation privée, ouvrez un seul onglet à la fois, et faites régulièrement une **sauvegarde complète** (bouton « Données »). Les données de santé ne sont pas chiffrées : sur une clé USB, un chiffrement (BitLocker To Go, par exemple) est recommandé. Le détail est plus bas, et le mode d'emploi est dans `aide.html`.

---

## Utilisation (v6)
Plus de serveur : ni XAMPP, ni PHP, ni MySQL. Le site est un simple dossier, et les données sont dans un fichier JSON placé dans ce dossier.

1. Copiez le dossier **KinéKlic** sur la clé USB, par exemple `E:\KinéKlic`. Évitez la racine de la clé : Chrome peut refuser l'accès à la racine d'un lecteur.
2. Ouvrez `KinéKlic\index.html` avec **Google Chrome** ou **Microsoft Edge** : double-clic, ou glisser le fichier dans Chrome. Firefox ne convient pas, car il ne permet pas d'écrire dans le dossier.
3. Première fois : cliquez sur **Choisir le dossier KinéKlic…**, sélectionnez le dossier KinéKlic (celui qui contient `index.html`), puis acceptez que le site **modifie les fichiers**.
4. Les fois suivantes : Chrome mémorise le dossier. Selon le réglage de Chrome, la page s'ouvre directement, ou un clic sur **Ouvrir le dossier « KinéKlic »** suffit.
5. Si la lettre de la clé change (E: devient F:) ou si la clé est branchée sur un autre PC : cliquez sur **Choisir un autre dossier…** et resélectionnez KinéKlic.

N'utilisez pas la navigation privée, et fermez Chrome avant de retirer la clé.

### Fichiers du dossier
| Fichier | Rôle |
|---|---|
| `index.html` | L'application (mêmes écrans et mêmes fonctions qu'en v5.2) |
| `js/gildas-data.js` | Lecture et écriture de `gsaisie.json` (remplace `api.php` et MySQL, mêmes actions et mêmes réponses) |
| `gsaisie.json` | **Les données** : modèles, kinés, patients, bilans, valeurs. Il est créé à la première ouverture (base neuve) |
| `base-neuve.json` | Modèles seuls, sans kiné ni patient. Il sert si `gsaisie.json` est absent : la page propose alors de créer une base neuve |
| `sauvegardes/` | Créé automatiquement : `avant-migration-v3_….json` (fichier d'origine, une fois, à la migration v6.4) ; une copie de `gsaisie.json` par jour (`gsaisie_AAAA-MM-JJ.json`, état avant la première modification du jour, 30 jours conservés) et une **copie tournante** (`auto_AAAA-MM-JJ_HHMMSSmmm.json`, état juste avant l'écriture, toutes les 2 écritures, 10 conservées) |
| `img/items/` | Images des items ; celles importées dans l'éditeur y sont écrites |
| `fonts/` | Polices Roboto et icônes Material Symbols embarquées : tout fonctionne sans Internet |
| `outils/mysql_vers_json.php` | Reprise des données de l'ancienne base MySQL (voir ci-dessous) |

### Enregistrement et sécurité des données
- Chaque action (enregistrer un bilan, créer, modifier ou supprimer) est écrite **immédiatement** dans `gsaisie.json`. Si l'écriture échoue, l'action est annulée et un message s'affiche.
- Le bouton **Données** (icône base de données, en haut à droite) affiche le dossier, l'heure du dernier enregistrement et le contenu. Il permet aussi de **télécharger une copie** de `gsaisie.json` et de **changer de dossier**.
- **Un seul onglet à la fois.** Si `gsaisie.json` est modifié ailleurs pendant que la page est ouverte (second onglet, autre PC, copie manuelle), l'enregistrement suivant est refusé avec un message, sans rien écraser. Rechargez alors la page (F5).
- Pour restaurer une sauvegarde : fermez Chrome, copiez `sauvegardes\gsaisie_AAAA-MM-JJ.json` à la place de `gsaisie.json`, puis rouvrez `index.html`.
- La clé contient des données de santé **non chiffrées** : en cas de perte de la clé, elles sont lisibles. Une clé chiffrée (BitLocker To Go, par exemple) est recommandée.

### Reprendre les données de l'ancienne version (MySQL)
1. Copiez `outils\mysql_vers_json.php` dans l'ancien dossier `htdocs\KinéKlic`, celui qui contient `config.php`.
2. XAMPP démarré, ouvrez http://localhost/KinéKlic/mysql_vers_json.php : le navigateur télécharge `gsaisie.json`.
3. Remplacez le `gsaisie.json` de la clé par ce fichier.

Variante : `mysql_vers_json.php?modeles=1` produit une base sans kiné ni patient.

## Nouveautés v6.5
- **Les ajouts au modèle commun sont reportés dans les bilans déjà faits** : tests importés (FLACC, EMFG), nouveaux chapitres, groupes ou items apparaissent aussi dans les anciens bilans, avec des cases vides (aucune valeur n'est créée ni modifiée). Les **retraits et modifications** (supprimer, renommer, changer les options) restent protégés : les anciens bilans gardent leur structure d'origine et toutes leurs valeurs.
- **Notes par rubrique** : en bas de chaque rubrique du bilan, un cadre jaune « Notes » pour les remarques non prévues par le bilan. Enregistrées avec le bilan, recopiées à la duplication, imprimées sous la rubrique, et conservées quand le modèle évolue (les anciens bilans gardent leurs notes).
- **Importer un test prêt à l'emploi** : éditeur de modèle > bouton **Importer un test** > choisir un fichier du dossier `modeles-a-importer`. Le test est ajouté au bon chapitre sans rien écraser ; les bilans déjà saisis ne changent pas (copie sur écriture). Un test déjà présent est refusé.
  - `FLACC.json` : échelle FLACC modifiée (handicap) dans « Douleur », 5 critères cotés 0/1/2 avec émoticônes 🙂😕😣, consigne de remplissage, interprétation, limites.
  - `EMFG.json` : EMFG / GMFM-88 (88 items) dans « Équilibre et transferts », groupe « EMFG » : cotation sans aides, GMFCS, conditions, cotation avec aides (facultative, masquée en vue Express), aides et orthèses, score GMAE de l'EMFG-66 et IC 95 %, conformité, commentaires.
- **Photos par rubrique** : en bas de chaque rubrique, un cadre « Photos » > **Ajouter une photo** (une ou plusieurs, depuis le disque ou l'appareil photo). Chaque photo est réduite automatiquement (grand côté 1000 px, JPEG, ≈ 180 Ko maximum, orientation corrigée) et rangée dans le dossier **`image`** de KinéKlic ; le fichier JSON ne garde que la légende et le nom du fichier. La légende se modifie sous la photo (enregistrée aussitôt) ; flèches pour réordonner, corbeille pour retirer. 12 photos maximum par rubrique. À l'impression / PDF : photos à leur taille réelle à 300 dpi (82 mm maximum de large), numérotées, avec leur légende, dans le style du bilan. Dupliquer un bilan reprend ses photos. **Pensez à copier le dossier `image` avec `gsaisie.json` pour vos sauvegardes.**
- **Listing patients triable** : clic sur le titre d'une colonne (Nom, Prénom, Né(e) le, Ville, Praticien, Formulaires, Dernière saisie) = ordre croissant (alphabétique ou chronologique), second clic = ordre inverse. Les cellules vides restent en fin de liste. Le tri est conservé pendant la session et avec la recherche.
- **PDF : résultats dans le bilan, détail en annexes** : dans le corps du bilan, chaque test (score) n'affiche que son résultat et son interprétation, avec un renvoi « détail en annexe N ». En fin de PDF, une partie **Annexes** présente chaque test renseigné (FLACC, EMFG, Barthel, DESS, Tinetti, Glasgow…) : texte explicatif mis en forme (consignes, interprétation, source), résultat détaillé (barres par rubrique pour l'EMFG), puis grille complète des réponses (case choisie cochée ☑ et surlignée en bleu).
- **Sauvegarde complète en un clic** : bouton « Données » (en haut) > **Sauvegarde complète**. Copie datée de `gsaisie.json` **et de toutes les photos** (dossier `image`) dans un sous-dossier `KinéKlic_sauvegarde_AAAA-MM-JJ_HHMMSS`. Deux choix : **Vers un autre disque / dossier…** (recommandé : un autre disque que la clé) ou **Dans le dossier « sauvegardes »** de la clé (les 5 dernières sont conservées). Chaque fichier copié est relu et sa taille vérifiée ; une photo introuvable est signalée sans bloquer la sauvegarde. La date de la dernière sauvegarde complète est affichée, et une pastille rouge apparaît sur le bouton « Données » après 7 jours sans sauvegarde (mémorisée par ce navigateur).
- **Références d'amplitudes modifiables** : Modèles > bouton **Références d'amplitudes**. Une ligne par mouvement angulaire (valeur basse, haute, remarque) ; vider les deux cases = « pas de référence » ; bouton de retour à la valeur par défaut (par mouvement ou pour tous). Enregistrées dans `gsaisie.json` (clé `reglages`), **hors des modèles : aucun bilan existant n'est modifié ni figé**, et le PDF utilise toujours les valeurs en vigueur.
- **Évolution : graphiques de tous les items chiffrés** : la case « Graphiques » et le choix « Tous les items chiffrés / Principaux » joignent sous le tableau (et à l'impression, sur une nouvelle page, en 2 colonnes) un graphique par item ayant au moins 2 valeurs : une courbe par côté et par mode (actif / passif), **bande verte de la norme pour les angles**, axes fixes pour EVA (0–10), testing (0–5) et scores.
- **Renvoi vers l'annexe** : le titre d'une rubrique contenant des angles mesurés indique « schémas et valeurs de référence en annexe N ».
- **Annexe « Mobilités articulaires » dans le PDF** : pour chaque mouvement dont un angle est mesuré, l'annexe reproduit le **schéma goniométrique** (mannequin, bras bleu de départ, axe rouge, point vert atteint, secteur de l'angle), une fiche par côté et par mode (actif / passif), regroupées par articulation. Sous chaque schéma : **l'amplitude physiologique de référence** de l'adulte sain (ex. flexion du genou 135 à 150°) et la situation de la valeur mesurée : dans la norme, inférieure (écart indiqué ; « déficit d'extension (flexum) » pour une extension négative) ou supérieure (hypermobilité à rechercher). Tolérance : 5° ou 10 %. Les valeurs (table `ROM_REF` dans `index.html`) sont indicatives, issues d'AAOS, Clarkson, Luttgens & Hamilton et de l'étude CDC ; elles varient selon l'âge, le sexe, actif/passif et l'auteur. Un mouvement sans valeur usuelle (rotations du genou, pied, rachis dorsal, rotation spinale du pouce) affiche « Pas de valeur de référence usuelle » : rien n'est inventé.
- **Photos depuis le cadre Notes** : un bouton « Photo » est aussi dans l'en-tête du cadre Notes de chaque rubrique (même fonction que le cadre « Photos » juste au-dessus).
- **Nouveau bilan pour un patient déjà suivi** : le bouton « Nouveau bilan » propose **Repartir de zéro** (aucun item rempli ; la fiche contexte patient – morphostatique, anamnèse, âge, taille… – reste commune et déjà remplie) ou **Reprendre un bilan précédent** (liste datée : toutes ses valeurs sont recopiées pour être modifiées, l'original n'est pas touché). Le type proposé est **Intermédiaire** dès qu'il existe un bilan précédent (Initial pour le premier).
- **Évolution imprimable avec graphiques** : sous le tableau, le bloc « Graphiques » (case à cocher) est imprimé avec lui : EMFG total + rubriques, score GMAE avec intervalle de confiance à 95 %, pour les tests ayant au moins 2 valeurs.
- **Restaurer une sauvegarde** : bouton « Données » > **Restaurer une sauvegarde**. Choisir une sauvegarde complète, une copie du jour ou une copie automatique dans la liste, ou **le dossier d'une sauvegarde complète** placé sur un autre disque. **Avant tout remplacement, l'état actuel (données + photos) est copié en entier dans `sauvegardes/KinéKlic_avant-restauration_…`** (jamais effacé automatiquement). Les photos manquantes sont recopiées ; si une photo est introuvable dans la sauvegarde, c'est signalé. En cas d'échec, vos données actuelles restent en place.
- **Les photos sont aussi sauvegardées automatiquement** : chaque photo ajoutée ou tournée est copiée dans `sauvegardes/images` (jamais écrasée ni effacée, les noms étant propres à chaque contenu). Une copie automatique du fichier de données retrouve ainsi toujours ses photos, même si le dossier `image` est perdu. Ce dossier peut être vidé à la main si la place manque.
- **Évolution des tests chiffrés par rubrique** : pour un test en « pourcentage par sous-total » (EMFG), l'écran Évolution ajoute une ligne **par rubrique (A à E, EMFG-66)** calculée pour chaque bilan avec la structure de CE bilan. Clic sur le total : graphique à plusieurs courbes (total + rubriques, axe 0–100 %) avec légende. Clic sur le **score GMAE** : graphique avec **barres d'intervalle de confiance à 95 %**.
- **Recherche dans le contenu des bilans** : dans la liste des patients, saisir 3 lettres ou plus cherche aussi dans les notes du patient, les textes saisis, les notes de rubrique, les légendes de photos, les choix cochés et les titres de bilan (sans tenir compte des accents ni de la casse). L'extrait trouvé s'affiche sous le nom, avec le mot surligné, la rubrique et la date du bilan.
- **Photos : rotation et agrandissement** : boutons ↺ ↻ sous chaque photo (la photo tournée remplace l'ancienne, légende conservée) ; clic sur une vignette = agrandissement plein écran avec la légende (Échap ou clic pour fermer).
- **Nouveau mode de calcul des scores : « Pourcentage par sous-total »** (éditeur d'item > Formules). Pour chaque sous-total : somme des points ÷ points maximum des questions cotées ; les réponses sans points (NT) sont exclues du dénominateur, une question non cotée compte 0. Le total est la moyenne des pourcentages ; la ligne de formule `moyenne : A, B, C, D, E` choisit les sous-totaux retenus. Même calcul à l'écran, à l'enregistrement (le serveur recalcule toujours le total), à l'impression et dans l'Évolution (axe 0–100).

## Nouveautés v6.4 – fichier léger : la structure n'est copiée que si elle change
Mise à jour : remplacez `index.html` et `js\gildas-data.js`, en gardant `gsaisie.json`. **À la première ouverture, le fichier est migré automatiquement.**

**Pourquoi.** Jusqu'en v6.3, chaque bilan embarquait sa propre copie complète du modèle (environ 136 Ko), soit 93 % de la taille du fichier. Avec quelques centaines de bilans, l'écriture sur la clé USB devenait lente et risquée.

**Principe (copie à l'écriture).**
- Un nouveau bilan **utilise directement le modèle commun** : aucune copie.
- **Dès que vous modifiez le modèle commun** (ajouter, retirer, renommer ou déplacer un item, un choix, un chapitre ou un groupe, changer son nom), les bilans qui l'utilisent sont d'abord **figés sur une copie de la structure telle qu'elle était**, avec toutes leurs valeurs. Une seule copie est faite pour tous ces bilans (une « version »), pas une par bilan. Le modèle est modifié ensuite.
- Conséquence : **un ancien bilan garde toujours ses anciens items et ses anciennes valeurs**, même si le modèle évolue ou régresse. Un item retiré du modèle reste dans les anciens bilans ; un item ajouté n'apparaît que dans les bilans créés ensuite. La vue Évolution les rapproche comme avant (« Items des bilans précédents »).
- Le bouton **Structure** d'un bilan lui donne, à ce moment-là, une copie qui n'est qu'à lui. Le modèle commun et les autres bilans ne changent pas.
- **Dupliquer** un bilan reprend sa structure : partagée si elle est commune, copiée si elle lui est propre.
- Une version figée (partagée par plusieurs bilans) ne se modifie pas directement : on passe par le bouton Structure d'un bilan.
- Une version figée qui n'est plus utilisée par aucun bilan est supprimée automatiquement. Un modèle commun dont des bilans dépendent ne peut pas être supprimé : décochez « Actif ».

**Migration automatique (version 3 du fichier).**
1. Chaque bilan dont la copie de structure est **strictement identique** à son modèle commun (items, choix, cotations, paramètres, goniomètres, noms) est rattaché au modèle commun ; sa copie, devenue inutile, est supprimée. Ses valeurs, ses choix cochés, ses cotations et ses latéralités sont reportés à l'identique.
2. Un bilan dont la structure diffère (items ajoutés ou retirés pour lui, ou modèle commun modifié depuis) **garde sa copie**.
3. **Contrôle avant d'enregistrer** : pour chaque formulaire (bilans et fiches contexte), le programme compare l'empreinte avant et après (structure, valeurs, choix cochés, cotations, latéralités, dates, praticien, clé…), ainsi que le nombre de patients, de praticiens, de bilans et de valeurs. **Au moindre écart, la migration est annulée en bloc** : rien n'est modifié, l'ancien fonctionnement continue, et le journal l'indique.
4. **Copies de sécurité** avant l'écriture : `sauvegardes/avant-migration-v3_AAAA-MM-JJ_HHMMSS.json` (copie exacte du fichier d'origine, **jamais supprimée automatiquement**), plus la sauvegarde du jour et la copie tournante.

Sur la base de test : 28 bilans, dont 26 rattachés au modèle commun et 2 conservés avec leur structure propre ; les 56 formulaires sont identiques avant et après ; le fichier passe de 3,8 Mo à 0,6 Mo.

## Nouveautés v6.3
Mise à jour : remplacez `index.html` et `js\gildas-data.js`, en gardant `gsaisie.json`. Aucune migration : les fichiers existants s'ouvrent tels quels.
- **Côtés masqués conservés.** Passer une section en « Droite », « Gauche » ou « Néant » puis enregistrer ne supprime plus les valeurs de l'autre côté : elles restent dans le bilan et réapparaissent si on repasse en « Bilatéral ». (Avant : elles étaient effacées à l'enregistrement.)
- **Valeurs contrôlées.** Le programme refuse, sans rien enregistrer, une date vide ou impossible, un EVA hors de 0 à 10, un testing hors de 0 à 5, une règle ou un angle hors de ses bornes, un nombre invalide, une valeur en double, un type de bilan ou un statut inconnus. À l'écran, une valeur tapée hors plage est ramenée au min ou au max.
- **Sauvegardes plus serrées et écriture vérifiée.**
  - Copie tournante toutes les 2 écritures (10 conservées), en plus de la copie du jour.
  - Après chaque écriture, `gsaisie.json` est **relu** et comparé. Si l'écriture est mauvaise (clé débranchée, disque plein…), un 2ᵉ essai est fait, puis l'ancienne version est remise en place et un message l'indique.
- **Journal des messages** (bouton « reçu » en haut à droite, avec pastille rouge pour les erreurs non lues) : tous les messages et erreurs, consultables, copiables (« Copier tout »), filtrables (erreurs et avertissements seulement). Conservé si on recharge la page, effacé à la fermeture de l'onglet. Les erreurs restent 12 s à l'écran ; un clic sur le message ouvre le journal.
- **Fiche contexte patient protégée.** Elle n'est réécrite que si elle a été modifiée dans le bilan ouvert, et refusée si une autre fenêtre l'a modifiée entre-temps (numéro de version `rev` sur chaque formulaire). Le bilan lui-même est protégé de la même façon.
- **Corrections.**
  - La date par défaut utilise l'heure locale (elle donnait la veille entre minuit et 1 h ou 2 h).
  - Le message d'erreur ne parle plus de PHP ni de `config.php`.
  - Une recherche n'écrit plus dans le fichier : les clés manquantes sont créées à l'ouverture.
  - Changer le type d'un item déjà rempli demande confirmation, puis supprime ses valeurs. Supprimer des réponses d'un choix ou d'un score retire les valeurs devenues vides et recalcule le total.
  - Un modèle commun dont des bilans sont issus ne peut plus être supprimé (décochez « Actif »).
  - Un item de type inconnu est exclu du taux de remplissage, comme de l'affichage.

## Nouveautés v6.2
- **Praticiens de toutes professions.** L'onglet « Kinés » devient **Praticiens**. Il comporte une colonne et un filtre **Profession**, et un bouton **Professions**.
  - **Professions fournies** : kinésithérapeute, kinésiologue, orthophoniste, ergothérapeute, psychomotricien, orthoptiste, ostéopathe, pédicure-podologue, psychologue, médecin, autre.
  - **Liste modifiable** depuis Praticiens › Professions : ajout, modification, désactivation. Une profession attribuée à un praticien ne peut pas être supprimée.
  - **Titre du PDF** propre à chaque profession : « Bilan de kinésithérapie », « Bilan orthophonique », « Bilan de kinésiologie »…
  - **Numéros professionnels** selon la profession :
    - RPPS et ADELI peuvent être affichés ou masqués ;
    - un champ « autre n° » a un libellé libre, par exemple « N° d'adhérent (fédération) » pour un kinésiologue.
    - Les réglages fournis sont indicatifs : vérifiez-les pour chaque profession.
  - **En-tête du PDF** : profession, spécialité, structure et numéro affiché.
  - **Praticiens existants** : ils sont automatiquement rattachés à « Kinésithérapeute ».
- **Modèles par profession.** Dans l'éditeur d'un modèle commun, les cases « Professions concernées » le réservent à certaines professions. Aucune case cochée : le modèle est proposé à tous.
  - À la création d'un bilan, seuls les modèles de la profession du praticien choisi sont proposés.
- **Modèle propre à chaque bilan.** Chaque bilan possède sa copie de la structure.
  - **À la création** d'un bilan, la copie est faite à partir du modèle commun choisi.
  - **Bilans existants** : à la mise à jour, chacun est rattaché à une copie construite à partir de son modèle actuel. Ses valeurs, réponses cochées, cotations et latéralités sont reportées à l'identique ; l'export CSV reste identique.
  - **Bouton Structure** en haut du bilan : il ouvre l'éditeur sur la structure de ce seul bilan, avec un bandeau d'avertissement. On peut y ajouter, retirer, renommer ou déplacer des items, chapitres et groupes, sans toucher au modèle commun ni aux autres bilans.
  - **Enregistrer comme modèle commun** : transforme la structure d'un bilan en nouveau modèle réutilisable, présent dans l'onglet Modèles.
  - **Modifier un modèle commun** ne change que les bilans créés ensuite. Les copies propres aux bilans n'apparaissent pas dans l'onglet Modèles ; la colonne « Bilans » compte les bilans créés depuis chaque modèle.
  - **Dupliquer un bilan** reprend sa structure propre, y compris les items ajoutés pour ce patient.
  - **Vue Évolution** : les bilans sont regroupés par modèle d'origine, et les items rapprochés par leur item d'origine. Un item ajouté à un bilan suit ensuite ses copies. Un item retiré du dernier bilan apparaît sous « Items des bilans précédents ».
  - **La fiche contexte patient** reste commune à tous les bilans.

### Mise à jour depuis la v6.1
Remplacez `index.html` et `js\gildas-data.js` en gardant votre `gsaisie.json`. À la première ouverture, le fichier est mis à niveau : ajout des professions et copie propre à chaque bilan. Une sauvegarde du fichier d'origine est faite dans `sauvegardes/` juste avant.

## Nouveautés v6.1
- **Dupliquer un bilan (nouvelle consultation).** Deux accès : l'icône « copier » sur chaque ligne de la liste des formulaires (fiche patient), ou le bouton **Dupliquer** en haut du formulaire.
  - Une fenêtre demande la date de la consultation (aujourd'hui par défaut), le type de bilan (Intermédiaire par défaut), le kiné et le titre (ceux du bilan d'origine sont proposés).
  - La copie reprend **toutes les valeurs** : textes, nombres, angles G/D actif/passif, réponses cochées, cotations des scores (DESS…) et choix de latéralité. Elle est créée en **brouillon**, avec sa propre clé PDF, puis s'ouvre pour être modifiée.
  - Le bilan d'origine n'est pas modifié. La fiche contexte patient, commune à tous les bilans, n'est pas dupliquée.
  - Depuis le formulaire, des modifications non enregistrées sont proposées à l'enregistrement avant la copie.
  - Les deux bilans apparaissent ensuite côte à côte dans la vue **Évolution**.

## Nouveautés v6
- Stockage dans `gsaisie.json` au lieu de MySQL. Plus de serveur : la page s'ouvre directement depuis la clé USB, avec Chrome ou Edge.
- Écrans et fonctions identiques à la v5.2. Les 17 tables sont reprises telles quelles dans le JSON, et les mêmes identifiants sont conservés.
- Icônes embarquées : en v5.2 elles venaient de Google Fonts, donc d'Internet.
- Bouton **Données**, sauvegarde quotidienne automatique et détection d'une modification concurrente.
- Correction : le bouton **Remplir / Modifier la fiche contexte** de la fiche patient renvoyait l'erreur « POST requis » en v5.2.


## Fonctions
- **Patients** : rechercher un patient (nom, prénom, date de naissance jj/mm/aaaa, ville, n° sécu), le créer, le modifier ou le supprimer.
- **Formulaire** : démarrer un formulaire vierge à partir d'un modèle, puis le remplir. Le panneau de droite contient :
  - le **taux de remplissage** (jauge et détail par chapitre, avec un lien vers chaque chapitre) ;
  - la case **Vue Express**, qui masque les items marqués « Masquer en vue Express » ;
  - le bouton **Enregistrer** (raccourci Ctrl+S) ;
  - le menu **Exporter** : impression ou PDF des seuls items remplis, impression ou PDF du formulaire complet, CSV (Excel, séparateur `;`), JSON.
- **Impression / PDF** : mise en page A4 (en-tête patient, chapitres en rouge, groupes en bleu, valeurs, détail des scores). Dans la fenêtre d'impression du navigateur, choisissez « Enregistrer au format PDF ».
- **Modèles** : éditeur du modèle « Neuro Centrale », organisé de façon classique :
  - arborescence chapitre (rouge) › groupe (bleu) › item, avec ajout, déplacement vers le haut ou le bas, et suppression ;
  - fiche **Modification item** avec les champs : nom, tags, les 10 types d'item, les options Bilatéral / Masquer en vue Express / Auto'Eval, et la configuration propre à chaque type :
    - choix multiple : liste des réponses ;
    - règle numérique : mini, maxi, pas, unité, côté de l'image G/D ;
    - mesure angulaire : angle min et max, pas, unité, orientation de 1 à 8, image ;
    - score : onglets Ques./Resp., S.totaux, Formules, Description.
  - Duplication d'un modèle et export JSON.

## Nouveautés v5.2
- **Évolution des bilans d'un patient.** Bouton **Évolution (n bilans)** dans la fiche patient, au-dessus de la liste des formulaires.
  - Tableau récapitulatif : une colonne par bilan, de gauche à droite dans l'ordre des dates. L'en-tête donne la date, le type (Initial, Intermédiaire, Final) et un lien vers le bilan.
  - Une ligne par valeur : un item, avec son côté (G/D) et son mode (actif/passif) pour les mesures angulaires. On retrouve les chapitres en rouge et les groupes en bleu. Seuls les items renseignés dans au moins un bilan sont affichés.
  - Colonne **Évolution** pour les valeurs chiffrées (angles, règles, EVA, numérique, testing, scores) : écart entre la première et la dernière valeur, flèche de tendance et mini-courbe.
  - **Un clic sur une ligne chiffrée** ouvre un graphique : dates des bilans en abscisse (espacées selon le temps réel), valeurs en ordonnée, avec le tableau des points. Pour un score, l'axe va de 0 au score maximal.
  - Pour un score, chaque cellule affiche aussi son interprétation (par exemple pour la DESS : « Doute sur la douleur »).
  - Case **Valeurs chiffrées uniquement** pour masquer les textes et les choix.
  - Export **CSV (Excel)** : séparateur `;`, nombres avec virgule. Bouton **Imprimer / PDF** : A4 paysage.
  - Si le patient a des bilans faits sur plusieurs modèles, une liste permet de choisir le modèle. La fiche contexte patient (unique) n'apparaît pas.
  - La flèche indique seulement le sens de variation (hausse ou baisse), sans dire si c'est une amélioration : selon l'item, une baisse peut être favorable (douleur) ou défavorable (amplitude).

## Nouveautés v5.1
- **Saisie : chapitres repliables.** À l'ouverture d'un formulaire, tous les chapitres (fiche patient et bilan) sont repliés.
  - Un clic sur le titre d'un chapitre le déplie ou le replie. Au clavier : Tab, puis Entrée ou Espace.
  - Boutons **Tout déplier** et **Tout replier** au-dessus du formulaire.
  - Le titre d'un chapitre replié affiche son remplissage (par exemple 3 / 4).
  - Un clic sur un chapitre dans le panneau « Par chapitre » le déplie, puis fait défiler la page jusqu'à lui.
  - Changer la latéralité d'une section ne replie pas les chapitres ouverts.
  - Si on imprime directement l'écran de saisie, tous les chapitres sont imprimés. Le PDF (Exporter) n'est pas modifié.
  - La recherche du navigateur (Ctrl+F) ne trouve pas le texte des chapitres repliés : utilisez d'abord « Tout déplier ».

## Nouveautés v5
- **Onglet Kinés** (remplace « Praticiens ») : table `kine`, avec liste, recherche (nom, ville, RPPS, ADELI, spécialité, structure), création, fiche, modification et suppression.
  - Champs : civilité, nom, prénom, initiales (calculées si vides), spécialité, structure, RPPS (11 chiffres), ADELI (9 caractères), téléphone, mobile, e-mail, adresse, complément, CP, ville, actif, notes.
  - La fiche d'un kiné affiche ses patients suivis et ses formulaires.
  - Un kiné **inactif** disparaît des listes mais reste affiché là où il est déjà choisi.
  - **Supprimer** un kiné conserve ses patients et ses formulaires : ils n'ont simplement plus de kiné.
  - Onglet Patients : colonne « Kiné traitant » et filtre par kiné.
  - Le PDF reprend la civilité, la spécialité, la structure, le RPPS (ou l'ADELI), le téléphone et le mobile, l'e-mail et l'adresse.
- **Migration automatique** v4 → v5 par `install.php` ou `01_schema.sql` : `praticien` est renommée `kine`, les colonnes `praticien_id` deviennent `kine_id` (patient, formulaire) et les clés étrangères sont recréées, sans perte de données.
- **Goniomètre** :
  - repère de 216 × 216 px ;
  - couleurs : point bleu `#03A9F4` (bras de référence), point rouge `#DC3522` (centre), point vert `#71FCAC` (mesure), traits `#512DA8`, secteur `#03A9F4` à 30 % ;
  - bras de mesure = 0,66 × la distance du centre au bord ; angle calculé (loi des cosinus, arrondi au degré) ;
  - **éditeur** : les 8 icônes d'orientation (un clic remet le bras bleu sur la ligne de base, à 80 %) ; pavé à centre rouge = déplace le centre et le bras bleu de 3 px ; pavé à centre bleu = déplace seulement le bras bleu de 3 px ; aperçu tracé à (max − min) / 2 ; boutons G/D ; import et suppression d'image ;
  - **saisie** : boutons − et + (1°), curseur, case de saisie, et glisser sur le schéma. Seule la valeur sélectionnée (Actif ou Passif) est tracée ;
  - **miroir** : l'image et le tracé sont inversés quand le côté saisi diffère du côté illustré. Un item non bilatéral est traité comme le côté gauche.
- **Icônes de type** : dans le formulaire et dans l'arbre de l'éditeur, une icône remplace l'étiquette écrite (Choix multiple, Oui/Non, Texte libre, etc.). D'autres icônes signalent les items bilatéraux, Auto'Eval et, dans l'éditeur, « Masqué en vue Express ». Survoler ou toucher une icône affiche une **bulle d'aide**. Ces icônes sont dessinées en SVG dans la page et fonctionnent sans Internet.
- **Bouton « ? »** en haut de l'écran : fenêtre **Légende** avec tous les types, les options et les repères du goniomètre (points rouge, bleu et vert, pavés de déplacement).
- **Échelle DESS (Douleur Enfant San Salvadour)** ajoutée au modèle « Neuro Centrale », chapitre Douleur, juste après « Douleur EVA » (fichier `05_dess.sql`) :
  - item Questionnaire / Score : 10 questions cotées de 0 à 4, total de 0 à 40 calculé automatiquement ;
  - les items 4, 6 et 8 ont une réponse « Item non pertinent » (0 point) ;
  - **interprétation affichée automatiquement** à côté du total, dans le formulaire et le PDF : au-delà de 2, « Doute sur la douleur » ; au-delà de 6, « Douleur certaine ». Les seuils sont lus dans la description de l'item (lignes `score > N : texte`) : on peut les modifier dans l'éditeur, et le même mécanisme fonctionne pour tout autre score ;
  - **annexe du PDF** : si la DESS est remplie, une page « Annexe » est ajoutée à la fin du PDF. Elle reprend la grille complète (10 items × cotations 0 à 4, et « Non pertinent »), avec les réponses choisies cochées et surlignées, le total, l'interprétation et la source. La ligne DESS du bilan renvoie à cette annexe. Pour obtenir la même annexe avec un autre score (GCS, Ashworth…), ajoutez le mot-clé `annexe` dans ses tags (éditeur de modèle) ;
  - item texte « DESS – Dossier de base (comportement habituel de l'enfant) », masqué en vue Express ;
  - source : Échelle San Salvadour, Réseau douleur des HUG (avril 2016). Les libellés sont des formulations résumées : **vérifiez-les sur la grille officielle** et ajustez-les dans l'éditeur si besoin.
- **Images incluses** : les 55 images d'items (260 × 260 px, dans `img/items/`, rendus à plat originaux du mannequin MakeHuman, base CC0) et les 8 icônes d'orientation (`img/angles/`).

## Nouveautés v4 (PDF)
- **Couleurs** : celles du PDF d'impression.
  - titre « Bilan de kinésithérapie » en monochrome gris anthracite `#263238` (couleur propre à KinéKlic) ;
  - titres de chapitre : `#ed6864` ; groupes : `#1971b5` ;
  - bandeau du modèle : `#3a516a` ; bandeau date et pied de page : `#d8e8fc`.
- **Valeurs numériques** (taille, poids, EVA, règles, angles) : affichées en simple chiffre + unité, sans barre de progression.
- **Police Roboto embarquée** dans `fonts/` (400, 500, 700 ; licence Apache 2.0) : même rendu à l'écran, à l'impression et sans Internet.
- **Âge** : calculé à la date de l'évaluation.

## Nouveautés v3
- **Fiche contexte patient** (Morphostatique, Anamnèse, Contexte patient) : saisie une fois par patient, depuis la fiche patient. Elle est reprise en tête de chaque formulaire et en tête du PDF.
- **Mesures angulaires** : goniomètre interactif sur chaque côté.
  - Point rouge = centre, point bleu = bras de référence, point vert = mesure (on le fait glisser).
  - Sens d'ouverture repris des 8 orientations ; le schéma est inversé automatiquement si le côté saisi diffère du côté illustré (G/D).
  - Valeurs « Actif » et « Passif », chacune avec un curseur et une case de saisie directe.
- **Curseurs** pour toutes les valeurs bornées (EVA, règles, angles), avec une case pour taper directement le chiffre et un bouton pour effacer.
- **Latéralité par section** : sélecteur Gauche / Droite / Bilatéral / Néant sur chaque chapitre ou groupe qui contient des items bilatéraux. Les valeurs d'un côté masqué sont conservées tant qu'on n'enregistre pas.
- **PDF** :
  - ordre fiche contexte puis bilan (MORPHOSTATIQUE, ANAMNÈSE, CONTEXTE PATIENT, SYNTHÈSE…) ;
  - présentation Material sobre, sans pointillés ;
  - pied de page avec e-mail, adresse du praticien et numéro de page (navigateurs Chrome ou Edge récents).
- **Clé codée** : chaque formulaire reçoit une clé du type `POTHA-260609-0003-F2` (3 lettres du nom + 2 du prénom, date AAMMJJ, n° du formulaire, 2 caractères de contrôle). Elle sert de nom au fichier PDF, CSV et JSON. La recherche en haut de l'écran retrouve le formulaire dès les premiers caractères de la clé ou du nom (flèches haut/bas puis Entrée).
- **Praticiens** : nouvel écran (nom, téléphone, e-mail, adresse), repris dans l'en-tête et le pied du PDF.
- **Éditeur** : orientation de la mesure angulaire choisie par icônes, aperçu du goniomètre, import d'une image par item (enregistrée dans `img/items/`).

### Images
Les 55 images des items sont incluses dans `img/items/` : rendus à plat originaux du mannequin MakeHuman (base CC0), alignés sur le tracé du goniomètre. Les 8 icônes d'orientation sont dans `img/angles/`. Pour un nouvel item, importez l'image avec l'icône appareil photo de l'éditeur.

## Tables (fichier gsaisie.json, clé « tables »)
| Niveau | Table | Contenu |
|---|---|---|
| Modèle | `modele` | Nom du modèle, Bilatéral |
| Paragraphe | `paragraphe` | niveau 1 = chapitre (Nom de la rubrique) ; niveau 2 = groupe (Nom du groupe) |
| Item | `item` | Nom, tags, type, Évaluation bilatérale, Masquer en vue Express, Auto'Eval |
| Composants | `item_parametre` | Mini/Maxi/Pas/Unité, image G/D, orientation, coordonnées, calcul, formule, arrondi, score min/max, description |
| | `item_option` | Réponses de choix multiple |
| | `score_question` / `score_option` | Questions (Q1…) et réponses avec points |
| | `score_sous_total` / `score_sous_total_question` | Sous-totaux |
| Référentiel | `type_item` | Les 10 types de la fiche |
| Saisie | `kine`, `patient`, `formulaire` | Praticiens (profession, n° RPPS / ADELI / autre), patients (praticien référent), bilans (praticien auteur ; `modele_id` = modèle commun, version figée partagée ou copie propre au bilan ; `rev` = numéro de version) |
| Référentiel | `profession`, `modele_profession` | Professions (titre du PDF, numéros affichés) ; professions concernées par un modèle |
| | `reponse`, `reponse_option`, `reponse_score` | Valeurs : côté U/G/D, mode actif/passif, réponses cochées |
| | `formulaire_lateralite` | Latéralité choisie par section (G, D, Bilatéral, Néant) |

Le taux de remplissage est calculé par la page (items ayant au moins une valeur / items du modèle, arrondi à 0,1 %).

## Optimisations et corrections (fin v6.5)
- Les actions de simple lecture (liste patients, ouverture d'un bilan…) ne copient plus toute la base en mémoire : navigation plus fluide sur une grosse base.
- Liste des patients recalculée avec des index (gain ≈ ×10 sur 300+ patients).
- Enregistrement : le fichier n'est plus relu en entier avant chaque écriture (relecture seulement s'il a été modifié ailleurs).
- Annexe « Mobilités articulaires » : tolérance de la situation « norme » fixée à 5° (erreur usuelle du goniomètre) ; l'ancienne tolérance de 10 % était trop large pour les grandes amplitudes.
- Rotation de photo : le bouton est réactivé si l'opération échoue.
- **Latéralité par défaut = Néant pour les sections neutres** (lieu de vie, remarques, problèmes rencontrés, scores globaux : items de type texte / score / date ou au libellé neutre). Une section qui mélange items neutres et items latéralisés reste en Bilatéral par défaut. Les anciens bilans gardent leur choix ou celui déduit de leurs valeurs.
- **Modèles > « Compléter les bilans existants »** (rattrapage) : ajoute aux bilans déjà faits les chapitres et tests (FLACC, EMFG…) ajoutés au modèle commun après la création de leur structure. Aperçu et confirmation d'abord, **sauvegarde complète automatique avant** (dossier `sauvegardes/KinéKlic_avant-rattrapage_…`, jamais effacé). Strictement additif : rien n'est supprimé, aucune valeur saisie n'est modifiée (contrôle final, sinon tout est annulé). Un élément retiré exprès d'un bilan et créé avant sa copie n'est pas remis. Sans risque à relancer.
- Si « Compléter les bilans existants » répond « rien à ajouter », une fenêtre indique pour chaque modèle de bilan combien de bilans l'utilisent et si FLACC / EMFG y sont présents (diagnostic en lecture seule). Un test doit être importé dans le modèle qu'utilisent réellement les bilans.
- **Modèles > ouvrir un modèle > « Ajouter un test fourni »** : liste les tests du dossier `modeles-a-importer` (FLACC, EMFG…), cochés par défaut, et les ajoute en un clic au modèle ET aux bilans déjà faits (cases vides). Ceux déjà présents sont grisés. « Importer un fichier… » reste disponible pour un autre fichier .json.
- **Tests enroulables** (saisie) : un **groupe qui contient un test** (grille cotée : EMFG, Tinetti…) se plie **en entier** d'un clic sur son titre (un seul chevron pour tout le test, ses 11 items compris) ; un test isolé dans un chapitre (FLACC, DESS) se plie lui-même. Par défaut : **déroulé s'il est déjà rempli, enroulé sinon** ; une **coche verte** apparaît à côté du titre d'un test enroulé qui contient des valeurs. Les valeurs d'un test enroulé sont enregistrées normalement. « Tout déplier / Tout replier » agit aussi sur les tests ; le choix de l'utilisateur est conservé tant que le bilan reste ouvert.

## Organisation des bilans (proposition)
Dossier `organisation/` : `organisation.json` (16 catégories → sous-catégories → bilans, noms seulement), `icones/*.svg` (pictogrammes originaux) et `apercu.html` (aperçu des vignettes). Prêt à brancher sur l'écran « Nouveau bilan ».

### Modèles « Socle » (originaux)
`modeles-a-importer/SOCLE_*.json` : 7 chapitres génériques d'un bilan articulaire (Douleur, Trophicité, Mobilités, Musculaire, Fonctionnel, Objectifs, Traitements), à ajouter via « Ajouter un test fourni ». Rédaction propre à KinéKlic, côtés G/D activés là où c'est utile.

### Scores fournis
`modeles-a-importer/SCORE_*.json` : Constant (/100), SPADI, QuickDASH, DASH, avec cotation automatique et aide intégrée (description rédigée pour KinéKlic, références citées). Le score IFU n'est pas inclus : sa grille de cotation publiée n'a pas été retrouvée.

## Modèles « Familles » (décembre 2026)
Dans `modeles-a-importer/`, fichiers `FAMILLE__chapitre.json` (menu « Ajouter un test fourni ») : PREV (prévention 18-25 à 70-75 ans), SPORTSANTE, APA, COUREUR, LYMPH (lymphœdème, cancer du sein), RESPI (bronchiolite, mucoviscidose, pneumologie), PERINEAL, GERIATRIE, MAXILLO (maxillo, oro-facial, paralysie faciale), VESTIB, MCKENZIE, FORESTIER, TMO, NEURO. Intitulés cliniques génériques, rédigés pour KinéKlic (textes et illustrations originaux).
- Importer un chapitre à la fois dans le modèle voulu ; un intitulé déjà présent dans le modèle est refusé (« Déjà présent ») : renommer ou ignorer.
- Les listes de choix sont des versions raisonnables à compléter : modifiables ensuite dans le modèle.
- Scores fournis (cotation vérifiée dans la littérature, formulations propres, calcul automatique) : Constant, SPADI, QuickDASH, DASH, Oswestry, Québec, EIFEL, Tinetti, Harris, Lysholm, Lequesne genou, WOMAC, Cochin, Jorge-Wexner, Dallas, Ashworth modifiée, Get up and go (cotée 1-5), puis Berg, Barthel, Algoplus, DN4, HADS (sous-scores anxiété/dépression), Fagerström, CAST, Glasgow, Freyss (/30), Borg CR10, Borg RPE 6-20 Ricci-Gagnon (/45) et MMSE GRECO (/30) et TMM (/20) Ditrovie (10-50) Contilife (28 items, sous-totaux bruts) et IFU (/100).
- Ajoutés le 21/12 : Wang /12 (cotation vérifiée), Portmann /20 (points déduits de la structure, signalé dans la description), Examen analytique de la face /96 (cotation 0-4 donnée par la description du score).
- Non fournis (cotation non retrouvée ou formulaire introuvable en accès gratuit) : ARDS, FUGIA, Bilan autonomie rapide, AVQ /54.
- Les sources de chaque score et de chaque document utilisé sont dans `BIBLIOGRAPHIE.md`.

### Mise à jour — relevé complet des listes (décembre 2026)
Réécrits avec les listes de choix complètes complètes : **Forestier** (7 chapitres), **Maxillo-facial** (examen/douleur, mobilités et muscles, objectifs et traitements), **McKenzie lombaire** (`MCKLOMB__*`) et **McKenzie thoracique** (`MCKTHOR__*`).
Encore partiels (listes tronquées au premier relevé) : Anatomie (tests, objectifs, traitements), Prévention, Sport & Santé, Forestier hors liste, certains bilans Gériatrie/Neuro.

### Familles articulaires (relevé détaillé)
`CHEVILLE__*` (8 chapitres, avec latéralité G/D), `COUDE__*` (éléments propres au coude ; « Coude expert » = Coude avec plus de détails), `GENOU__*` (éléments propres au genou). Les parties communes (douleur, trophicité, objectifs, traitements) restent dans les fichiers `SOCLE_*`. `HANCHE__*`, `MAIN__*` (goniométrie complète des doigts II à V, bilan sensitif), `PIED__*`, `POIGNET__*` (tests spécifiques, force de préhension) ont été ajoutés ensuite. Restent à relever : Épicondylite, Coude opéré, Rachis, Tête.

- **RACHIS** (cervical, dorsal, lombo-sacré) : Douleur et trophicité, Morphostatique et posture, Mobilités et muscles du rachis, Fonction/objectifs/traitements. Épicondylite et Coude opéré reprennent le contenu COUDE. SPORTSANTE (adulte + enfant-ado) et COUREUR sont maintenant relevés intégralement. Relevés intégralement ensuite : GERIATRIE, APA, PREV (18-25 / 45-50 / 60-65 / 70-75 ans), PERINEAL (+ uro-gynéco), RESPI, LYMPH (membres inf. et sup., cancer du sein), NEURO (AVC/Neuro centrale, Parkinson et SEP identiques à l'AVC, Neuro périphérique), VESTIB, MCKCERV (McKenzie cervical = « Cancer special »), TMO (quadrants inférieur et supérieur), MAXILLO (Maxillo-facial, Oro-facial expert, Paralysie faciale). Bilans « complet » (Membre inf., Membre sup., Rachis) : relevés ; ils reprennent le contenu des modèles existants, et les champs manquants sont dans la famille COMPLETS. Scores toujours non fournis : ARDS, FUGIA, Bilan autonomie rapide, AVQ /54 (cotation du niveau intermédiaire inconnue).

- **AGGIR** : formulaire des 8 axes (cohérence, orientation, toilette, habillage, alimentation, élimination, transferts, déplacements intérieurs ; oui/partiellement/non) déduit du simulateur grille-aggir.fr, avec un champ GIR 1 à 6 à saisir. Le calcul officiel n'est pas reproduit.

- **ICOPE Step 1 (OMS)** : famille ICOPE, chapitre « ICOPE – Step 1 dépistage » (cognition, nutrition, vision, audition, psychologie, mobilité, actions prises). Grille de repérage sans score. Rappels : test de Whisper = chuchoter un mot de 2 syllabes derrière le sujet, à un bras tendu, doigt sur le tragus de l'autre oreille ; test de lever de chaise = 5 levers de suite, bras croisés, normal en moins de 14 s.

- **Fugl-Meyer** (v6.6) : FMA-UE moteur /66, sensibilité /12, mobilité passive /24, douleur /24 ; FMA-LE moteur /34, sensibilité /12, mobilité passive /20, douleur /20 (protocoles Université de Göteborg, usage non commercial avec citation). Les listes de sensibilité et de mobilité du membre inférieur ont été reconstituées d'un protocole mal mis en page : à vérifier.

- **ANAES 2003 (incontinence urinaire de la femme)** : scores IIQ-7 /21, UDI-6 /18, échelle MHU (sous-scores par symptôme), Ditrovie version longue (24 items) ; famille ANAES : questions ISQ de dépistage et saisie du pad-test 1 h (ICS).

## v6.7 — Catalogue de bilans (nouvel onglet « Catalogue »)
Remplace le flou de « Importer » : un écran unique pour choisir ce qu'on utilise, par catégorie, avec recherche.
- **Bilans prêts à l'emploi** (≈ 35, classés Bilans généraux / Anatomie / Neurologie / Gériatrie / Sport / Lymphoedème / Respiratoire / Uro-gynécologie / Méthodes / Maxillo-facial / Vestibulaire) : chaque carte indique le nombre de chapitres et d'items, le contenu, et si le bilan est déjà dans vos modèles.
- **Tests et scores** (≈ 60) rangés par thème (épaule-main, hanche-genou-cheville, rachis, neurologie, équilibre-autonomie-cognition, douleur, périnée, respiratoire, visage, prévention-psychologie), avec le total (/100…), une ligne de description et des mots-clés. On peut en cocher plusieurs.
- **« Utiliser pour un patient »** : choix du patient (déjà imposé quand on arrive depuis sa fiche : bouton « Catalogue de bilans »), puis soit **ajout à un bilan existant** du patient (seul ce bilan est modifié, valeurs déjà saisies intactes, aucun doublon : un test déjà présent est ignoré), soit **nouveau bilan** (le modèle commun correspondant est créé une seule fois puis réutilisé), soit **seulement ajout à mes modèles**.
- Sur la fiche d'un modèle, les boutons s'appellent désormais « Ajouter un test du catalogue » et « Importer un fichier .json (avancé) ».
- Nouvelles actions internes : `formulaire_ajouter`, `modele_depuis_groupes`. Test : `tests/ui.v78.test.js` (30 contrôles).

### Audit sécurité et corrections (v6.7)
- Politique de sécurité de contenu (CSP) ajoutée : aucune ressource externe, aucun cadre, aucun plug-in, pas de formulaire envoyé vers l'extérieur.
- Export CSV (bilan et évolution) : un texte saisi qui commence par `=`, `+`, `-` ou `@` est neutralisé (apostrophe) et ne peut plus devenir une formule Excel.
- Attribut `data-geo` du goniomètre échappé ; double clic sur « Valider » : l'action n'est exécutée qu'une fois (plus de bilan créé en double).
- Catalogue : lecture des modèles en parallèle.
- Vérifié : tous les textes affichés sont échappés ; ni `eval`, ni `document.write`, ni lien externe ; les noms de fichiers sont validés par le navigateur (pas de chemin relatif possible).

## v6.8 — Testing musculaire complet et mode d'emploi
- **Bilan « Testing musculaire complet »** (Catalogue › Anatomie) : 106 muscles ou groupes musculaires cotés de 0 à 5, classés en **Membres supérieurs** (ceinture scapulaire, épaule, coude et avant-bras, poignet, main et doigts, pouce), **Membres inférieurs** (hanche, genou, cheville et pied), **Tronc**, **Tête et cou** (cou, visage, mastication) et **Périnée** (échelle d'Oxford modifiée). Fichiers `modeles-a-importer/TESTING__*.json`.
- Chaque muscle porte une fiche **Description** (à déplier sous l'item) : anatomie (origine, terminaison, innervation), cinésiologie, réalisation du test (position, stabilisation, mouvement, résistance, substitutions), position en gravité éliminée et cotation 0 à 5.
- Les items de tout type peuvent maintenant afficher une **Description** (avant : seulement les scores).
- **Mode d'emploi** : onglet « Mode d'emploi » en haut de l'application, ouvrant `aide.html` (guide pas à pas, avec recherche, sans Internet).
- Sources du testing : voir `BIBLIOGRAPHIE.md`.


## Licence

KinéKlic est un logiciel libre et gratuit, publié sous licence **GNU GPL version 3** (voir le fichier `LICENSE`). Copyright © 2026 Gildas Ribot et Angus.

La licence couvre le programme. Les scores, échelles et textes issus de tiers conservent leurs propres conditions d'usage (voir `BIBLIOGRAPHIE.md`) ; les polices Roboto et Material Symbols sont sous licence Apache 2.0 (voir `fonts/`). Le programme est fourni sans aucune garantie : voir les mentions en bas du fichier `aide.html`.
