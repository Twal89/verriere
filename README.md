# Verrière

Une appli qui ramène les comptes d'une entreprise ou d'un pays à ta paie, et ouvre un fonds comme un immeuble.

Elle lit un seul fichier, `donnees.xlsx`. Quand l'Excel change, l'appli change. Il n'y a pas de code à toucher.

L'appli informe. Elle ne conseille pas d'acheter ou de vendre.

## Mettre en ligne

1. Crée un dépôt public nommé `verriere`, en minuscules et sans accent.
2. **Add file › Upload files** : dépose tous les fichiers, puis **Commit changes**.
3. **Settings › Pages** : source **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. L'appli est en ligne au bout de quelques minutes à l'adresse `https://<compte>.github.io/verriere/`.
5. Sur un téléphone, ouvre cette adresse puis ajoute-la à l'écran d'accueil. Elle marche ensuite même sans réseau.
6. Si, sur iPhone, le haut de l'écran paraît flou ou caché, supprime l'icône et ajoute-la à nouveau : l'iPhone garde les réglages du jour où l'icône a été posée.

## Mettre à jour les chiffres

1. Modifie `donnees.xlsx` sur ton ordinateur.
2. La feuille **Contrôle** doit afficher **PRÊT À METTRE EN LIGNE**.
3. **Add file › Upload files** : dépose le fichier, puis **Commit changes**. Le nom doit rester exactement `donnees.xlsx`, il remplace l'ancien.
4. L'appli affiche les nouveaux chiffres au bout de quelques minutes. Si elle était ouverte, ferme-la et rouvre-la.

**Essayer avant de mettre en ligne** : dans l'appli, **Lexique**, tout en bas **D'où viennent les chiffres**, puis **Choisir un fichier Excel**. L'appli s'affiche avec ces chiffres, sur cet appareil seulement, et liste ce qui reste à corriger.

## Ajouter une entreprise

| Feuille | Quoi écrire |
| --- | --- |
| Entreprises | Une ligne, avec les chiffres du dernier rapport annuel, en millions |
| Activités | Ses ventes par métier ou par pays, une ligne chacune |
| Sources | Le lien du rapport |

Au-dessus de chaque colonne, une phrase dit où trouver le chiffre. Titre bleu foncé : obligatoire. Bleu clair : facultatif. Gris : calculé, ne pas toucher. Les colonnes Symbole et Couleur de la porte changent le dessin.

Les colonnes Secteur, Alcool, Tabac, Jeux d'argent, Défense, Pétrole, gaz, charbon, Nucléaire et Crédit aux clients servent aux boutons « Éteins ce que tu évites ». Écris « oui », ou le montant des ventes en millions quand tu le connais.

Pas de banque ni d'assurance dans cette feuille : leurs comptes ne se lisent pas de la même façon. Elles restent possibles à l'intérieur des fonds.

## Le prix, la note, le durable

Ces colonnes sont facultatives. Une case vide s'affiche « non renseigné » : l'appli n'invente rien.

- **L'argent en caisse** : Flux de trésorerie disponible, avec sa définition dans la colonne d'à côté. Chaque entreprise a la sienne.
- **Le prix** : Cours de l'action, Date du cours, Bénéfice par action, Dividende par action, Nombre d'actions. Quand l'année contient un gros élément exceptionnel, remplis aussi Bénéfice ajusté par action : l'appli montre les deux.
- **La note** : S&P et Moody's. L'appli garde la plus basse et la traduit sur 20.
- **Le durable** : émissions en tonnes, objectif validé par SBTi, note CDP, femmes dirigeantes.
- **Métier de référence** : un nom de la feuille **Repères**. L'appli montre alors ce que garde d'habitude une entreprise de ce métier.

## Ajouter un fonds

| Feuille | Quoi écrire |
| --- | --- |
| Fonds | Une ligne, avec les chiffres du dernier rapport mensuel |
| Occupants | Les lignes du portefeuille : nom et poids. Dix suffisent pour démarrer |
| Annuaire | Les noms nouveaux, décrits une seule fois pour tous les fonds. La colonne Symbole choisit le petit dessin de leur fenêtre |
| Répartitions | Ses métiers et ses pays |
| Sources | Le lien du rapport |

La carte d'identité du fonds se remplit dans les colonnes Gestion, Indice, Réplication, Revenus, Risque de 1 à 7, Article SFDR, Label, PEA, Obligations vertes et Domicile. Une case vide s'affiche « non renseigné ».

Quatre colonnes sont prévues pour la **performance** (1, 3 et 5 ans, et leur date). Vides, l'appli ne montre rien. Remplies, elle montre ce que seraient devenus 10 000 €. Prends la même date et la même monnaie pour tous les fonds.

Avec **toutes** les lignes d'un fonds, laisse vides le nombre d'occupants et les quatre familles : l'appli les calcule. Pour une longue liste d'obligations, remplis la colonne Famille de la feuille Occupants avec « Prêt » et étire vers le bas.

## Coller la liste complète d'un fonds

Avec les dix premières lignes, l'appli ne peut pas garantir l'absence d'alcool ou de défense dans le reste. Elle affiche une fourchette. Avec la liste complète, elle donne un seul chiffre.

1. Télécharge le fichier des positions sur le site du gérant, ou prends l'inventaire du rapport annuel.
2. Dans l'Excel, crée une feuille, par exemple **Compo World**, et colle le fichier tel quel, avec ses titres de colonnes.
3. Feuille **Fonds**, colonne **Feuille de composition** : écris le nom de cette feuille. Laisse vides le nombre d'occupants et les quatre familles.

L'appli reconnaît les colonnes Nom, Poids, Secteur, Pays et ISIN, en français ou en anglais. La feuille **Annuaire** connaît déjà plus de 650 noms.

