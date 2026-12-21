# Vérification du relevé des modèles et des tests

## Relevé du modèle source (Paramètres › éditeur du modèle « Neuro Centrale »)
- **144 items** : clic sur l'item, puis **Modifier**. Lecture complète de la fiche « Modification item », puis fermeture par le bouton gris (Annuler).
- **9 scores** : lecture en plus des onglets S.totaux, Formules et Description.
- **16 rubriques et 16 groupes** : lecture de la fiche « Modification rubrique » ou « Modification groupe ». Elle contient un seul champ : le nom.
- **Relevé en lecture seule** : aucune requête d'écriture (POST, PUT, PATCH, DELETE) n'a été émise pendant le relevé.

## Rapprochement fiches ↔ données
Pour chacun des 144 items, j'ai comparé ces éléments entre la fiche affichée et les données source :
- nom, tags, type ;
- Bilatéral, Masquer en vue Express, Auto'Eval, côté de l'image ;
- nombre et contenu de toutes les valeurs (réponses, questions, libellés, points, mini, maxi, pas, unité).

Le contenu des valeurs a été comparé par une empreinte calculée sur le texte exact.
Résultat : **144/144 identiques**, après les corrections suivantes, détectées grâce aux fiches :
- « Altération  majeure » (double espace) dans Orientation spatiale, Mémoire et Langage ;
- « Initiation  de la marche » (double espace) dans Tinetti, Q10 ;
- « Instable » suivi d'une espace finale, dans Tinetti, Q7 ;
- « à 8   : » (3 espaces) dans la description du Bilan autonomie rapide.

## Points à connaître
- **Unité des mesures angulaires** : la fiche affiche « Degré », mais la donnée enregistrée dans la source est « Degrès ». GSAISIE stocke « Degré », le libellé visible.
- **Types « Date » et « Testing »** : ils existent dans la fiche mais aucun item ne les utilise. Leur code de référence est inconnu (`code_ref` vide). Dans KinéKlic, Testing est saisi sur une cotation de 0 à 5. C'est une **hypothèse** à valider.
- **Oui/Non** : KinéKlic enregistre Oui = 1 et Non = 0. Dans la démo, les valeurs source 1 et 2 sont converties en 1 (Oui) et 0 (Non). C'est une interprétation, non vérifiée à la source.
- **Formule personnalisée** (scores) : elle est enregistrée mais pas encore calculée à la saisie. Le total affiché est la somme des points, comme le « Calcul automatique » des 9 scores du modèle. « Arrondir » est décoché pour les 9 scores.
- **Non repris** : les vignettes d'orientation `angle_1` à `angle_8` (seul le numéro est conservé), les images importées (chemin seulement) et la configuration des colonnes d'écran de la source.
- **Praticien de démonstration** : RIBOT Gildas. Le nom est confirmé par le compte Google affiché dans Drive.

## Tests réalisés (MySQL 8.0.46, PHP 8.3, Chromium headless)
- Construction de la base de zéro, scripts rejoués deux fois sans doublon. `04_verification.sql` : 20/20 OK.
- Enregistrement des 144 items depuis l'éditeur sans les modifier : modèle strictement identique après coup (7 tables comparées).
- Duplication du modèle (32 paragraphes, 144 items, 317 réponses, 56 questions, 165 réponses de score), puis suppression du modèle dupliqué.
- Parcours complet dans le navigateur :
  1. recherche et création d'un patient ;
  2. création d'un formulaire vierge, puis saisie de texte, choix, Oui/Non, EVA, score GCS (total 15) et angle G/D ;
  3. taux affiché 4,2 % (6/144), enregistrement, rechargement : valeurs conservées ;
  4. impression et PDF, export CSV (147 lignes) ;
  5. ajout puis suppression d'un item dans l'éditeur.
- Démo Harry POTTER : 33 items remplis, taux 22,9 %. Aucune erreur JavaScript.

## Tests v3 (MariaDB 10.11 + MySQL 8, PHP 8.3, Chromium headless)
- `install.php` :
  - installation neuve : 24/24 OK ;
  - mise à niveau d'une base v2 contenant des données : 24/24 OK, colonnes et tables ajoutées sans perte.
- Contexte patient importé : 5 paragraphes, 15 items, 35 réponses. Démo Harry POTTER : 10 valeurs de contexte (taille 181 cm, poids 70 kg, etc.).
- Recherche par clé : « potha » trouve `POTHA-260609-…` ; Entrée ouvre le formulaire.
- Goniomètre : un glissement sur le schéma modifie la valeur (bornée par Angle Min/Max). La case et le curseur restent synchronisés.
- Latéralité : passage de la section Coude en « Droite » puis retour en « Bilatéral » : la valeur Gauche saisie est conservée.
- Enregistrement puis rechargement : valeurs conservées (D actif, G passif, EVA).
- PDF A4 de 3 pages, sections dans l'ordre Morphostatique › Anamnèse › Contexte patient › Synthèse… ; pied de page numéroté 1/3, 2/3, 3/3.
- Aucune erreur JavaScript.

## Hypothèses v3
- **Orientations 1 à 8** : la correspondance vient de la géométrie des données source (position des points rouge et bleu de chaque item) et de la disposition des vignettes dans la fiche :
  - 1-2 : bras de référence vers le haut ;
  - 3-4 : vers le bas ;
  - 5 et 7 : vers la gauche ;
  - 6 et 8 : vers la droite.
  Le sens de rotation est déduit des vignettes. Vérification visuelle conseillée sur quelques items après ajout des images.
