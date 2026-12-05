# SolarMei — site web

Site de SolarMei : batteries solaires pour la maison en Tunisie (onduleur hybride + batterie, et batterie sur prise). Site statique, sans framework ni étape de construction, publié par Cloudflare Pages à chaque commit sur `main`.

Quatre langues : français, anglais, arabe (de droite à gauche) et chinois. Aucun prix affiché : les prix sont donnés sur devis.

## Fichiers

```
index.html        Page d'accueil
styles.css        Styles de l'accueil
script.js         Textes des quatre langues, navigation, formulaire
catalogue.js      La gamme et ses fiches
materiel.js       Fiches du matériel
calc.js           Calculateur d'heures de secours
analytics.js      Mesure d'audience sans cookie (PostHog, UE)
bd.html           La bande dessinée
cours.html        Le cours : kW, kWh, kWc
actualites.html   Actualités du solaire et du stockage
pages.css/.js     Habillage et langues des pages secondaires
privacy.html      Confidentialité
terms.html        Conditions générales
images/           Logo, schémas et planches
_headers          En-têtes de sécurité et de cache (Cloudflare Pages)
robots.txt, sitemap.xml
```

## Règles de contenu

- Le calcul des heures de secours est le même partout : capacité (kWh) × 0,81 ÷ puissance des appareils (kW), arrondi au quart d'heure inférieur.
- kW pour l'onduleur, kWh pour la batterie, kWc pour les panneaux (kWp en anglais et en chinois).
- Texte d'au moins 14 px, sur téléphone comme sur ordinateur.
- Toute modification passe par une branche et une prévisualisation Cloudflare avant d'aller sur `main`.
