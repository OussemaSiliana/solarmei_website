# SolarMei — Site web

Site vitrine SolarMei : batteries solaires (onduleur hybride + batterie) pour la Tunisie. Page unique, sans framework ni étape de build : du HTML, du CSS et du JavaScript qui s'ouvrent directement dans un navigateur.

**Trilingue** français / anglais / arabe tunisien (RTL complet) · **prix sur devis** (aucun prix affiché) · **sélection menant à une demande de devis**, sans paiement en ligne.
---

## Structure

```
├── index.html          Page principale (structure + contenu)
├── styles.css          Tous les styles (22 Ko)
├── script.js           Traductions FR/EN/AR, navigation, envoi des formulaires
├── catalogue.js        La gamme : SolarMei 5, SolarMei 16, SolarMei Prise (en essai)
├── image-slot.js       Ancien composant photo (plus chargé par la page)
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

Pour du suivi d'événements (« a cliqué sur Demander mon devis »), ajouter **Plausible** (~9 €/mois, sans cookies) plutôt que Google Analytics, qui imposerait un bandeau de consentement.

---

## Modifier le site

### Un produit → `catalogue.js`

Chaque produit est un bloc lisible (`PRODUITS`), avec ses textes FR / EN / AR :

```js
{id:'sm5', name:'SolarMei 5', key:{fr:'5 kWh',…}, vente:true,
 sub:{fr:'Batterie · onduleur hybride 6 kW', …},
 badge:{…}, usage:{…}, compo:{…}, example:{…}}
```

`vente:false` affiche « En essai » et le bouton « Être prévenu » à la place de « Détails ».
Aucun nom de marque de fournisseur tant que le contrat n'est pas signé : la marque, le modèle et le pays d'usine sont écrits sur le devis.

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

Les deux formulaires (devis et « Ma sélection ») envoient la demande **directement** vers contact@solarmei.com via **Web3Forms**.

1. Créer une clé d'accès sur web3forms.com avec l'adresse contact@solarmei.com.
2. Dans `script.js`, tout en haut, la coller dans `const WEB3FORMS_KEY` (renseignée le 04/12/2026).
3. Commiter sur `main`.

Tant que la clé est vide, les formulaires ouvrent la messagerie du visiteur (mailto) : c'est la solution de secours.

## Points de vigilance avant lancement

- **Arabe tunisien** à faire relire par un locuteur avant publication.
- **Mentions légales et CGV** (`terms.html`, `privacy.html`) à faire relire par l'experte-comptable ou un avocat ; elles ne sont qu'en français.
- **Délai de rappel** : aucun délai promis (« nous vous rappelons ») tant qu'il n'est pas fixé.
- **Acompte de prévente** : aucun acompte affiché.
- **Web Analytics** : le token Cloudflare est encore `VOTRE_TOKEN`.
- **Photos** : la photo du bandeau (Pexels) et les deux photos « En situation » (Unsplash) sont chargées depuis l'extérieur.
- **Pas de paiement en ligne** : le parcours s'arrête à la demande de devis.

---

*SolarMei — Plug into the sun.*