Ce dépôt est public. Avant d'y mettre une liste complète, lis les conditions du site du gérant : plusieurs interdisent de la republier.

Quand la règle du fonds interdit un sujet, écris-le dans **Exclusions écrites** : l'appli n'a alors pas besoin de la liste pour ce sujet.

## Ajouter un État

| Feuille | Quoi écrire |
| --- | --- |
| États | Une ligne, avec les chiffres du FMI pour l'année écoulée |
| Comptes des États | Ses dépenses, ses recettes, qui détient sa dette, le budget de l'État central, la dette passée. Reprends les mêmes intitulés que pour les autres pays |
| Sources | Le lien, à quoi il sert et sa date |

Garde les mêmes sources pour tous les pays : c'est ce qui rend la comparaison juste.

## Quand mettre à jour

La feuille **Mises à jour** donne, pour chaque chiffre, la source officielle, le rythme et la date à laquelle le refaire. Elle dit aussi ce qui est à rafraîchir aujourd'hui.

| Chiffre | Rythme |
| --- | --- |
| Comptes d'une entreprise | Une fois par an, en février ou mars |
| Cours de l'action | Une fois par semaine ou par mois, le même jour pour toutes |
| Fonds : composition, secteurs, pays | Une fois par mois, vers le 15 |
| États : recettes, dépenses, dette | En avril et en octobre |
| États : taux à dix ans | Une fois par mois |

## L'onglet Trouver

Il lit les mêmes feuilles. Rien à régler. Une entreprise sans chiffre pour un critère est classée « à vérifier », jamais écartée d'office.

## Les boutons « Éteins ce que tu évites »

- **Secteurs et prêts à intérêt** : l'appli prend le poids publié par le fonds (feuille Répartitions et colonnes des quatre familles).
- **Sujets sensibles** : l'appli cherche parmi les occupants saisis, avec les « oui » de la feuille Annuaire. Pour le pétrole, elle compte aussi tout le secteur énergie. Les occupants pas encore connus sont « en veilleuse » : d'où une fourchette, comme « 68 à 98 % ».
- **Ce que tu veux** : un drapeau vert se lève sur les fonds ou les entreprises qui ont tout ce qui est coché.

Les secteurs et les sujets sensibles déjà remplis dans l'Annuaire sont un premier tri. Relis-les avant de diffuser l'appli.

## Pour le bureau

En bas des trois comparateurs : **Copier pour Excel** colle le tableau en termes de métier, **Imprimer ou PDF** sort une version claire sur papier blanc. Dans un face à face, **Copier ce résumé** donne le texte prêt à envoyer.

Les face à face proposés sur l'accueil se choisissent dans la feuille **Réglages**, ligne « Face à face proposés ».

## Où trouver les données

| Donnée | Document |
| --- | --- |
| Comptes d'une entreprise | Rapport annuel : compte de résultat, bilan, tableau des flux de trésorerie |
| Détail de ses ventes | Même document, note « information sectorielle » |
| Fonds : frais, nombre de lignes, dix premières lignes, métiers, pays | Rapport mensuel de la société de gestion |
| Fonds : toutes les lignes | Rapport annuel ou semestriel, partie inventaire. Exemple : [Carmignac Patrimoine au 30 juin 2026](https://fonds.stuttgarter.de/product/FR0010135103/semiannualreport), à partir de la page 15 |
| ETF : toutes les lignes | Site du gérant, rubrique positions ou composition |
| Fonds : risque de 1 à 7, indice, réplication, revenus, PEA | DIC, le document d'informations clés |
| Fonds : article SFDR, label | Prospectus ou fiche du fonds |
| États : recettes, dépenses, dette, croissance | FMI, World Economic Outlook : [data.imf.org](https://data.imf.org/en/datasets/IMF.RES:WEO) |
| États : dépenses par sujet, détenteurs de la dette | Eurostat pour l'Europe, FMI et Trésor américain pour les États-Unis |
| États : climat, inégalités, santé | Banque mondiale : [data.worldbank.org](https://data.worldbank.org/) |
| Objectifs climat validés | [sciencebasedtargets.org](https://sciencebasedtargets.org/target-dashboard) |

## Changer le nom ou l'adresse

- Nom de l'appli, phrases de l'accueil, paie de départ, éditeur et contact : feuille **Réglages** de l'Excel.
- Nom sous l'icône du téléphone : `manifest.json` (les deux « Verrière ») et la ligne `apple-mobile-web-app-title` de `index.html`.
- Adresse : **Settings › Pages › Custom domain**. Change alors la ligne `og:image` de `index.html`, qui sert à l'image de partage.

## Si quelque chose casse

- **Le fichier ne se lit pas** : son nom a changé, une feuille manque ou un titre de colonne a été modifié. Le message affiché dit lequel.
- **Une ligne n'apparaît pas** : la page **Les données** de l'appli dit pourquoi, avec le numéro de la ligne.
- **Revenir en arrière** : sur GitHub, ouvre `donnees.xlsx`, puis **History**. Choisis la version d'avant, télécharge-la et redépose-la.

## Les fichiers

| Fichier | Rôle |
| --- | --- |
| `donnees.xlsx` | La base, le seul fichier à modifier |
| `index.html` | Le moteur de l'appli |
| `sw.js` | Fait marcher l'appli sans réseau. Rien à changer à chaque mise à jour |
| `manifest.json`, `icone-….png` | L'installation sur le téléphone |
| `partage.png` | L'image affichée quand on partage le lien |
| `police-….woff2` | Les polices |
| `LICENCES.txt` | Licences des polices, des symboles, des drapeaux et des listes de noms |

Navigateur : iPhone sous iOS 16.4 ou plus, Chrome, Edge ou Firefox récents.
