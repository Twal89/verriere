# Verrière

Une appli qui ramène les comptes d'une entreprise à ta paie, et ouvre un fonds comme un immeuble.

Elle lit un seul fichier, `donnees.xlsx`. Quand l'Excel change, l'appli change. Il n'y a pas de code à toucher.

L'appli informe. Elle ne conseille pas d'acheter ou de vendre.

## Mettre en ligne

1. Crée un dépôt public nommé `verriere`, en minuscules et sans accent.
2. **Add file › Upload files** : dépose tous les fichiers, puis **Commit changes**.
3. **Settings › Pages** : source **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. L'appli est en ligne au bout de quelques minutes à l'adresse `https://<compte>.github.io/verriere/`.
5. Sur un téléphone, ouvre cette adresse puis ajoute-la à l'écran d'accueil. Elle marche ensuite même sans réseau.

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

Pas de banque ni d'assurance dans cette feuille : leurs comptes ne se lisent pas de la même façon. Elles restent possibles à l'intérieur des fonds.

## Ajouter un fonds

| Feuille | Quoi écrire |
| --- | --- |
| Fonds | Une ligne, avec les chiffres du dernier rapport mensuel |
| Occupants | Les lignes du portefeuille : nom et poids. Dix suffisent pour démarrer |
| Annuaire | Les noms nouveaux, décrits une seule fois pour tous les fonds. La colonne Symbole choisit le petit dessin de leur fenêtre |
| Répartitions | Ses métiers et ses pays |
| Sources | Le lien du rapport |

Avec **toutes** les lignes d'un fonds, laisse vides le nombre d'occupants et les quatre familles : l'appli les calcule. Pour une longue liste d'obligations, remplis la colonne Famille de la feuille Occupants avec « Prêt » et étire vers le bas.

## Où trouver les données

| Donnée | Document |
| --- | --- |
| Comptes d'une entreprise | Rapport annuel : compte de résultat, bilan, tableau des flux de trésorerie |
| Détail de ses ventes | Même document, note « information sectorielle » |
| Fonds : frais, nombre de lignes, dix premières lignes, métiers, pays | Rapport mensuel de la société de gestion |
| Fonds : toutes les lignes | Rapport annuel ou semestriel, partie inventaire. Exemple : [Carmignac Patrimoine au 30 juin 2026](https://fonds.stuttgarter.de/product/FR0010135103/semiannualreport), à partir de la page 15 |
| ETF : toutes les lignes | Site du gérant, rubrique positions ou composition |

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
| `LICENCES.txt` | Licences des polices, des symboles et des drapeaux |

Navigateur : iPhone sous iOS 16.4 ou plus, Chrome, Edge ou Firefox récents.
