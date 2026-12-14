# ID-Cosmetik
*Service numérique sur l'analyse de la composition de produits cosmétiques pour réduire l'impact écologique et les dangers sanitaires lors d'achat.*

## Choix du sujet
Depuis ces dernières années, nous avons pu voir émerger des produits de beauté qui ne respectent pas les normes européennes vendues en Europe. Personnellement, nous utilisons en moyenne 5 produits cosmétiques par jour, ce qui nous a poussé à nous interroger sur l’impact écologique et sanitaire de ce que nous achetons. 

Nous avons décidé de choisir un site d’analyse de composition de produits cosmétiques (maquillage, gel douche,...) car nous aimerions aussi remettre au centre les informations factuelles plutôt que le marketing qui cachent parfois des produits nocifs pour la santé. Un service d’analyse des compositions permet également de simplifier l’accès à l’information pour les personnes ayant des allergies, et de consommer plus consciemment.
## Utilité sociale
En France, nous sommes l’un des principaux pays créateurs de cosmétiques, générant 35 Milliards d’euros par an (src : [FEBEA](https://www.febea.fr/le-secteur-cosmetique/chiffres-cles-du-marche-cosmetique)). Ainsi, comprendre quels sont les ingrédients et molécules qui vont entrer en contact avec la peau permettrait d’acheter de manière plus éclairée et alignée avec les enjeux environnementaux actuels. 

L’utilité sociale d’un site qui note et recense les produits cosmétiques est principalement son ouverture au public sur les compositions et leurs effets pour la santé, en autres en expliquant des noms d’ingrédients parfois incompréhensibles. Ce service permet de soulager la charge des clients qui n’ont plus à connaître chaque molécule et critères nécessaires pour l’achat d’un cosmétique “propre”. 

A terme, l'existence de ce genre de site permet de remettre en cause la manière de produire les cosmétiques, puisqu'une baisse d’achat sur les cosmétiques nocifs peut entraîner une remise en cause des entreprises sur leurs fabrications et encourager des produits plus responsables. Certains sites d’analyse de compositions prennent également en compte les tests sur les animaux et l’impact sur l’environnement, mais sont souvent sur différents sites où l'utilisateur doit donc scanner plusieurs fois son produit pour en connaître tous les critères. 
## Impact de la numérisation
Beaucoup de sites internet proposent des conseils sur les meilleurs produits à utiliser, que ce soit des magazines ou des sites de produits cosmétiques. Ils ne sont souvent pas développés dans l’optique de réduire leur consommation internet et poussent même à l’achat. 

De plus, avec l’utilisation croissante de l’IA dans nos prises de décisions quotidiennes, utiliser des sites d’analyse de composition pour les produits de cosmétique permettrait une réelle compréhension de ce que l’on achète. Comme les sites internet peuvent être collaboratifs cela rend humain et plus concrets que les conseils que pourraient donner une IA générative sur ce sujet. Pour la conception de notre site nous aimerions mettre en avant l’aspect collaboratif tout en permettant de prendre en compte différentes données (composition, impact environnemental, test sur les animaux) pour avoir sur un seul site de données que nous cherchons sur différents sites parfois.

Ainsi, les sites internet d’analyse de compositions de produits cosmétiques existants sont déjà plus sobres que ce que les gens utilisent pour se renseigner sur les produits à acheter (Chatbot, magazines en ligne, vidéos…).

## Scénarios d’usage et impacts
Nous formulons l’hypothèse que l’utilisateur.rice utilise l’outil principalement pendant l’achat en ligne afin de vérifier le produit ou comparer entre deux produits, ou bien l’utilisation se fait après achat pour confirmer la composition. 

Pour cette raison, nous prenons en compte le cas de scénario de consultation d’un produit mais aussi nous prenons en compte le cas de scénario de la consultation d’un ingrédient spécifique dans une démarche de recherche d'information précise (effets indésirables spécifiques à un ingrédient).

### Scénario : “Consulter la composition d’un produit”
- L’utilisateur.rice se connecte au site internet et accepté les conditions générales
- Iel rentre le produit et/ou sa composition
- Iel consulte l’impact et les explications
- Iel retourne sur la page d’accueil
  
### Scénario : “Consulter un ingrédient”
- L’utilisateur.rice se rend sur le site et consulte la liste des ingrédients
- Iel choisit un ingrédient et lit les impacts et l’explication
- Iel retourne sur la liste des ingrédients
- Iel choisit un nouvel ingrédient et lit l’ensemble de la page

## Impact de l'exécution des scénarios auprès de différents services concurrents
L'EcoIndex d'une page (de A à G) est calculé (sources : EcoIndex, Octo, GreenIT) en fonction du positionnement de cette page parmi les pages mondiales concernant :

- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.
Nous avons choisi de comparer l'impact des scénarios sur les services de similaires à notre idée à titre de comporaison. Nous avons observés que la plupart des sites répondait à un parcours ou l'autre et peu souvent les deux.

| Service | Score (sur 100) | Classe | Détail des mesures |
| --- | ---: | :---: | --- |
| Open Beauty Facts | 49 | D 🟧 | [...](benchmark/Open_Beauty_Facts/ecoindex-environmental-statement.md) |
| Skinsort | 17 | F 🟪 | [...](benchmark/Skinsort/ecoindex-environmental-statement.md) |
| INCI Beauty | 60 | C 🟨 | [...](benchmark/INCI_Beauty/ecoindex-environmental-statement.md) |
| Conscious Bunny | 53 | D 🟧 | [...](benchmark/Conscious_Bunny/ecoindex-environmental-statement.md) |

*Tab.1 : Mesure de l'EcoIndex moyen des services concurrents (benchmark du 05/10/2026).*

Les mesures de l'impact moyen de ces services (cf. Tab.1) révèlent des classes EcoIndex très faibles pour la plupart (E ou F) et médiocres pour certains (D).

Dans le détail, les pages les plus mal classées sont celles qui incluent :

- des traqueurs en très grand nombre (pour la revente de données de consultation à des tiers),
- des publicités en grand nombre

## Modèle Economique

Comme nous l'avons vu dans la section précédente, parmi les choix de conception ayant le plus d'impact environnemental, la plupart sont directement liés au modèle économique du service. C'est pourquoi il est nécessaire à ce stade d'analyser le modèle économique des services existants et de définir notre propre modèle, permettant une conception plus frugale.

| Service | Visiteur anonyme | Abonné |
|---|---|---|
| Open Beauty Facts | Incitation au don (open source) | Incitation au don |
| Skinsort | Publicités (Annonces Google), suivi | Freemium (stop-pub, trackers personnalisés…) |
| INCI Beauty | Publicités (Annonces Google), publicités par référencement dans les recherches, suivi | **Particuliers :** freemium (stop-pub, mode hors-ligne…)<br>**Professionnels :** abonnement à l'interface INCI Pro, crédits publicitaires |
| Conscious Bunny | Publicités (Annonces Google), suivi |  |

*Tab. 2 : Offre des services de notation de produits cosmétiques.*

Les offres de service numérique des applications de notation de cosmétiques se sont harmonisées autour d'un modèle dit freemium :
- un accès gratuit à la consultation des fiches produit, financé par la publicité d'une régie tierce (en pratique, les Annonces Google) ;
- un accès sans publicité pour les abonnés rajoutant des fonctions de confort (mode hors-ligne, recherche avancée, suivi personnalisé).

INCI Beauty ajoute un côté professionnel avec un abonnement à une interface dédiée aux marques et crédits publicitaires permettant un référencement dans les résultats de recherche. Cette forme de régie intégrée est nettement plus rémunératrice qu'une régie tierce, mais elle fait du service noté un client du service notant, ce qui pose une difficulté de principe éthique.
Le seul modèle alternatif est celui d'Open Beauty Facts, totalement gratuit et sans publicité, basé sur le don et le bénévolat.

| Source possible de revenus | Montant unitaire | Quantité nécessaire pour financer un salaire ¹ |
|---|---:|---|
| Abonnement (particulier) | 15 €/an ² | 5 870 abonnés |
| Abonnement (professionnel) | 1 500 €/an ³ | 47 clients |
| Affichage d'une publicité (régie tierce) | 0,00046 € ⁴ | 154 347 826 affichages |
| Diffusion d'une publicité (régie intégrée) | 10 000 € ⁴ | 7,1 campagnes |
| Référencement payant dans les résultats | 500 €/mois ³ | 12 marques référencées |
| Don | 20 € ⁵ | 3 550 donateurs |

*Tab. 3 : Sources de revenus possibles pour un service de notation de produits*

¹ Quantités annuelles. ² Prix de l'abonnement annuel de INCI Beauty qui se situe autour de 1,50 €/mois. ³ Hypothèse, à défaut de tarifs publics. ⁴ Montants repris de l'état de l'art du cours. ⁵ Modèle associatif basé sur Open Beauty Facts.

L'étude de l'offre et les calculs nous permettent d'établir que :

- le volume d'affichages publicitaires nécessaire pour financer un seul salaire est hors de portée d'un service à faible flux utilisateurs (de l'ordre de 25 millions de visites annuelles nécéssaires)
- la régie intégrée et le référencement payant sont incomparablement plus rémunérateurs mais ils créent un conflit d'intérêt direct avec les marques évaluées 
- un modèle par abonnement paraît adapté au financement d'un service de notation mais les taux de conversion du freemium grand public se situent usuellement entre 1 et 5 % (5 870 abonnés représentent environ 295 000 utilisateurs)
- l'abonnement annuel est préférable à l'abonnement mensuel à revenu égal car la part fixe des frais de paiement représente près de 18 % d'une transaction de 1,50 €

### Solutions pour notre service : 
- **renoncer aux publicités gérées par une régie tierce**
- **renoncer au référencement payant et aux crédits publicitaires vendus aux marques**, afin de préserver l'indépendance de la notation et notre éthique
- **adopter un modèle fondé principalement sur l'abonnement annuel** (15 €/an, affiché 1,25 €/mois), la consultation des fiches et du score restant gratuite et sans publicité ; l'option payante permettrait de sauvegarder les produits scannés, d'importer des photos prises du code-barre pour analyser le produit plutôt que de rechercher le bon produit dans la barre de recherche.
- **le compléter par une incitation au don** pour ceux qui souhaitent soutenir nos projets.

## Maquette de l'interface et échantillon de données

Au vu des différents services comparés, des exigences environnementales exprimées plus haut et des scénarios retenus, nous avons défini pour notre prototype une maquette de l'interface et un échantillon de données réalistes.

Les ressources Web possédant une représentation sur notre application seront de deux types :

- la page "catalogue" des produits cosmétiques/ingrédients (avec une HTTP-URI ayant pour chemin `/`) ou plus spécifiquement la recherche que l'utilisateur.rice fait (ayant pour chemin `/?research={x}`)
- une page d'un produit ou d'un ingrédient (avec pour chemin `/produit/{id}` ou `/ingredient/{id}`).

Nous avons également pensé à faire une page account (avec un chemin `/account/{slug id}`) et une page don (avec un chemin `/don/{id-preuvedon}`).

<img width="1879" height="1261" alt="IMG_20261103_121951" src="https://github.com/user-attachments/assets/5d15c1d5-401e-46a7-8f71-8e0a47b39543" />
<img width="2183" height="1765" alt="IMG_20261103_122014" src="https://github.com/user-attachments/assets/697a54ca-860b-4080-ae6e-4d786cf3e882" />

Fig.1: Maquette de l'interface du prototype : a. page catalogue, b. type de page pour un ingrédient ou un produit.

Nous utilisons des données générées (avec `dummy-json`). Les données correspondent à la structure des concurrents à savoir pour les produits : nom, marque, score, composition (listes des ingrédients et leur note respectives) et pour les ingrédients : score et nom (voir [modèle de données](https://github.com/UTT-GL03/ID-Cosmetik/blob/main/frontend/sample_data.hbs)).

## Étape de prototypage : Données chargées de manière statique

Pour ce premier prototype (v1.0.0), nous avons implémenté les deux scénarios retenus (« Consulter la composition d'un produit » et « Consulter un ingrédient ») sur la base de la maquette (cf. Fig.1). Les données sont celles de l'échantillon généré par dummy json, chargées de manière statique avec le code de l'application.

Nous avons choisi TypeScript au lieu du JavaScript pour des raisons de maintenance du code. Les types sont effacés à la compilation et n'ont donc aucun effet sur le poids du bundle. Ils sont regroupés dans `src/types/`, séparés des composants : `donnees.ts` pour le modèle de données (produit, ingrédient, utilisateur) et `composants.ts` pour les propriétés des composants (props). De plus lors de l'intégration des données dynamiques nous pourrons modifier plus rapidement si besoin.

Pour la structure du code, nous avons suivi l'atomic design. Seules les pages accèdent aux données et les composants reçoivent tout par des propriétés typées de `src/types/`. Ce découpage nous permettra de gérer facilement de nouvelles HTTP-URI et de retrouver rapidement chaque composant.

### Page catalogue et accueil

Pour la mise en forme, nous avons retenu PicoCS. Pico met en forme les éléments HTML sémantiques sans classes à ajouter, et nous n'avons écrit que quelques règles CSS en complément (grille, cartes, pastilles de score).

Conformément à la maquette (cf. Fig.1), chaque carte du catalogue présente une image, le nom et la marque du produit et son score. Pour limiter le poids des pages, nous avons remplacé les images par des carrés vides en CSS (`aspect-ratio: 1`) : aucune image n'est téléchargée. De même, nous n'utilisons aucune police externe, et l'icône d'onglet est vide (`data:,`) pour éviter une requête vers `/favicon.ico`. Si nous ajoutons plus tard des photos de produits, nous devrons mesurer leur coût et les optimiser (format, taille, chargement différé).

Les icônes de loupe et de cœur proviennent de [NextIcons](https://www.nexticons.com) (licence MIT). Nous avons d'abord importé le paquet `@deemlol/next-icons` mais le bundler embarquait 1 900 icônes. Nous avons donc recopié les deux SVG directement dans les composants, pour un rendu identique sans le surpoids des autres icones.

À ce stade, la barre de recherche est placée selon la maquette mais n'est pas fonctionnelle : aucun état n'est encore géré.


| Mode           | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|----------------|:--------:|:-----------:|:-------------:|:--------:|:----------------------:|
| développement  | 68 C 🟨|  1.64 |  206   | 40  |    5491      |
| pré-production | 88 A 🟦  | 1.24  |   203   | 3  |        105     |

__Tab.4__: Évaluation de l'impact du prototype de la page catalogue.


### Pages détails de produit et ingrédient

Les fiches produit et ingrédient partagent le même gabarit. Il comporte un lien retour vers le catalogue et le nom de l'élément, puis l'image (placeholder) à gauche et, à droite, le score, la marque et la description. Une fiche produit affiche ensuite toute sa composition, et chaque ingrédient mène à sa propre fiche, qui présente son explication et ses impacts.

Le bouton cœur « ajouter à ma collection » ouvre une popin indiquant qu'il faut être connecté.

Le compte est simulé : `src/assets/utilisateur.ts` décrit un utilisateur statique (connecté, non abonné par défaut) qui conditionne l'accès à la page `/account`, réservée aux abonné·es. Il n'y a pas d'authentification réelle. Pour la même raison, l'étape d'acceptation des conditions générales prévue dans le scénario n'est pas implémentée, et le produit est choisi dans le catalogue plutôt que recherché.

| Étape du scénario                    | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|--------------------------------------|:--------:|:-----------:|:-------------:|:--------:|:----------------------:|
| 1. Consulter le catalogue            | 88 A 🟦  | 1.24  |   203  |  3 |       105      |
| 2. Consulter la fiche d'un produit   | 91 A 🟦  | 1.17  |  76  | 3 |  105           |
| 3. Retourner au catalogue            | 88 A 🟦  | 1.24  |   203  |  3 |       105      |

__Tab.5__: Évaluation de l'impact du scénario « Consulter la composition d'un produit » dans le prototype (pré-production).

| Étape du scénario                    | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|--------------------------------------|:--------:|:-----------:|:-------------:|:--------:|:----------------------:|
| 1. Consulter un ingrédient           | 95 A 🟦  |  1.11 |   39  | 3  |       105     |
| 2. Retourner au catalogue            | 88 A 🟦  | 1.24  |   203  | 3  | 105|

__Tab.6__: Évaluation de l'impact du scénario « Consulter un ingrédient » dans le prototype (pré-production).

<!-- Analyse à rédiger après les mesures. -->
## Mesures de la consommation énergétique lors du passage à l'échelle
Maintenant que notre prototype est réaliste en termes de nombre de requêtes, nous pouvons simuler les effets du "passage à l'échelle".

Dans le cas qui nous occupe de la consultation de produits et d'ingrédients, l'augmentation de la quantité des données à traiter viendra de l'augmentation du nombre de produits à afficher dans le catalogue. Des choix de conceptions tel que la virtualisation sont envisagés.

L'augmentation du volume de produit est linéaire : à raison de 25 nouveaux articles par jour, la base de données sera de 3000 produits au bout de 4 mois (et ainsi de suite).

### Évolution de l'EcoIndex lors du passage à l'échelle
Produites désormais de manière automatique lors de l'intégration continue, les mesures nécessaires à la production de l'EcoIndex, avant et après la simulation du passage à l'échelle retraduisent bien (cf. Tab.7) l'augmentation du poids des téléchargements, mais aussi de l'augmentation du nombre d'éléments de la page des titres.


| Étape du scénario | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|---|:---:|:---:|:---:|:---:|:---:|
| 1. Consulter le catalogue | ~~88 A 🟦~~<br>33 E 🟥 | ~~1,24~~<br>2,34 | ~~203~~<br>18 025 | ~~3~~<br>4 | ~~105~~<br>3 157 |
| 2. Choisir et lire un produit | ~~91 A 🟦~~<br>77 A 🟦 | ~~1,17~~<br>1,46 | ~~76~~<br>69 | ~~3~~<br>1 | ~~105~~<br>2 797 |
| 3. Retourner au catalogue | ~~88 A 🟦~~<br>34 E 🟥 | ~~1,24~~<br>2,32 | ~~203~~<br>18 025 | ~~3~~<br>1 | ~~105~~<br>2 797 |

__Tab.7__: Effet du passage à l'échelle sur l'impact du scénario « Consulter une fiche produit » dans le prototype v1.0.1. Première ligne de chaque cellule : avant (20 produits) ; seconde ligne : après (2 000 produits).

### Mesure de la consommation énergétique liée à la consultation

Le logiciel GreenFrame est capable d'estimer, pour les différents composants de l'architecture, la consommation énergétique :

- du CPU (à partir du temps de calcul),
- de la mémoire vive (à partir de la taille des données mémorisées),
- du disque (à partir de la taille des données lues et écrites),
- du réseau (à partir de la taille des données reçues et envoyées),
- pour le navigateur uniquement, de l'écran (à partir du temps d'exécution du scénario).

Nous avons écrit un scénario minimal pour chaque type de page (`scenarios/consult_catalogue.js`, `scenarios/consult_product.js` et `scenarios/consult_ingredient.js`) : ouvrir la page, attendre, faire défiler jusqu'en bas puis attendre de nouveau. Les mesures ci-dessous ont été réalisées localement sur le prototype v1.0.1 (données statiques, 2 000 produits et 3 000 ingrédients).

| (a)         | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur  | 0,024    | 0,00069  | 0,0       | 0,020        | <mark>0,18</mark> | 0,23 |
| Serveur Web | 0,000011 | 0,000032 | 0,0       | <mark>0,018</mark> | 0,0   | 0,018      |

| (b)         | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur  | 0,00060  | 0,000055 | 0,0       | <mark>0,023</mark> | <mark>0,068</mark> | 0,091 |
| Serveur Web | 0,000014 | 0,000012 | 0,0       | <mark>0,018</mark> | 0,0   | 0,018      |

| (c)         | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur  | 0,00054  | 0,000055 | 0,0       | <mark>0,022</mark> | <mark>0,068</mark> | 0,091 |
| Serveur Web | 0,000011 | 0,000012 | 0,0       | <mark>0,018</mark> | 0,0   | 0,018      |

__Tab.8__: Estimation de la consommation énergétique de la consultation du catalogue (a), d'une fiche produit (b) et d'une fiche ingrédient (c), dans le prototype v1.0.1.

Les fiches produit et ingrédient ont une consommation quasiment identique (cf. Tab.8b et c) : l'une comme l'autre téléchargent la totalité de l'échantillon (3,4 Mo envoyés par le serveur Web) pour n'en afficher qu'un seul élément. Le réseau (client et serveur) représente alors environ un tiers de la consommation, le reste étant presque entièrement dû à l'écran.

Pour le catalogue (cf. Tab.8a), la quantité de données transférées est la même, mais l'affichage des 2 000 cartes a deux effets :

- le temps de calcul du navigateur est multiplié par 40 (1,9 s contre 0,05 s) pour construire et afficher le DOM (18 000 éléments, cf. Tab.7) ;
- surtout, le défilement jusqu'en bas de la page allonge la durée du scénario (48 s contre 18 s), et donc le temps d'éclairage de l'écran, qui devient de loin le premier poste de consommation (0,18 Wh sur 0,25 Wh).

Autrement dit, l'affichage en lui-même de nombreuses données reste secondaire par rapport à leur transmission sur le réseau et, surtout, au temps passé devant l'écran qu'il induit.

### Effet de l'introduction d'une base de données

Afin de réduire l'impact énergétique du réseau, nous stockons désormais les données de l'application (`v2.0.0`) dans une base de données (*CouchDB*).
Chaque produit, ingrédient, compte et preuve de don est un document dont l'identifiant indique le type (par exemple `produit-1` ou `ingredient-42`). Le frontend interroge directement l'API HTTP de CouchDB :

- le catalogue charge tous les documents (`GET /idcosmetik/_all_docs?include_docs=true`), comme le faisait la v1 avec le fichier statique ;
- une fiche ingrédient charge un seul document (`GET /idcosmetik/ingredient-{id}`) ;
- une fiche produit charge le produit (`GET /idcosmetik/produit-{id}`), puis uniquement les ingrédients qui le composent (`POST /idcosmetik/_all_docs?include_docs=true` avec la liste de leurs identifiants dans `keys`).

La base est créée, configurée (CORS, accès en lecture public) et démarrée automatiquement par `docker compose`. L'échantillon est généré puis envoyé à la base une fois celle-ci prête :

```sh
npx --yes dummy-json frontend/sample_data.hbs > sample_data.json
docker compose up --detach
curl -X POST http://localhost:5984/idcosmetik/_bulk_docs -H "Content-Type: application/json" -d @sample_data.json
```

(Les variables `COUCHDB_USER` et `COUCHDB_PASSWORD` doivent être définies, par exemple dans un fichier `.env` non versionné.)

|                 | cpu (s) | screen (s) | mem (B) | disk (B) | network (B) |
|-----------------|---------|------------|---------|----------|-------------|
| Navigateur      | <del>0,0476</del><br/><ins>0,0275</ins> | 17,1 | <del>1,46e+8</del><br/><ins>1,29e+8</ins> | 0,00 | <del>4,44e+6</del><br/><ins>4,60e+5</ins> |
| Serveur Web     | <del>0,000798</del><br/><ins>0,000200</ins> | 0,00 | 2,61e+7 | 0,00 | <del>3,43e+6</del><br/><ins>3,93e+5</ins> |
| Base de données | <del>0</del><br/><ins>0,0180</ins> | 0,00 | <del>0</del><br/><ins>1,70e+8</ins> | 0,00 | <del>0</del><br/><ins>8,65e+3</ins> |

__Tab.9__: Effet sur l'utilisation des ressources de l'introduction d'une base de données dans l'application, lors de la consultation d'une fiche produit.

Pour la consultation d'une fiche produit (cf. Tab.9), cette évolution se traduit par :

- une réduction de 90 % de la quantité de données chargées par le client (il ne reste quasiment que le code de l'application : 390 ko, servis par le serveur Web) ;
- une réduction de 42 % du temps de calcul du client et de 12 % de sa mémoire vive ;
- une utilisation négligeable des ressources de la base de données, à l'exception de la mémoire vive (6,5 fois celle du serveur Web).

| (a)             | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-----------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur      | <del>0,024</del><br/>0,028 | <del>0,00069</del><br/>0,00025 | 0,0 | <del>0,020</del><br/>0,028 | <mark>0,19</mark> | <del>0,23</del><br/>0,24 |
| Serveur Web     | <del>0,000011</del><br/>0,0000031 | 0,000037 | 0,0 | <del><mark>0,018</mark></del><br/>0,0020 | 0,0 | <del>0,018</del><br/>0,0021 |
| Base de données | <del>0</del><br/>0,0031 | <del>0</del><br/>0,00024 | 0,0 | <del>0</del><br/><mark>0,020</mark> | 0,0 | <del>0</del><br/>0,024 |

| (b)             | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-----------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur      | <del>0,00060</del><br/>0,00034 | 0,000048 | 0,0 | <del><mark>0,023</mark></del><br/>0,0024 | <mark>0,067</mark> | <del>0,091</del><br/>0,069 |
| Serveur Web     | <del>0,000014</del><br/>0,0000035 | 0,000014 | 0,0 | <del><mark>0,018</mark></del><br/>0,0020 | 0,0 | <del>0,018</del><br/>0,0020 |
| Base de données | <del>0</del><br/>0,00032 | <del>0</del><br/>0,000089 | 0,0 | <del>0</del><br/>0,000044 | 0,0 | <del>0</del><br/>0,00045 |

| (c)             | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-----------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur      | <del>0,00054</del><br/>0,00022 | 0,000047 | 0,0 | <del><mark>0,022</mark></del><br/>0,0023 | <mark>0,067</mark> | <del>0,091</del><br/>0,070 |
| Serveur Web     | <del>0,000011</del><br/>0,0000026 | 0,000014 | 0,0 | <del><mark>0,018</mark></del><br/>0,0020 | 0,0 | <del>0,018</del><br/>0,0020 |
| Base de données | <del>0</del><br/>0,00027 | <del>0</del><br/>0,000087 | 0,0 | <del>0</del><br/>0,000011 | 0,0 | <del>0</del><br/>0,00037 |

__Tab.10__: Effet sur la consommation énergétique de l'introduction d'une base de données dans l'application, lors de la consultation du catalogue (a), d'une fiche produit (b) et d'une fiche ingrédient (c).

Pour les fiches produit et ingrédient (cf. Tab.10b et c), la consommation totale estimée baisse d'un tiers (de 0,109 Wh à 0,072 Wh). Elle est désormais quasiment minimale, puisque l'écran en représente à lui seul 93 %.

Pour le catalogue (cf. Tab.10a), en revanche, l'introduction de la base de données n'apporte aucun gain. La consommation réseau du serveur Web est simplement remplacée par celle de la base de données, et la consommation totale augmente même légèrement (de 0,246 Wh à 0,269 Wh). Nos hypothèses :

- la réponse de `_all_docs` est plus lourde que le fichier statique, car chaque document y est enveloppé (`id`, `key`, `value.rev`) et porte son `_rev` : le client reçoit 5,4 Mo au lieu de 3,9 Mo ;
- le client doit ensuite trier et filtrer les 5 000 documents, ce qui augmente son temps de calcul (2,24 s au lieu de 1,93 s) ;
- les 3 000 ingrédients sont chargés uniquement pour permettre une éventuelle recherche par ingrédient.

Pour réduire cette consommation, nous devons maintenant faire filtrer les données par le serveur, afin que la page catalogue ne charge que les données qu'elle affiche réellement.

### Limitation du nombre d'éléments affichés

Lorsque quelqu'un souhaite comparer différents produits sur l'impact sur la santé et/ou l'environnement sans application, la personne se renseigne d'abord sur un produit en regardant le nom du produit et les ingrédients puis regarde le second produit. En version numérique, la façon de rechercher ne change pas, les utilisateur.rices pourront cependant consulter les derniers produits ajoutés dans le catalogue. En effet, d'après leurs usages ils n'ont donc pas besoin de voir directement tous les produits du catalogue. A partir de ce constat nous souhaitons : 

- donner accès aux n derniers produits ajoutés (par exemple 24).

Ce filtre nécessite d'indexer préalablement les articles en fonction de leur date et heure de publication en ligne.

<img width="1881" height="820" alt="image" src="https://github.com/user-attachments/assets/e51c545c-b211-46e2-ab9d-cc33275777d6" />
Fig.4: Chargement progressif des produits (copie d'écran).


- seuls les champs affichés sur les cartes sont renvoyés (`fields` : `nom`, `score`, `marque`, `id`…) ;
- le nombre de résultats est limité à 24 par page (`limit`), la page suivante étant obtenue grâce au marqueur renvoyé par CouchDB (`bookmark`) ;
- le tri est fait par la base, grâce à un index (`backend/by_type.json`), créé automatiquement par `docker compose` ;
- le bouton « Suivant » disparaît sur la dernière page, pour ne pas demander une page vide.

Les mesures ci-dessous sont produites par l'intégration continue. Elles comparent la `v2.0.0` (exécution du 07/12/2026) et la `v2.0.2` (exécution du 14/12/2026).

| Étape du scénario | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|---|:---:|:---:|:---:|:---:|:---:|
| 1. Consulter le catalogue | ~~32 E 🟥~~<br>80 A 🟦 | ~~2,36~~<br>1,40 | ~~18 025~~<br>243 | ~~4~~<br>7 | ~~3 650~~<br>368 |
| 2. Choisir et lire un produit | ~~88 A 🟦~~<br>89 A 🟦 | ~~1,24~~<br>1,22 | ~~69~~<br>53 | ~~3~~<br>3 | ~~7,7~~<br>4,3 |
| 3. Retourner au catalogue | ~~33 E 🟥~~<br>82 A 🟦 | ~~2,34~~<br>1,36 | ~~18 025~~<br>243 | ~~1~~<br>4 | ~~3 289~~<br>6,2 |

__Tab.11__: Effet de la pagination sur l'impact du scénario « Consulter une fiche produit ». Première ligne de chaque cellule : `v2.0.0` (chargement de toute la base) ; seconde ligne : `v2.0.2` (pagination).

Le catalogue passe de la classe E à la classe A (cf. Tab.11) : la page est 10 fois moins lourde (368 ko au lieu de 3,6 Mo) et compte 74 fois moins d'éléments (243 au lieu de 18 025). Les écarts sur l'étape 2 ne viennent pas de la pagination : l'échantillon est régénéré aléatoirement à chaque exécution, et le produit consulté n'a donc pas le même nombre d'ingrédients.

Le nombre de requêtes augmente en revanche (7 au lieu de 4 au chargement, 4 au lieu de 1 au retour), pour deux raisons :

- le site (port 80) et la base (port 5984) n'ont pas la même origine : avant chaque `POST`, le navigateur envoie donc une requête de vérification CORS (`OPTIONS`) ;
- la requête du catalogue est lancée deux fois à l'ouverture de la page.

Ces requêtes supplémentaires sont très légères (6,2 ko en tout au retour au catalogue, contre 3,3 Mo auparavant).

|                 | cpu (s) | screen (s) | mem (B) | disk (B) | network (B) |
|-----------------|---------|------------|---------|----------|-------------|
| Navigateur      | <del>8,61</del><br/><ins>0,134</ins> | <del>47,5</del><br/><ins>17,4</ins> | <del>2,34e+8</del><br/><ins>1,28e+8</ins> | 0,00 | <del>4,34e+6</del><br/><ins>4,04e+5</ins> |
| Serveur Web     | <del>0,000240</del><br/><ins>0,000178</ins> | 0,00 | 6,2e+6 | 0,00 | 3,93e+5 |
| Base de données | <del>0,285</del><br/><ins>0,0497</ins> | 0,00 | <del>1,12e+8</del><br/><ins>1,21e+8</ins> | 0,00 | <del>3,94e+6</del><br/><ins>1,03e+4</ins> |

__Tab.12__: Effet de la pagination sur l'utilisation des ressources lors de la consultation du catalogue.

| (a)             | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
|-----------------|----------|----------|-----------|--------------|-------------|------------|
| Navigateur      | <del><mark>0,11</mark></del><br/>0,0017 | <del>0,00023</del><br/>0,000048 | 0,0 | <del>0,022</del><br/>0,0021 | <del><mark>0,18</mark></del><br/><mark>0,068</mark> | <del>0,31</del><br/>0,071 |
| Serveur Web     | <del>0,0000042</del><br/>0,0000031 | <del>0,0000083</del><br/>0,0000032 | 0,0 | 0,0020 | 0,0 | 0,0020 |
| Base de données | <del>0,0050</del><br/>0,00087 | <del>0,00015</del><br/>0,000062 | 0,0 | <del><mark>0,020</mark></del><br/>0,000053 | 0,0 | <del>0,025</del><br/>0,00099 |

__Tab.13__: Effet de la pagination sur la consommation énergétique de la consultation du catalogue.

## Validation des contributions

### Compression et mise en cache des ressources (v2.1.1)

Le rapport GreenIT Analysis de la `v2.0.2` signalait deux bonnes pratiques non respectées : la mise en cache et la compression des ressources. Le serveur Web (*nginx*) servait en effet le code de l'application (273 ko de JavaScript et 87 ko de CSS) sans le compresser, et sans indiquer au navigateur combien de temps le conserver.

Nous avons donc modifié la configuration de nginx (`settings/nginx.conf`) :

- les fichiers texte (JavaScript, CSS, JSON, SVG) de plus de 1 ko sont compressés (`gzip`) ;
- les fichiers produits par Vite, dont le nom contient une empreinte qui change à chaque construction, sont conservés un an par le navigateur (`Cache-Control: public, max-age=31536000, immutable`) ;
- la page `index.html` doit être revalidée à chaque visite (`Cache-Control: no-cache`) : si elle n'a pas changé, le serveur répond `304 Not Modified` sans la renvoyer.

Nous avons aussi supprimé la requête du catalogue lancée en double à l'ouverture de la page (cf. Tab.11). Elle était déclenchée par deux `useEffect`, dont l'un dépendait d'un paramètre d'URL (`section`) qui n'existe dans aucune de nos routes.

Les mesures ci-dessous sont produites par l'intégration continue. Elles comparent la `v2.0.2` (cf. Tab.11 à 13) et la `v2.1.1` (exécution du 14/12/2026).

| Étape du scénario | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
|---|:---:|:---:|:---:|:---:|:---:|
| 1. Consulter le catalogue | ~~80 A 🟦~~<br>81 A 🟦 | ~~1,40~~<br>1,38 | 243 | ~~7~~<br>5 | ~~368~~<br>102 |
| 2. Choisir et lire un produit | 89 A 🟦 | 1,22 | ~~53~~<br>61 | 3 | ~~4,3~~<br>5,8 |
| 3. Retourner au catalogue | 82 A 🟦 | 1,36 | 243 | ~~4~~<br>2 | ~~6,2~~<br>3,1 |

__Tab.14__: Effet de la compression et de la mise en cache sur l'impact du scénario « Consulter une fiche produit ». Première ligne de chaque cellule : `v2.0.2` ; seconde ligne : `v2.1.1`.

La mise en cache est désormais respectée (100 % des ressources portent un en-tête de cache). La compression ne l'est qu'au chargement initial, où 99,1 % des ressources sont compressées. Aux étapes suivantes, elle tombe à 0 % : l'application étant monopage, ces étapes ne téléchargent plus que des données de CouchDB, qui ne les compresse pas. La page catalogue passe de 368 ko à 102 ko transférés (378 ko une fois décompressés). 

|                 | cpu (s) | screen (s) | mem (B) | disk (B) | network (B) |
|-----------------|---------|------------|---------|----------|-------------|
| Navigateur      | <del>0,134</del><br/><ins>0,123</ins> | 17,4 | <del>1,28e+8</del><br/><ins>1,27e+8</ins> | 0,00 | <del>4,04e+5</del><br/><ins>1,15e+5</ins> |
| Serveur Web     | <del>0,000178</del><br/><ins><mark>0,00291</mark></ins> | 0,00 | <del>6,2e+6</del><br/><ins>6,81e+6</ins> | 0,00 | <del><mark>3,93e+5</mark></del><br/><ins>1,10e+5</ins> |
| Base de données | <del>0,0497</del><br/><ins>0,0427</ins> | 0,00 | <del>1,21e+8</del><br/><ins>1,20e+8</ins> | 0,00 | <del>1,03e+4</del><br/><ins>5,20e+3</ins> |

__Tab.15__: Effet de la compression et de la mise en cache sur l'utilisation des ressources lors de la consultation du catalogue.

Pour la consultation du catalogue (cf. Tab.15), cette évolution se traduit par :

- une réduction de 72 % des données envoyées par le serveur Web (110 ko au lieu de 393 ko) et reçues par le navigateur ;
- une division par deux des données envoyées par la base de données, grâce à la suppression de la requête en double ;
- un temps de calcul du serveur Web multiplié par 16 : c'est le coût de la compression à la volée, refaite à chaque requête.

La consommation réseau du serveur Web et du navigateur baisse de près des trois quarts (cf. Tab.16). Hors écran, la consommation est presque divisée par deux : de 6,8 à 3,6 mWh pour le catalogue (−48 %), et de 5,3 à 2,8 mWh pour une fiche produit (−46 %).

La consommation totale, en revanche, ne baisse que de 4 % pour le catalogue (de 0,074 à 0,071 Wh), et d'environ 1,5 % pour les fiches produit et ingrédient (de 0,072 à 0,071 Wh). L'écran représente désormais 95 % de la consommation estimée. Cette part est d'ailleurs surestimée par nos scénarios, qui comportent 17 secondes d'attente fixe. Les autres écarts (temps de calcul du navigateur et de la base pour la fiche produit) sont du même ordre que la variabilité entre deux exécutions, et ne peuvent pas être attribués à cette évolution.