- **Repère des coordonnées** : supposé être un cadre de 230 × 230 px. Les coordonnées vont jusqu'à 203 ; la taille réelle du cadre est inconnue.

## Tests v6 (stockage JSON)
Environnement : Chromium 14x (Playwright), Node 22, PHP 8.3 + MariaDB 10.11 pour la comparaison.
- **Équivalence avec api.php** : un même scénario de 90 contrôles est exécuté sur l'ancienne API (PHP/MySQL) et sur `js/gildas-data.js`, à partir de la même base de démonstration. Il couvre toutes les actions : kinés, patients, modèles, duplication, paragraphes, items (choix, score, règle, changement de type), déplacements, suppressions en cascade avec et sans confirmation, contexte, bilans, enregistrement, recherche par clé, exports CSV et JSON.
  - Résultat : réponses identiques, export CSV identique octet pour octet, et les 17 tables sont identiques en fin de scénario.
  - Seul écart : les numéros internes des nouvelles réponses. MySQL laisse des trous dans ses compteurs ; le JSON numérote sans trou. C'est sans effet sur l'application.
- **Persistance réelle** (API File System Access, sur un dossier de test du navigateur) :
  - écran d'ouverture, choix du dossier, réouverture automatique au rechargement ;
  - création de patient, fiche contexte, nouveau bilan, saisie et enregistrement ;
  - relecture de `gsaisie.json` sur le disque, puis valeurs retrouvées après rechargement ;
  - sauvegarde du jour créée dans `sauvegardes/` ;
  - exports CSV et JSON, vue PDF, vue Évolution, chapitres repliables ;
  - import d'image écrit dans `img/items/` ;
  - modification concurrente du fichier détectée et refusée, avec annulation en mémoire ;
  - base neuve créée depuis `base-neuve.json` ;
  - aucune erreur JavaScript.
- **Ouverture en file://** : la page démarre, les icônes et les polices se chargent depuis `fonts/`, et l'API de choix de dossier est disponible.
- **Non testé ici** : la fenêtre Windows de choix du dossier et la demande d'autorisation de Chrome, qui ne peuvent pas être automatisées, ainsi qu'une vraie clé USB.
- **Observé en test** : Chromium se ferme quand un dossier mémorisé est relu dans un profil de navigation privée. Ce n'est pas le cas dans un profil normal. D'où la consigne : pas de navigation privée.

## Tests de la duplication (v5.3 SQL / v6.1 JSON)
- **Comparaison des deux versions** : la nouvelle action `formulaire_dupliquer` est exécutée sur api.php (PHP 8.3 + MariaDB 10.11) et sur js/gildas-data.js, à partir de la même base. Le bilan source a 35 réponses, dont une cotation de score et une latéralité.
  - La copie est identique à la source : valeurs, réponses cochées, cotations, latéralité.
  - Les résultats sont identiques entre PHP et JSON : en-tête, statut brouillon, taux, clé.
  - Les refus sont identiques : duplication de la fiche contexte, bilan inexistant.
- **Interface, testée dans les deux versions sous Chromium** :
  - duplication depuis la fiche patient, puis depuis le bouton du formulaire ;
  - en-tête de la copie (date, type, statut, titre, kiné) ;
  - modification de la copie, avec le bilan d'origine inchangé ;
  - vue Évolution à 3 bilans ;
  - aucune erreur JavaScript.

## Tests v5.4 (SQL) / v6.2 (JSON) : professions et modèle propre à chaque bilan
- **Migration SQL v5.3 → v5.4** : des bilans créés avec la v5.3 (démo, bilan dupliqué, nouveau patient, cotation de score, latéralité) ont été relus après install.php, sans remise à zéro.
  - Chaque bilan a son propre modèle.
  - Valeurs, options, cotations et latéralités sont identiques, comparées par libellés ; l'export CSV est identique octet pour octet.
  - Le praticien existant a reçu la profession « Kinésithérapeute ».
  - install.php : 30/30 contrôles OK.
- **Migration JSON v6.1 → v6.2** : même contrôle, sur un fichier gsaisie.json produit par l'ancien `gildas-data.js`, avec le même résultat. Relu une seconde fois, le fichier n'est pas migré de nouveau.
- **Équivalence PHP / JSON** : le scénario précédent de 92 contrôles et un scénario nouveau de 57 contrôles donnent des réponses identiques et des tables finales identiques entre api.php et gildas-data.js.
  - Le scénario nouveau couvre : professions, praticiens, filtre, modèles par profession, création d'un bilan avec copie, édition de la structure d'un bilan, duplication, « Enregistrer comme modèle commun », suppression d'un bilan avec purge de sa copie, suppression du modèle commun.
- **Interface, testée dans les deux versions sous Chromium** :
  - onglet Praticiens et filtre par profession ;
  - fiche kinésiologue : RPPS et ADELI masqués, n° d'adhérent proposé ;
  - ajout d'une profession ;
  - modèle réservé aux kinésithérapeutes (0 modèle proposé à un kinésiologue, 1 à un kinésithérapeute) ;
  - bouton Structure, puis ajout et suppression d'items dans le bilan, le modèle commun restant inchangé ;
  - duplication avec reprise de la structure ;
  - Évolution, avec rapprochement des items et la section « Items des bilans précédents » ;
  - titre du PDF « Bilan orthophonique » avec le RPPS ;
  - modèle commun créé depuis un bilan ;
  - aucune erreur JavaScript.
