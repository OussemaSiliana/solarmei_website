# À vérifier : affirmations datées ou chiffrées du site SolarMei

Préparé le 5 décembre 2026 sur la branche de travail `ccr-d429e2b6-tvj32g`
(prévisualisation : https://ccr-d429e2b6-tvj32g.solarmei-website.pages.dev).

**Fichier interne. À supprimer de la branche avant toute mise en ligne sur `main`** : Cloudflare Pages publie tous les fichiers du dépôt, donc ce fichier serait lisible à l'adresse solarmei.com/A_VERIFIER.md.

## Mode d'emploi

- Qui vérifie : Claude, dans le projet SolarMei.
- Où vont les réponses : le Google Doc « SolarMei - Vérification actualités site », dans le dossier Solarmei du Drive.
- Pour chaque numéro (V1, V2…), noter :
  - **Statut** : confirmé, à corriger ou introuvable.
  - **Source lue** : lien, date de l'article et citation courte.
  - **Correction exacte**, s'il y en a une.
- **Priorité** : les parties 1 et 2 (faits extérieurs). La partie 3 se vérifie sur les fiches fabricant. Les parties 4 et 5 sont des calculs et des engagements de SolarMei : rien à chercher en ligne, sauf mention contraire.

### Ce que j'ai, honnêtement

- **Mes sources** : des résultats de moteur de recherche (titres et résumés), consultés le 5 décembre 2026.
- **Ce que je n'ai pas lu** : les articles eux-mêmes. L'environnement de travail bloque l'ouverture directe des sites de presse (lapresse.tn, businessnews.com.tn, pv-magazine.com, about.bnef.com…).
- **Conséquence** : aucun fait extérieur n'est « vérifié » au sens strict.
- **Sur le site de prévisualisation** :
  - chaque fait extérieur porte l'étiquette **« À confirmer »** ;
  - une précision non recoupée a été réduite (le jour exact du référentiel STEG est devenu « juillet 2026 ») ;
  - une phrase sans aucune source a été retirée.

### Légende des statuts actuels sur le site

- **À confirmer** : affiché avec l'étiquette en pointillés « À confirmer » (quatre langues).
- **Retiré** : supprimé du site en attendant la vérification.
- **Estimation** : déjà présenté comme une estimation ; à confirmer sur le fond si possible.
- **Inchangé** : pas d'étiquette ajoutée (fiches fabricant, calculs, engagements).

---

## 1. Faits extérieurs sur la page d'accueil (`index.html`, textes dans `script.js`)

### V1. Coupures du soir dans le Grand Tunis

- **Phrase (`why.1.p`)** : « Grand Tunis, 2 septembre 2026 : coupures de 20 h à 1 h, après le coucher du soleil. Avec une batterie, la soirée continue. »
- **Source citée sur le site** : AllAfrica, 02/09/2026 (dans `why.src`). Je n'ai pas de lien.
- **À vérifier** : la date, la plage horaire (20 h – 1 h) et la zone (Grand Tunis).
- **Statut** : À confirmer (étiquette sur la carte).

### V2. Référentiel technique de la STEG sur le stockage en basse tension

- **Phrases** :
  - `why.2.p` : « La STEG autorise les batteries chez les particuliers depuis son référentiel de juillet 2026. »
  - `faq.a4` : « La STEG autorise les batteries depuis son référentiel de juillet 2026, et chaque onduleur raccordé au réseau doit être accepté. »
  - `cours.html` (sources) : « Référentiel technique de la STEG sur le stockage en basse tension, juillet 2026 (date exacte à confirmer). »
  - `actualites.html` (carte n3) : « Un document de plus de 140 pages encadre le raccordement des systèmes de stockage chez les clients en basse tension, donc chez les particuliers. »
- **Sources citées** : La Presse et Tunisie Numérique, 22/07/2026 ; Kapitalis, 23/07/2026.
- **Liens trouvés en recherche** :
  - https://kapitalis.com/tunisie/2026/07/23/la-steg-autorise-le-stockage-par-batterie-pour-le-solaire-residentiel/
  - https://solarperspective.com/tunisie-stockage-solaire-basse-tension/
- **À vérifier** :
  - la date exacte du référentiel (le site disait « 21 juillet 2026 ») ;
  - le nombre de pages (« plus de 140 ») ;
  - qu'il vise bien les clients en basse tension, donc les particuliers ;
  - que chaque onduleur raccordé doit être accepté par la STEG.
- **Statut** : À confirmer. Le jour exact est retiré ; seul le mois reste.

### V3. Prix mondial des batteries (BloombergNEF)

- **Phrase (`why.5.p`)** : « Batteries stationnaires : 89 $/kWh en 2026, soit +23 % en un an après −45 % en 2025. Cela reste le segment le moins cher (BloombergNEF, décembre 2026). Prix de gros mondial, pas un prix en Tunisie. »
- **Liens trouvés** :
  - https://about.bnef.com/insights/clean-transport/battery-pack-prices-rise-5-to-117-per-kilowatt-hour-as-storage-demand-and-policy-changes-push-up-costs-bloombergnef/
  - https://www.energy-storage.news/battery-pack-prices-rise-for-only-second-time-on-record-as-bnef-reports-5-increase-in-2026/
- **À vérifier** :
  - 89 $/kWh et +23 % pour le stockage stationnaire ;
  - le −45 % de 2025 (enquête de décembre 2025) ;
  - « segment le moins cher » ;
  - prix « rack » ou « pack » : le site dit « batteries stationnaires » sans préciser.
- **Statut** : À confirmer.

### V4. Toits solaires en Tunisie

- **Phrase (`why.6.p`)** : « Plus de 150 000 toits sont équipés en Tunisie (ANME). »
- **Source citée** : Webdo / ANME, 09/09/2026. Je n'ai pas de lien.
- **À vérifier** : le chiffre, l'unité (toits, installations ou abonnés raccordés ?) et la date.
- **Statut** : À confirmer.

### V5. Loi de finances 2027 : avantage fiscal pour le solaire et le stockage

- **Phrases (bloc Actualité de l'accueil)** :
  - `nw.t` : « Loi de finances 2027 : un avantage fiscal prévu pour le stockage, et autant pour les panneaux »
  - `nw.p` : « Le texte adopté par l'Assemblée début décembre 2026 prévoit, pour les particuliers, une réduction d'impôt pouvant aller jusqu'à 1 000 DT pour un système de stockage, et jusqu'à 1 000 DT pour des panneaux. »
  - `nw.1p` : « Un particulier, pour son logement. »
  - `nw.2p` : « Les installations réalisées à partir du 1er janvier 2027. »
  - `nw.3p` : « Une pose par un installateur agréé par l'ANME, dans le respect des normes techniques et des conditions de raccordement de la STEG. »
  - `nw.4p` : « Selon le texte, l'avantage est à rembourser, avec pénalités de retard, si l'installation est vendue ou démontée avant cinq ans. Exception : la vente du logement avec l'installation maintenue en service. »
  - `nw.warn` : « La loi n'est pas encore publiée au Journal officiel. Les conditions définitives seront celles du texte publié ; nous mettrons cette page à jour. »
  - `nw.src` : « Sources : presse tunisienne des 3 et 4 décembre 2026 (La Presse, Business News, Webdo). »
- **Même fait ailleurs** :
  - `actualites.html`, carte n1 : « L'Assemblée a adopté en séance plénière un article qui modifie l'article 39 du code de l'impôt sur le revenu : réduction plafonnée à 1 000 DT pour une installation photovoltaïque et à 1 000 DT pour un système de stockage, pour des travaux réalisés à partir du 1er janvier 2027 par un installateur agréé par l'ANME. », datée du 3 décembre 2026.
  - `cours.html`, sources : « Loi de finances 2027 : texte adopté début décembre 2026 ; les conditions définitives sont celles du texte publié au Journal officiel. »
- **Liens trouvés** :
  - https://www.lapresse.tn/2026/12/04/panneaux-solaires-et-stockage-electrique-un-allegement-fiscal-adopte-par-larp/
  - https://www.webdo.tn/fr/actualite/national/tunisie-un-avantage-fiscal-pour-les-particuliers-qui-installent-des-panneaux-solaires/408136/
  - Business News du 03/12/2026, sans lien.
- **À vérifier** :
  - la date du vote en plénière (3 décembre 2026 ?) ;
  - l'article 39 du code de l'IRPP ;
  - les deux plafonds de 1 000 DT ;
  - le plafond de l'assiette de 10 000 DT par installation (non affiché sur le site) ;
  - « particuliers, pour leur logement » ;
  - les investissements à partir du 1er janvier 2027 ;
  - l'installateur agréé ANME et les normes STEG ;
  - la restitution avant cinq ans, avec pénalités, et l'exception en cas de vente du logement.
- **À vérifier au moment de la lecture** :
  - si la loi est publiée au JORT, il faut mettre à jour `nw.warn` et retirer « pas encore publiée » ;
  - ce que sont devenus en plénière les articles 49 et 50 (droits de douane et TVA sur batteries et panneaux importés, rejetés en commission le 23 novembre 2026). Ce point ne figure pas sur le site, mais il touche directement les prix.
- **Statut** : À confirmer (étiquette dans le bloc Actualité et sur la carte n1).

---

## 2. Page Actualités (`actualites.html`, généré par `gen_actu.py` hors dépôt)

Les neuf informations portent toutes l'étiquette « À confirmer ». Une note en haut de page l'explique, dans les quatre langues.

### V6. Carte n1 : loi de finances 2027

- Même vérification que V5.
- **Phrase « Pour vous »** : « Rien n'est acquis avant la publication au Journal officiel. Selon le texte, l'avantage est à rembourser si l'installation est démontée ou vendue avant cinq ans. »

### V7. Carte n2 : Tataouine, centrale solaire avec batteries

- **Date affichée** : 9 octobre 2026.
- **Titre** : « Tataouine : la STEG lance une centrale solaire de 50 MW avec batteries »
- **Texte** : « Appel d'offres publié pour une centrale de 50 MW à Beni Mhira, avec un stockage de 10 MW et 20 MWh. Offres attendues jusqu'au 10 décembre 2026 ; travaux annoncés début 2027, mise en service annoncée pour l'été 2028. Le projet est financé avec la BERD. »
- **Pour vous** : « 20 MWh, c'est 4 000 batteries de 5 kWh. » C'est un calcul : 20 000 ÷ 5 = 4 000, juste.
- **Source affichée** : pv magazine, 14/10/2026.
- **Liens trouvés** :
  - https://www.pv-magazine.com/2026/10/14/tunisia-launches-tender-for-50-mw-solar-pv-plant-with-10-mw-20-mwh-bess
  - https://kapitalis.com/tunisie/2026/11/13/tunisie-un-systeme-de-stockage-denergie-par-batteries-bientot-a-tataouine/
  - https://businessnews.com.tn/2026/11/12/tataouine-167-millions-de-dinars-pour-une-centrale-solaire-et-un-premier-systeme-de-stockage-delectricite-par-batteries/1428314/
  - https://www.ebrd.com/content/dam/ebrd_dxp/documents/project/56916/Tataouine%20BESS%20and%20Solar%20Board%20Report.pdf
- **À vérifier** :
  - la date de publication de l'appel d'offres (9 octobre) ;
  - 50 MW et 10 MW / 20 MWh ;
  - Beni Mhira ;
  - la date limite des offres (10 décembre 2026) ;
  - le calendrier des travaux et de la mise en service ;
  - le rôle de la BERD.
- **Volontairement absent du site** : le montant du financement, que les sources donnent différemment.

### V8. Carte n3 : référentiel STEG

- Même vérification que V2.
- **Date affichée** : juillet 2026.
- **Source affichée** : Kapitalis, 23/07/2026.

### V9. Carte n5 : prix des batteries

- **Date affichée** : décembre 2026.
- **Titre** : « Le prix des batteries remonte, pour la deuxième fois depuis 2010 »
- **Texte** : « Enquête annuelle de BloombergNEF : le prix moyen des packs lithium-ion monte de 5 %, à 117 $/kWh. Le stockage stationnaire monte de 23 %, à 89 $/kWh, et reste le segment le moins cher. Causes citées : forte demande de stockage, matières plus chères, changements fiscaux en Chine. »
- **Liens** : ceux de V3.
- **À vérifier** :
  - +5 % et 117 $/kWh ;
  - +23 % et 89 $/kWh ;
  - « deuxième hausse depuis 2010 » (la première en 2022) ;
  - les trois causes.

### V10. Carte n6 : part du solaire dans l'électricité mondiale

- **Date affichée** : août 2026.
- **Titre** : « Le solaire fournit environ 10 % de l'électricité mondiale »
- **Texte** : « Selon Ember, la part du solaire atteint environ 10 % au premier semestre 2026, contre 8,9 % un an plus tôt. Le même rapport attend des ajouts de batteries en hausse de 50 % en 2026 : 459 GWh, contre 307 GWh en 2025. »
- **Liens trouvés** :
  - https://ember-energy.org/latest-insights/batteries-have-unlocked-the-era-of-anytime-solar/
  - https://www.pv-magazine.com/2026/08/27/battery-boom-brings-round-the-clock-solar-closer-ember-says/
- **À vérifier** :
  - environ 10 % au premier semestre 2026, contre 8,9 % ;
  - 459 GWh contre 307 GWh, soit +50 % ;
  - la date du rapport (12 août 2026 ?).

### V11. Carte n7 : cellule tandem record

- **Date affichée** : 19 novembre 2026.
- **Titre** : « Une cellule tandem atteint 35,24 % de rendement en laboratoire »
- **Texte** : « JinkoSolar annonce 35,24 % pour une cellule tandem associant pérovskite et silicium (TOPCon). La mesure est certifiée par l'institut SIMIT de l'Académie des sciences de Chine. »
- **Source affichée** : SolarQuarter, 04/12/2026 — https://solarquarter.com/2026/12/04/jinkosolar-registers-35-24-topcon-perovskite-tandem-pv-cell-efficiency/
- **À vérifier** : le chiffre, la date de l'annonce, l'organisme certificateur et le type de cellule.
- **Retiré** : la phrase « Les panneaux du commerce convertissent aujourd'hui environ 21 à 24 % de la lumière. », faute de source. À remettre si une source la confirme.

### V12. Carte n8 : stockage au sodium de CATL

- **Date affichée** : 22 juin 2026.
- **Titre** : « CATL présente un stockage au sodium pour les réseaux »
- **Texte** : « Le système TENER Sodium, sans lithium, a été présenté à Munich. Livraisons annoncées en Chine à partir de septembre 2026, et à l'international à partir de juin 2027. »
- **Pour vous** : « Le sodium vise d'abord les grandes installations. Pour la maison, la chimie courante reste le lithium fer phosphate (LFP). »
- **Source affichée** : CleanTechnica, 26/06/2026 — https://cleantechnica.com/2026/06/26/catl-debuts-worlds-1st-field-validated-sodium-ion-bess/
- **Autre lien** : https://xenospectrum.com/en/catl-tener-sodium-grid-storage-timeline/
- **À vérifier** : la date et le lieu de la présentation, le nom du produit et le calendrier de livraison.

### V13. Carte n9 : batteries installées aux États-Unis

- **Date affichée** : 30 novembre 2026.
- **Titre** : « États-Unis : 48,3 GWh de batteries installés en neuf mois »
- **Texte** : « Sur les neuf premiers mois de 2026, les États-Unis ont installé 48,3 GWh de stockage, soit 20 % de plus qu'un an plus tôt. Au troisième trimestre : 14,3 GWh, dont 746 MWh chez les particuliers. »
- **Pour vous** : « 746 MWh chez les particuliers en un trimestre, c'est l'équivalent d'environ 150 000 batteries de 5 kWh. » C'est un calcul : 746 000 ÷ 5 = 149 200, juste.
- **Source affichée** : SEIA et Benchmark, via pv magazine USA, 30/11/2026. Je n'ai pas de lien.
- **À vérifier** : 48,3 GWh, +20 %, 14,3 GWh au troisième trimestre, 746 MWh résidentiels, et le nom du rapport (US Energy Storage Market Outlook, Q4 2026 ?).

### V14. Carte n10 : batteries installées dans l'Union européenne

- **Date affichée** : 28 janvier 2026.
- **Titre** : « Union européenne : 27,1 GWh de batteries installés en 2025 »
- **Texte** : « C'est 45 % de plus qu'en 2024. Le parc installé atteint 77,3 GWh fin 2025, selon SolarPower Europe. »
- **Source** : https://www.solarpowereurope.org/press-releases/new-report-european-battery-storage-surges-in-2025-as-utility-scale-drives-next-growth-phase
- **À vérifier** :
  - 27,1 GWh, +45 % et 77,3 GWh ;
  - Union européenne ou Europe entière ? Le rapport peut couvrir l'Europe au sens large.
- **Volontairement absent** : la prévision « plus de 50 GWh en 2026 », non confirmée.

### Retiré de la page Actualités

- La carte « Grand Tunis : des coupures de courant en soirée » faisait doublon avec V1. Son texte : « Des coupures ont eu lieu de 20 h à 1 h, donc après le coucher du soleil. »

---

## 3. Fiches fabricant (catalogue et section Matériel)

- **Origine** : les dossiers fournisseurs du projet, lors de sessions précédentes. Ces chiffres n'ont pas été revérifiés dans cette session.
- **Statut sur le site** : **inchangé**. Ce sont des caractéristiques de produit, pas des actualités.
- **À vérifier** : contre la dernière fiche technique de chaque modèle. Seule exception, Marstek : aucune fiche reçue, ses chiffres sont signalés comme annoncés par le fabricant (`materiel.js`, ligne 3).

| N° | Produit | Valeurs affichées | Où |
|---|---|---|---|
| V15 | SAJ H2-6K-LS2-S (onduleur hybride) | 6 kW | `materiel.js`, `catalogue.js` |
| V16 | SAJ B3-5.0 (batterie) | 5,12 kWh ; utilisable 4,6 kWh ; 5 kW ; ≥ 6000 cycles ; IP65 | `materiel.js` |
| V17 | SAJ B3-16.0 (batterie) | 16 kWh ; utilisable 15,2 kWh ; 10 kW ; ≥ 8000 cycles | `materiel.js` |
| V18 | Solinteg M2HS-5K-30 (onduleur) | 5 kW ; pointe 8,4 kVA pendant 10 s ; bascule < 10 ms (retiré du site : promesse « 0,01 s » interdite) ; IP65 ; −30 à 60 °C | `materiel.js` |
| V19 | Solinteg EBA-B5K1 (batterie) | 5,12 kWh ; utilisable 4,60 kWh ; 6000 cycles | `materiel.js` |
| V20 | Solinteg E2BA-B10K3 (batterie) | 10,36 kWh ; utilisable 9,32 kWh ; extensible à 20,72 kWh | `materiel.js` |
| V21 | Marstek Venus E 3.0 (batterie sur prise) | 5,12 kWh ; 2,5 kW ; bascule ≈ 15 ms (retiré du site) ; extensible à 15,36 kWh ; prise murale 16 A avec terre ; recharge en 2 à 6 h ; clim inverter jusqu'à 12 000 BTU | `materiel.js`, `catalogue.js` (étapes) |
| V22 | KOSTAL PLENTICORE MP G3 (gamme Référence) | 3 à 7 kW ; IP65 ; −20 à 60 °C ; batteries BYD HVS / HVM | `materiel.js` |
| V23 | APsystems LSH-6 + APB-U-16L | 6 kVA ; 16 kWh ; < 4 ms ; 8000 cycles ; IP65 | `materiel.js` |
| V24 | APsystems EZHI | 1,2 kVA ; pointe 1,8 kVA ; 5 ms ; IP67 | `materiel.js` |
| V25 | Livoltek BLF-SR05 | 5,12 kWh ; 5,8 kW ; 6000 cycles ; extensible à 35,8 kWh | `materiel.js` |
| V26 | Livoltek HomCellar 16 kWh | voir `materiel.js` | `materiel.js` |
| V27 | Garantie batteries | « Les fiches de nos batteries LFP annoncent jusqu'à 10 ans » (`pr.1.p`, `faq.a5`, `rec.3.v`, catalogue) | `script.js`, `catalogue.js` |
| V28 | Température de fonctionnement | « La batterie fonctionne au mieux entre 15 et 25 °C » (`ru.1.p`, planche BD 10) | `script.js`, `images/bd/10.svg` |
| V29 | Bloc de 16 kWh | « Bloc de plus de 15 kWh : posé dans un local adapté » | `catalogue.js` |
| V30 | Puissance maximale des kits | « Jusqu'à 2,6 kW » (Maison 5 kWh), « jusqu'à 4 kW » (Maison 10 kWh, Villa 16 kWh), « jusqu'à 2,5 kW » (batterie sur prise) | `script.js` (`wp.*`) |

Points de cohérence à trancher :

- **Deux plafonds différents pour les mêmes kits** :
  - le catalogue calcule les trois kits (Maison 5 kWh, Maison 10 kWh, Villa 16 kWh) avec un maximum de 2,6 kW (« de 2,6 kW à 480 W ») ;
  - l'aide au choix annonce « jusqu'à 4 kW » pour Maison 10 kWh et Villa 16 kWh (`wp.sm10`, `wp.sm16`).
  
  Il faut un seul chiffre par kit, tiré des fiches : les onduleurs font 5 ou 6 kW, la batterie SAJ B3-5.0 annonce 5 kW et la B3-16.0 10 kW.
  
  **Aligné le 5 décembre** : le catalogue calcule désormais Maison 10 kWh et Villa 16 kWh à 4 kW, comme l'aide au choix (« de 4 kW à 480 W » : 2 h → 16 h 45 et 3 h → 27 h). Reste à confirmer sur les fiches que 4 kW est bien le plafond de secours de ces deux kits ; sinon, il faudra changer les deux endroits.

---

## 4. Calculs et estimations de SolarMei (rien à chercher en ligne)

Formule unique : **heures = kWh × 0,81 ÷ kW**, avec deux hypothèses : 90 % de la batterie est utilisable, et l'onduleur rend 90 %. Le résultat est arrondi au quart d'heure inférieur.

J'ai refait tous les calculs le 5 décembre 2026 ; ils sont justes et cohérents entre le calculateur, le catalogue, la FAQ, le cours, les dessins et les conditions d'utilisation.

| Cas | Calcul | Affiché |
|---|---|---|
| 5 kWh, appareils de base 0,48 kW | 5 × 0,81 ÷ 0,48 = 8,44 | environ 8 h 15 |
| 16 kWh, 0,48 kW | 16 × 0,81 ÷ 0,48 = 27,0 | environ 27 h |
| 10 kWh, 0,48 kW | 10 × 0,81 ÷ 0,48 = 16,9 | 16 h 45 |
| 5 kWh avec clim, 1,35 kW | 5 × 0,81 ÷ 1,35 = 3,0 | environ 3 h |
| 10 kWh avec clim | 10 × 0,81 ÷ 1,35 = 6,0 | environ 6 h |
| 16 kWh avec clim | 16 × 0,81 ÷ 1,35 = 9,6 | environ 9 h 30 |
| 5 kWh à pleine charge 2,6 kW | 5 × 0,81 ÷ 2,6 = 1,56 | 1 h 30 |
| 10 kWh à 4 kW | 10 × 0,81 ÷ 4 = 2,03 | 2 h |
| 16 kWh à 4 kW | 16 × 0,81 ÷ 4 = 3,24 | 3 h |
| Batterie sur prise à 2,5 kW | 5 × 0,81 ÷ 2,5 = 1,62 | 1 h 30 |
| Batterie sur prise, frigo seul 0,15 kW | 27,0 | 27 h |
| Tableau : maison et pompe ≈ 1 kW | 4,05 / 12,96 | 4 h / 12 h 45 |
| Tableau : commerce ≈ 1,5 kW | 2,7 / 8,64 | 2 h 30 / 8 h 30 |
| Tableau : cabinet ≈ 2,6 kW | 1,56 / 4,98 | 1 h 30 / 4 h 45 |
| 5 kWh stockés | 5 × 0,81 = 4,05 | « environ 4 kWh utilisables » |

Estimations à étayer si possible (étiquette « Estimation » ou mention « environ » déjà présentes) :

- **V31. Puissance des appareils** : frigo 150 W, lumières et box 120 W, télé 120 W, ventilateur 90 W (total 480 W) ; clim inverter ≈ 870 W. Ce sont des valeurs typiques choisies par SolarMei, sans source extérieure.
- **V32. Production solaire en Tunisie**, deux formulations :
  - « environ 1 600 kWh produits par kWc et par an » (`pf.est.p`, cours) ;
  - « À Tunis, 1 kWc produit environ 3 à 5,5 kWh par jour selon la saison (estimation) » (`s04.p3`).
  
  Source suggérée : PVGIS (Commission européenne) pour Tunis, avec inclinaison et pertes standard. Les deux doivent rester cohérentes : 1 600 ÷ 365 = 4,4 kWh par jour en moyenne.
- **V33. Part de la consommation couverte par le soleil** : 35 à 40 % avec panneaux seuls et 70 à 80 % avec batterie (foyer de 150 kWh par mois, 5 kWh et environ 1,5 kWc) ; 40 à 45 % et 70 à 80 % (villa de 6 000 kWh par an, 16 kWh et environ 5 kWc).
  - Ces fourchettes viennent d'une simulation horaire simple faite le 5 décembre 2026.
  - Elle donnait 42 % et 87 % pour le foyer, 43 % et 86 % pour la villa.
  - Les fourchettes affichées sont volontairement plus prudentes.
- **V34. Batterie sur prise** : « 8 à 15 h » (frigo, lumière et internet, 0,27 kW : environ 15 h ; avec télé et ventilateur, 0,48 kW : environ 8 h 15). Corrigé le 5 décembre : l'ancien « 8 à 12 h » ne correspondait à aucun calcul.
- **V35. Pertes** : « par forte chaleur, avec la clim, comptez environ 20 % de moins » (cours) ; « l'onduleur consomme aussi environ 40 W, comptez jusqu'à 10 % de moins à faible charge » (`chg.note`). Ce sont des ordres de grandeur sans source extérieure.

---

## 5. Engagements de SolarMei et références juridiques

À confirmer par vous, pas par une recherche :

- **V36. Délai de rappel** : « sous 24 h ouvrées » (`resa.p`, `cta.p1`, `qk.stH`, `ab.w4.p`).
- **V37. Confidentialité** (`privacy.html`) :
  - conservation des demandes 12 mois, puis suppression ;
  - données clients : durée de la relation commerciale, puis 5 ans ;
  - réponse aux demandes d'exercice des droits sous 30 jours ;
  - Web3Forms et Cloudflare, sociétés américaines ;
  - adresse IP envoyée à PostHog puis non enregistrée (vérifié dans les réglages du projet PostHog : anonymisation des IP activée).
- **V38. Référence juridique** : « loi organique tunisienne n° 2004-63 du 27 juillet 2004 relative à la protection des données à caractère personnel ». La référence est juste ; le texte qui l'entoure est à faire relire par un juriste.
- **V39. Formulaire** : « un numéro d'au moins 8 chiffres ». C'est une règle du formulaire, et elle est juste pour les numéros tunisiens.

---

## Ce qui reste à faire une fois les réponses dans le Google Doc

1. Pour chaque numéro « confirmé » : retirer l'étiquette « À confirmer » de la carte ou du bloc correspondant.
2. Pour chaque numéro « à corriger » : corriger la phrase dans les quatre langues (FR, EN, AR, ZH).
3. Pour chaque numéro « introuvable » : retirer l'information du site.
4. Mettre à jour la date « Dernière mise à jour » de la page Actualités.
5. Supprimer ce fichier avant la mise en ligne sur `main`.

## Décision du 12/12/2026
- WhatsApp : le numéro +33 6 35 32 15 61 reste en ligne pour l’instant (décision d’Oussema). Le prompt v3 demande autre chose : à revoir quand un numéro tunisien sera prêt.
