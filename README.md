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


## Mode d'emploi illustré

> Les captures viennent d'une base **fictive** (aucune donnée de patient). Les repères rouges numérotés renvoient aux légendes sous chaque image. La même aide, avec moteur de recherche, est dans l'application (`aide.html`).

### 1. Démarrer

1.  Copiez le dossier **KinéKlic** sur votre clé USB ou votre disque, par exemple `E:\KinéKlic`. Évitez la racine d'un lecteur : Chrome peut refuser l'accès.
2.  Ouvrez `index.html` avec **Google Chrome** ou **Microsoft Edge** (double-clic ou glisser le fichier dans le navigateur). Firefox ne convient pas : il ne peut pas écrire dans le dossier.
3.  **Première fois** : cliquez sur **\[Choisir le dossier KinéKlic…\]**, sélectionnez le dossier qui contient `index.html`, puis acceptez que le site *modifie les fichiers*.
4.  **Fois suivantes** : Chrome mémorise le dossier. Un clic sur **\[Ouvrir le dossier « KinéKlic »\]** suffit.
5.  Si la lettre de la clé change (E: devient F:) ou si vous changez de PC : **\[Choisir un autre dossier…\]** et resélectionnez KinéKlic.

<img src="img/aide/demarrage.png" width="800" alt="Écran de démarrage de KinéKlic" />

*Légende des repères rouges :*

1.  Cliquez ici, puis sélectionnez le dossier qui contient `index.html` et acceptez de « modifier les fichiers ».

> ⚠️ **Un seul onglet à la fois.** N'utilisez pas la navigation privée, ne l'ouvrez pas dans deux fenêtres, et fermez Chrome avant de retirer la clé.

> ℹ️ Aucune connexion Internet n'est nécessaire : les polices et les icônes sont dans le dossier.

### 2. Découvrir l'écran

