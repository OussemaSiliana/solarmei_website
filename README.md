# SolarMei — Site web

Site vitrine et catalogue SolarMei. Page unique, sans framework ni étape de build : du HTML, du CSS et du JavaScript qui s'ouvrent directement dans un navigateur.

**Trilingue** français / anglais / arabe tunisien (RTL complet) · **devise liée à la langue** (€ pour FR-EN, DT pour AR) · **panier menant à une demande de rappel**, sans paiement en ligne.

---

## Structure

```
├── index.html          Page principale (structure + contenu)
├── styles.css          Tous les styles (22 Ko)
├── script.js           Traductions FR/EN/AR, navigation, panier (24 Ko)
├── catalogue.js        Les 5 produits : specs, prix, ROI, origine
├── image-slot.js       Emplacements photo (glisser-déposer)
├── privacy.html        Politique de confidentialité
├── terms.html          Conditions générales
├── images/             Logo et visuels
├── _headers            Sécurité + cache (lu par Cloudflare Pages)
├── robots.txt
└── sitemap.xml
```

Aucune dépendance à installer. La police Inter est chargée depuis Google Fonts.

---

## Mise en ligne sur Cloudflare Pages

### Option A — via GitHub (recommandé : chaque commit redéploie)

1. Créer un dépôt GitHub et y pousser ce dossier :

```bash
git init
git add .
git commit -m "Site SolarMei"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/solarmei-site.git
git push -u origin main
```

2. Sur **dash.cloudflare.com** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Sélectionner le dépôt. Laisser **Build command** et **Build output directory** vides — c'est un site statique.
4. **Save and Deploy**. En ligne sur `solarmei.pages.dev` en une minute.

Chaque `git push` sur `main` redéploie automatiquement.

### Option B — sans Git

**Workers & Pages** → **Create** → **Pages** → **Upload assets** → glisser le dossier → **Deploy**.

---

## Brancher le domaine solarmei.com

Le domaine est actuellement chez Squarespace.

**Garder le domaine chez Squarespace :** dans le projet Pages → **Custom domains** → **Set up a domain** → `solarmei.com`. Cloudflare affiche un enregistrement **CNAME** à recopier dans Squarespace (*Paramètres → Domaines → DNS → Ajouter un enregistrement*). Actif sous 1 à 24 h, HTTPS automatique.

**Transférer le domaine chez Cloudflare** (moins cher au renouvellement, DNS plus rapide) : **Domain Registrar** → **Transfer domains**. Compter 5 à 7 jours.

---

## Statistiques de visite

Analytics **gratuit, illimité, sans cookies** — donc **aucun bandeau RGPD nécessaire**.

1. Cloudflare → **Analytics & Logs** → **Web Analytics** → **Add a site** → récupérer le **token**.
2. Dans `index.html`, tout en bas, remplacer `VOTRE_TOKEN` :

```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token": "VOTRE_TOKEN"}'></script>
```

3. Commiter et pousser (ou redéposer le dossier).

Vous obtenez : visites, pages vues, pays — utile pour comparer France et Tunisie —, appareil, sites référents, vitesse de chargement.

Pour du suivi d'événements (« a cliqué sur Ajouter au panier »), ajouter **Plausible** (~9 €/mois, sans cookies) plutôt que Google Analytics, qui imposerait un bandeau de consentement.

---

## Modifier le site

### Un prix, une spec, un produit → `catalogue.js`

Chaque produit est un bloc lisible :

```js
{id:'ef800', brand:'ECOFLOW', name:'Kit balcon 800 W',
 price:660,                      // TOUJOURS en euros
 power:'800 W',
 badge:{fr:'ROI ≈ 5,5–6 ans', en:'…', ar:'…'},
 specs:{fr:[…], en:[…], ar:[…]},
 origin:{fr:'…', en:'…', ar:'…'},
 roiShort:{fr:'≈ 118 €/an · ROI ≈ 5,5–6 ans', …}}
```

Les prix se saisissent **toujours en euros** : l'affichage en dinars est calculé automatiquement.

### Le taux de change → une seule ligne, en haut de `catalogue.js`

```js
const TAUX_DT = 3.4;   // 1 € = 3,4 DT
```

### Un texte du site → `script.js`

Chercher `const I18N = ` : toutes les traductions FR / EN / AR y sont regroupées par clé (`hero.lead`, `faq.q2`, …).

### Une couleur → `styles.css`

Les variables sont en tête de fichier :

```css
--slate:#0F172A;  /* texte, titres */
--teal:#0E7490;   /* accent principal, liens */
--orange:#EA580C; /* boutons, badges */
```

### Une photo

Déposer le fichier dans `images/` et mettre à jour le `src` correspondant dans `index.html`.
Deux visuels sont encore chargés depuis Unsplash et Pexels : pour les rendre autonomes, télécharger l'image, la placer dans `images/` et remplacer l'URL.

---

## Réception des demandes

Le formulaire ouvre la messagerie du visiteur vers **contact@solarmei.com** (chercher cette adresse dans `index.html` pour la changer).

Pour recevoir les demandes **sans dépendre de la messagerie du visiteur** — nettement meilleur taux de retour :

- **Cloudflare Pages Functions** + Resend ou Mailgun (gratuit jusqu'à ~3 000 courriels/mois)
- **Formspree** ou **Web3Forms** : une ligne à changer dans le formulaire, aucun serveur à gérer

---

## Points de vigilance avant lancement

- **Prix** affichés « à partir de », avec la mention « Prix indicatif — confirmé lors du rappel ». À réviser dès que les tarifs fournisseurs sont fermes.
- **Arabe tunisien** rédigé en darija soignée — à faire relire par un locuteur avant lancement commercial.
- **Aucune mention réglementaire** (STEG, ANME) n'est portée sur les fiches produit : c'est volontaire tant que les homologations ne sont pas obtenues.
- **Pas de paiement en ligne** : le parcours s'arrête à la demande de rappel sous 24 h.
- `privacy.html` et `terms.html` couvrent le RGPD et la loi tunisienne 2004-63 — à faire valider juridiquement avant mise en production.

---

*SolarMei — Plug into the sun.*