| Élément (en haut)                      | À quoi il sert                                                                      |
|----------------------------------------|-------------------------------------------------------------------------------------|
| **Patients**                           | Liste des patients, recherche, création. Page d'accueil.                            |
| **Catalogue**                          | Bilans prêts à l'emploi et tests/scores à ajouter à un patient.                     |
| **Modèles**                            | Vos modèles de formulaire : modifier, dupliquer, importer, références d'amplitudes. |
| **Praticiens**                         | Les professionnels qui signent les bilans, leurs professions et numéros.            |
| **Mode d'emploi**                      | Ouvre cette aide dans un nouvel onglet.                                             |
| Icône **Données** (base de données)    | Dossier utilisé, dernier enregistrement, sauvegardes, restauration.                 |
| Icône **Journal** (reçu)               | Tous les messages et erreurs de la session (pastille rouge = erreur non lue).       |
| Icône **?**                            | Légende des icônes des items (type, bilatéral, vue Express, Auto'Eval).             |
| Champ **Clé du PDF ou nom du patient** | Recherche rapide : tapez la clé imprimée sur un PDF pour retrouver le bilan.        |

<img src="img/aide/ecran.png" width="800" alt="Écran principal : barre du haut et liste des patients" />

*Légende des repères rouges :*

1.  **Patients** : liste, recherche et création des patients (page d'accueil).
2.  **Catalogue** : bilans et tests prêts à l'emploi.
3.  **Modèles** : vos modèles de formulaire.
4.  **Praticiens** : les professionnels qui signent les bilans.
5.  **Mode d'emploi** : ouvre cette aide dans un nouvel onglet.
6.  **Données** : dossier utilisé, sauvegardes, restauration (la pastille rouge rappelle de faire une sauvegarde complète).
7.  **Journal** des messages et des erreurs.
8.  **?** : légende des icônes.
9.  **Recherche rapide** : tapez la clé d'un PDF ou le nom d'un patient.
10. **Recherche de patient** : nom, prénom, date de naissance, ville…
11. **Nouveau patient**.

### 3. Gérer les patients

#### Créer un patient

1.  Onglet **Patients** → **\[Nouveau patient\]**.
2.  Renseignez le nom et le prénom, puis, si vous le souhaitez, la date de naissance (jj/mm/aaaa), sexe, adresse, téléphone, e-mail, n° de sécurité sociale, praticien référent et notes.
3.  Validez avec le bouton **\[Enregistrer\]** : le patient est écrit immédiatement dans `gsaisie.json`.

<img src="img/aide/patient-nouveau.png" width="800" alt="Fenêtre « Nouveau patient »" />

*Légende des repères rouges :*

1.  Le **nom** est obligatoire.
2.  La **date de naissance** sert à calculer l'âge.
3.  Le **praticien référent** est proposé par défaut pour les nouveaux bilans.
4.  **Notes** libres sur le patient.
5.  **Enregistrer** : le patient est écrit tout de suite dans le fichier.

#### Retrouver un patient

- Tapez dans la zone de recherche : nom, prénom, date de naissance, ville, n° de sécurité sociale.
- Avec **3 lettres ou plus**, la recherche porte aussi sur le contenu des bilans (notes, textes saisis, légendes de photos, choix cochés, titres). L'extrait trouvé s'affiche sous le nom, avec le mot surligné.
- Cliquez sur le titre d'une colonne pour trier (1er clic croissant, 2e clic décroissant).

#### Modifier ou supprimer

Ouvrez la fiche du patient puis **\[Modifier\]** ou **\[Supprimer\]**. La suppression retire aussi tous ses formulaires : une confirmation indique leur nombre.

### 4. La fiche d'un patient

- **Fiche contexte patient** : morphostatique, anamnèse, contexte (taille, âge…), commune à *tous* les bilans. Cliquez sur **\[Remplir\]** ou **\[Modifier\]** ; son pourcentage de remplissage s'affiche.
- **Formulaires** : la liste des bilans (date, type, praticien, taux de remplissage, statut). Cliquez sur une ligne pour l'ouvrir ; l'icône « copier » duplique un bilan.
- **\[Démarrer un formulaire vierge\]** (premier bilan) ou **\[Nouveau bilan\]**.
- **\[Évolution\]** : tableau comparatif de tous les bilans (voir §11).
- **\[Catalogue de bilans\]** : ajoute un bilan ou un test à ce patient (voir §12).

<img src="img/aide/fiche.png" width="800" alt="Fiche d&#39;un patient" />

*Légende des repères rouges :*

1.  Retour à la liste des patients.
2.  **Catalogue de bilans** : ajouter un bilan ou un test à ce patient.
3.  **Modifier** la fiche du patient.
4.  **Fiche contexte patient** (commune à tous les bilans) : Remplir ou Modifier.
5.  **Évolution** : comparer les bilans dans le temps.
6.  **Nouveau bilan**.
7.  Un bilan : cliquez sur sa ligne pour l'ouvrir.
8.  **Dupliquer** ce bilan (les icônes suivantes servent à imprimer et à supprimer).

### 5. Créer un bilan

1.  Sur la fiche du patient : **\[Démarrer un formulaire vierge\]** ou **\[Nouveau bilan\]**.
2.  Choisissez le **modèle** dans la liste : d'abord **Mes bilans** (ceux que vous avez déjà utilisés ou créés, filtrés selon la profession du praticien), puis tout le **Catalogue** (bilans complets classés par catégorie, et tests ou scores isolés). Un bilan du catalogue est ajouté automatiquement à « Mes bilans » à sa première utilisation. Puis la date, le type (*Initial, Intermédiaire, Final, Autre*), le praticien et le titre.
3.  Pour un patient déjà suivi, deux options :
    - **Repartir de zéro** : aucun item rempli (la fiche contexte reste commune).
    - **Reprendre un bilan précédent** : toutes ses valeurs sont recopiées pour être modifiées ; l'original n'est pas touché.
4.  Validez : le bilan s'ouvre en **brouillon**.

<img src="img/aide/nouveau-bilan.png" width="800" alt="Fenêtre « Nouveau formulaire »" />

*Légende des repères rouges :*

1.  **Modèle** : d'abord « Mes bilans », puis tout le catalogue.
2.  **Date** de la consultation.
3.  **Type de bilan** : Initial, Intermédiaire, Final ou Autre.
4.  **Praticien** qui signe le bilan.
5.  **Créer** : le bilan s'ouvre, prêt à remplir.

**Dupliquer** (bouton en haut du bilan ou icône de la liste) crée une nouvelle consultation reprenant toutes les valeurs : textes, angles, choix, scores, côtés.

### 6. Remplir un bilan

#### La page du bilan

- **En-tête** : date, type de bilan, praticien, titre, statut (*Brouillon* ou *Terminé*).
- **Rubriques** (en rouge) contenant des **groupes** (en bleu) qui contiennent les **items**. Cliquez sur un titre pour replier ou déplier ; **\[Tout déplier\]** / **\[Tout replier\]** agissent sur toute la page.
- **Panneau de droite** : taux de remplissage (jauge et détail par rubrique, avec un lien vers chaque rubrique), case **Vue Express**, bouton **\[Enregistrer\]** et menu **\[Exporter\]**.

<img src="img/aide/bilan.png" width="800" alt="Page d&#39;un bilan" />

*Légende des repères rouges :*

1.  **En-tête** : date, type de bilan, praticien, titre et statut (Brouillon ou Terminé).
2.  **Structure** : modifier la structure de ce bilan seulement.
3.  **Mobilités par articulation** : choisir les articulations à mesurer.
4.  **Dupliquer** : nouvelle consultation reprenant les valeurs.
5.  **Tout déplier** / **Tout replier** : agit sur toutes les rubriques.
6.  Une **rubrique** : cliquez sur son titre pour la déplier ou la replier (0 / 4 = items remplis sur items).
7.  **Taux de remplissage** du bilan.
8.  **Vue Express** : masque les items marqués « Masquer en vue Express ».
9.  **Enregistrer** (raccourci `Ctrl`+`S`).
10. **Exporter** : PDF, CSV ou JSON.
11. **Par chapitre** : avancement de chaque rubrique ; cliquez pour y aller.

#### Côtés droit et gauche

Les items « bilatéraux » ont une colonne pour chaque côté. Vous pouvez choisir, pour une section, **Bilatéral, Droite, Gauche ou Néant** : les valeurs du côté masqué ne sont *jamais effacées* et reviennent si vous repassez en Bilatéral.

<img src="img/aide/douleur.png" width="800" alt="Une rubrique dépliée : la douleur" />

*Légende des repères rouges :*

1.  **Latéralité de la section** : Gauche, Droite, Bilatéral ou Néant (les valeurs d'un côté masqué ne sont pas effacées).
2.  **Curseur** : ici, l'échelle EVA de 0 à 10.
3.  **Case de saisie** : tapez directement le chiffre.
4.  **Effacer** la valeur.
5.  **Icônes** du type d'item (survolez-les pour lire l'explication) : ici une règle EVA, saisie à gauche et à droite.
6.  Chaque **côté** a sa propre colonne.

#### Vue Express

Cochez **Vue Express** pour masquer les items marqués « Masquer en vue Express » : utile pour une consultation courte.

#### Notes et photos par rubrique

- En bas de chaque rubrique, un cadre jaune **Notes** accueille les remarques non prévues. Il est imprimé sous la rubrique.
- Cadre **Photos** → **\[Ajouter une photo\]** (depuis le disque ou l'appareil photo). La photo est réduite automatiquement et rangée dans le dossier `image` ; on peut la tourner (↺ ↻), l'agrandir (clic) et modifier sa légende.

<img src="img/aide/notes-photos.png" width="800" alt="Photos et notes d&#39;une rubrique" />

*Légende des repères rouges :*

1.  Cadre **Photos** de la rubrique.
2.  **Ajouter une photo** (depuis le disque ou l'appareil photo).
3.  Cadre **Notes** : remarques libres, imprimées sous la rubrique.
4.  **Photo** : ajouter une photo depuis le cadre Notes.

#### Enregistrer

- Cliquez sur **\[Enregistrer\]** ou appuyez sur `Ctrl`+`S`. Un indicateur à côté du titre signale les modifications non enregistrées.
- Le programme refuse (sans rien enregistrer) une date impossible, un EVA hors de 0-10, un testing hors de 0-5, un angle ou une règle hors bornes.
- Statut : *Brouillon* pendant la saisie, *Terminé* quand le bilan est finalisé.

### 7. Les types d'items

| Type                  | Comment le remplir                                            |
|-----------------------|---------------------------------------------------------------|
| Numérique             | Tapez un nombre.                                              |
| Texte libre           | Zone de texte multiligne.                                     |
| Date                  | Sélecteur de date.                                            |
| Oui / Non             | Deux boutons (Oui = 1, Non = 0).                              |
| Règle EVA             | Curseur de 0 à 10 (douleur).                                  |
| Testing               | Six boutons de 0 à 5 (voir §9).                               |
| Règle numérique       | Curseur avec min, max, pas et unité (périmètres, distances…). |
| Mesure angulaire      | Goniomètre actif / passif (voir §8).                          |
| Choix multiple        | Pastilles à cocher.                                           |
| Questionnaire / Score | Une réponse par question, total calculé (voir §10).           |

La **légende des icônes** (bouton **?** en haut) rappelle les icônes de chaque item : type, bilatéral, masqué en vue Express, Auto'Eval (rempli par le patient).

<img src="img/aide/legende.png" width="800" alt="Légende des icônes (bouton ?)" />

*Légende des repères rouges :*

1.  Le bouton **?** en haut de l'écran ouvre cette fenêtre : types d'items, options (bilatéral, vue Express, Auto'Eval).

### 8. Mesurer des angles (goniomètre)

1.  Dans un item « Mesure angulaire », choisissez le mode **Actif** ou **Passif** sous le schéma : chaque mode a sa valeur.
2.  Réglez l'angle de 4 façons : boutons **− / +** (1°), **curseur**, **saisie directe**, ou **glisser le point vert** sur le schéma.
3.  Le **bras bleu** est la position de départ, le **point rouge** l'axe de l'articulation, le **point vert** le point atteint ; le secteur coloré donne l'angle.
4.  Le schéma est **inversé automatiquement** quand le côté saisi diffère du côté de l'image.
5.  Sous le schéma, l'amplitude de référence (norme de l'adulte sain) est rappelée ; elle est modifiable dans **Modèles → Références d'amplitudes**.

<img src="img/aide/goniometre.png" width="800" alt="Mesure d&#39;un angle avec le goniomètre" />

*Légende des repères rouges :*

1.  **Schéma** : bras bleu = position de départ, point rouge = axe de l'articulation, point vert = position atteinte (glissez-le).
2.  **Actif / Passif** : chaque mode a sa propre valeur.
3.  **Curseur et boutons − / +** (1° par clic).
4.  **Saisie directe** de l'angle en degrés.

#### Mobilités par articulation

Dans un bilan, le bouton **\[Mobilités par articulation\]** ouvre la liste des articulations (épaule, coude, poignet, main, hanche, genou, cheville, rachis cervical, dorsal, lombaire). **Cochez** pour ajouter, **décochez** pour retirer de *ce bilan seulement* ; un champ déjà rempli n'est jamais supprimé sans votre accord.

<img src="img/aide/mobilites-dialog.png" width="800" alt="Fenêtre « Mobilités par articulation »" />

*Légende des repères rouges :*

1.  Cochez une articulation (ici l'épaule) : ses champs de mesure sont ajoutés au bilan.
2.  … et le genou, par exemple.
3.  **Appliquer** : les rubriques apparaissent à la fin du bilan.

### 9. Le testing musculaire

Un item « Testing » se cote de **0 à 5** : 5 normal ; 4 contre résistance modérée ; 3 contre la pesanteur ; 2 gravité éliminée ; 1 contraction sans mouvement ; 0 aucune contraction.

#### Bilan « Testing musculaire complet »

1.  Onglet **Catalogue** → catégorie **Anatomie** → carte **Testing musculaire complet**.
2.  **\[Utiliser pour un patient\]** : choisissez le patient et le mode (nouveau bilan, ajout à un bilan existant ou ajout aux modèles).
3.  Le bilan est classé par région : **Membres supérieurs** (ceinture scapulaire, épaule, coude et avant-bras, poignet, main et doigts, pouce), **Membres inférieurs** (hanche, genou, cheville et pied), **Tronc**, **Tête et cou**, **Périnée**.
4.  Sous chaque muscle, la rubrique **Description** (à déplier) rappelle l'anatomie, la cinésiologie, la réalisation du test, la position en gravité éliminée et la cotation.

<img src="img/aide/testing.png" width="800" alt="Testing musculaire d&#39;un muscle" />

*Légende des repères rouges :*

1.  **Latéralité** de la section.
2.  **Cotation de 0 à 5** : un clic par côté.
3.  **Description** : à déplier pour lire l'anatomie, la réalisation du test et la cotation.

> ℹ️ Le plancher pelvien se cote avec l'échelle d'Oxford modifiée. Pour les muscles respiratoires, la cotation est indicative (privilégier PImax / PEmax).

### 10. Les scores et questionnaires

- Chaque question a ses réponses cotées ; le **total** se calcule automatiquement.
- Un test se **déplie et se replie** en cliquant sur son titre ; une coche verte indique un test rempli.
- Sous le titre, **Description** donne la consigne, l'interprétation et la source.
- L'interprétation (par exemple « score \> 6 : texte ») s'affiche automatiquement selon le résultat.
- Dans le PDF, le corps du bilan donne le résultat et l'interprétation ; le détail complet est en **Annexes**.

<img src="img/aide/score.png" width="800" alt="Un score (indice de Barthel)" />

*Légende des repères rouges :*

1.  L'icône **Σ** indique un questionnaire ou un score.
2.  **Description** : consignes, interprétation et source.
3.  Une **réponse par question** dans la liste.
4.  Le **total** se calcule tout seul.

### 11. Imprimer, exporter, suivre l'évolution

#### Menu Exporter

| Choix                               | Résultat                                     |
|-------------------------------------|----------------------------------------------|
| Imprimer / PDF – items remplis      | Seuls les items renseignés, mise en page A4. |
| Imprimer / PDF – formulaire complet | Tous les items, y compris vides.             |
| CSV                                 | Fichier Excel (séparateur « ; »).            |
| JSON                                | Copie des données du bilan.                  |

<img src="img/aide/export.png" width="800" alt="Menu Exporter" />

*Légende des repères rouges :*

1.  **PDF / impression des items remplis**.
2.  **PDF / impression du formulaire complet**.
3.  **CSV** pour Excel.
4.  **JSON** : copie des données du bilan.

Pour obtenir un fichier PDF : dans la fenêtre d'impression du navigateur, choisissez **Enregistrer au format PDF**. Le PDF contient l'en-tête patient et praticien, les rubriques, les valeurs, les schémas goniométriques avec leurs références et les annexes des scores.

#### Évolution

1.  Fiche du patient → **\[Évolution\]**.
2.  Le tableau compare tous les bilans par date. Les items sont rapprochés d'un bilan à l'autre, même si le modèle a évolué.
3.  Cochez **Graphiques** pour joindre une courbe par item chiffré (angles avec bande verte de la norme, EVA, testing, scores) ; le tout s'imprime.

<img src="img/aide/evolution.png" width="800" alt="Écran Évolution" />

*Légende des repères rouges :*

1.  **Valeurs chiffrées uniquement** : masque les textes et les choix.
2.  **Graphiques** : joint une courbe par item chiffré.
3.  **CSV** (Excel).
4.  **Imprimer / PDF**.
5.  Date d'un bilan : un clic ouvre ce bilan.
6.  Valeur de l'item pour chaque bilan : cliquez la ligne pour voir son graphique.
7.  Colonne **Évolution** : écart, flèche de tendance et mini-courbe.

<img src="img/aide/evolution-graphe.png" width="800" alt="Graphique d&#39;un item" />

*Légende des repères rouges :*

1.  La **courbe** : dates des bilans en abscisse, valeurs en ordonnée.
2.  Le **tableau** des points.
3.  **Fermer**.

### 12. Le Catalogue de bilans

1.  Onglet **Catalogue** (ou bouton **Catalogue de bilans** sur la fiche d'un patient, qui impose alors le patient).
2.  Deux sources : **Bilans fournis** (bilans prêts à l'emploi, par catégorie) ou **Mes modèles**.
3.  Filtrez avec la barre de recherche ou les puces **Bilans** / **Tests et scores**. Cochez un ou plusieurs tests.
4.  **\[Utiliser pour un patient\]** : choisissez entre
    - **Ajout à un bilan existant** du patient : seul ce bilan est modifié, les valeurs déjà saisies restent intactes, un test déjà présent est ignoré ;
    - **Nouveau bilan** ;
    - **Seulement ajout à mes modèles**.

<img src="img/aide/catalogue.png" width="800" alt="Catalogue de bilans" />

*Légende des repères rouges :*

1.  **Bilans fournis** : bilans et tests prêts à l'emploi.
2.  **Mes bilans** : ceux que vous avez déjà utilisés.
3.  **Recherche** d'un bilan, d'un score ou d'un mot-clé.
4.  **Filtres** : Tout, Bilans prêts à l'emploi, Tests et scores.
5.  **Voir le contenu** d'un bilan avant de l'utiliser.
6.  **Utiliser pour un patient**.
7.  **Mes modèles** : ajoute le bilan à vos modèles, sans patient.

<img src="img/aide/catalogue-tests.png" width="800" alt="Catalogue : choisir des tests" />

*Légende des repères rouges :*

1.  Cochez un premier test…
2.  … et un second.
3.  **Utiliser pour un patient** : les tests cochés sont ajoutés ensemble.

### 13. Modifier les modèles

#### Modèle commun et bilan

- Un nouveau bilan utilise le **modèle commun**. Si vous modifiez ce modèle (ajout, retrait, renommage), les anciens bilans gardent leur structure d'origine et leurs valeurs. Les **ajouts** sont reportés dans les anciens bilans avec des cases vides.
- Le bouton **\[Structure\]** d'un bilan ouvre l'éditeur sur la structure de ce bilan seul.
- **Enregistrer comme modèle commun** transforme ce bilan en modèle réutilisable.

#### Éditer

1.  Onglet **Modèles** → **\[Modifier\]** un modèle.
2.  L'arborescence **rubrique › groupe › item** permet d'ajouter, déplacer (flèches haut/bas) et supprimer.
3.  La fiche **Modification item** règle le nom, les tags, le type (10 types), les options **Bilatéral**, **Masquer en vue Express**, **Auto'Eval**, **Obligatoire**, et la configuration propre au type (réponses d'un choix ; min, max, pas, unité d'une règle ; angle min/max et orientation 1 à 8 d'un goniomètre ; questions, sous-totaux, formules et description d'un score).
4.  Autres boutons : **\[Ajouter un test du catalogue\]**, **\[Importer un fichier .json (avancé)\]**, **\[Références d'amplitudes\]**, duplication et export JSON d'un modèle.

<img src="img/aide/modeles.png" width="800" alt="Liste des modèles" />

*Légende des repères rouges :*

1.  **Références d'amplitudes** : valeurs de référence des angles, modifiables.
2.  **Compléter les bilans existants** : reporte dans les anciens bilans les tests ajoutés au modèle (rien n'est effacé).
3.  **Nouveau modèle**.
4.  Un modèle : cliquez sur sa ligne pour l'éditer.
5.  **Dupliquer** (puis exporter en JSON, supprimer).

<img src="img/aide/editeur.png" width="800" alt="Éditeur de modèle" />

*Légende des repères rouges :*

1.  **Enregistrer** les changements du modèle.
2.  **Ajouter un test du catalogue**.
3.  **Importer un fichier .json** (avancé).
4.  **Chapitre** : ajouter une rubrique.
5.  **Bilatéral** : le modèle est saisi à gauche et à droite.
6.  **Professions concernées** : aucune case cochée = proposé à toutes les professions.

> ⚠️ Changer le **type** d'un item déjà rempli supprime ses valeurs (une confirmation est demandée). Un modèle dont des bilans dépendent ne peut pas être supprimé : décochez « Actif ».

### 14. Praticiens et professions

- Onglet **Praticiens** : ajoutez, modifiez ou désactivez un praticien (nom, profession, spécialité, structure, numéros).
- Bouton **\[Professions\]** : liste modifiable (kinésithérapeute, ergothérapeute, orthophoniste, psychomotricien, ostéopathe…). Chaque profession a son titre de PDF et ses numéros affichés (RPPS, ADELI, autre numéro).
- Un modèle peut être réservé à certaines professions (cases « Professions concernées » dans l'éditeur).

<img src="img/aide/praticiens.png" width="800" alt="Liste des praticiens" />

*Légende des repères rouges :*

1.  **Professions** : liste modifiable.
2.  **Nouveau praticien**.
3.  Un praticien : cliquez sur sa ligne pour modifier sa fiche.
4.  **Afficher les inactifs**.

### 15. Sauvegarder et restaurer

#### Ce qui est fait automatiquement

- Chaque action est écrite **immédiatement** dans `gsaisie.json` et **relue** pour vérification.
- Une copie par jour dans `sauvegardes/` (30 jours) et une copie tournante (10 dernières).
- Les photos sont copiées dans `sauvegardes/images`.

#### Sauvegarde complète en un clic

1.  Icône **Données** → **\[Sauvegarde complète\]**.
2.  Choisissez **Vers un autre disque / dossier…** (recommandé) ou **Dans le dossier « sauvegardes »**.
3.  Un sous-dossier daté contient le fichier de données et toutes les photos.

#### Restaurer

1.  Icône **Données** → **Restaurer une sauvegarde**.
2.  Choisissez une sauvegarde complète, une copie du jour ou une copie automatique.
3.  L'état actuel est **copié en entier avant tout remplacement** (jamais effacé automatiquement).

#### Autres actions

- **\[Télécharger une copie\]** de `gsaisie.json`.
- **Changer de dossier** pour utiliser un autre exemplaire de KinéKlic.

<img src="img/aide/donnees.png" width="800" alt="Fenêtre « Données »" />

*Légende des repères rouges :*

1.  **Sauvegarde complète vers un autre disque** (recommandé).
2.  **Sauvegarde complète dans le dossier « sauvegardes »** de la clé.
3.  **Liste des copies** à restaurer.
4.  **Restaurer depuis le dossier** d'une sauvegarde complète.
5.  **Télécharger une copie** de `gsaisie.json`.
6.  **Changer de dossier**.

> ⚠️ Les données de santé du fichier ne sont **pas chiffrées**. Utilisez une clé ou un disque chiffré (BitLocker To Go, par exemple) et gardez une sauvegarde sur un autre disque.

### 16. Le journal des messages

- L'icône **Journal** (reçu) liste tous les messages et erreurs ; la pastille rouge compte les erreurs non lues.
- Filtrer « erreurs et avertissements seulement », puis **\[Copier tout\]** pour joindre le texte à une demande d'aide.
- Le journal est conservé si vous rechargez la page, et effacé à la fermeture de l'onglet.

<img src="img/aide/journal.png" width="800" alt="Journal des messages" />

*Légende des repères rouges :*

1.  **Copier tout** : copie le texte pour le joindre à une demande d'aide.
2.  **Erreurs et avertissements seulement**.

### 17. Problèmes fréquents

| Symptôme                                             | Solution                                                                                                                                 |
|------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------|
| La page demande toujours de choisir le dossier       | Utilisez Chrome ou Edge, hors navigation privée ; cliquez sur **Choisir le dossier KinéKlic…** et acceptez la modification des fichiers. |
| « Fichier modifié ailleurs » / enregistrement refusé | Un autre onglet ou un autre PC a modifié `gsaisie.json`. Rechargez la page (`F5`) : rien n'a été écrasé.          |
| Message d'erreur à l'écriture                        | Clé débranchée ou disque plein : l'ancienne version est remise en place. Reconnectez, puis recommencez. Voir le **Journal**.             |
| Un item n'apparaît pas                               | Décochez **Vue Express** ; vérifiez le côté choisi (Bilatéral, Droite, Gauche) ; la section est peut-être repliée.                       |
| Une valeur disparaît de l'écran                      | Le côté masqué est conservé : repassez en Bilatéral.                                                                                     |
| Le PDF ne s'enregistre pas                           | Dans l'impression du navigateur, choisissez « Enregistrer au format PDF ».                                                               |
| La lettre de la clé a changé                         | **Choisir un autre dossier…**, puis resélectionnez KinéKlic.                                                                             |

### 18. Raccourcis et conseils

#### Au clavier

- `Ctrl`+`S` : enregistrer le bilan. `Ctrl`+`Z` / `Ctrl`+`Y` : annuler / rétablir (aussi les boutons « Annuler » et « Rétablir » de la carte « Confort de saisie »).
- **Testing musculaire** : sur une cotation, tapez `0` à `5` : la valeur est enregistrée et le focus passe à la cotation suivante (gauche, droite, muscle suivant…). `Tab` / `Maj`+`Tab` : suivante / précédente sans valider ; `←` `→` : choisir une valeur sans passer à la suivante.
- `Entrée` dans un champ chiffré ou de texte court : passe au champ suivant.
- `F1` (ou « Mode d'emploi ») : ouvre l'aide directement à la rubrique de l'écran affiché.
- `Échap` : fermer une photo agrandie ou une fenêtre.

#### Confort de saisie (réglages propres à cet ordinateur)

- **Testing musculaire** : toujours affiché en vue compacte, une ligne par muscle (gauche et droite côte à côte) ; la description reste dans le volet « Description ».
- **Enregistrement automatique** (désactivé par défaut) : toutes les 60 s s'il y a des modifications, avec l'indication « ✓ Enregistré automatiquement à hh:mm » à côté du titre.
- **Reprendre où j'en étais** : bouton en haut du bilan, qui revient au dernier champ touché. Sur la fiche du patient, « Reprendre le brouillon » rouvre le dernier bilan non terminé.
- La rubrique en cours est surlignée dans « Par chapitre » ; cliquez dessus pour y aller.
- **Favoris** : dans le Catalogue, l'étoile épingle un bilan ou un test (affiché en premier) ; le filtre « ★ Favoris » ne montre qu'eux.
- **Thème** (bouton lune en haut) : automatique, sombre ou clair. **Mode tactile** (bouton main) : boutons et champs plus grands pour une tablette.

#### Sauvegardes et mises à jour

- Un petit nombre de jours rouge à côté de l'icône « Données » indique l'ancienneté de la dernière sauvegarde complète (conseillée au moins une fois par semaine).
- Fenêtre « Données » → **Mises à jour** : « Vérifier maintenant » consulte GitHub (un seul petit fichier, aucune donnée de patient). Si une nouvelle version existe, l'application la **propose** : **Installer maintenant** (sauvegarde complète automatique, téléchargement vérifié des seuls fichiers de l'application modifiés, **vos données ne sont jamais touchées**), télécharger le ZIP à la place, plus tard, ou ignorer cette version. Rien n'est installé sans votre clic. La vérification automatique au démarrage est désactivée par défaut.
- Faites une **sauvegarde complète** avant toute mise à jour. Pour mettre à jour, remplacez `index.html`, `aide.html`, `js/`, `img/` et `modeles-a-importer/` en conservant `gsaisie.json`, `image/` et `sauvegardes/`.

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

## Nouveautés v6.9 – confort de saisie

- **Testing plus rapide** : touches 0 à 5 pour coter et passer à la suivante, Tab / Maj+Tab, affichage compact (une ligne par muscle).
- **Annuler / rétablir** (Ctrl+Z / Ctrl+Y), indicateur « Enregistré à hh:mm », enregistrement automatique facultatif.
- **Reprise** : « Reprendre où j'en étais » dans un bilan, « Reprendre le brouillon » sur la fiche patient, rubrique en cours surlignée.
- **Catalogue** : favoris (étoile) affichés en premier.
- **Thème** automatique / sombre / clair, **mode tactile**, **aide contextuelle** (F1).
- **Mises à jour** (v6.10) : vérification facultative sur GitHub (fenêtre « Données »). Si une version plus récente existe, l'appli la propose : **Installer maintenant** (sauvegarde complète automatique, téléchargement vérifié des seuls fichiers modifiés, jamais vos données), télécharger le ZIP, plus tard, ou ignorer. Rien ne s'installe sans votre clic ; vérification automatique désactivée par défaut.
- Rappel de sauvegarde : nombre de jours depuis la dernière sauvegarde complète à côté de l'icône « Données ».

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
