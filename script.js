/* SolarMei — textes du site (FR / EN / arabe tunisien) et comportements.
 * Sources des textes : brochure 07 « Le secours solaire », guide 09, vision 06 (Drive « Docs 04_12_2026 »),
 * consignes du 04/12/2026 et brief design. Rien d'interne : ni prix, ni marges, ni noms de fournisseurs.
 * Formulaires : envoi direct via Web3Forms si WEB3FORMS_KEY est renseignée, sinon messagerie (mailto) en secours.
 */
const WEB3FORMS_KEY = 'e22a79d3-c075-4c37-a3cf-6c20f2a30d45';
const SM_EMAIL = 'contact@solarmei.com';

const I18N = {
fr:{
 "nav.actu":"Actualités",
 "ap.e":"Ce que vous gagnez","ap.t":"La facture et la coupure, en chiffres.","gn.1k":"Le jour de la coupure","gn.1v":"1 h 30 → 27 h","gn.1s":"de secours, estimés batterie pleine et sans soleil. 27 h : le frigo seul sur 5 kWh, ou frigo, lumières, box, télé et ventilateur sur 16 kWh.","gn.2k":"Sur la facture STEG, toute l'année","gn.2v":"70 à 80 %","gn.2s":"de kWh en moins achetés à la STEG, avec panneaux et batterie. Panneaux seuls : 35 à 45 %.","ap.lead":"Une batterie solaire rend deux services. Le premier se voit le jour de la coupure ; le second travaille toute l'année, sans que vous y pensiez.","ap.1t":"Pendant la coupure, l'essentiel continue","ap.1p":"Le frigo reste froid, la lumière et internet restent allumés. Avec une grande batterie, la clim tient aussi. Vous choisissez à la pose les circuits secourus.","ap.2t":"Toute l'année, le soleil couvre une bonne part de votre courant","ap.2p":"Le jour, les panneaux alimentent la maison et remplissent la batterie. Le soir, elle rend cette énergie au lieu de la laisser repartir vers le réseau. Vous tirez moins de courant de la STEG.","pf.t":"Trois cas, trois ordres de grandeur","pf.lead":"Des estimations pour se repérer, pas des promesses. Votre cas se calcule avec vos factures.","pf.1k":"Petit secours","pf.1t":"Une batterie sur prise, sans panneaux","pf.1s":"Batterie 5 kWh branchée sur une prise","pf.1v":"8 à 15 h","pf.1vl":"frigo, lumière et internet : environ 15 h ; avec la télé et un ventilateur : environ 8 h","pf.1p":"Elle sert surtout le jour de la coupure. Sans panneaux, elle ne baisse pas la facture.","pf.2k":"Foyer moyen","pf.2t":"Environ 150 kWh par mois","pf.2s":"Batterie 5 kWh + environ 1,5 kWc de panneaux","pf.2p":"Le soleil couvrirait environ 70 à 80 % de la consommation de l'année, contre 35 à 40 % avec des panneaux seuls.","pf.3k":"Grosse consommation","pf.3t":"Villa avec deux clims, environ 6 000 kWh par an","pf.3s":"Batterie 16 kWh + environ 5 kWc de panneaux","pf.3p":"Là aussi, le soleil couvrirait environ 70 à 80 % de la consommation, contre 40 à 45 % sans batterie.","pf.with":"Avec batterie","pf.without":"Panneaux seuls","pf.cap":"Part de la consommation de l'année couverte par votre soleil","pf.va":"70 à 80 %","pf.vb":"35 à 40 %","pf.vc":"40 à 45 %","pf.est.t":"Ce sont des estimations, et nous faisons le calcul avec vous","pf.hyp":"Nos hypothèses","pf.est.p":"Nos hypothèses : environ 1 600 kWh produits par kWc et par an, une réserve gardée dans la batterie pour les coupures, et les pertes des jours nuageux. Votre toit, vos habitudes et vos appareils changent le résultat.","pf.est.p2":"La part couverte par le soleil n'est pas la baisse de la facture : celle-ci dépend de votre tarif et du comptage de la STEG. Nous calculons votre cas avec vous, à partir de vos factures, et nous vous le montrons avant toute commande.","pf.cta":"Faire le calcul avec nous","nw.pill.k":"Actualité","nw.pill":"Loi de finances 2027 : un avantage fiscal prévu pour le solaire et le stockage","nw.e":"Actualité · décembre 2026","nw.t":"Loi de finances 2027 : un avantage fiscal prévu pour le stockage, et autant pour les panneaux","nw.p":"Le texte adopté par l'Assemblée début décembre 2026 prévoit, pour les particuliers, une réduction d'impôt pouvant aller jusqu'à 1 000 DT pour un système de stockage, et jusqu'à 1 000 DT pour des panneaux.","nw.1t":"Pour qui","nw.1p":"Un particulier, pour son logement.","nw.2t":"À partir de quand","nw.2p":"Les installations réalisées à partir du 1er janvier 2027.","nw.3t":"À quelles conditions","nw.3p":"Une pose par un installateur agréé par l'ANME, dans le respect des normes techniques et des conditions de raccordement de la STEG.","nw.4t":"À garder","nw.4p":"Selon le texte, l'avantage est à rembourser, avec pénalités de retard, si l'installation est vendue ou démontée avant cinq ans. Exception : la vente du logement avec l'installation maintenue en service.","nw.warn":"La loi n'est pas encore publiée au Journal officiel. Les conditions définitives seront celles du texte publié ; nous mettrons cette page à jour.","nw.us.t":"Cela rejoint notre façon de travailler","nw.us.p":"SolarMei dépose le dossier STEG du matériel, et la pose est faite par un installateur agréé qui vous accompagne, du devis à la mise en service.","nw.src":"Sources : presse tunisienne des 3 et 4 décembre 2026 (La Presse, Business News, Webdo).","nw.all":"Toute l'actualité du solaire et du stockage",
 "nav.how":"Comprendre","nav.gamme":"La gamme","nav.achat":"L'achat","nav.faq":"Questions","nav.pro":"Installateurs","nav.about":"Qui sommes-nous","nav.cta":"Être rappelé",
 "hero.eyebrow":"Solutions solaires en Tunisie",
 "hero.title":"Restez serein pendant les coupures.",
 "dur.how":"Comment on calcule",
 "dur.note":"Estimation, batterie pleine, sans soleil. Votre cas exact est calculé au devis.",
 "dur.b":"Batterie",
 "pl.3d":"Matériel, étude, dossier STEG, pose agréée.",
 "pl.3t":"L'ingénierie",
 "pl.2d":"La batterie garde le soleil de midi pour la soirée.",
 "pl.2t":"Le soleil du soir",
 "pl.1d":"À la coupure, vos circuits choisis continuent.",
 "pl.1t":"Le secours",
 "pl.t":"Trois services, un seul interlocuteur.",
 "pl.e":"Plus que le secours",
 "qk.iGo":"Devenir partenaire","qk.iGoN":"Installateur ? Contactez-nous","qk.iGoK":"Matériel et fiches techniques pour vos chantiers",
 "qk.i3K":"Un interlocuteur unique",
 "qk.i3N":"Garantie du fabricant écrite sur le devis",
 "qk.i2K":"Fiches, certificats, schéma type",
 "qk.i2N":"Dossier STEG préparé avec vous",
 "qk.i1K":"Onduleur + batterie de la même marque",
 "qk.i1N":"Kits assortis, prêts à poser",
 "qk.stH":"Réponse sous 24 h ouvrées",
 "qk.stK":"Solution dimensionnée avec un installateur agréé",
 "qk.stN":"Un besoin plus grand",
 "qk.proU2":"PC, matériel, clim",
 "qk.proN2":"Cabinet 16 kWh",
 "qk.proN1":"Commerce 10 kWh",
 "qk.note":"Prix ferme sur devis, le même pour tous. Nous travaillons avec des installateurs agréés pour la pose, le suivi et le dossier STEG.",
 "qk.hInst":"Pour les installateurs",
 "qk.hPro":"Pour les pros",
 "qk.hPart":"Pour la maison",
 "qk.aud3":"Installateurs",
 "qk.aud2":"Pros",
 "qk.aud1":"Particuliers",
 "qk.audL":"Je suis",
 "hero.go2":"Parler à un ingénieur",
 "hero.go1":"Voir les solutions",
 "hero.t2":"sur la part énergie de votre facture.",
 "hero.t1":"Jusqu'à −80 %",
 "qk.priseH":"Sans travaux, sans panneaux",
 "qk.u.prise":"Se branche sur une prise","qk.u.sm5":"Frigo, lumière, box, télé","qk.u.sm10":"Le quotidien, et la clim","qk.u.sm16":"Longues coupures",
 "qk.refK":"Grandes maisons et pros",
 "qk.refN":"Référence 3 à 7 kW",
 "qk.order":"Sur commande",
 "qk.h":"{x} de secours",
 "qk.kw":"Secours jusqu'à {x}",
 "qk.more":"Comparer en détail",
 "qk.sol":"Nos solutions",
 "qk.n6s":"Sept schémas et la bande dessinée",
 "qk.n6":"Comprendre le solaire",
 "qk.n5s":"Devenir partenaire",
 "qk.n5":"Je suis installateur",
 "qk.n4s":"Vitrine froide, caisse, PC",
 "qk.n4":"Commerce ou cabinet",
 "qk.n3s":"Avec la clim en secours",
 "qk.n3":"Villa, longues coupures",
 "qk.n2s":"Frigo, lumière, internet, pompe",
 "qk.n2":"Maison",
 "qk.n1s":"Batterie sur prise",
 "qk.n1":"Appartement, sans travaux",
 "qk.need":"Quel est votre besoin ?",
 "wpm.other":"Bonjour SolarMei, j'ai une question : ",
 "wpm.pro":"Bonjour SolarMei, je suis installateur et je voudrais devenir partenaire.",
 "wpm.unsure":"Bonjour SolarMei, je voudrais être rappelé pour choisir la solution adaptée à mon logement.",
 "wpm.sol":"Bonjour SolarMei, je voudrais être rappelé au sujet de votre solution : {x}.",
 "wp.other":"J'ai une autre question",
 "wp.pro":"Je suis installateur",
 "wp.unsure":"Je ne sais pas encore : aidez-moi à choisir",
 "wp.g2":"Autres demandes",
  "wp.sm16":"Confort 16 kWh · longues coupures, clim ≈ 9 h 30",
 "wp.sm10":"Jusqu'à 4 kW, avec la clim : Fiabilité 10 kWh",
 "wp.sm5":"Essentiel 5 kWh · frigo, lumière, box, télé",
 "wp.prise":"Jusqu'à 2,5 kW, sans travaux : Express 5 kWh",
 "wp.g1":"Nos solutions",
 "wp.lead":"Choisissez une réponse : WhatsApp s'ouvre avec votre message prêt à envoyer.",
 "wp.title":"Quelle solution vous intéresse ?",
 "bd.link":"La bande dessinée","co.link":"Le cours",
 "nav.menu":"Menu",
 "meta.desc":"Le secours solaire en Tunisie : batteries et onduleurs hybrides, de 8 h à 54 h de secours (estimation). Pose, suivi et dossier STEG par des installateurs agréés partenaires.",
 "meta.title":"SolarMei · Ingénierie solaire en Tunisie - Batteries et onduleurs pour la maison",
 "hero.aio":"Tout-en-un : onduleur hybride + batterie assortis dans un seul ensemble, câblé par votre installateur. De votre côté, il ne reste que les panneaux.",
 "nav.calc":"Calculer",
 "ft.stats":"Mesure d'audience anonyme, sans cookie.",
 "share.msg":"Regarde cette solution de secours solaire SolarMei :",
 "share":"Partager",
 "calc.none":"Cochez au moins un appareil.",
 "calc.over":"au-delà de sa puissance",
 "calc.cta":"Être rappelé avec ce calcul",
 "calc.note":"Estimation : capacité × 0,81 ÷ puissance moyenne. Votre installateur calcule votre cas exact.",
 "calc.total":"Puissance moyenne :",
 "calc.lead":"Les heures de secours s'affichent pour chaque solution, batterie pleine, sans soleil.",
 "calc.title":"Cochez ce qui doit rester allumé.",
 "calc.eyebrow":"Votre calcul",
 "hero.alt":"Une maison en plein soleil pendant une coupure : panneaux sur le toit, batterie branchée sur une prise ; la clim, la box et le frigo restent alimentés",
 "f.voisins":"Des voisins sont intéressés aussi (même rue ou même immeuble)",
 "hero.p3l":"Marques retenues",
  "hero.p2l":"Prix ferme, le même pour tous, écrit avant toute commande",
 "hero.p2v":"Sur devis",
 "hero.p1l":"Heures de secours, selon ce qui est branché",
 "hero.p1v":"1 h 30 → 27 h",
 "hero.sub":"Estimation hors taxes et redevances, avec panneaux et batterie posés par un installateur agréé.",
 "hero.lead":"Frigo, lumière, internet, et même la clim : SolarMei choisit le matériel, fait l'étude si besoin et dépose le dossier STEG ; un installateur agréé pose votre solution.",
 "hero.cta1":"Être rappelé","hero.cta2":"Voir la gamme",
 "tag.est":"Estimation","tag.tbc":"À confirmer","tag.src":"Sourcé",

 "chg.eyebrow":"Ce qui change chez vous",
 "chg.title":"Pendant la coupure, vos circuits secourus restent allumés.",
 "chg.lead":"Le frigo, la lumière, internet, la pompe à eau : vous choisissez à la pose ce qui reste branché sur le circuit secouru.",
 "chg.th1":"Chez vous","chg.th2":"Ce qui reste allumé",
 "chg.r1":"Appartement","chg.r1d":"Frigo, lampes, box, télé, ventilateur (≈ 0,48 kW)","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"Maison + pompe à eau","chg.r2d":"les mêmes appareils et la pompe (≈ 1 kW)","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"Maison + 1 clim","chg.r3d":"Les mêmes appareils et une clim inverter (≈ 1,35 kW au total)","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"Petit commerce","chg.r4d":"Vitrine froide, caisse, éclairage (≈ 1,5 kW)","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"Cabinet médical","chg.r5d":"PC, matériel, clim (≈ 2,6 kW)","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"Batterie pleine au début de la coupure, sans soleil : capacité × 0,81 ÷ consommation moyenne, arrondi vers le bas ; l'onduleur consomme aussi environ 40 W, comptez jusqu'à 10 % de moins à faible charge. La clim passe en secours quand elle est câblée sur un circuit secouru, prévu à la pose. Votre installateur calcule votre cas exact.",
 "chg.c1.t":"La bascule se fait toute seule","chg.c1.p":"Quand le réseau coupe, l'onduleur passe sur la batterie tout de suite ; la durée exacte figure sur la fiche du modèle. La plupart des appareils restent allumés ; une box ou un ordinateur peut redémarrer.",
 "chg.c2.t":"Le jour, le soleil prend le relais","chg.c2.p":"Avec des panneaux, vos circuits secourus restent alimentés pendant les délestages de l'après-midi, et la batterie se recharge.",

 "how.eyebrow":"Comment ça marche",
 "how.title":"Comment ça marche",
 "how.lead":"Des panneaux qui produisent, un onduleur hybride qui pilote, une batterie qui stocke. Sept schémas, du soleil jusqu'à votre prise.",
 "how.m1.t":"Le jour","how.m1.p":"Les panneaux alimentent la maison et remplissent la batterie.",
 "how.m2.t":"La coupure","how.m2.p":"La batterie prend le relais tout de suite, sans que vous touchiez à rien.",
 "how.m3.t":"Le soir","how.m3.p":"La batterie rend le soleil de midi et garde une réserve pour la coupure. La nuit, le réseau STEG fournit le reste.",
 "s01.t":"Les sept éléments d'une installation solaire","s01.k":"Chaque élément a un rôle précis.",
 "s01.p":"Le Soleil fournit la lumière ; le panneau la convertit en courant continu ; les électrons transportent ce courant dans les fils. L'onduleur le transforme en courant alternatif pour la maison, la batterie stocke l'énergie pour plus tard, et le réseau STEG apporte le courant de la ville.",
 "s01.alt":"Les sept éléments : le Soleil, l'électron, le panneau, l'onduleur, la batterie, la maison et le réseau STEG",
 "s02.t":"Comment le panneau produit du courant","s02.k":"Sans bruit ni pièce mobile, la lumière devient du courant.",
 "s02.p":"La lumière transporte son énergie par petits paquets, les photons. En frappant les cellules de silicium du panneau, ils libèrent des électrons ; la jonction de la cellule les pousse tous dans le même sens, ce qui crée un courant électrique dans le fil. Le panneau produit du courant continu ; l'onduleur le transforme en courant alternatif pour vos prises.",
 "s02.alt":"La lumière du soleil frappe le panneau ; les électrons circulent dans le fil et allument une lampe",
 "s03.t":"Volt, ampère, watt : l'analogie de l'eau","s03.k":"Trois grandeurs, une seule image.",
 "s03.p":"La tension, en volts, correspond à la hauteur de l'eau : la pression qui pousse. L'intensité, en ampères, correspond au débit : la quantité de charges qui passe chaque seconde. La puissance, en watts, correspond au travail fourni chaque seconde, ici pour faire tourner la roue : watts = volts × ampères. Vos prises sont en 230 volts.",
 "s03.alt":"Analogie de l'eau : le volt est la hauteur du réservoir, l'ampère le débit, le watt la puissance qui fait tourner la roue",
 "s04.t":"kW et kWh : puissance et énergie","s04.k":"L'onduleur se mesure en kW, la batterie en kWh.",
 "s04.p1":"kW, le robinet : c'est la puissance, combien d'appareils l'onduleur peut faire marcher en même temps. Un onduleur de 5 kW peut faire tourner ensemble le frigo, la télé, les lampes et un climatiseur.",
 "s04.p2":"kWh, le réservoir : c'est l'énergie que la batterie a gardée. 5 kWh stockés, c'est environ 4 kWh utilisables : 1 kW pendant environ 4 heures, ou 2 kW pendant environ 2 heures. La STEG facture aussi en kWh.",
 "s04.p3":"kWc, la taille du toit : la puissance des panneaux en plein soleil. À Tunis, 1 kWc produit environ 3 à 5,5 kWh par jour selon la saison (estimation).",
 "s04.alt":"L'onduleur est comme un robinet, mesuré en kW ; la batterie est comme un réservoir, mesuré en kWh",
 "s05.t":"Une journée à la maison","s05.k":"Le jour, la batterie se charge ; le soir, elle restitue l'énergie.",
 "s05.p":"Le jour, le panneau alimente la maison et remplit la batterie. Le soir, elle peut redonner une partie de son énergie ; l'été, votre installateur règle une réserve pleine pour la coupure. La nuit, la STEG fournit le reste.",
 "s05.alt":"Quatre cases : le matin la batterie se charge, à midi elle est pleine, le soir elle alimente la maison, la nuit la STEG prend le relais",
 "s06.t":"La coupure STEG","s06.k":"Avec une batterie, vos circuits secourus restent allumés.",
 "s06.p1":"Le réseau coupe, vos panneaux coupent aussi, même en plein soleil. C'est une règle de sécurité, partout : l'onduleur s'arrête pour protéger les techniciens qui réparent peut-être la ligne.",
 "s06.p2":"Avec un onduleur hybride et une batterie, l'onduleur s'isole du réseau et alimente seul, tout de suite, les circuits que vous avez choisis.",
 "s06.alt":"Deux cases : sans batterie, la maison est dans le noir pendant la coupure ; avec batterie, ses circuits secourus restent allumés",
 "s07.t":"Combien de temps dure la batterie ?","s07.k":"On additionne la puissance des appareils allumés en même temps.",
 "s07.p":"Le frigo, dix lampes, la box, la télé et un ventilateur tirent ensemble environ 0,48 kW. Une batterie de 5 kWh les fait tourner environ 8 h 15, une de 16 kWh environ 27 h. Plus on branche d'appareils, plus le réservoir se vide vite : le climatiseur est le plus gourmand.",
 "s07.n":"On compte 81 % : environ 90 % de la batterie est utilisable, et l'onduleur garde environ 10 % en transformant le courant.",
 "s07.alt":"Le frigo, les lampes, la box, la télé et un ventilateur tirent environ 0,48 kW ; une batterie de 5 kWh les fait tourner environ 8 h 15, une de 16 kWh environ 27 heures",
 "s08.t":"Batterie sur prise ou onduleur hybride","s08.k":"Deux solutions, deux usages.",
 "s08.p":"La batterie sur prise se branche facilement : box, frigo, télé, ou une clim inverter branchée sur sa prise restent allumés. L'onduleur hybride relie les panneaux, la batterie, le réseau STEG et les circuits secourus de la maison ; plus puissant, il recharge aussi la batterie au soleil.",
 "s08.n":"Pour la batterie sur prise, laissez votre numéro : un ingénieur vous rappelle.",
 "s08.alt":"À gauche, une batterie sur prise qui se recharge sur le réseau ; à droite, un onduleur hybride avec panneaux et batterie pour les circuits secourus de la maison",
 "s09.t":"L'hiver, de novembre à avril","s09.k":"Moins de coupures : le bon moment pour préparer l'été.",
 "s09.p":"De novembre à avril, les coupures sont rares. Les panneaux continuent de produire et la batterie garde sa réserve. C'est le bon moment pour vous préparer : laissez votre numéro, nous planifions votre pose dès l'acceptation STEG, avant les grosses chaleurs.",
 "s09.f.t":"Et la facture ?","s09.f.p":"Ce sont les panneaux qui baissent la facture, toute l'année. La batterie garde le courant pendant la coupure et stocke l'énergie des panneaux pour les heures sans soleil.",
 "s09.alt":"En hiver, le soleil remplit la batterie, qui garde sa réserve ; c'est le bon moment pour faire poser avant l'été",
 "s10.alt":"Deux règles pour la batterie : ni en plein soleil, ni dans une chambre",

 "why.eyebrow":"Pourquoi une batterie","why.title":"Pourquoi une batterie, et pourquoi avec nous","why.lead":"Six raisons, chacune avec sa source. Celles en cours de vérification sont signalées.",
 "why.1.t":"La coupure tombe le soir","why.1.p":"Grand Tunis, 2 septembre 2026 : coupures de 20 h à 1 h, après le coucher du soleil. Avec une batterie, la soirée continue.",
 "why.2.t":"C'est autorisé","why.2.p":"La STEG autorise les batteries chez les particuliers depuis son référentiel de juillet 2026. SolarMei dépose elle-même le dossier du matériel.",
 "why.3.t":"Vous savez ce qui tient","why.3.p":"Avec 5 kWh : frigo, lampes, box, télé et ventilateur, environ 8 h 15. Avec 16 kWh : une clim en plus, environ 9 h 30.",
 "why.4.t":"Un service, pas une boîte","why.4.p":"Garantie et délai d'échange écrits sur le devis, et un interlocuteur joignable en Tunisie.",
 "why.5.t":"Un prix mondial encore bas","why.5.p":"Batteries stationnaires : 89 $/kWh en 2026, soit +23 % en un an après −45 % en 2025. Cela reste le segment le moins cher (BloombergNEF, décembre 2026). Prix de gros mondial, pas un prix en Tunisie.",
 "why.6.t":"Votre toit est déjà solaire ?","why.6.p":"Avec un onduleur hybride compatible, vos panneaux servent aussi pendant la coupure ; votre installateur vérifie le raccordement. Plus de 150 000 toits sont équipés en Tunisie (ANME).",
 "why.src":"Sources : AllAfrica (02/09/2026), La Presse et Tunisie Numérique (22/07/2026), BloombergNEF (décembre 2026), Webdo / ANME (09/09/2026).",

 "resa.p":"Un ingénieur SolarMei vous rappelle sous 24 h ouvrées.","resa.btn":"Être rappelé",

 "rec.eyebrow":"Ce que je reçois","rec.title":"Tout ce qui compte, écrit noir sur blanc.","rec.lead":"Ce qui est écrit sur votre devis, avant toute commande.",
 "rec.th":"Ce qui est écrit sur votre devis",
 "rec.1.k":"Prix","rec.1.v":"Sur devis : prix ferme, pose comprise, le même pour tous, écrit avant toute commande.",
 "rec.2.k":"Origine","rec.2.v":"Marque, modèle et pays d'usine, sur le devis et sur l'étiquette.",
 "rec.3.k":"Garantie","rec.3.v":"Garantie du fabricant, en années et en cycles, écrite sur le devis ; jusqu'à 10 ans sur la batterie selon la fiche du modèle.",
 "rec.4.k":"Délai d'échange","rec.4.v":"Écrit sur le devis ; SolarMei gère la garantie avec le fabricant.",
 "rec.5.k":"Dossier STEG","rec.5.v":"SolarMei dépose le dossier STEG du matériel ; votre installateur agréé dépose celui de votre maison.",
 "rec.6.k":"Panneaux","rec.6.v":"Homologués ANME, fournis et posés par l'installateur partenaire ; sur le même devis si vous le souhaitez.",
 "rec.7.k":"Qui appeler","rec.7.v":"Votre installateur, puis SolarMei : contact@solarmei.com.",
 "rec.8.k":"Fin de vie","rec.8.v":"La batterie se rapporte ; la filière de reprise est en cours d'organisation.",

 "buy.eyebrow":"L'achat","buy.title":"Cinq étapes, sans surprise.",
 "buy.1.t":"Une visite","buy.1.p":"L'installateur regarde votre tableau électrique, votre toit et vos appareils. Gratuit.",
 "buy.2.t":"Un devis clair","buy.2.p":"Prix du matériel et de la pose, marque et pays de fabrication, autonomie estimée, délai.",
 "buy.3.t":"La pose","buy.3.p":"En une journée en général ; le courant n'est coupé que pendant le raccordement.",
 "buy.4.t":"Le dossier STEG","buy.4.p":"Votre installateur agréé le prépare et le dépose, avec les fiches techniques du matériel.",
 "buy.5.t":"Le suivi","buy.5.p":"Votre installateur agréé assure le suivi ; l'application du fabricant vous montre votre production et votre batterie.",

 "pr.eyebrow":"Nos promesses","pr.title":"Peu de promesses, toutes écrites.",
 "pr.1.t":"Une garantie écrite sur votre devis","pr.1.p":"La garantie du fabricant, en années et en cycles, est écrite sur votre devis avant toute commande. Les fiches de nos batteries LFP annoncent jusqu'à 10 ans.",
 "pr.2.t":"Un délai d'échange écrit","pr.2.p":"Si une pièce tombe en panne, le délai d'échange est écrit sur votre devis, et nous gérons la garantie avec le fabricant.",
 "pr.3.t":"Un installateur agréé","pr.3.p":"Les poses sont faites par des installateurs agréés par l'ANME, que nous formons sur chaque produit.",
 "pr.4.t":"Le dossier STEG","pr.4.p":"SolarMei dépose le dossier du matériel ; votre installateur dépose celui de votre maison, préparé par SolarMei.",
 "pr.5.t":"Un suivi","pr.5.p":"L'application du fabricant montre votre production et votre batterie ; nous la paramétrons avec vous à la pose.",
 "pr.6.t":"La vérité sur les chiffres","pr.6.p":"Autonomie, garantie, origine : ce qui est écrit dans le devis est ce que vous recevez. Prix du matériel identique pour tous.",
 "pr.pub.t":"Nos cinq engagements publics",
 "pr.pub.1":"Des dossiers STEG acceptés, référence par référence","pr.pub.2":"Des installateurs formés avant toute vente","pr.pub.3":"Une filière de reprise des batteries en fin de vie","pr.pub.4":"Des données de pointe proposées à la STEG, avec l'accord des clients","pr.pub.5":"Des armoires assemblées à Tunis d'ici trois ans",

 "faq.eyebrow":"Vos questions","faq.title":"Les réponses courtes, sans détour.",
 "mm.sum":"Voir les fiches du matériel","hero.k1v":"≈ 420 DT","hero.k1s":"de moins par an : foyer de 250 kWh par mois, 3 kWc et 10 kWh (estimation)","hero.k2v":"8 h à 54 h","hero.k2s":"de secours en coupure : frigo, lumières, box internet","hero.phalt":"Onduleur hybride et batterie LFP","g2.f.k":"1 · La facture, toute l’année","g2.f.1t":"Foyer moyen · ≈ 250 kWh par mois","g2.f.1a":"Frigo, lave-linge, télé, lumières, une clim","g2.f.1s":"Panneaux 3 kWc + batterie 10 kWh","g2.f.1p":"−75 %","g2.f.1v":"≈ 46 → 11 DT par mois","g2.f.1d":"≈ 420 DT de moins par an","g2.f.2t":"Grande maison · ≈ 700 kWh par mois","g2.f.2a":"Trois clims, piscine, électroménager","g2.f.2s":"Panneaux 6 kWc + batterie 16 kWh","g2.f.2p":"−80 %","g2.f.2v":"≈ 208 → 37 DT par mois","g2.f.2d":"≈ 2 050 DT de moins par an","g2.f.n":"Sans panneaux, la batterie ne baisse pas la facture.","g2.c.k":"2 · Pendant la coupure, par gamme","g2.c.h1":"Frigo, lumières, box, télé","g2.c.h2":"+ une clim","g2.c.r1":"Essentiel 5 · Signature 5","g2.c.r2":"Signature 10 kWh","g2.c.r3":"Confort 16 kWh","g2.c.r4":"Autonomie 32 kWh","g2.c.v1a":"≈ 8 h","g2.c.v1b":"≈ 3 h","g2.c.v2a":"≈ 17 h","g2.c.v2b":"≈ 6 h","g2.c.v3a":"≈ 27 h","g2.c.v3b":"≈ 9 h 30","g2.c.v4a":"≈ 54 h","g2.c.v4b":"≈ 19 h","g2.c.n":"Batterie pleine. Seuls les circuits choisis restent alimentés.","g2.src":"Estimations, moyenne sur l’année. Facture : prix STEG résidentiels par tranche (176 à 414 millimes le kWh, steg.com.tn), hors taxes et redevances, sans revente du surplus, ≈ 1 600 kWh produits par kWc et par an. Coupure : sans soleil ; par forte chaleur, comptez 20 % de moins. Votre cas se calcule sur vos factures.","ch.1t":"Le réseau est là","ch.1p":"Les panneaux alimentent la maison et chargent la batterie. Le réseau complète.","ch.2t":"Le réseau coupe","ch.2p":"L’onduleur passe sur la batterie, tout seul, et s’isole du réseau.","ch.3t":"L’essentiel continue","ch.3p":"Les circuits choisis restent alimentés : frigo, lumières, box, télé. La clim selon la taille de la batterie.","lx.t":"Les mots utiles","lx.kw":"Ce qui tourne en même temps : la puissance de l’onduleur.","lx.kwh":"La réserve de la batterie.","lx.kwc":"La puissance des panneaux en plein soleil.","lx.sect":"Circuits secourus","lx.sec":"Les prises gardées pendant la coupure, choisies avec l’installateur.","th.nuit":"Sable","th.clair":"Clair","th.bd":"BD","qk.u.sig5":"Un seul meuble, l’essentiel","qk.u.sig10":"Un seul meuble, et la clim","qk.u.au32":"Villa, très longues coupures","wp.sig5":"Signature 5 kWh · un seul meuble","wp.sig10":"Signature 10 kWh · un seul meuble, clim ≈ 6 h","wp.au32":"Autonomie 32 kWh · coupures de plus d'un jour","fig.gain":"Estimation de la facture par mois. Foyer moyen, 250 kWh par mois, 3 kWc et 10 kWh : 46 DT avant, 11 DT après, moins 75 %. Grande maison, 700 kWh par mois, 6 kWc et 16 kWh : 208 DT avant, 37 DT après, moins 80 %. Sans panneaux, la batterie ne baisse pas la facture.","fig.archi":"Jour : les panneaux alimentent la maison et chargent la batterie. Soir : la batterie prend le relais. Coupure : le réseau est coupé, la batterie garde l’essentiel allumé.","th.lbl":"Affichage :","fd.q1":"Pendant la coupure","fd.q1a":"L’essentiel","fd.q1b":"L’essentiel + une clim","fd.q2":"Mes coupures durent","fd.q2a":"Quelques heures","fd.q2b":"Une nuit","fd.q2c":"Plus d’un jour","fd.q3":"Format","fd.q3a":"Un seul meuble","fd.q3b":"Appareils muraux","fd.q3c":"Peu importe","fd.r":"Pour vous :","fd.near":"Le plus proche :","fd.h":"{h} de secours, estimation","fd.go":"Demander un devis","fd.see":"Voir","th.min":"Épuré","faq.qbox":"La box internet reste-t-elle allumée pendant la coupure ?","faq.abox":"Oui : la box est branchée sur les circuits secourus, comme le frigo et les lumières. Internet marche tant que le réseau de votre opérateur marche ; pendant une longue coupure de quartier, ses équipements de rue peuvent s'arrêter.","pv.prod":"PRODUIRE","pv.stock":"STOCKER","pv.use":"UTILISER","wa.short":"WhatsApp","wp.free":"Écrire sans choisir",
 "hero.k3v":"Évolutif","hero.k3s":"voiture électrique au soleil, pompe, chauffe-eau : sur étude",
 "g2.srcS":"Voir les hypothèses","fold.steps":"Voir les cinq étapes","fold.faq":"Voir les questions et les mots utiles",
 "faq.q1":"La maison entière reste-t-elle alimentée ?","faq.a1":"Les circuits secourus choisis avec vous restent alimentés : frigo, lumières, box… On les définit au devis.",
 "faq.q2":"Puis-je faire tourner la clim toute la nuit ?","faq.a2":"Avec une clim inverter en plus du frigo, des lampes, de la box, de la télé et du ventilateur : environ 3 h avec 5 kWh, 6 h avec 10 kWh, 9 h 30 avec 16 kWh, 19 h avec 32 kWh, batterie pleine. On calcule votre cas avec vous.",
 "faq.q3":"Quand puis-je être équipé ?","faq.a3":"La pose suit l'acceptation STEG du matériel et de votre dossier, toujours par un installateur agréé. Laissez votre numéro : SolarMei vous rappelle et vous donne le délai pour votre cas.",
 "faq.q4":"Est-ce autorisé ?","faq.a4":"Chaque onduleur raccordé au réseau doit être accepté par la STEG avant la pose. Pour notre matériel, les dossiers sont en cours. Votre installateur agréé dépose le dossier de votre maison. Vous ne payez rien avant ces acceptations.",
 "faq.q5":"Et la garantie ?","faq.a5":"La garantie du fabricant, en années et en cycles, est écrite sur votre devis avant toute commande. SolarMei est votre interlocuteur.",
 "faq.q6":"Quels sont les prix ?","faq.a6":"Sur devis : après un échange, SolarMei vous envoie un prix ferme, TTC et pose comprise, le même pour tous, avant toute commande. Vous ne payez rien avant l'acceptation STEG et la signature du devis. Pour payer en plusieurs fois, nous vous orientons vers votre banque, la microfinance ou la finance islamique.",
 "faq.q7":"J'ai déjà des panneaux : que se passe-t-il ?","faq.a7":"L'onduleur hybride remplace votre onduleur actuel ; l'installateur vérifie vos panneaux et dépose un dossier STEG modificatif.",
 "faq.q8":"La batterie baisse-t-elle ma facture ?","faq.a8":"Ce sont les panneaux qui baissent la facture. La batterie, elle, vous achète des heures de courant pendant la coupure.",
 "faq.q9":"D'où viennent les produits ?","faq.a9":"De fabricants spécialisés. Le pays d'usine est écrit sur chaque devis et sur l'étiquette.",
 "faq.q10":"La batterie supporte-t-elle la chaleur de l'été ?","faq.a10":"Elle fonctionne à l'ombre et à l'intérieur, mais la forte chaleur la ralentit : avec la clim, comptez environ 20 % d'autonomie en moins. Nous indiquons pour chaque produit la température à partir de laquelle il ralentit.",
 "faq.q11":"Est-ce dangereux ?","faq.a11":"Les batteries sont au lithium-fer-phosphate (LFP), la plus stable des chimies lithium courantes face à la chaleur. Elles se posent à l'intérieur, loin des chambres.",
 "faq.q12":"Est-ce bruyant ?","faq.a12":"Très peu : un léger ventilateur sur certains onduleurs.",
 "faq.q13":"Quel entretien ?","faq.a13":"Très peu : consulter l'application de temps en temps et dépoussiérer les panneaux.",

 "ru.eyebrow":"Les règles d'or","ru.title":"Six règles simples pour une batterie qui dure.",
 "ru.1.t":"À l'ombre et au frais","ru.1.p":"La batterie fonctionne au mieux entre 15 et 25 °C : jamais en plein soleil.",
 "ru.2.t":"Jamais dans une chambre","ru.2.p":"Dans un local technique ou un garage aéré ; jamais dans un couloir ni sur un passage de sortie.",
 "ru.3.t":"Posée par un pro","ru.3.p":"Un installateur agréé ANME, avec les bonnes protections.",
 "ru.4.t":"Un détecteur de fumée à côté","ru.4.p":"Pour les grosses batteries, un local qui résiste au feu.",
 "ru.5.t":"Ne pas l'ouvrir","ru.5.p":"Elle ne contient aucune pièce réparable par l'utilisateur : contactez le service après-vente.",
 "ru.6.t":"Rapportée en fin de vie","ru.6.p":"En fin de vie, elle est rapportée ; la filière de reprise est en cours d'organisation.",

 "pro.eyebrow":"Installateurs partenaires","pro.title":"Installateurs : travaillons ensemble.",
 "pro.lead":"Vous êtes installateur agréé ? Contactez-nous. Nous fournissons le matériel et ses fiches techniques ; vous posez, suivez vos clients et déposez le dossier STEG.",
 "pro.1.t":"Accepté par la STEG, ou rien","pro.1.p":"Nous vendons uniquement des références acceptées par la STEG ; chaque livraison suit cette acceptation.",
 "pro.2.t":"Matériel contrôlé","pro.2.p":"Chaque pack est contrôlé avant livraison ; stock à Tunis dès que les volumes le permettent.",
 "pro.4.t":"Le dossier STEG préparé","pro.4.p":"Fiches, certificats, schéma unifilaire type : vous recevez un dossier prêt à compléter.",
 "pro.5.t":"Une formation","pro.5.p":"Une demi-journée : le produit, le câblage de la sortie secours, la réserve de batterie et la mise en service.",
 "pro.6.t":"Des supports de vente","pro.6.p":"Une fiche client simple et un calculateur d'autonomie pour chiffrer chaque cas devant votre client.",
 "pro.do.t":"Nous faisons","pro.do.1":"Importer et contrôler le matériel","pro.do.2":"Fournir les fiches des fabricants","pro.do.3":"Livrer le matériel pour vos chantiers","pro.do.4":"Répondre à vos questions techniques",
 "pro.dont.t":"Nous ne faisons pas","pro.dont.1":"Poser chez le client","pro.dont.2":"Vendre un onduleur non accepté par la STEG","pro.dont.3":"Concurrencer nos installateurs sur la pose",
 "pro.join.t":"Nous cherchons dix installateurs pour démarrer.","pro.join.p":"Condition : votre société est inscrite sur la liste ANME des installateurs éligibles. Aucun paiement avant l'acceptation STEG.",
 "pro.btn":"Nous contacter",

 "ab.eyebrow":"Qui sommes-nous","ab.title":"SolarMei fournit des batteries solaires pour la maison, en Tunisie.",
 "ab.v1.t":"La maison","ab.v1.p":"Le froid du réfrigérateur, la lumière, l'eau, la connexion des enfants : vos circuits secourus continuent pendant le délestage.",
 "ab.v2.t":"Le soin","ab.v2.p":"Une pharmacie, un cabinet, un laboratoire gardent la chaîne du froid et leurs appareils.",
 "ab.v3.t":"Le travail","ab.v3.p":"Un commerce, une boulangerie, un bureau continuent de servir leurs clients.",
 "ab.m.eyebrow":"Notre mission",
 "ab.m.q":"Concevoir et fournir des solutions solaires de secours avec l'exigence d'ingénieurs : le bon matériel, bien dimensionné, accepté par la STEG et posé par un installateur agréé. Nous optimisons chaque maillon de la chaîne, du fabricant à votre tableau électrique, là où il le faut.",
 "ab.w1.t":"Les produits","ab.w1.p":"Batteries et onduleurs de fabricants reconnus, choisis et contrôlés par nos ingénieurs, référence par référence, certificats à l'appui.",
 "ab.w2.t":"L'étude","ab.w2.p":"Si votre cas le demande, nos ingénieurs dimensionnent votre solution : appareils à secourir, heures de secours, panneaux existants.",
 "ab.w3.t":"Le dossier STEG","ab.w3.p":"SolarMei dépose le dossier STEG du matériel et prépare celui de votre maison avec votre installateur agréé. Jamais de pose hors des règles.",
 "ab.w4.t":"Disponibles","ab.w4.p":"Rappel sous 24 h ouvrées, WhatsApp, un interlocuteur unique en Tunisie. Garantie et délai d'échange écrits sur le devis.",
 "ab.who1.t":"Deux sociétés","ab.who1.p":"SolarMei, SUARL tunisienne basée à Aïn Zaghouan (Tunis), vend et garantit. Anchor Consulting, à Paris, sélectionne, achète et contrôle les produits auprès des fabricants.",
 "ab.who2.t":"L'équipe","ab.who2.p":"Oussema, fondateur, ingénieur, huit ans dans l'énergie. Fatma, ingénieure, à Tunis.",
 "ab.who3.t":"Où","ab.who3.p":"Le Grand Tunis d'abord, avec des installateurs agréés partenaires. Demain : le Maghreb et la Méditerranée.",

 "cta.eyebrow":"Parlons-en","cta.title":"Laissez votre numéro, SolarMei vous rappelle.",
 "cta.p1":"Rappel sous 24 h ouvrées, en français, en darija ou en anglais. Rien à payer avant le devis signé.",
 "cta.p2":"SolarMei vous rappelle elle-même ; nos ingénieurs font l'étude si besoin, et un installateur agréé ANME de votre région pose le matériel.",
 "cta.who":"SolarMei SUARL, société tunisienne basée à Aïn Zaghouan (Tunis), vend en dinars. Les produits sont sélectionnés, achetés et contrôlés par Anchor Consulting (Paris).",
 "f.nom":"Prénom","f.tel":"Téléphone / WhatsApp","f.telErr":"Indiquez un numéro d'au moins 8 chiffres.","pm.close":"Fermer","f.cc":"Indicatif du pays","f.gouv":"Gouvernorat","f.gouvPh":"Choisir…","f.gouvOut":"Hors Tunisie",
 "f.kit":"Solution choisie :","f.kitX":"Retirer la solution","f.dem":"Votre demande","f.dBuy":"Devis d'achat","f.dResa":"Réservation sans paiement","f.resaNote":"Sans paiement ni engagement : nous vous confirmons le prix et le délai par devis, avant tout achat.","f.kitWa":"Plus rapide : envoyer cette demande par WhatsApp","f.refL":"Réf.","f.refOk":"Votre référence : {r}. Gardez-la pour suivre votre demande avec nous, par WhatsApp ou par téléphone.","f.lieu":"Type de lieu","l.maison":"Maison","l.appart":"Appartement","l.commerce":"Commerce ou bureau","l.pro":"Je suis installateur","f.app":"Les appareils à garder allumés pendant la coupure","a.frigo":"Frigo","a.lum":"Lumières et box","a.tele":"Télé","a.ventil":"Ventilateur","a.clim":"Clim","a.pompe":"Pompe à eau","f.pv":"Des panneaux solaires sont-ils déjà posés ?","pv.oui":"Oui","pv.non":"Non","pv.nsp":"Je ne sais pas","f.rappel":"Langue du rappel","r.fr":"Français","r.darija":"Darija","r.en":"Anglais","f.consent":"J'accepte que SolarMei utilise ces informations uniquement pour me rappeler au sujet de ma demande. Elles ne sont jamais vendues ; elles sont transmises à un installateur partenaire seulement avec mon accord. Je peux demander leur suppression à contact@solarmei.com (loi organique n° 2004-63).",
 "f.send":"Être rappelé","f.sending":"Envoi…",
 "wa.btn":"WhatsApp SolarMei","wa.msg":"Bonjour SolarMei, je voudrais être rappelé au sujet de vos solutions.",

 "f.ok":"Merci, votre demande est envoyée.",
 "f.mailto":"Votre messagerie s'ouvre avec la demande prête : il reste à l'envoyer. Sinon, écrivez à contact@solarmei.com.",
 "f.err":"L'envoi n'a pas abouti. Écrivez-nous à contact@solarmei.com.",
 "ft.tag":"Batteries solaires pour la maison, en Tunisie.",
 "ft.h1":"Comprendre","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei SUARL · société tunisienne, Aïn Zaghouan, Tunis","ft.mentions":"Conditions générales","ft.privacy":"Confidentialité",
 "ft.note":"Prix sur devis, le même pour tous. Autonomies : estimations, batterie pleine et sans soleil ; votre installateur calcule votre cas."
},
en:{
 "nav.actu":"News",
 "ap.e":"What you gain","ap.t":"The bill and the outage, in figures.","gn.1k":"On outage day","gn.1v":"1.5 h → 27 h","gn.1s":"of backup, estimated with a full battery and no sun. 27 h: the fridge alone on 5 kWh, or fridge, lights, router, TV and fan on 16 kWh.","gn.2k":"On the STEG bill, all year","gn.2v":"70 to 80%","gn.2s":"fewer kWh bought from STEG, with panels and a battery. Panels alone: 35 to 45%.","ap.lead":"A solar battery does two jobs. The first shows on the day of the power cut; the second works all year round, without you thinking about it.","ap.1t":"During the outage, the essentials keep going","ap.1p":"The fridge stays cold, the lights and the internet stay on. With a large battery, the A/C keeps running too. You choose the backed-up circuits at installation.","ap.2t":"All year, the sun covers a good share of your electricity","ap.2p":"By day, the panels power the house and fill the battery. In the evening, it gives that energy back instead of letting it flow out to the grid. You draw less power from STEG.","pf.t":"Three cases, three rough figures","pf.lead":"Estimates to get your bearings, not promises. Your own case is worked out from your bills.","pf.1k":"Small backup","pf.1t":"A plug-in battery, without panels","pf.1s":"5 kWh battery plugged into a socket","pf.1v":"8 to 15 h","pf.1vl":"fridge, lights and internet: about 15 h; with the TV and a fan: about 8 h","pf.1p":"It is mostly useful on the day of the outage. Without panels, it does not lower the bill.","pf.2k":"Average household","pf.2t":"About 150 kWh a month","pf.2s":"5 kWh battery + about 1.5 kWp of panels","pf.2p":"The sun would cover roughly 70 to 80% of the year's consumption, against 35 to 40% with panels alone.","pf.3k":"High consumption","pf.3t":"Villa with two A/C units, about 6,000 kWh a year","pf.3s":"16 kWh battery + about 5 kWp of panels","pf.3p":"Here too, the sun would cover roughly 70 to 80% of consumption, against 40 to 45% without a battery.","pf.with":"With battery","pf.without":"Panels alone","pf.cap":"Share of the year's consumption covered by your own sun","pf.va":"70–80%","pf.vb":"35–40%","pf.vc":"40–45%","pf.est.t":"These are estimates, and we do the calculation with you","pf.hyp":"Our assumptions","pf.est.p":"Our assumptions: about 1,600 kWh produced per kWp per year, a reserve kept in the battery for outages, and the losses of cloudy days. Your roof, your habits and your appliances change the result.","pf.est.p2":"The share covered by the sun is not the cut in your bill: that depends on your tariff and on STEG metering. We work out your case with you, from your bills, and show it to you before any order.","pf.cta":"Do the calculation with us","nw.pill.k":"News","nw.pill":"2027 Finance Act: a tax benefit planned for solar and storage","nw.e":"News · December 2026","nw.t":"2027 Finance Act: a tax benefit planned for storage, and the same for panels","nw.p":"The text adopted by Parliament in early December 2026 provides, for private individuals, an income-tax reduction of up to 1,000 TND for a storage system, and up to 1,000 TND for panels.","nw.1t":"For whom","nw.1p":"A private individual, for their home.","nw.2t":"From when","nw.2p":"Installations carried out from 1 January 2027.","nw.3t":"On what conditions","nw.3p":"Fitting by an ANME-approved installer, in line with STEG's technical standards and connection conditions.","nw.4t":"Keep in mind","nw.4p":"According to the text, the benefit must be repaid, with late-payment penalties, if the installation is sold or removed within five years. Exception: the sale of the home with the installation kept in service.","nw.warn":"The Act has not yet been published in the Official Gazette. The final conditions will be those of the published text; we will update this page.","nw.us.t":"It matches the way we work","nw.us.p":"SolarMei files the STEG application for the equipment, and fitting is done by an approved installer who stays with you from quote to commissioning.","nw.src":"Sources: Tunisian press of 3 and 4 December 2026 (La Presse, Business News, Webdo).","nw.all":"All solar and storage news",
 "nav.partners":"Partners","pt.eyebrow":"Partners","pt.title":"Work with SolarMei","pt.lead":"SolarMei brings home batteries and hybrid inverters to Tunisian households, fitted by ANME-approved installers, with equipment filed for STEG acceptance. We are talking to three kinds of partners.","pt.1.t":"Funders","pt.1.p":"Impact investors, development banks and climate funds: ask us for the plan and the figures.","pt.2.t":"Manufacturers","pt.2.p":"Hybrid inverter and LFP battery makers ready to give a written warranty for Tunisia, in years and in cycles, and to file each model for STEG acceptance.","pt.3.t":"Businesses in Tunisia","pt.3.p":"Shops, offices, clinics and workshops on a low-voltage supply that lose sales or stock during outages: we size a system with you.","pt.write":"Write to us:","pt.or":", or leave your number below and we will call you.","pt.btn":"Get a call back",
 "nav.how":"How it works","nav.gamme":"The range","nav.achat":"Buying","nav.faq":"Questions","nav.pro":"Installers","nav.about":"About us","nav.cta":"Get a call back",
 "hero.eyebrow":"Solar solutions in Tunisia",
 "hero.title":"Stay calm through power cuts.",
 "dur.how":"How we calculate",
 "dur.note":"Estimate, full battery, no sun. Your exact case is calculated on the quote.",
 "dur.b":"Battery",
 "pl.3d":"Equipment, study, STEG application, approved fitting.",
 "pl.3t":"Engineering",
 "pl.2d":"The battery keeps the midday sun for your evening.",
 "pl.2t":"Evening sun",
 "pl.1d":"When the power cuts, your chosen circuits keep running.",
 "pl.1t":"Backup",
 "pl.t":"Three services, one point of contact.",
 "pl.e":"More than backup",
 "qk.iGo":"Become a partner","qk.iGoN":"Installer? Contact us","qk.iGoK":"Equipment and datasheets for your projects",
 "qk.i3K":"One single contact",
 "qk.i3N":"Manufacturer's warranty written on the quote",
 "qk.i2K":"Datasheets, certificates, standard diagram",
 "qk.i2N":"STEG application prepared with you",
 "qk.i1K":"Inverter + battery from one brand",
 "qk.i1N":"Matched kits, ready to fit",
 "qk.stH":"Reply within one working day",
 "qk.stK":"Solution sized with an approved installer",
 "qk.stN":"A larger need",
 "qk.proU2":"PCs, equipment, A/C",
 "qk.proN2":"Practice 16 kWh",
 "qk.proN1":"Shop 10 kWh",
 "qk.note":"Firm price on the quote, the same for everyone. We work with approved installers for fitting, follow-up and the STEG application.",
 "qk.hInst":"For installers",
 "qk.hPro":"For businesses",
 "qk.hPart":"For the home",
 "qk.aud3":"Installers",
 "qk.aud2":"Businesses",
 "qk.aud1":"Homes",
 "qk.audL":"I am",
 "hero.go2":"Talk to an engineer",
 "hero.go1":"See the solutions",
 "hero.t2":"off the energy part of your bill.",
 "hero.t1":"Up to −80 %",
 "qk.priseH":"No works, no panels",
 "qk.u.prise":"Plugs into a socket","qk.u.sm5":"Fridge, lights, router, TV","qk.u.sm10":"Daily use, plus A/C","qk.u.sm16":"Long outages",
 "qk.refK":"Large homes, businesses",
 "qk.refN":"Reference 3 to 7 kW",
 "qk.order":"To order",
 "qk.h":"{x} of backup",
 "qk.kw":"Backup up to {x}",
 "qk.more":"Compare in detail",
 "qk.sol":"Our solutions",
 "qk.n6s":"Seven diagrams and the comic",
 "qk.n6":"Understand solar",
 "qk.n5s":"Become a partner",
 "qk.n5":"I am an installer",
 "qk.n4s":"Chiller, till, computers",
 "qk.n4":"Shop or practice",
 "qk.n3s":"With the A/C on backup",
 "qk.n3":"Villa, long outages",
 "qk.n2s":"Fridge, lights, internet, pump",
 "qk.n2":"House",
 "qk.n1s":"Plug-in battery",
 "qk.n1":"Flat, no works",
 "qk.need":"What do you need?",
 "wpm.other":"Hello SolarMei, I have a question: ",
 "wpm.pro":"Hello SolarMei, I am an installer and I would like to become a partner.",
 "wpm.unsure":"Hello SolarMei, I would like a call back to choose the right solution for my home.",
 "wpm.sol":"Hello SolarMei, I would like a call back about your solution: {x}.",
 "wp.other":"I have another question",
 "wp.pro":"I am an installer",
 "wp.unsure":"I don't know yet: help me choose",
 "wp.g2":"Other requests",
  "wp.sm16":"Comfort 16 kWh · long outages, AC ≈ 9.5 h",
 "wp.sm10":"Up to 4 kW, with the A/C: Reliable 10 kWh",
 "wp.sm5":"Essential 5 kWh · fridge, lights, router, TV",
 "wp.prise":"Up to 2.5 kW, no works: Express 5 kWh",
 "wp.g1":"Our solutions",
 "wp.lead":"Choose an answer: WhatsApp opens with your message ready to send.",
 "wp.title":"Which solution are you interested in?",
 "bd.link":"The comic","co.link":"The lesson",
 "nav.menu":"Menu",
 "meta.desc":"Solar backup in Tunisia: batteries and hybrid inverters, from 8 h to 54 h of backup (estimate). Fitting, follow-up and STEG application by approved partner installers.",
 "meta.title":"SolarMei · Solar engineering in Tunisia - Batteries and inverters for the home",
 "hero.aio":"All-in-one: a matched hybrid inverter + battery in a single unit, wired in by your installer. On your side, only the panels remain.",
 "nav.calc":"Estimate",
 "ft.stats":"Anonymous, cookie-free audience measurement.",
 "share.msg":"Have a look at this SolarMei solar backup solution:",
 "share":"Share",
 "calc.none":"Tick at least one appliance.",
 "calc.over":"above its power",
 "calc.cta":"Get a call about this estimate",
 "calc.note":"Estimate: capacity × 0.81 ÷ average load. Your installer works out your exact case.",
 "calc.total":"Average load:",
 "calc.lead":"Hours of backup appear for each solution, on a full battery, without sun.",
 "calc.title":"Tick what must stay on.",
 "calc.eyebrow":"Your estimate",
 "hero.alt":"A house in full sun during an outage: panels on the roof, a battery plugged into a socket; the A/C, the router and the fridge stay powered",
 "f.voisins":"Neighbours are interested too (same street or same building)",
 "hero.p3l":"Selected brands",
  "hero.p2l":"Firm price, the same for everyone, written before any order",
 "hero.p2v":"On quotation",
 "hero.p1l":"Backup time, depending on what is plugged in",
 "hero.p1v":"1 h 30 → 27 h",
 "hero.sub":"Estimate excluding taxes and fees, with panels and battery fitted by an approved installer.",
 "hero.lead":"Fridge, lights, internet, even the A/C: SolarMei chooses the equipment, carries out the study if needed and files the STEG application; an approved installer fits your solution.",
 "hero.cta1":"Get a call back","hero.cta2":"See the range",
 "tag.est":"Estimate","tag.tbc":"To be confirmed","tag.src":"Sourced",

 "chg.eyebrow":"What changes for you",
 "chg.title":"During the outage, your backed-up circuits stay on.",
 "chg.lead":"Fridge, lights, internet, water pump: at installation you choose what stays on the backed-up circuit.",
 "chg.th1":"Your place","chg.th2":"What stays on",
 "chg.r1":"Flat","chg.r1d":"fridge, lamps, router, TV, fan (≈ 0.48 kW)","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"House + water pump","chg.r2d":"the same appliances and the pump (≈ 1 kW)","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"House + 1 A/C","chg.r3d":"the same appliances plus an inverter A/C (≈ 1.35 kW in total)","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"Small shop","chg.r4d":"chiller cabinet, till, lighting (≈ 1.5 kW)","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"Medical practice","chg.r5d":"PC, equipment, A/C (≈ 2.6 kW)","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"Full battery at the start of the outage, no sun: capacity × 0.81 ÷ average load, rounded down; the inverter also draws about 40 W, so allow up to 10% less at low load. The A/C runs on backup when it is wired to a backed-up circuit, planned at installation. Your installer works out your exact case.",
 "chg.c1.t":"The switchover happens by itself","chg.c1.p":"When the grid cuts, the inverter switches to the battery straight away; the exact time is on the model's datasheet. Most appliances stay on; a router or a computer may restart.",
 "chg.c2.t":"In daytime, the sun takes over","chg.c2.p":"With panels, your backed-up circuits stay powered during afternoon load-shedding, and the battery recharges.",

 "how.eyebrow":"How it works",
 "how.title":"How it works",
 "how.lead":"Panels that produce, a hybrid inverter that manages, a battery that stores. Seven diagrams, from the sun to your socket.",
 "how.m1.t":"Daytime","how.m1.p":"The panels power the house and fill the battery.",
 "how.m2.t":"The outage","how.m2.p":"The battery takes over right away, without you touching anything.",
 "how.m3.t":"Evening","how.m3.p":"The battery gives back the midday sun and keeps a reserve for the outage. At night, the STEG grid supplies the rest.",
 "s01.t":"The seven parts of a solar installation","s01.k":"Each part has a precise role.",
 "s01.p":"The Sun provides the light; the panel converts it into direct current; electrons carry this current through the wires. The inverter converts it into alternating current for the house, the battery stores energy for later, and the STEG grid supplies mains power.",
 "s01.alt":"The seven parts: the Sun, the electron, the panel, the inverter, the battery, the house and the STEG grid",
 "s02.t":"How the panel produces current","s02.k":"No noise, no moving parts: light becomes current.",
 "s02.p":"Light carries its energy in small packets called photons. When they strike the panel's silicon cells, they free electrons; the cell's junction pushes them all in the same direction, which creates an electric current in the wire. The panel produces direct current; the inverter converts it into alternating current for your sockets.",
 "s02.alt":"Sunlight hits the panel; electrons flow along the wire and light a lamp",
 "s03.t":"Volt, amp, watt: the water analogy","s03.k":"Three quantities, one picture.",
 "s03.p":"Voltage, in volts, corresponds to the height of the water: the pressure that pushes. Current, in amps, corresponds to the flow: the amount of charge passing each second. Power, in watts, corresponds to the work done each second, here turning the wheel: watts = volts × amps. Your sockets run at 230 volts.",
 "s03.alt":"Water analogy: the volt is the height of the tank, the amp the flow, the watt the power that turns the wheel",
 "s04.t":"kW and kWh: power and energy","s04.k":"The inverter is measured in kW, the battery in kWh.",
 "s04.p1":"kW, the tap: this is power, how many appliances the inverter can run at the same time. A 5 kW inverter can run the fridge, the TV, the lamps and an air conditioner together.",
 "s04.p2":"kWh, the tank: this is the energy the battery has stored. 5 kWh stored is about 4 kWh usable: 1 kW for about 4 hours, or 2 kW for about 2 hours. STEG also bills in kWh.",
 "s04.p3":"kWp, the size of the roof: the panels' power in full sun. In Tunis, 1 kWp produces about 3 to 5.5 kWh a day depending on the season (estimate).",
 "s04.alt":"The inverter is like a tap, measured in kW; the battery is like a tank, measured in kWh",
 "s05.t":"A day at home","s05.k":"By day the battery charges; in the evening it gives the energy back.",
 "s05.p":"In daytime, the panel powers the house and fills the battery. In the evening it can give back part of its energy; in summer, your installer sets a full reserve for the outage. At night, STEG supplies the rest.",
 "s05.alt":"Four panels: in the morning the battery charges, at noon it is full, in the evening it powers the house, at night STEG takes over",
 "s06.t":"A STEG power cut","s06.k":"With a battery, your backed-up circuits stay on.",
 "s06.p1":"When the grid cuts, your panels cut too, even in full sun. It is a safety rule everywhere: the inverter stops to protect the technicians who may be repairing the line.",
 "s06.p2":"With a hybrid inverter and a battery, the inverter isolates itself from the grid and powers the circuits you chose on its own, right away.",
 "s06.alt":"Two panels: without a battery the house goes dark during the outage; with a battery its backed-up circuits stay on",
 "s07.t":"How long does the battery last?","s07.k":"Add up the power of the appliances running at the same time.",
 "s07.p":"The fridge, ten lamps, the router, the TV and a fan draw about 0.48 kW together. A 5 kWh battery runs them for about 8 h 15, a 16 kWh one for about 27 h. The more you plug in, the faster the tank empties: the air conditioner is the hungriest.",
 "s07.n":"We count 81%: about 90% of the battery is usable, and the inverter uses about 10% converting the current.",
 "s07.alt":"The fridge, lamps, router, TV and a fan draw about 0.48 kW; a 5 kWh battery runs them for about 8 h 15, a 16 kWh one for about 27 hours",
 "s08.t":"Plug-in battery or hybrid inverter","s08.k":"Two solutions, two uses.",
 "s08.p":"The plug-in battery is easy to set up: the router, fridge, TV or an inverter A/C plugged into it stay on. The hybrid inverter links the panels, the battery, the STEG grid and the home's backed-up circuits; more powerful, it also fills up from the sun.",
 "s08.n":"For the plug-in battery, leave your number: an engineer will call you back.",
 "s08.alt":"Left, a plug-in battery that recharges from the grid; right, a hybrid inverter with panels and battery for the house's backed-up circuits",
 "s09.t":"Winter, from November to April","s09.k":"Fewer outages: the right time to prepare for summer.",
 "s09.p":"From November to April, outages are rare. The panels keep producing and the battery keeps its reserve. It is the right time to get ready: leave your number and we will schedule your installation as soon as STEG accepts the equipment, before the summer heat.",
 "s09.f.t":"And the bill?","s09.f.p":"It is the panels that lower the bill, all year round. The battery keeps the power on during the outage and stores the panels' energy for the hours without sun.",
 "s09.alt":"In winter, the sun fills the battery, which keeps its reserve; it is the right time to have it installed before summer",
 "s10.alt":"Two rules for the battery: not in direct sun, not in a bedroom",

 "why.eyebrow":"Why a battery","why.title":"Why a battery, and why with us","why.lead":"Six reasons, each with its source. Those still being checked are marked.",
 "why.1.t":"Outages come in the evening","why.1.p":"Greater Tunis, 2 September 2026: outages from 8 pm to 1 am, after sunset. With a battery, the evening carries on.",
 "why.2.t":"It is allowed","why.2.p":"STEG has allowed batteries in homes since its technical reference of July 2026. SolarMei files the equipment application itself.",
 "why.3.t":"You know what keeps running","why.3.p":"With 5 kWh: fridge, lamps, router, TV and fan, about 8 h 15. With 16 kWh: one A/C as well, about 9 h 30.",
 "why.4.t":"A service, not a box","why.4.p":"Warranty and replacement time written on the quote, and a contact you can reach in Tunisia.",
 "why.5.t":"A world price that is still low","why.5.p":"Stationary batteries: $89/kWh in 2026, up 23% in a year after −45% in 2025. It remains the cheapest segment (BloombergNEF, December 2026). A world wholesale price, not a price in Tunisia.",
 "why.6.t":"Your roof already has solar?","why.6.p":"With a compatible hybrid inverter, your panels also work during the outage; your installer checks the connection. More than 150,000 roofs are equipped in Tunisia (ANME).",
 "why.src":"Sources: AllAfrica (02/09/2026), La Presse and Tunisie Numérique (22/07/2026), BloombergNEF (December 2026), Webdo / ANME (09/09/2026).",

 "resa.p":"A SolarMei engineer calls you back within 24 working hours.","resa.btn":"Get a call back",

 "rec.eyebrow":"What I get","rec.title":"Everything that matters, in black and white.","rec.lead":"What is written on your quote, before any order.",
 "rec.th":"What is written on your quote",
 "rec.1.k":"Price","rec.1.v":"On quotation: firm price, installation included, the same for everyone, written before any order.",
 "rec.2.k":"Origin","rec.2.v":"Brand, model and factory country, on the quote and on the label.",
 "rec.3.k":"Warranty","rec.3.v":"Manufacturer's warranty, in years and in cycles, written on the quote; up to 10 years on the battery, per the model's datasheet.",
 "rec.4.k":"Replacement time","rec.4.v":"Written on the quote; SolarMei handles the warranty with the manufacturer.",
 "rec.5.k":"STEG application","rec.5.v":"SolarMei files the STEG application for the equipment; your approved installer files the one for your home.",
 "rec.6.k":"Panels","rec.6.v":"ANME-approved, supplied and fitted by the partner installer; on the same quote if you wish.",
 "rec.7.k":"Who to call","rec.7.v":"Your installer, then SolarMei: contact@solarmei.com.",
 "rec.8.k":"End of life","rec.8.v":"The battery is taken back; the take-back scheme is being set up.",

 "buy.eyebrow":"Buying","buy.title":"Five steps, no surprises.",
 "buy.1.t":"A visit","buy.1.p":"The installer looks at your fuse box, your roof and your appliances. Free.",
 "buy.2.t":"A clear quote","buy.2.p":"Equipment and installation prices, brand and country of manufacture, estimated backup time, lead time.",
 "buy.3.t":"Installation","buy.3.p":"Usually in one day; the power is only off while connecting.",
 "buy.4.t":"The STEG application","buy.4.p":"Your approved installer prepares and files it, with the equipment datasheets.",
 "buy.5.t":"Follow-up","buy.5.p":"Your approved installer handles follow-up; the manufacturer's app shows your production and your battery.",

 "pr.eyebrow":"Our promises","pr.title":"Few promises, all in writing.",
 "pr.1.t":"A warranty written on your quote","pr.1.p":"The manufacturer's warranty, in years and in cycles, is written on your quote before you order. Our LFP batteries' datasheets state up to 10 years.",
 "pr.2.t":"A written replacement time","pr.2.p":"If a part fails, the replacement time is written on your quote, and we handle the warranty with the manufacturer.",
 "pr.3.t":"An approved installer","pr.3.p":"Installations are done by ANME-approved installers, whom we train on each product.",
 "pr.4.t":"The STEG application","pr.4.p":"SolarMei files the equipment application; your installer files the one for your home, prepared by SolarMei.",
 "pr.5.t":"Follow-up","pr.5.p":"The manufacturer's app shows your production and your battery; we set it up with you at installation.",
 "pr.6.t":"The truth about the figures","pr.6.p":"Backup time, warranty, origin: what is written on the quote is what you get. Same equipment price for everyone.",
 "pr.pub.t":"Our five public commitments",
 "pr.pub.1":"STEG applications accepted, item by item","pr.pub.2":"Installers trained before any sale","pr.pub.3":"A take-back scheme for end-of-life batteries","pr.pub.4":"Peak-time data offered to STEG, with customers' consent","pr.pub.5":"Cabinets assembled in Tunis within three years",

 "faq.eyebrow":"Your questions","faq.title":"Short, straight answers.",
 "mm.sum":"See the equipment data sheets","hero.k1v":"≈ 420 DT","hero.k1s":"less per year: home using 250 kWh a month, 3 kWp and 10 kWh (estimate)","hero.k2v":"8 h to 54 h","hero.k2s":"of backup in an outage: fridge, lights, internet box","hero.phalt":"Hybrid inverter and LFP battery","g2.f.k":"1 · The bill, all year round","g2.f.1t":"Average home · ≈ 250 kWh a month","g2.f.1a":"Fridge, washing machine, TV, lights, one A/C","g2.f.1s":"3 kWp panels + 10 kWh battery","g2.f.1p":"−75 %","g2.f.1v":"≈ 46 → 11 TND a month","g2.f.1d":"≈ 420 TND less a year","g2.f.2t":"Large house · ≈ 700 kWh a month","g2.f.2a":"Three A/Cs, pool, appliances","g2.f.2s":"6 kWp panels + 16 kWh battery","g2.f.2p":"−80 %","g2.f.2v":"≈ 208 → 37 TND a month","g2.f.2d":"≈ 2,050 TND less a year","g2.f.n":"Without panels, the battery does not lower the bill.","g2.c.k":"2 · During the outage, by range","g2.c.h1":"Fridge, lights, router, TV","g2.c.h2":"+ one A/C","g2.c.r1":"Essential 5 · Signature 5","g2.c.r2":"Signature 10 kWh","g2.c.r3":"Comfort 16 kWh","g2.c.r4":"Autonomy 32 kWh","g2.c.v1a":"≈ 8 h","g2.c.v1b":"≈ 3 h","g2.c.v2a":"≈ 17 h","g2.c.v2b":"≈ 6 h","g2.c.v3a":"≈ 27 h","g2.c.v3b":"≈ 9 h 30 min","g2.c.v4a":"≈ 54 h","g2.c.v4b":"≈ 19 h","g2.c.n":"Full battery. Only the circuits chosen stay powered.","g2.src":"Estimates, yearly average. Bill: STEG residential prices by band (176 to 414 millimes per kWh, steg.com.tn), excluding taxes and fees, no resale of surplus, ≈ 1,600 kWh produced per kWp per year. Outage: no sun; in strong heat, count 20 % less. Your case is worked out from your bills.","ch.1t":"The grid is on","ch.1p":"The panels power the home and charge the battery. The grid makes up the rest.","ch.2t":"The grid goes down","ch.2p":"The inverter switches to the battery on its own and cuts itself off from the grid.","ch.3t":"The essentials keep running","ch.3p":"The chosen circuits stay powered: fridge, lights, router, TV. The A/C depends on the battery size.","lx.t":"Useful words","lx.kw":"What runs at the same time: the inverter’s power.","lx.kwh":"The battery’s reserve.","lx.kwc":"The panels’ power in full sun (kWp).","lx.sect":"Backed-up circuits","lx.sec":"The sockets kept on during an outage, chosen with the installer.","th.nuit":"Sand","th.clair":"Light","th.bd":"Comic","qk.u.sig5":"One cabinet, the essentials","qk.u.sig10":"One cabinet, plus A/C","qk.u.au32":"Villa, very long outages","wp.sig5":"Signature 5 kWh · one cabinet","wp.sig10":"Signature 10 kWh · one cabinet, AC ≈ 6 h","wp.au32":"Autonomy 32 kWh · outages longer than a day","fig.gain":"Estimated monthly bill. Average home, 250 kWh per month, 3 kWc and 10 kWh: 46 TND before, 11 TND after, minus 75 %. Large home, 700 kWh per month, 6 kWc and 16 kWh: 208 TND before, 37 TND after, minus 80 %. Without panels, a battery does not lower the bill.","fig.archi":"Day: the panels power the home and charge the battery. Evening: the battery takes over. Outage: the grid is down, the battery keeps the essentials on.","th.lbl":"Display:","fd.q1":"During the outage","fd.q1a":"The essentials","fd.q1b":"Essentials + one A/C","fd.q2":"My outages last","fd.q2a":"A few hours","fd.q2b":"A night","fd.q2c":"More than a day","fd.q3":"Format","fd.q3a":"One cabinet","fd.q3b":"Wall units","fd.q3c":"Any","fd.r":"For you:","fd.near":"Closest:","fd.h":"{h} of backup, estimate","fd.go":"Request a quote","fd.see":"View","th.min":"Minimal","faq.qbox":"Does the internet box stay on during an outage?","faq.abox":"Yes: the box is on the backed-up circuits, like the fridge and the lights. Internet works as long as your operator's network works; during a long neighbourhood outage, its street equipment may stop.","pv.prod":"PRODUCE","pv.stock":"STORE","pv.use":"USE","wa.short":"WhatsApp","wp.free":"Write without choosing",
 "hero.k3v":"Expandable","hero.k3s":"daytime EV charging, pump, water heater: after assessment",
 "g2.srcS":"See the assumptions","fold.steps":"See the five steps","fold.faq":"See the questions and key words",
 "faq.q1":"Does the whole house stay powered?","faq.a1":"The backed-up circuits chosen with you stay powered: fridge, lights, router… We set them on the quote.",
 "faq.q2":"Can I run the A/C all night?","faq.a2":"With an inverter A/C on top of the fridge, lamps, router, TV and fan: about 3 h with 5 kWh, 6 h with 10 kWh, 9 h 30 min with 16 kWh, 19 h with 32 kWh, on a full battery. We work out your case with you.",
 "faq.q3":"When can I get it installed?","faq.a3":"Installation follows STEG acceptance of the equipment and of your file, always by an approved installer. Leave your number: SolarMei calls you back and gives you the timing for your case.",
 "faq.q4":"Is it permitted?","faq.a4":"Every grid-connected inverter must be accepted by STEG before installation. For our equipment, the applications are in progress. Your approved installer files the application for your home. You pay nothing before these acceptances.",
 "faq.q5":"What about the warranty?","faq.a5":"The manufacturer's warranty, in years and in cycles, is written on your quote before you order. SolarMei is your point of contact.",
 "faq.q6":"What are the prices?","faq.a6":"On quotation: after a call, SolarMei sends you a firm price, incl. tax and installation, the same for everyone, before any order. You pay nothing until STEG acceptance and the signed quote. To pay in instalments, we can point you to your bank, microfinance or Islamic finance.",
 "faq.q7":"I already have panels: what happens?","faq.a7":"The hybrid inverter replaces your current inverter; the installer checks your panels and files an amended STEG application.",
 "faq.q8":"Does the battery lower my bill?","faq.a8":"It is the panels that lower the bill. The battery buys you hours of power during the outage.",
 "faq.q9":"Where do the products come from?","faq.a9":"From specialised manufacturers. The factory country is written on every quote and on the label.",
 "faq.q10":"Can the battery handle the summer heat?","faq.a10":"It works in the shade and indoors, but strong heat slows it down: with air conditioning, expect about 20% less backup time. For each product we state the temperature above which it slows down.",
 "faq.q11":"Is it dangerous?","faq.a11":"The batteries are lithium iron phosphate (LFP), the most heat-stable of the common lithium chemistries. They are installed indoors, away from bedrooms.",
 "faq.q12":"Is it noisy?","faq.a12":"Very little: a quiet fan on some inverters.",
 "faq.q13":"What maintenance does it need?","faq.a13":"Very little: check the app from time to time and dust the panels.",

 "ru.eyebrow":"The golden rules","ru.title":"Six simple rules for a battery that lasts.",
 "ru.1.t":"In the shade, kept cool","ru.1.p":"The battery works best between 15 and 25 °C: never in full sun.",
 "ru.2.t":"Never in a bedroom","ru.2.p":"In a utility room or a ventilated garage; never in a corridor or on an escape route.",
 "ru.3.t":"Fitted by a pro","ru.3.p":"An ANME-approved installer, with the right protections.",
 "ru.4.t":"A smoke detector nearby","ru.4.p":"For large batteries, a fire-resistant room.",
 "ru.5.t":"Do not open it","ru.5.p":"It contains no user-serviceable parts: contact after-sales service.",
 "ru.6.t":"Taken back at end of life","ru.6.p":"At the end of its life it is taken back; the take-back scheme is being set up.",

 "pro.eyebrow":"Partner installers","pro.title":"Installers: let's work together.",
 "pro.lead":"Are you an approved installer? Contact us. We supply the equipment and its datasheets; you fit it, follow your customers and file the STEG application.",
 "pro.1.t":"STEG-accepted, or nothing","pro.1.p":"We sell only STEG-accepted products; every delivery follows that acceptance.",
 "pro.2.t":"Checked equipment","pro.2.p":"Every pack is checked before delivery; stock in Tunis as soon as volumes allow.",
 "pro.4.t":"The STEG file, prepared","pro.4.p":"Datasheets, certificates, standard single-line diagram: you receive a file ready to complete.",
 "pro.5.t":"Training","pro.5.p":"Half a day: the product, wiring the backup output, the battery reserve and commissioning.",
 "pro.6.t":"Sales materials","pro.6.p":"A simple customer sheet and a backup-time calculator to work out each case in front of your customer.",
 "pro.do.t":"What we do","pro.do.1":"Import and check the equipment","pro.do.2":"Supply the manufacturers' datasheets","pro.do.3":"Deliver the equipment for your projects","pro.do.4":"Answer your technical questions",
 "pro.dont.t":"What we don't do","pro.dont.1":"Install at the customer's","pro.dont.2":"Sell an inverter not accepted by STEG","pro.dont.3":"Compete with our installers on installation",
 "pro.join.t":"We are looking for ten installers to start.","pro.join.p":"Requirement: your company is on the ANME list of eligible installers. No payment before STEG acceptance.",
 "pro.btn":"Contact us",

 "ab.eyebrow":"About us","ab.title":"SolarMei supplies solar batteries for the home, in Tunisia.",
 "ab.v1.t":"Home","ab.v1.p":"The cold of the fridge, the light, the water, the children's connection: your backed-up circuits keep going during load-shedding.",
 "ab.v2.t":"Care","ab.v2.p":"A pharmacy, a practice, a laboratory keep the cold chain and their equipment running.",
 "ab.v3.t":"Work","ab.v3.p":"A shop, a bakery, an office keep serving their customers.",
 "ab.m.eyebrow":"Our mission",
 "ab.m.q":"To design and supply solar backup solutions to an engineer's standard: the right equipment, correctly sized, accepted by STEG and fitted by an approved installer. We optimise every link in the chain, from the manufacturer to your fuse box, wherever it is needed.",
 "ab.w1.t":"The products","ab.w1.p":"Batteries and inverters from recognised manufacturers, selected and checked by our engineers, model by model, with certificates to back them.",
 "ab.w2.t":"The study","ab.w2.p":"When your case calls for it, our engineers size your solution: appliances to back up, hours of backup, existing panels.",
 "ab.w3.t":"The STEG application","ab.w3.p":"SolarMei files the STEG application for the equipment and prepares the one for your home with your approved installer. Never an installation outside the rules.",
 "ab.w4.t":"Available","ab.w4.p":"Call back within one working day, WhatsApp, a single point of contact in Tunisia. Warranty and replacement time written on the quote.",
 "ab.who1.t":"Two companies","ab.who1.p":"SolarMei, a Tunisian SUARL based in Ain Zaghouan (Tunis), sells and guarantees. Anchor Consulting, in Paris, selects, buys and checks the products from the manufacturers.",
 "ab.who2.t":"The team","ab.who2.p":"Oussema, founder, engineer, eight years in energy. Fatma, engineer, in Tunis.",
 "ab.who3.t":"Where","ab.who3.p":"Greater Tunis first, with approved partner installers. Tomorrow: the Maghreb and the Mediterranean.",

 "cta.eyebrow":"Let's talk","cta.title":"Leave your number and SolarMei will call you back.",
 "cta.p1":"Call-back within 24 working hours, in French, Darija or English. Nothing to pay before the signed quote.",
 "cta.p2":"SolarMei calls you itself; our engineers carry out the study if needed, and an ANME-approved installer from your region fits the equipment.",
 "cta.who":"SolarMei SUARL, a Tunisian company based in Ain Zaghouan (Tunis), sells in dinars. The products are selected, bought and checked by Anchor Consulting (Paris).",
 "f.nom":"First name","f.tel":"Phone / WhatsApp","f.telErr":"Enter a number with at least 8 digits.","pm.close":"Close","f.cc":"Country code","f.gouv":"Governorate","f.gouvPh":"Choose…","f.gouvOut":"Outside Tunisia",
 "f.kit":"Chosen solution:","f.kitX":"Remove the solution","f.dem":"Your request","f.dBuy":"Purchase quote","f.dResa":"Reservation, no payment","f.resaNote":"No payment, no commitment: we confirm the price and lead time in a quote, before any purchase.","f.kitWa":"Faster: send this request on WhatsApp","f.refL":"Ref.","f.refOk":"Your reference: {r}. Keep it to follow up your request with us, on WhatsApp or by phone.","f.lieu":"Type of place","l.maison":"House","l.appart":"Flat","l.commerce":"Shop or office","l.pro":"I am an installer","f.app":"Appliances to keep on during the outage","a.frigo":"Fridge","a.lum":"Lights and router","a.tele":"TV","a.ventil":"Fan","a.clim":"A/C","a.pompe":"Water pump","f.pv":"Are solar panels already installed?","pv.oui":"Yes","pv.non":"No","pv.nsp":"I don't know","f.rappel":"Language for the call","r.fr":"French","r.darija":"Darija","r.en":"English","f.consent":"I agree that SolarMei may use this information only to call me back about my request. It is never sold; it is passed to a partner installer only with my consent. I can ask for it to be deleted at contact@solarmei.com (Tunisian Organic Law No. 2004-63).",
 "f.send":"Get a call back","f.sending":"Sending…",
 "wa.btn":"WhatsApp SolarMei","wa.msg":"Hello SolarMei, I would like a call back about your solutions.",

 "f.ok":"Thank you, your request has been sent.",
 "f.mailto":"Your email app opens with the request ready: you just need to send it. Otherwise, write to contact@solarmei.com.",
 "f.err":"Sending failed. Write to us at contact@solarmei.com.",
 "ft.tag":"Solar batteries for the home, in Tunisia.",
 "ft.h1":"Understand","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei SUARL · Tunisian company, Ain Zaghouan, Tunis","ft.mentions":"Terms and conditions","ft.privacy":"Privacy",
 "ft.note":"Prices on quotation, the same for everyone. Backup times: estimates, full battery and no sun; your installer works out your case."
},
ar:{
 "nav.actu":"مستجدّات",
 "ap.e":"ما الذي تكسبه","ap.t":"الفاتورة والانقطاع بالأرقام.","gn.1k":"يوم الانقطاع","gn.1v":"من 1h30 إلى 27h","gn.1s":"من التشغيل الاحتياطي، تقدير ببطارية ممتلئة ومن دون شمس. 27 ساعة: الثلاجة وحدها على 5 kWh، أو الثلاجة والإنارة والراوتر والتلفاز والمروحة على 16 kWh.","gn.2k":"على فاتورة الستاغ، طوال السنة","gn.2v":"من 70 إلى 80 %","gn.2s":"كيلوواط ساعة أقل تشترونها من الستاغ، مع الألواح والبطارية. الألواح وحدها: من 35 إلى 45 %.","ap.lead":"البطارية الشمسية تؤدّي خدمتين. الأولى تظهر يوم ينقطع التيار؛ والثانية تعمل طوال السنة دون أن تنشغل بها.","ap.1t":"أثناء الانقطاع، تستمرّ الأساسيات","ap.1p":"تبقى الثلاجة باردة، وتبقى الإنارة والإنترنت مشتغلين. ومع بطارية كبيرة، يشتغل المكيّف أيضًا. تختار عند التركيب الدوائر المؤمَّنة.","ap.2t":"طوال السنة، تغطّي الشمس جزءًا مهمًّا من كهربائك","ap.2p":"في النهار، تزوّد الألواح المنزل بالكهرباء وتشحن البطارية. وفي المساء، تُعيد البطارية هذه الطاقة بدل أن تذهب إلى الشبكة. فتسحب من الستاغ أقلّ.","pf.t":"ثلاث حالات، ثلاثة أرقام تقريبية","pf.lead":"تقديرات للاستئناس، لا وعود. حالتك تُحسب انطلاقًا من فواتيرك.","pf.1k":"احتياطي صغير","pf.1t":"بطارية على المقبس، دون ألواح","pf.1s":"بطارية ⁦5 kWh⁩ تُوصَل بمقبس","pf.1v":"8 إلى 15 ساعة","pf.1vl":"الثلاجة والإنارة والإنترنت: نحو 15 ساعة؛ ومع التلفاز ومروحة: نحو 8 ساعات","pf.1p":"تنفع خاصّة يوم الانقطاع. ودون ألواح، لا تخفّض الفاتورة.","pf.2k":"أسرة متوسطة","pf.2t":"نحو ⁦150 kWh⁩ في الشهر","pf.2s":"بطارية ⁦5 kWh⁩ مع ألواح بنحو ⁦1,5 kWc⁩","pf.2p":"قد تغطّي الشمس نحو 70 إلى ⁦80 %⁩ من استهلاك السنة، مقابل 35 إلى ⁦40 %⁩ بالألواح وحدها.","pf.3k":"استهلاك كبير","pf.3t":"فيلا بمكيّفين، نحو ⁦6000 kWh⁩ في السنة","pf.3s":"بطارية ⁦16 kWh⁩ مع ألواح بنحو ⁦5 kWc⁩","pf.3p":"هنا أيضًا، قد تغطّي الشمس نحو 70 إلى ⁦80 %⁩ من الاستهلاك، مقابل 40 إلى ⁦45 %⁩ دون بطارية.","pf.with":"مع البطارية","pf.without":"الألواح وحدها","pf.cap":"حصّة استهلاك السنة التي تغطّيها شمسك","pf.va":"70–80 %","pf.vb":"35–40 %","pf.vc":"40–45 %","pf.est.t":"هذه تقديرات، ونحن نحسب حالتك معك","pf.hyp":"فرضياتنا","pf.est.p":"فرضياتنا: إنتاج نحو ⁦1600 kWh⁩ لكل ⁦kWc⁩ في السنة، واحتياطي يبقى في البطارية للانقطاعات، وخسائر الأيام الغائمة. سطحك وعاداتك وأجهزتك تغيّر النتيجة.","pf.est.p2":"الحصّة التي تغطّيها الشمس ليست هي انخفاض الفاتورة: فهذا الانخفاض يتوقّف على تعريفتك وعلى طريقة احتساب الستاغ. نحسب حالتك معك، انطلاقًا من فواتيرك، ونعرضها عليك قبل أي طلب شراء.","pf.cta":"لنحسب حالتك معًا","nw.pill.k":"مستجدّات","nw.pill":"قانون المالية 2027: امتياز جبائي مرتقب للطاقة الشمسية والتخزين","nw.e":"مستجدّات · ديسمبر 2026","nw.t":"قانون المالية 2027: امتياز جبائي مرتقب للتخزين، ومثله للألواح","nw.p":"النص الذي صادق عليه مجلس نواب الشعب مطلع ديسمبر 2026 ينصّ، لفائدة الأفراد، على تخفيض في الضريبة قد يبلغ 1000 دينار لمنظومة التخزين، و1000 دينار للألواح.","nw.1t":"لمن","nw.1p":"للأفراد، في مساكنهم.","nw.2t":"ابتداءً من متى","nw.2p":"التجهيزات المنجزة ابتداءً من 1 جانفي 2027.","nw.3t":"بأي شروط","nw.3p":"تركيب يقوم به مركّب معتمد من الوكالة الوطنية للتحكم في الطاقة (⁦ANME⁩)، مع احترام المواصفات الفنية وشروط الربط لدى الستاغ.","nw.4t":"للتذكّر","nw.4p":"حسب النص، يجب إرجاع الامتياز مع خطايا التأخير إذا بيعت التجهيزات أو فُكّكت قبل خمس سنوات. الاستثناء: بيع المسكن مع إبقاء التجهيزات في الخدمة.","nw.warn":"القانون لم يُنشر بعد في الرائد الرسمي. الشروط النهائية هي التي سترد في النص المنشور؛ وسنحيّن هذه الصفحة.","nw.us.t":"هذا يوافق طريقة عملنا","nw.us.p":"تقدّم SolarMei ملف الستاغ الخاص بالمعدّات، ويقوم بالتركيب مركّب معتمد يرافقك من عرض السعر إلى التشغيل.","nw.src":"المصادر: الصحافة التونسية، 3 و4 ديسمبر 2026 (⁦La Presse⁩، ⁦Business News⁩، ⁦Webdo⁩).","nw.all":"كل مستجدّات الطاقة الشمسية والتخزين",
 "nav.how":"افهم","nav.gamme":"المنتجات","nav.achat":"الشراء","nav.faq":"الأسئلة","nav.pro":"المركّبون","nav.about":"من نحن","nav.cta":"اطلب اتصالاً",
 "hero.eyebrow":"حلول شمسية في تونس",
 "hero.title":"ابقَ مطمئنًا عند انقطاع الكهرباء.",
 "dur.how":"كيف نحسب",
 "dur.note":"تقدير، بطارية ممتلئة، دون شمس. تُحسب حالتك بدقة في عرض السعر.",
 "dur.b":"بطارية",
 "pl.3d":"المعدّات والدراسة وملف الستاغ وتركيب معتمد.",
 "pl.3t":"الهندسة",
 "pl.2d":"تحتفظ البطارية بشمس الظهيرة للسهرة.",
 "pl.2t":"شمس المساء",
 "pl.1d":"عند الانقطاع، تواصل دوائرك المختارة العمل.",
 "pl.1t":"التشغيل الاحتياطي",
 "pl.t":"ثلاث خدمات ومخاطَب واحد.",
 "pl.e":"أكثر من مجرد تشغيل احتياطي",
 "qk.iGo":"كن شريكًا","qk.iGoN":"مركّب؟ تواصل معنا","qk.iGoK":"معدّات وبطاقات تقنية لمشاريعك",
 "qk.i3K":"مخاطَب واحد",
 "qk.i3N":"ضمان المصنّع مكتوب في عرض السعر",
 "qk.i2K":"البطاقات التقنية والشهادات ومخطط نموذجي",
 "qk.i2N":"ملف الستاغ نُعدّه معك",
 "qk.i1K":"عاكس وبطارية من العلامة نفسها",
 "qk.i1N":"أطقم متناسقة جاهزة للتركيب",
 "qk.stH":"ردّ خلال 24 ساعة في أيام العمل",
 "qk.stK":"حلّ يُحدَّد حجمه مع مركّب معتمد",
 "qk.stN":"حاجة أكبر",
 "qk.proU2":"حواسيب ومعدّات ومكيّف",
 "qk.proN2":"عيادة ⁦16 kWh⁩",
 "qk.proN1":"متجر ⁦10 kWh⁩",
 "qk.note":"سعر نهائي في عرض السعر، وهو نفسه للجميع. نعمل مع مركّبين معتمدين للتركيب والمتابعة وملف الستاغ.",
 "qk.hInst":"للمركّبين",
 "qk.hPro":"للمهنيين",
 "qk.hPart":"للمنزل",
 "qk.aud3":"المركّبون",
 "qk.aud2":"المهنيون",
 "qk.aud1":"الأفراد",
 "qk.audL":"أنا",
 "hero.go2":"تحدّث مع مهندس",
 "hero.go1":"اكتشف الحلول",
 "hero.t2":"من جزء الطاقة في فاتورتك.",
 "hero.t1":"حتى ⁦−80 %⁩",
 "qk.priseH":"دون أشغال ودون ألواح",
 "qk.u.prise":"تُوصل بمقبس عادي","qk.u.sm5":"الثلاجة والإنارة والتلفاز","qk.u.sm10":"اليومي، مع المكيّف","qk.u.sm16":"المكيّف والانقطاعات الطويلة",
 "qk.refK":"للمنازل الكبيرة والمهنيين",
 "qk.refN":"⁦Référence · 3–7 kW⁩",
 "qk.order":"حسب الطلب",
 "qk.h":"تشغيل احتياطي: {x}",
 "qk.kw":"قدرة احتياطية حتى {x}",
 "qk.more":"قارن بالتفصيل",
 "qk.sol":"حلولنا",
 "qk.n6s":"سبعة رسوم والقصة المصوّرة",
 "qk.n6":"فهم الطاقة الشمسية",
 "qk.n5s":"كن شريكًا",
 "qk.n5":"أنا مركّب",
 "qk.n4s":"واجهة تبريد، صندوق الدفع، حواسيب",
 "qk.n4":"محلّ أو عيادة",
 "qk.n3s":"مع تشغيل المكيّف أثناء الانقطاع",
 "qk.n3":"فيلا، انقطاعات طويلة",
 "qk.n2s":"الثلاجة، الإنارة، الإنترنت، المضخّة",
 "qk.n2":"منزل",
 "qk.n1s":"بطارية على المقبس",
 "qk.n1":"شقة، دون أشغال",
 "qk.need":"ما حاجتك؟",
 "wpm.other":"مرحبًا SolarMei، لديّ سؤال: ",
 "wpm.pro":"مرحبًا SolarMei، أنا مركّب وأودّ أن أصبح شريكًا.",
 "wpm.unsure":"مرحبًا SolarMei، أودّ أن تتصلوا بي لاختيار الحلّ المناسب لمسكني.",
 "wpm.sol":"مرحبًا SolarMei، أودّ أن تتصلوا بي بخصوص حلّكم: {x}.",
 "wp.other":"لديّ سؤال آخر",
 "wp.pro":"أنا مركّب",
 "wp.unsure":"لا أعرف بعد: ساعدوني على الاختيار",
 "wp.g2":"طلبات أخرى",
  "wp.sm16":"الراحة ⁦16 kWh⁩ · انقطاعات طويلة، مكيّف ≈ 9 ساعات ونصف",
 "wp.sm10":"حتى ⁦4 kW⁩، مع المكيّف: الموثوقية ⁦10 kWh⁩",
 "wp.sm5":"الأساسي ⁦5 kWh⁩ · ثلاجة، إنارة، مودم، تلفاز",
 "wp.prise":"حتى ⁦2,5 kW⁩، دون أشغال: إكسبرس ⁦5 kWh⁩",
 "wp.g1":"حلولنا",
 "wp.lead":"اختر إجابة: يُفتح واتساب ورسالتك جاهزة للإرسال.",
 "wp.title":"أيّ حلّ يهمّك؟",
 "bd.link":"القصة المصوّرة","co.link":"الدرس",
 "nav.menu":"القائمة",
 "meta.desc":"الطاقة الشمسية الاحتياطية في تونس: بطاريات وعواكس هجينة، من 8 إلى 54 ساعة من التشغيل الاحتياطي (تقدير). التركيب والمتابعة وملف الستاغ يتولّاها مركّبون معتمدون شركاء.",
 "meta.title":"SolarMei · هندسة شمسية في تونس - بطاريات وعواكس للمنزل",
 "hero.aio":"الكلّ في واحد: عاكس هجين + بطارية متوافقان في وحدة واحدة، يوصلها مركّبك. ولا يبقى عليك سوى الألواح.",
 "nav.calc":"احسب",
 "ft.stats":"قياس مجهول الهوية للزيارات، دون ملفات تعريف الارتباط.",
 "share.msg":"شاهد هذا الحلّ الشمسي الاحتياطي من SolarMei:",
 "share":"مشاركة",
 "calc.none":"اختر جهازًا واحدًا على الأقل.",
 "calc.over":"يتجاوز قدرته",
 "calc.cta":"اطلب اتصالاً بشأن هذا الحساب",
 "calc.note":"تقدير: السعة × 0,81 ÷ متوسط القدرة. يحسب مركّبك حالتك بدقة.",
 "calc.total":"متوسط القدرة:",
 "calc.lead":"تظهر ساعات التشغيل الاحتياطي لكل حلّ، والبطارية مشحونة بالكامل ودون شمس.",
 "calc.title":"اختر ما يجب أن يبقى مشتغلاً.",
 "calc.eyebrow":"حسابك",
 "hero.alt":"منزل تحت شمس الظهيرة أثناء انقطاع الكهرباء: ألواح على السطح وبطارية موصولة بمقبس؛ المكيّف والمودم والثلاجة تبقى تعمل",
 "f.voisins":"جيراني مهتمّون أيضًا (الشارع نفسه أو العمارة نفسها)",
 "hero.p3l":"العلامات المختارة",
  "hero.p2l":"سعر نهائي، نفسه للجميع، مكتوب قبل أي طلب شراء",
 "hero.p2v":"حسب عرض السعر",
 "hero.p1l":"تشغيل احتياطي، حسب الأجهزة الموصولة",
 "hero.p1v":"من 1h30 إلى 27h",
 "hero.sub":"تقدير دون الضرائب والإتاوات، مع ألواح وبطارية يركّبها مركّب معتمد.",
 "hero.lead":"الثلاجة والإنارة والإنترنت، وحتى المكيّف: تختار SolarMei المعدّات، وتُجري الدراسة عند الحاجة، وتقدّم ملف الستاغ؛ ويركّب حلّك مركّب معتمد.",
 "hero.cta1":"اطلب اتصالاً","hero.cta2":"شاهد المنتجات",
 "tag.est":"تقدير","tag.tbc":"قيد التحقّق","tag.src":"موثّق المصدر",

 "chg.eyebrow":"ما الذي يتغيّر في منزلك",
 "chg.title":"أثناء انقطاع الكهرباء، تبقى دوائرك المؤمَّنة مشتغلة.",
 "chg.lead":"الثلاجة والإنارة والإنترنت ومضخة الماء: تختار عند التركيب ما يبقى موصولاً بالدائرة المؤمَّنة.",
 "chg.th1":"منزلك","chg.th2":"ما يبقى مشتغلاً",
 "chg.r1":"شقة","chg.r1d":"ثلاجة، مصابيح، مودم، تلفاز، مروحة ⁦(≈ 0,48 kW)⁩","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"منزل + مضخة ماء","chg.r2d":"الأجهزة نفسها والمضخة ⁦(≈ 1 kW)⁩","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"منزل + مكيّف واحد","chg.r3d":"الأجهزة نفسها ومكيّف إنفرتر (المجموع ⁦≈ 1,35 kW⁩)","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"متجر صغير","chg.r4d":"واجهة تبريد، صندوق الدفع، إنارة ⁦(≈ 1,5 kW)⁩","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"عيادة طبية","chg.r5d":"حاسوب، معدّات، مكيّف ⁦(≈ 2,6 kW)⁩","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"البطارية مشحونة بالكامل عند بداية الانقطاع، ودون شمس: السعة × 0,81 ÷ متوسط الاستهلاك، مع التقريب إلى الأدنى؛ ويستهلك العاكس أيضًا نحو ⁦40 W⁩، فتوقّع مدة أقل بما يصل إلى 10 % عند الأحمال الخفيفة. يعمل المكيّف في التشغيل الاحتياطي إذا كان موصولاً بدائرة مؤمَّنة، يُتّفق عليها عند التركيب. يحسب مركّبك حالتك بدقة.",
 "chg.c1.t":"التحويل يتمّ تلقائيًا","chg.c1.p":"عند انقطاع الشبكة، ينتقل العاكس إلى البطارية فورًا؛ والمدة الدقيقة مذكورة في البطاقة التقنية للطراز. تبقى معظم الأجهزة مشتغلة؛ وقد يُعاد تشغيل المودم أو الحاسوب.",
 "chg.c2.t":"في النهار، تتولّى الشمس المهمة","chg.c2.p":"مع الألواح الشمسية، تبقى دوائرك المؤمَّنة مزوَّدة بالكهرباء أثناء انقطاعات ما بعد الظهر، ويُعاد شحن البطارية.",

 "how.eyebrow":"كيف يعمل",
 "how.title":"كيف يعمل",
 "how.lead":"ألواح تُنتج، وعاكس هجين يدير، وبطارية تخزّن. سبعة رسوم توضيحية، من الشمس إلى مقبسك.",
 "how.m1.t":"في النهار","how.m1.p":"تزوّد الألواح المنزل بالكهرباء وتشحن البطارية.",
 "how.m2.t":"عند الانقطاع","how.m2.p":"تتولّى البطارية التزويد فورًا، دون أن تلمس أي شيء.",
 "how.m3.t":"في المساء","how.m3.p":"تُعيد البطارية شمس الظهيرة وتحتفظ باحتياطي للانقطاع. وفي الليل، توفّر شبكة الستاغ الباقي.",
 "s01.t":"العناصر السبعة لمنظومة شمسية","s01.k":"لكل عنصر دور محدّد.",
 "s01.p":"الشمس توفّر الضوء؛ واللوح يحوّله إلى تيار مستمر؛ والإلكترونات تنقل هذا التيار في الأسلاك. العاكس يحوّله إلى تيار متناوب للمنزل، والبطارية تخزّن الطاقة لوقت لاحق، وشبكة الستاغ تجلب كهرباء المدينة.",
 "s01.alt":"العناصر السبعة: الشمس، والإلكترون، واللوح، والعاكس، والبطارية، والمنزل، وشبكة الستاغ",
 "s02.t":"كيف ينتج اللوح التيار الكهربائي","s02.k":"بلا ضجيج ولا قطع متحرّكة، يتحوّل الضوء إلى تيار.",
 "s02.p":"ينقل الضوء طاقته في حزم صغيرة تُسمّى الفوتونات. عندما تصطدم بخلايا السيليكون في اللوح، تحرّر إلكترونات؛ وتدفعها وصلة الخلية جميعًا في الاتجاه نفسه، فينشأ تيار كهربائي في السلك. ينتج اللوح تيارًا مستمرًا، ويحوّله العاكس إلى تيار متناوب لمقابسك.",
 "s02.alt":"ضوء الشمس يصطدم باللوح؛ فتسري الإلكترونات في السلك وتُضيء مصباحًا",
 "s03.t":"الفولت والأمبير والواط: تشبيه الماء","s03.k":"ثلاثة مقادير، وصورة واحدة.",
 "s03.p":"الجهد، بالفولت، يقابل ارتفاع الماء: الضغط الذي يدفع. الشدّة، بالأمبير، تقابل التدفّق: كمية الشحنات التي تمرّ كل ثانية. القدرة، بالواط، تقابل العمل المُنجَز كل ثانية، هنا لتدوير العجلة: الواط = الفولت × الأمبير. جهد مقابسك 230 فولت.",
 "s03.alt":"تشبيه الماء: الفولت هو ارتفاع الخزان، والأمبير هو التدفّق، والواط هو القدرة التي تُدير العجلة",
 "s04.t":"kW وkWh: القدرة والطاقة","s04.k":"يُقاس العاكس بـ kW، والبطارية بـ kWh.",
 "s04.p1":"kW، الصنبور: هي القدرة، أي عدد الأجهزة التي يستطيع العاكس تشغيلها في الوقت نفسه. يستطيع عاكس بقدرة ⁦5 kW⁩ أن يشغّل معًا الثلاجة والتلفاز والمصابيح ومكيّفًا.",
 "s04.p2":"kWh، الخزان: هي الطاقة التي خزّنتها البطارية. ⁦5 kWh⁩ مخزّنة تعني نحو ⁦4 kWh⁩ قابلة للاستعمال: ⁦1 kW⁩ لمدة 4 ساعات تقريبًا، أو ⁦2 kW⁩ لمدة ساعتين تقريبًا. والستاغ أيضًا تحتسب الفاتورة بـ kWh.",
 "s04.p3":"kWc، حجم السطح: قدرة الألواح تحت الشمس الساطعة. في تونس العاصمة، ينتج ⁦1 kWc⁩ نحو 3 إلى ⁦5,5 kWh⁩ يوميًا حسب الفصل (تقدير).",
 "s04.alt":"العاكس مثل الصنبور، ويُقاس بـ kW؛ والبطارية مثل الخزان، وتُقاس بـ kWh",
 "s05.t":"يوم في المنزل","s05.k":"في النهار تُشحن البطارية؛ وفي المساء تُعيد الطاقة.",
 "s05.p":"في النهار، يزوّد اللوح المنزل بالكهرباء ويشحن البطارية. في المساء، يمكنها أن تُعيد جزءًا من طاقتها؛ وفي الصيف، يضبط مركّبك البطارية لتحتفظ باحتياطي كامل للانقطاع. وفي الليل، توفّر الستاغ الباقي.",
 "s05.alt":"أربعة مشاهد: في الصباح تُشحن البطارية، وعند الظهر تمتلئ، وفي المساء تزوّد المنزل بالكهرباء، وفي الليل تتولّى الستاغ المهمة",
 "s06.t":"انقطاع كهرباء الستاغ","s06.k":"مع البطارية، تبقى دوائرك المؤمَّنة مشتغلة.",
 "s06.p1":"عندما تنقطع الشبكة، تتوقّف ألواحك أيضًا، حتى تحت الشمس الساطعة. هذه قاعدة سلامة في كل مكان: يتوقّف العاكس لحماية الفنّيين الذين قد يكونون بصدد إصلاح الخط.",
 "s06.p2":"مع عاكس هجين وبطارية، ينفصل العاكس عن الشبكة ويزوّد وحده، فورًا، الدوائر التي اخترتها.",
 "s06.alt":"مشهدان: دون بطارية، يغرق المنزل في الظلام أثناء الانقطاع؛ ومع البطارية، تبقى دوائره المؤمَّنة مشتغلة",
 "s07.t":"كم تدوم البطارية؟","s07.k":"نجمع قدرة الأجهزة التي تعمل في الوقت نفسه.",
 "s07.p":"تستهلك الثلاجة وعشرة مصابيح والمودم والتلفاز ومروحة معًا نحو ⁦0,48 kW⁩. تشغّلها بطارية ⁦5 kWh⁩ نحو 8 ساعات وربع، وبطارية ⁦16 kWh⁩ نحو 27 ساعة. كلما زاد عدد الأجهزة الموصولة، فرغ الخزان أسرع؛ والمكيّف هو الأكثر استهلاكًا.",
 "s07.n":"نعتمد 81 %: نحو 90 % من البطارية قابل للاستعمال، ويستهلك العاكس نحو 10 % أثناء تحويل التيار.",
 "s07.alt":"الثلاجة والمصابيح والمودم والتلفاز ومروحة تستهلك نحو 0,48 kW؛ تشغّلها بطارية 5 kWh نحو 8 ساعات وربع، وبطارية 16 kWh نحو 27 ساعة",
 "s08.t":"بطارية على المقبس أو عاكس هجين","s08.k":"حلّان، واستعمالان.",
 "s08.p":"تُوصَل البطارية على المقبس بسهولة: يبقى المودم والثلاجة والتلفاز، أو مكيّف إنفرتر موصول بمقبسها، قيد التشغيل. أما العاكس الهجين فيربط الألواح والبطارية وشبكة الستاغ والدوائر المؤمَّنة في المنزل؛ وهو أقوى، ويُشحن أيضًا بالشمس.",
 "s08.n":"بخصوص البطارية على المقبس، اترك رقمك: يتصل بك أحد مهندسينا.",
 "s08.alt":"على اليسار، بطارية على المقبس تُشحن من الشبكة؛ وعلى اليمين، عاكس هجين مع ألواح وبطارية للدوائر المؤمَّنة في المنزل",
 "s09.t":"الشتاء، من نوفمبر إلى أفريل","s09.k":"انقطاعات أقل: الوقت المناسب للاستعداد للصيف.",
 "s09.p":"من نوفمبر إلى أفريل، تكون الانقطاعات نادرة. تواصل الألواح الإنتاج وتحتفظ البطارية باحتياطيها. إنه الوقت المناسب للاستعداد: اترك رقمك، ونبرمج التركيب فور موافقة الستاغ، قبل موجة الحرّ.",
 "s09.f.t":"وماذا عن الفاتورة؟","s09.f.p":"الألواح هي التي تخفّض الفاتورة طوال السنة. أما البطارية، فتُبقي الكهرباء متوفّرة أثناء الانقطاع وتخزّن طاقة الألواح لساعات غياب الشمس.",
 "s09.alt":"في الشتاء، تشحن الشمس البطارية التي تحتفظ باحتياطيها؛ إنه الوقت المناسب للتركيب قبل الصيف",
 "s10.alt":"قاعدتان للبطارية: لا تحت أشعة الشمس المباشرة، ولا في غرفة النوم",

 "why.eyebrow":"لماذا بطارية","why.title":"لماذا بطارية، ولماذا معنا","why.lead":"ستة أسباب، لكلّ منها مصدره. ونُشير إلى ما هو قيد التحقّق.",
 "why.1.t":"الانقطاع يحدث في المساء","why.1.p":"تونس الكبرى، 2 سبتمبر 2026: انقطاعات من الساعة 20:00 إلى الساعة 1:00، بعد غروب الشمس. مع البطارية، تتواصل السهرة.",
 "why.2.t":"إنه مسموح به","why.2.p":"تسمح الستاغ بالبطاريات لدى الأفراد منذ مرجعها الفني الصادر في جويلية 2026. وتقدّم SolarMei بنفسها ملف المعدّات.",
 "why.3.t":"تعرف مسبقًا ما يبقى مشتغلاً","why.3.p":"مع ⁦5 kWh⁩: الثلاجة والمصابيح والمودم والتلفاز والمروحة، نحو 8 ساعات وربع. مع ⁦16 kWh⁩: الأجهزة نفسها ومعها مكيّف، نحو 9 ساعات ونصف.",
 "why.4.t":"خدمة، لا مجرّد صندوق","why.4.p":"الضمان ومدة الاستبدال مكتوبان في عرض السعر، ومخاطَب يمكن الاتصال به في تونس.",
 "why.5.t":"سعر عالمي ما زال منخفضًا","why.5.p":"البطاريات الثابتة: ⁦89 $/kWh⁩ سنة 2026، أي ⁦+23 %⁩ في سنة بعد ⁦−45 %⁩ سنة 2025. ويبقى هذا الصنف الأرخص (⁦BloombergNEF⁩، ديسمبر 2026). هذا سعر جملة عالمي، لا سعر في تونس.",
 "why.6.t":"هل على سطحك ألواح شمسية بالفعل؟","why.6.p":"مع عاكس هجين متوافق، تعمل ألواحك أيضًا أثناء الانقطاع؛ ويتحقّق مركّبك من الربط. أكثر من 150 ألف سطح مجهّز في تونس (الوكالة الوطنية للتحكم في الطاقة).",
 "why.src":"المصادر: ⁦AllAfrica (02/09/2026)⁩، ⁦La Presse⁩ و⁦Tunisie Numérique (22/07/2026)⁩، ⁦BloombergNEF⁩ (ديسمبر 2026)، ⁦Webdo / ANME (09/09/2026)⁩.",

 "resa.p":"يتصل بك مهندس من SolarMei خلال 24 ساعة عمل.","resa.btn":"اطلب اتصالاً",

 "rec.eyebrow":"ما الذي أحصل عليه","rec.title":"كل ما يهمّ، مكتوب بوضوح.","rec.lead":"ما هو مكتوب في عرض السعر، قبل أي طلب شراء.",
 "rec.th":"ما يتضمّنه عرض السعر",
 "rec.1.k":"السعر","rec.1.v":"حسب عرض السعر: سعر نهائي شامل التركيب، نفسه للجميع، مكتوب قبل أي طلب شراء.",
 "rec.2.k":"المنشأ","rec.2.v":"العلامة والطراز وبلد التصنيع، في عرض السعر وعلى الملصق.",
 "rec.3.k":"الضمان","rec.3.v":"ضمان الشركة المصنّعة، بالسنوات وبعدد الدورات، مكتوب في عرض السعر؛ وحتى 10 سنوات للبطارية حسب البطاقة التقنية للطراز.",
 "rec.4.k":"مدة الاستبدال","rec.4.v":"مكتوبة في عرض السعر؛ وتتولّى SolarMei متابعة الضمان مع الشركة المصنّعة.",
 "rec.5.k":"ملف الستاغ","rec.5.v":"تقدّم SolarMei ملف الستاغ الخاص بالمعدّات؛ ويقدّم مركّبك المعتمد ملف منزلك.",
 "rec.6.k":"الألواح","rec.6.v":"معتمدة من الوكالة الوطنية للتحكم في الطاقة، يوفّرها ويركّبها المركّب الشريك؛ وفي عرض السعر نفسه إن رغبت.",
 "rec.7.k":"بمن تتصل","rec.7.v":"مركّبك، ثم SolarMei: contact@solarmei.com.",
 "rec.8.k":"نهاية العمر","rec.8.v":"تُعاد البطارية؛ ومنظومة الاسترجاع قيد التنظيم.",

 "buy.eyebrow":"الشراء","buy.title":"خمس خطوات، دون مفاجآت.",
 "buy.1.t":"زيارة","buy.1.p":"يعاين المركّب لوحتك الكهربائية وسطحك وأجهزتك. مجانًا.",
 "buy.2.t":"عرض سعر واضح","buy.2.p":"سعر المعدّات والتركيب، والعلامة وبلد التصنيع، ومدة التشغيل المقدّرة، والآجال.",
 "buy.3.t":"التركيب","buy.3.p":"في يوم واحد عادةً؛ ولا تُقطع الكهرباء إلا أثناء التوصيل.",
 "buy.4.t":"ملف الستاغ","buy.4.p":"يُعدّه مركّبك المعتمد ويقدّمه، مع البطاقات التقنية للمعدّات.",
 "buy.5.t":"المتابعة","buy.5.p":"يتولّى مركّبك المعتمد المتابعة؛ ويعرض لك تطبيق الشركة المصنّعة إنتاجك وبطاريتك.",

 "pr.eyebrow":"وعودنا","pr.title":"وعود قليلة، كلها مكتوبة.",
 "pr.1.t":"ضمان مكتوب في عرض السعر","pr.1.p":"ضمان الشركة المصنّعة، بالسنوات وبعدد الدورات، مكتوب في عرض السعر قبل أي طلب شراء. وتُعلن البطاقات التقنية لبطارياتنا LFP ضمانًا يصل إلى 10 سنوات.",
 "pr.2.t":"مدة استبدال مكتوبة","pr.2.p":"إذا تعطّلت قطعة، فمدة الاستبدال مكتوبة في عرض السعر الخاص بك، ونتولّى نحن متابعة الضمان مع الشركة المصنّعة.",
 "pr.3.t":"مركّب معتمد","pr.3.p":"يُنجز التركيبَ مركّبون معتمدون من الوكالة الوطنية للتحكم في الطاقة، ندرّبهم على كل منتج.",
 "pr.4.t":"ملف الستاغ","pr.4.p":"تقدّم SolarMei ملف المعدّات؛ ويقدّم مركّبك ملف منزلك، الذي تُعدّه SolarMei.",
 "pr.5.t":"متابعة","pr.5.p":"يعرض تطبيق الشركة المصنّعة إنتاجك وحالة بطاريتك؛ ونضبطه معك عند التركيب.",
 "pr.6.t":"الحقيقة في الأرقام","pr.6.p":"مدة التشغيل، الضمان، المنشأ: ما هو مكتوب في عرض السعر هو ما تحصل عليه. سعر المعدّات نفسه للجميع.",
 "pr.pub.t":"التزاماتنا العلنية الخمسة",
 "pr.pub.1":"ملفات مقبولة لدى الستاغ، مرجعًا تلو الآخر","pr.pub.2":"مركّبون مدرَّبون قبل أي بيع","pr.pub.3":"منظومة لاسترجاع البطاريات في نهاية عمرها","pr.pub.4":"بيانات ساعات الذروة تُعرض على الستاغ، بموافقة الحرفاء","pr.pub.5":"خزائن تُجمَّع في تونس العاصمة في غضون ثلاث سنوات",

 "faq.eyebrow":"أسئلتك","faq.title":"إجابات قصيرة ومباشرة.",
 "mm.sum":"عرض البطاقات التقنية للمعدات","hero.k1v":"≈ ⁦420⁩ د.ت","hero.k1s":"أقلّ في السنة: أسرة تستهلك ⁦250 kWh⁩ شهريًا، ⁦3 kWc⁩ و⁦10 kWh⁩ (تقدير)","hero.k2v":"من 8 إلى 54 ساعة","hero.k2s":"تشغيل احتياطي عند الانقطاع: الثلاجة والإنارة ومودم الإنترنت","hero.phalt":"عاكس هجين وبطارية LFP","g2.f.k":"١ · الفاتورة، طوال السنة","g2.f.1t":"بيت متوسط · نحو ⁦250 kWh⁩ في الشهر","g2.f.1a":"ثلاجة، غسالة، تلفاز، إنارة، مكيّف واحد","g2.f.1s":"ألواح ⁦3 kWc⁩ + بطارية ⁦10 kWh⁩","g2.f.1p":"−75 %","g2.f.1v":"نحو 46 ← 11 دينارًا في الشهر","g2.f.1d":"نحو 420 دينارًا أقل في السنة","g2.f.2t":"بيت كبير · نحو ⁦700 kWh⁩ في الشهر","g2.f.2a":"ثلاثة مكيّفات، مسبح، أجهزة منزلية","g2.f.2s":"ألواح ⁦6 kWc⁩ + بطارية ⁦16 kWh⁩","g2.f.2p":"−80 %","g2.f.2v":"نحو 208 ← 37 دينارًا في الشهر","g2.f.2d":"نحو 2050 دينارًا أقل في السنة","g2.f.n":"من دون ألواح، لا تخفّض البطارية الفاتورة.","g2.c.k":"٢ · أثناء الانقطاع، حسب الطراز","g2.c.h1":"ثلاجة، إنارة، مودم، تلفاز","g2.c.h2":"+ مكيّف واحد","g2.c.r1":"الأساسي ⁦5⁩ · ⁦Signature 5⁩","g2.c.r2":"⁦Signature 10 kWh⁩","g2.c.r3":"الراحة ⁦16 kWh⁩","g2.c.r4":"الاستقلالية ⁦32 kWh⁩","g2.c.v1a":"≈ 8h","g2.c.v1b":"≈ 3h","g2.c.v2a":"≈ 17h","g2.c.v2b":"≈ 6h","g2.c.v3a":"≈ 27h","g2.c.v3b":"≈ 9h30","g2.c.v4a":"≈ 54h","g2.c.v4b":"≈ 19h","g2.c.n":"البطارية مشحونة بالكامل. تبقى الدوائر المختارة وحدها موصولة.","g2.src":"تقديرات، معدّل سنوي. الفاتورة: أسعار الستاغ المنزلية حسب الشريحة (من 176 إلى 414 مليمًا للكيلوواط ساعة، steg.com.tn)، دون الضرائب والإتاوات، دون بيع الفائض، ونحو ⁦1600 kWh⁩ منتجة لكل ⁦kWc⁩ في السنة. الانقطاع: دون شمس؛ في الحرّ الشديد، احسب أقل بـ20 %. تُحسب حالتك من فواتيرك.","ch.1t":"الشبكة موجودة","ch.1p":"تغذّي الألواح المنزل وتشحن البطارية، وتكمّل الشبكة الباقي.","ch.2t":"الشبكة تنقطع","ch.2p":"ينتقل العاكس إلى البطارية تلقائيًا وينفصل عن الشبكة.","ch.3t":"الأساسي يستمر","ch.3p":"تبقى الدوائر المختارة موصولة: الثلاجة، الإنارة، المودم، التلفاز. والمكيّف حسب حجم البطارية.","lx.t":"كلمات مفيدة","lx.kw":"ما يشتغل في الوقت نفسه: قدرة العاكس.","lx.kwh":"مخزون البطارية.","lx.kwc":"قدرة الألواح تحت الشمس الكاملة.","lx.sect":"الدوائر المؤمَّنة","lx.sec":"المقابس التي تبقى مشتغلة أثناء الانقطاع، تُختار مع المركّب.","th.nuit":"رملي","th.clair":"فاتح","th.bd":"قصّة مصوّرة","qk.u.sig5":"خزانة واحدة، للأساسي","qk.u.sig10":"خزانة واحدة، مع المكيّف","qk.u.au32":"فيلا، انقطاعات طويلة جدًا","wp.sig5":"⁦Signature 5 kWh⁩ · خزانة واحدة","wp.sig10":"⁦Signature 10 kWh⁩ · خزانة واحدة، مكيّف ≈ 6 ساعات","wp.au32":"الاستقلالية ⁦32 kWh⁩ · انقطاعات تتجاوز يومًا","fig.gain":"تقدير الفاتورة الشهرية. بيت متوسط، 250 kWh في الشهر، 3 kWc و10 kWh: 46 دينارًا قبل، 11 بعد، أقل بـ75 %. بيت كبير، 700 kWh في الشهر، 6 kWc و16 kWh: 208 دنانير قبل، 37 بعد، أقل بـ80 %. من دون ألواح، لا تخفّض البطارية الفاتورة.","fig.archi":"النهار: تغذّي الألواح المنزل وتشحن البطارية. المساء: تتولّى البطارية المهمة. الانقطاع: الشبكة مقطوعة، والبطارية تُبقي الأساسي مشتغلًا.","th.lbl":"العرض:","fd.q1":"أثناء الانقطاع","fd.q1a":"الأساسي","fd.q1b":"الأساسي + مكيّف","fd.q2":"تدوم انقطاعاتي","fd.q2a":"بضع ساعات","fd.q2b":"ليلة","fd.q2c":"أكثر من يوم","fd.q3":"الشكل","fd.q3a":"خزانة واحدة","fd.q3b":"أجهزة حائطية","fd.q3c":"لا يهمّ","fd.r":"المناسب لك:","fd.near":"الأقرب:","fd.h":"{h} من التشغيل الاحتياطي، تقدير","fd.go":"اطلب عرض سعر","fd.see":"عرض","th.min":"بسيط","faq.qbox":"هل يبقى مودم الإنترنت مشتغلًا أثناء الانقطاع؟","faq.abox":"نعم: يُوصل المودم بالدوائر المؤمَّنة، مثل الثلاجة والإنارة. ويعمل الإنترنت ما دامت شبكة المشغّل تعمل؛ وفي انقطاع طويل يشمل الحيّ، قد تتوقف تجهيزاته في الشارع.","pv.prod":"إنتاج","pv.stock":"تخزين","pv.use":"استعمال","wa.short":"واتساب","wp.free":"اكتب دون اختيار",
 "hero.k3v":"قابل للتوسعة","hero.k3s":"شحن السيارة الكهربائية نهارًا، مضخّة، سخّان ماء: حسب الدراسة",
 "g2.srcS":"عرض الافتراضات","fold.steps":"عرض الخطوات الخمس","fold.faq":"عرض الأسئلة والمصطلحات",
 "faq.q1":"هل يبقى المنزل كله مزوَّدًا بالكهرباء؟","faq.a1":"تبقى الدوائر المؤمَّنة التي نختارها معك مزوَّدة بالكهرباء: الثلاجة، الإنارة، المودم… ونحدّدها في عرض السعر.",
 "faq.q2":"هل يمكنني تشغيل المكيّف طوال الليل؟","faq.a2":"مع مكيّف إنفرتر إضافةً إلى الثلاجة والمصابيح والمودم والتلفاز والمروحة: نحو 3 ساعات مع ⁦5 kWh⁩، و6 ساعات مع ⁦10 kWh⁩، و9 ساعات ونصف مع ⁦16 kWh⁩، و19 ساعة مع ⁦32 kWh⁩، والبطارية مشحونة بالكامل. نحسب حالتك معك.",
 "faq.q3":"متى يمكن تجهيز منزلي؟","faq.a3":"يتمّ التركيب بعد موافقة الستاغ على المعدّات وعلى ملفّك، دائمًا على يد مركّب معتمد. اترك رقمك: SolarMei تتصل بك وتُعلمك بالأجل الخاص بحالتك.",
 "faq.q4":"هل هذا مسموح به؟","faq.a4":"يجب أن تقبل الستاغ كل عاكس موصول بالشبكة قبل التركيب. بالنسبة لمعدّاتنا، الملفات قيد الدراسة. ويقدّم مركّبك المعتمد ملف منزلك. ولا تدفع شيئًا قبل هذه الموافقات.",
 "faq.q5":"وماذا عن الضمان؟","faq.a5":"ضمان الشركة المصنّعة، بالسنوات وبعدد الدورات، مكتوب في عرض السعر قبل أي طلب شراء. وSolarMei هي مخاطَبك.",
 "faq.q6":"ما هي الأسعار؟","faq.a6":"حسب عرض السعر: بعد مكالمة، ترسل لك SolarMei سعرًا نهائيًا شاملًا الضرائب والتركيب، وهو نفسه للجميع، قبل أي طلب شراء. لا تدفع شيئًا قبل موافقة الستاغ وتوقيع عرض السعر. وللدفع بالتقسيط، نوجّهك نحو بنكك أو التمويل الصغير أو التمويل الإسلامي.",
 "faq.q7":"لديّ ألواح شمسية بالفعل: ماذا يحدث؟","faq.a7":"يحلّ العاكس الهجين محلّ عاكسك الحالي؛ ويتحقّق المركّب من ألواحك ويقدّم ملف تعديل لدى الستاغ.",
 "faq.q8":"هل تُخفّض البطارية فاتورتي؟","faq.a8":"الألواح هي التي تخفّض الفاتورة. أما البطارية، فتمنحك ساعات من الكهرباء أثناء الانقطاع.",
 "faq.q9":"من أين تأتي المنتجات؟","faq.a9":"من شركات مصنّعة متخصّصة. بلد التصنيع مكتوب في كل عرض سعر وعلى الملصق.",
 "faq.q10":"هل تتحمّل البطارية حرارة الصيف؟","faq.a10":"تعمل في الظل وداخل المنزل، لكن الحرارة الشديدة تُبطئها: مع المكيّف، احسب نحو 20 % أقل من مدة التشغيل. ونبيّن لكل منتج درجة الحرارة التي يبدأ عندها في إبطاء عمله.",
 "faq.q11":"هل هذا خطير؟","faq.a11":"البطاريات من نوع ليثيوم-حديد-فوسفات (LFP)، وهي الأكثر استقرارًا أمام الحرارة بين أنواع بطاريات الليثيوم الشائعة. وتُركَّب داخل المنزل، بعيدًا عن غرف النوم.",
 "faq.q12":"هل يُصدر ضجيجًا؟","faq.a12":"قليلًا جدًا: صوت مروحة خفيف في بعض العواكس.",
 "faq.q13":"ما الصيانة المطلوبة؟","faq.a13":"القليل جدًا: الاطّلاع على التطبيق من حين لآخر، وإزالة الغبار عن الألواح.",

 "ru.eyebrow":"القواعد الذهبية","ru.title":"ست قواعد بسيطة لبطارية تدوم طويلاً.",
 "ru.1.t":"في الظل وفي مكان بارد","ru.1.p":"تعمل البطارية في أفضل حالاتها بين 15 و⁦25 °C⁩: لا تضعها أبدًا تحت أشعة الشمس.",
 "ru.2.t":"ليس في غرفة النوم أبدًا","ru.2.p":"في غرفة تقنية أو مرآب جيّد التهوية؛ ولا توضع أبدًا في رواق ولا في ممرّ خروج.",
 "ru.3.t":"يركّبها مختصّ","ru.3.p":"مركّب معتمد من الوكالة الوطنية للتحكم في الطاقة، مع وسائل الحماية المناسبة.",
 "ru.4.t":"كاشف دخان بجانبها","ru.4.p":"وللبطاريات الكبيرة، غرفة مقاومة للحريق.",
 "ru.5.t":"لا تفتحها","ru.5.p":"لا تحتوي على أي قطعة يمكن للمستعمل إصلاحها: اتصل بخدمة ما بعد البيع.",
 "ru.6.t":"تُعاد في نهاية عمرها","ru.6.p":"في نهاية عمرها تُعاد؛ ومنظومة الاسترجاع قيد التنظيم.",

 "pro.eyebrow":"المركّبون الشركاء","pro.title":"للمركّبين: لنعمل معًا.",
 "pro.lead":"هل أنت مركّب معتمد؟ تواصل معنا. نورّد المعدّات وبطاقاتها التقنية؛ وأنت تركّب وتتابع حرفاءك وتقدّم ملف الستاغ.",
 "pro.1.t":"مقبول من الستاغ، وإلا فلا","pro.1.p":"لا نبيع إلا المراجع التي قبلتها الستاغ؛ وكل تسليم يأتي بعد هذا القبول.",
 "pro.2.t":"معدّات مفحوصة","pro.2.p":"تُفحص كل حزمة قبل التسليم؛ ومخزون في تونس العاصمة حالما تسمح الكميات بذلك.",
 "pro.4.t":"ملف الستاغ جاهز","pro.4.p":"بطاقات تقنية، شهادات، مخطط أحادي الخط نموذجي: يصلك ملف جاهز للاستكمال.",
 "pro.5.t":"تدريب","pro.5.p":"نصف يوم: المنتج، وتوصيل مخرج التزويد الاحتياطي، واحتياطي البطارية، والتشغيل الأول.",
 "pro.6.t":"أدوات بيع","pro.6.p":"بطاقة بسيطة للحريف وحاسبة لمدة التشغيل، لتقدير كل حالة أمام حريفك.",
 "pro.do.t":"ما نقوم به","pro.do.1":"استيراد المعدّات وفحصها","pro.do.2":"توفير البطاقات التقنية للمصنّعين","pro.do.3":"توريد المعدّات لمشاريعك","pro.do.4":"الإجابة عن أسئلتك التقنية",
 "pro.dont.t":"ما لا نقوم به","pro.dont.1":"التركيب لدى الحريف","pro.dont.2":"بيع عاكس لم تقبله الستاغ","pro.dont.3":"منافسة مركّبينا في التركيب",
 "pro.join.t":"نبحث عن عشرة مركّبين للانطلاق.","pro.join.p":"الشرط: أن تكون شركتك مسجّلة في قائمة المركّبين المؤهَّلين لدى الوكالة الوطنية للتحكم في الطاقة. لا دفع قبل موافقة الستاغ.",
 "pro.btn":"تواصل معنا",

 "ab.eyebrow":"من نحن","ab.title":"توفّر SolarMei بطاريات شمسية للمنازل في تونس.",
 "ab.v1.t":"المنزل","ab.v1.p":"برودة الثلاجة، والإنارة، والماء، واتصال الأطفال بالإنترنت: تواصل دوائرك المؤمَّنة العمل أثناء انقطاع الكهرباء.",
 "ab.v2.t":"الرعاية الصحية","ab.v2.p":"صيدلية أو عيادة أو مختبر يحافظ على سلسلة التبريد وعلى أجهزته.",
 "ab.v3.t":"العمل","ab.v3.p":"متجر أو مخبزة أو مكتب يواصل خدمة حرفائه.",
 "ab.m.eyebrow":"مهمّتنا",
 "ab.m.q":"أن نصمّم ونوفّر حلولًا شمسية احتياطية بصرامة المهندسين: المعدّات المناسبة، بحجم مدروس، مقبولة من الستاغ ويركّبها مركّب معتمد. نحسّن كل حلقة في السلسلة، من المصنّع إلى لوحتك الكهربائية، حيث يلزم ذلك.",
 "ab.w1.t":"المنتجات","ab.w1.p":"بطاريات وعواكس من مصنّعين معروفين، يختارها مهندسونا ويفحصونها مرجعًا مرجعًا، استنادًا إلى الشهادات.",
 "ab.w2.t":"الدراسة","ab.w2.p":"إذا تطلّبت حالتك ذلك، يحدّد مهندسونا حجم حلّك: الأجهزة المراد تأمينها، وساعات التشغيل الاحتياطي، والألواح الموجودة.",
 "ab.w3.t":"ملف الستاغ","ab.w3.p":"تقدّم SolarMei ملف الستاغ الخاص بالمعدّات وتُعدّ ملف منزلك مع مركّبك المعتمد. لا تركيب أبدًا خارج القواعد.",
 "ab.w4.t":"في خدمتك","ab.w4.p":"اتصال خلال 24 ساعة في أيام العمل، وواتساب، ومخاطَب واحد في تونس. الضمان ومدة الاستبدال مكتوبان في عرض السعر.",
 "ab.who1.t":"شركتان","ab.who1.p":"SolarMei، شركة تونسية للشخص الواحد ذات مسؤولية محدودة (SUARL) مقرّها عين زغوان (تونس)، تبيع وتضمن. وAnchor Consulting، في باريس، تختار المنتجات وتشتريها وتفحصها لدى المصنّعين.",
 "ab.who2.t":"الفريق","ab.who2.p":"أسامة، المؤسّس، مهندس، ثماني سنوات في قطاع الطاقة. فاطمة، مهندسة، في تونس العاصمة.",
 "ab.who3.t":"أين","ab.who3.p":"تونس الكبرى أولاً، مع مركّبين معتمدين شركاء. وغدًا: المغرب العربي والبحر الأبيض المتوسط.",

 "cta.eyebrow":"لنتحدّث","cta.title":"اترك رقمك، وSolarMei تتصل بك.",
 "cta.p1":"نتصل بك خلال 24 ساعة عمل، بالفرنسية أو الدارجة أو الإنجليزية. لا تدفع شيئًا قبل توقيع عرض السعر.",
 "cta.p2":"تتصل بك SolarMei بنفسها؛ يُجري مهندسونا الدراسة عند الحاجة، ويركّب المعدّات مركّب من منطقتك معتمد من الوكالة الوطنية للتحكم في الطاقة.",
 "cta.who":"SolarMei SUARL، شركة تونسية مقرّها عين زغوان (تونس)، تبيع بالدينار. تختار Anchor Consulting (باريس) المنتجات وتشتريها وتفحصها.",
 "f.nom":"الاسم","f.tel":"الهاتف / WhatsApp","f.telErr":"أدخل رقمًا من 8 أرقام على الأقل.","pm.close":"إغلاق","f.cc":"رمز البلد","f.gouv":"الولاية","f.gouvPh":"اختر…","f.gouvOut":"خارج تونس",
 "f.kit":"الحلّ المختار:","f.kitX":"إزالة الحلّ","f.dem":"طلبك","f.dBuy":"عرض سعر للشراء","f.dResa":"حجز دون دفع","f.resaNote":"دون دفع ولا التزام: نؤكّد لك السعر والآجال في عرض السعر، قبل أي شراء.","f.kitWa":"أسرع: أرسل هذا الطلب عبر واتساب","f.refL":"المرجع","f.refOk":"مرجعك: ⁦{r}⁩. احتفظ به لمتابعة طلبك معنا عبر واتساب أو الهاتف.","f.lieu":"نوع المكان","l.maison":"منزل","l.appart":"شقة","l.commerce":"متجر أو مكتب","l.pro":"أنا مركّب","f.app":"الأجهزة التي تريد إبقاءها مشتغلة أثناء الانقطاع","a.frigo":"الثلاجة","a.lum":"الإنارة والمودم","a.tele":"التلفاز","a.ventil":"المروحة","a.clim":"المكيّف","a.pompe":"مضخة الماء","f.pv":"هل لديك ألواح شمسية مركّبة بالفعل؟","pv.oui":"نعم","pv.non":"لا","pv.nsp":"لا أعرف","f.rappel":"لغة الاتصال","r.fr":"الفرنسية","r.darija":"الدارجة","r.en":"الإنجليزية","f.consent":"أوافق على أن تستعمل SolarMei هذه المعلومات فقط للاتصال بي بخصوص طلبي. لا تُباع أبدًا، ولا تُرسَل إلى مركّب شريك إلا بموافقتي؛ ويمكنني طلب حذفها عبر contact@solarmei.com (القانون الأساسي عدد 63 لسنة 2004).",
 "f.send":"اطلب اتصالاً","f.sending":"جارٍ الإرسال…",
 "wa.btn":"WhatsApp SolarMei","wa.msg":"مرحبًا SolarMei، أودّ أن تتصلوا بي بخصوص حلولكم.",

 "f.ok":"شكرًا، تمّ إرسال طلبك.",
 "f.mailto":"يُفتح بريدك الإلكتروني والطلب جاهز: لم يبقَ سوى إرساله. وإلا، فاكتب إلى contact@solarmei.com.",
 "f.err":"تعذّر الإرسال. راسلنا على contact@solarmei.com.",
 "ft.tag":"بطاريات شمسية للمنازل في تونس.",
 "ft.h1":"افهم","ft.h2":"SolarMei","ft.h3":"اتصل بنا",
 "ft.legal":"© 2026 SolarMei SUARL · شركة تونسية، عين زغوان، تونس","ft.mentions":"الشروط العامة","ft.privacy":"الخصوصية",
 "ft.note":"الأسعار حسب عرض السعر، وهي نفسها للجميع. مدة التشغيل: تقديرات، والبطارية مشحونة بالكامل ودون شمس؛ ويحسب مركّبك حالتك."
},
zh:{
 "nav.actu":"资讯",
 "ap.e":"您的收益","ap.t":"电费与停电，用数字说话。","gn.1k":"停电当天","gn.1v":"1 小时 30 分 → 27 小时","gn.1s":"备用供电，按满电、无日照估算。27 小时：5 kWh 只接冰箱，或 16 kWh 接冰箱、照明、路由器、电视和风扇。","gn.2k":"STEG 电费，全年","gn.2v":"70% 至 80%","gn.2s":"少从 STEG 购买的电量（光伏板加电池）。仅装光伏板：35% 至 45%。","ap.lead":"一台太阳能储能电池做两件事。第一件在停电那天看得见；第二件全年都在默默工作。","ap.1t":"停电时，基本用电不断","ap.1p":"冰箱保持低温，照明和网络不断。电池够大时，空调也能运行。备用回路在安装时由您选定。","ap.2t":"全年，阳光承担您相当一部分用电","ap.2p":"白天，光伏板为家庭供电并给电池充电。晚上，电池把这些电还给家里，而不是让它流回电网。您从 STEG 取的电更少。","pf.t":"三种情况，三组参考数字","pf.lead":"这些是帮助判断的估算，不是承诺。您的情况要根据电费单来算。","pf.1k":"小型备用","pf.1t":"插座式电池，不装光伏板","pf.1s":"5 kWh 电池，插在插座上","pf.1v":"8 至 15 小时","pf.1vl":"冰箱、照明和网络：约 15 小时；再加电视和风扇：约 8 小时","pf.1p":"它主要在停电那天有用。不装光伏板，就不会降低电费。","pf.2k":"普通家庭","pf.2t":"每月约 150 kWh","pf.2s":"5 kWh 电池 + 约 1.5 kWp 光伏板","pf.2p":"阳光可承担全年用电的约 70% 至 80%，只装光伏板时为 35% 至 40%。","pf.3k":"用电量大","pf.3t":"带两台空调的别墅，每年约 6,000 kWh","pf.3s":"16 kWh 电池 + 约 5 kWp 光伏板","pf.3p":"同样，阳光可承担约 70% 至 80% 的用电，不装电池时为 40% 至 45%。","pf.with":"有电池","pf.without":"只有光伏板","pf.cap":"全年用电中由自家阳光承担的比例","pf.va":"70–80%","pf.vb":"35–40%","pf.vc":"40–45%","pf.est.t":"以上均为估算，我们会和您一起计算","pf.hyp":"我们的假设","pf.est.p":"我们的假设：每 kWp 每年发电约 1,600 kWh，电池中为停电保留一部分储备，并计入阴天的损失。您的屋顶、用电习惯和电器都会改变结果。","pf.est.p2":"阳光承担的比例并不等于电费的降幅：电费取决于您的电价和 STEG 的计量方式。我们根据您的电费单和您一起计算，并在下单前给您看结果。","pf.cta":"和我们一起计算","nw.pill.k":"资讯","nw.pill":"2027 年财政法：拟对光伏和储能给予税收优惠","nw.e":"资讯 · 2026 年 12 月","nw.t":"2027 年财政法：拟对储能给予税收优惠，光伏板同样适用","nw.p":"议会于 2026 年 12 月初通过的文本规定，个人安装储能系统最高可减税 1,000 第纳尔，安装光伏板最高可减税 1,000 第纳尔。","nw.1t":"适用对象","nw.1p":"个人，用于自己的住宅。","nw.2t":"起始时间","nw.2p":"自 2027 年 1 月 1 日起完成的安装。","nw.3t":"条件","nw.3p":"由经 ANME 认证的安装商安装，并符合 STEG 的技术标准和并网条件。","nw.4t":"需注意","nw.4p":"按文本规定，五年内出售或拆除设备的，须退还优惠并加收滞纳金。例外：房屋连同仍在使用的设备一并出售。","nw.warn":"该法尚未在官方公报上公布。最终条件以公布的文本为准；我们会更新本页。","nw.us.t":"这与我们的做法一致","nw.us.p":"SolarMei 为设备提交 STEG 申请，由认证安装商负责安装，并从报价到投运全程跟进。","nw.src":"来源：2026 年 12 月 3 日和 4 日的突尼斯媒体（La Presse、Business News、Webdo）。","nw.all":"查看全部光伏与储能资讯",
 "nav.how":"原理",
 "nav.gamme":"产品",
 "nav.achat":"购买流程",
 "nav.faq":"常见问题",
 "nav.pro":"安装商",
 "nav.about":"关于我们",
 "nav.cta":"请回电给我",
 "hero.eyebrow":"突尼斯太阳能方案",
 "hero.title":"停电时，安心如常。",
 "dur.how":"计算方法",
 "dur.note":"估算：电池满电、无日照。您的具体情况在报价时计算。",
 "dur.b":"电池",
 "pl.3d":"设备、方案设计、STEG 申请、认证安装商安装。",
 "pl.3t":"工程服务",
 "pl.2d":"电池把中午的阳光存到晚上用。",
 "pl.2t":"晚上用太阳能",
 "pl.1d":"停电时，您选定的回路照常供电。",
 "pl.1t":"停电备用",
 "pl.t":"三项服务，一个对接人。",
 "pl.e":"不只是备用电源",
 "qk.iGo":"成为合作伙伴","qk.iGoN":"您是安装商？联系我们","qk.iGoK":"为您的项目供应设备和技术资料",
 "qk.i3K":"唯一对接人",
 "qk.i3N":"制造商质保写在报价单上",
 "qk.i2K":"规格书、证书、标准图纸",
 "qk.i2N":"与您一起准备 STEG 申请",
 "qk.i1K":"同品牌逆变器 + 电池",
 "qk.i1N":"配套套装，可直接安装",
 "qk.stH":"工作日 24 小时内答复",
 "qk.stK":"与认证安装商一起确定方案",
 "qk.stN":"更大的需求",
 "qk.proU2":"电脑、设备、空调",
 "qk.proN2":"诊所 16 kWh",
 "qk.proN1":"商铺 10 kWh",
 "qk.note":"固定价格写在报价单上，人人相同。我们与认证安装商合作，负责安装、后续服务和 STEG 申请。",
 "qk.hInst":"安装商合作",
 "qk.hPro":"商户方案",
 "qk.hPart":"家庭方案",
 "qk.aud3":"安装商",
 "qk.aud2":"商户",
 "qk.aud1":"家庭",
 "qk.audL":"我是",
 "hero.go2":"咨询工程师",
 "hero.go1":"查看方案",
 "hero.t2":"最多可降 80 %。",
 "hero.t1":"电费中的电量部分",
 "qk.priseH":"无需施工，无需光伏板",
 "qk.u.prise":"插上插座即可","qk.u.sm5":"冰箱、照明、路由器、电视","qk.u.sm10":"日常用电，再加空调","qk.u.sm16":"空调与长时间停电",
 "qk.refK":"大户型与商户",
 "qk.refN":"Référence 3 至 7 kW",
 "qk.order":"按订单供货",
 "qk.h":"备用 {x}",
 "qk.kw":"备用功率最高 {x}",
 "qk.more":"详细比较",
 "qk.sol":"我们的方案",
 "qk.n6s":"七张示意图和漫画",
 "qk.n6":"了解太阳能",
 "qk.n5s":"成为合作伙伴",
 "qk.n5":"我是安装商",
 "qk.n4s":"冷柜、收银机、电脑",
 "qk.n4":"商铺或诊所",
 "qk.n3s":"停电时空调也能用",
 "qk.n3":"别墅，长时间停电",
 "qk.n2s":"冰箱、照明、网络、水泵",
 "qk.n2":"住宅",
 "qk.n1s":"插座式电池",
 "qk.n1":"公寓，无需施工",
 "qk.need":"您的需求是什么？",
 "wpm.other":"您好 SolarMei，我有一个问题：",
 "wpm.pro":"您好 SolarMei，我是安装商，希望成为合作伙伴。",
 "wpm.unsure":"您好 SolarMei，请回电帮我选择适合我住所的方案。",
 "wpm.sol":"您好 SolarMei，我想了解你们的方案：{x}，请回电给我。",
 "wp.other":"我有其他问题",
 "wp.pro":"我是安装商",
 "wp.unsure":"还不确定：请帮我选择",
 "wp.g2":"其他需求",
  "wp.sm16":"舒适 16 kWh · 长时间停电，空调约 9 小时 30 分",
 "wp.sm10":"4 kW 以内，含空调：可靠 10 kWh",
 "wp.sm5":"基础 5 kWh · 冰箱、照明、路由器、电视",
 "wp.prise":"2.5 kW 以内，无需施工：快装 5 kWh",
 "wp.g1":"我们的方案",
 "wp.lead":"请选择一项：WhatsApp 会打开，并附上已写好的消息。",
 "wp.title":"您对哪种方案感兴趣？",
 "bd.link":"漫画","co.link":"课程",
 "nav.menu":"菜单",
 "meta.desc":"突尼斯太阳能备用电源：储能电池与混合逆变器，备用 8 至 54 小时（估算）。安装、后续服务和 STEG 申请由合作的认证安装商负责。",
 "meta.title":"SolarMei · 突尼斯太阳能工程 - 家用储能电池与逆变器",
 "hero.aio":"一体化：混合逆变器 + 电池配套成一个整体，由安装商接线。您只需准备光伏板。",
 "nav.calc":"估算",
 "ft.stats":"匿名、无 Cookie 的访问统计。",
 "share.msg":"看看这个 SolarMei 太阳能备用方案：",
 "share":"分享",
 "calc.none":"请至少勾选一项电器。",
 "calc.over":"超出其功率",
 "calc.cta":"请按这份估算给我回电",
 "calc.note":"估算：容量 × 0.81 ÷ 平均负载。您的安装商会计算您的具体情况。",
 "calc.total":"平均负载：",
 "calc.lead":"每个方案的备用时长随即显示，按电池充满、无日照估算。",
 "calc.title":"勾选需要保持供电的电器。",
 "calc.eyebrow":"您的估算",
 "hero.alt":"停电时烈日下的一栋房子：屋顶有光伏板，电池插在插座上；空调、路由器和冰箱照常供电",
 "f.voisins":"邻居也有兴趣（同一条街或同一栋楼）",
 "hero.p3l":"选定品牌",
  "hero.p2l":"固定价格，人人相同，下单前写明",
 "hero.p2v":"以报价单为准",
 "hero.p1l":"备用时长，视所接电器而定",
 "hero.p1v":"1 小时 30 分 → 27 小时",
 "hero.sub":"不含税费估算，配光伏板和电池，由认证安装商安装。",
 "hero.lead":"冰箱、照明、网络，甚至空调：SolarMei 挑选设备，必要时进行方案设计，并提交 STEG 申请；由认证安装商为您安装。",
 "hero.cta1":"请回电给我",
 "hero.cta2":"查看产品系列",
 "tag.est":"估算","tag.tbc":"待核实",
 "tag.src":"有来源",
 "chg.eyebrow":"对您意味着什么",
 "chg.title":"停电时，备用回路照常供电。",
 "chg.lead":"冰箱、照明、网络、水泵：安装时由您选择哪些设备接入备用回路。",
 "chg.th1":"您的场所",
 "chg.th2":"保持供电的设备",
 "chg.r1":"公寓",
 "chg.r1d":"冰箱、灯、路由器、电视、风扇（≈ 0.48 kW）",
 "chg.r1a":"8 小时 15 分",
 "chg.r1b":"27 小时",
 "chg.r2":"住宅 + 水泵",
 "chg.r2d":"同上设备加水泵（≈ 1 kW）",
 "chg.r2a":"4 小时",
 "chg.r2b":"12 小时 45 分",
 "chg.r3":"住宅 + 1 台空调",
 "chg.r3d":"同上设备加一台变频空调（合计 ≈ 1.35 kW）",
 "chg.r3a":"3 小时",
 "chg.r3b":"9 小时 30 分",
 "chg.r4":"小商店",
 "chg.r4d":"冷柜、收银机、照明（≈ 1.5 kW）",
 "chg.r4a":"2 小时 30 分",
 "chg.r4b":"8 小时 30 分",
 "chg.r5":"诊所",
 "chg.r5d":"电脑、医疗设备、空调（≈ 2.6 kW）",
 "chg.r5a":"1 小时 30 分",
 "chg.r5b":"4 小时 45 分",
 "chg.note":"停电开始时电池充满、无日照：容量 × 0.81 ÷ 平均负载，向下取整；逆变器自身约耗电 40 W，低负载时，供电时长最多再减少 10%。空调接在备用回路上（安装时预先规划）即可在备用状态下运行。您的安装商会计算您的具体情况。",
 "chg.c1.t":"自动切换",
 "chg.c1.p":"电网一停，逆变器立即切换到电池；准确切换时间见型号规格书。大多数电器保持运行；路由器或电脑可能会重启。",
 "chg.c2.t":"白天由太阳接管",
 "chg.c2.p":"有了光伏板，下午限电时备用回路继续供电，电池同时充电。",
 "how.eyebrow":"原理",
 "how.title":"工作原理",
 "how.lead":"光伏板负责发电，混合逆变器负责调度，电池负责储能。七张示意图，从太阳到您的插座。",
 "how.m1.t":"白天",
 "how.m1.p":"光伏板为家庭供电，并给电池充电。",
 "how.m2.t":"停电",
 "how.m2.p":"电池立即接管，无需任何操作。",
 "how.m3.t":"晚上",
 "how.m3.p":"电池释放中午储存的太阳能，并为停电保留储备。夜间，其余用电由 STEG 电网提供。",
 "s01.t":"太阳能系统的七个组成部分",
 "s01.k":"每个部分都有明确的作用。",
 "s01.p":"太阳提供光；光伏板把光转换成直流电；电子在导线中传输电流。逆变器把它转换成家用交流电，电池把能量储存起来以后用，STEG 电网则提供市电。",
 "s01.alt":"七个组成部分：太阳、电子、光伏板、逆变器、电池、房子和 STEG 电网",
 "s02.t":"光伏板如何产生电流",
 "s02.k":"没有噪音，没有运动部件：光转化为电流。",
 "s02.p":"光以微小的能量包——光子的形式传递能量。光子照射光伏板的硅电池片时，会释放出电子；电池片内部的 PN 结把电子推向同一方向，于是导线中形成电流。光伏板产生直流电，逆变器把它转换成插座使用的交流电。",
 "s02.alt":"阳光照射光伏板；电子沿导线流动，点亮一盏灯",
 "s03.t":"伏特、安培、瓦特：水流类比",
 "s03.k":"三个物理量，一幅图。",
 "s03.p":"电压（伏特）相当于水位高度：推动水流的压力。电流（安培）相当于流量：每秒通过的电荷量。功率（瓦特）相当于每秒所做的功，这里是推动水轮：瓦特 = 伏特 × 安培。您家插座的电压是 230 伏。",
 "s03.alt":"水流类比：伏特是水箱的高度，安培是流量，瓦特是推动水轮的功率",
 "s04.t":"kW 与 kWh：功率与能量",
 "s04.k":"逆变器以 kW 计，电池以 kWh 计。",
 "s04.p1":"kW 是水龙头：即功率，表示逆变器能同时带动多少电器。一台 5 kW 逆变器可以同时带动冰箱、电视、照明和一台空调。",
 "s04.p2":"kWh 是水箱：即电池储存的能量。储存 5 kWh，可用约 4 kWh：1 kW 用约 4 小时，或 2 kW 用约 2 小时。STEG 的电费也按 kWh 计算。",
 "s04.p3":"kWp 是屋顶的规模：光伏板在满日照下的功率。在突尼斯市，1 kWp 每天发电约 3 至 5.5 kWh，视季节而定（估算）。",
 "s04.alt":"逆变器像水龙头，以 kW 计；电池像水箱，以 kWh 计",
 "s05.t":"家里的一天",
 "s05.k":"白天电池充电；晚上释放储存的能量。",
 "s05.p":"白天，光伏板为家庭供电并给电池充电。晚上，电池可释放部分电能；夏季，安装商会设定满电储备以应对停电。夜间，其余用电由 STEG 提供。",
 "s05.alt":"四个画面：早上电池充电，中午充满，晚上为家庭供电，夜间由 STEG 接管",
 "s06.t":"STEG 停电",
 "s06.k":"有了电池，您的备用回路持续供电。",
 "s06.p1":"电网断电时，即使阳光充足，光伏板也会停止供电。这是全世界通行的安全规则：逆变器停机，以保护可能正在抢修线路的技术人员。",
 "s06.p2":"有了混合逆变器和电池，逆变器会与电网隔离，立即单独为您选定的回路供电。",
 "s06.alt":"两个画面：没有电池，停电时房子一片漆黑；有了电池，备用回路照常供电",
 "s07.t":"电池能用多久？",
 "s07.k":"把同时运行的电器功率相加。",
 "s07.p":"冰箱、十盏灯、路由器、电视和一台风扇合计约 0.48 kW。5 kWh 电池可供电约 8 小时 15 分，16 kWh 电池约 27 小时。接入的电器越多，水箱放空得越快：空调最耗电。",
 "s07.n":"我们按 81% 计算：电池约 90% 的容量可用，逆变器在转换电流时约损耗 10%。",
 "s07.alt":"冰箱、灯、路由器、电视和风扇合计约 0.48 kW；5 kWh 电池可供电约 8 小时 15 分，16 kWh 电池约 27 小时",
 "s08.t":"插座式电池还是混合逆变器",
 "s08.k":"两种方案，两种用途。",
 "s08.p":"插座式电池接入方便：路由器、冰箱、电视，或一台变频空调，插在它的插座上就能保持运行。混合逆变器连接光伏板、电池、STEG 电网和家里的备用回路；功率更大，还能用太阳能充电。",
 "s08.n":"想了解插座式电池，请留下电话：我们的工程师会给您回电。",
 "s08.alt":"左边是一台从电网充电的插座式电池；右边是连接光伏板和电池、为家庭备用回路供电的混合逆变器",
 "s09.t":"冬季：11 月至 4 月",
 "s09.k":"停电较少：正是为夏季做准备的时候。",
 "s09.p":"从 11 月到 4 月，停电很少。光伏板继续发电，电池保留储备。现在正是做准备的好时机：留下您的电话，STEG 认可后我们立即安排安装，赶在酷暑之前。",
 "s09.f.t":"电费呢？",
 "s09.f.p":"一年到头，降低电费的都是光伏板。电池负责在停电时保持供电，并把光伏板的电储存到没有阳光的时候用。",
 "s09.alt":"冬天，太阳给电池充电，电池保留储备；夏天之前安装正是时候",
 "s10.alt":"电池的两条规则：不受阳光直射，不放卧室",
 "why.eyebrow":"为什么需要电池",
 "why.title":"为什么需要电池，为什么选择我们",
 "why.lead":"六个理由，每个都注明来源；仍在核实的已标出。",
 "why.1.t":"停电发生在晚上",
 "why.1.p":"大突尼斯地区，2026 年 9 月 2 日：晚 8 点至凌晨 1 点停电，正值日落之后。有了电池，晚上的生活照常。",
 "why.2.t":"政策允许",
 "why.2.p":"自 2026 年 7 月技术规范发布起，STEG 允许家庭使用储能电池。设备的 STEG 申请由 SolarMei 自行提交。",
 "why.3.t":"清楚知道哪些设备能继续运行",
 "why.3.p":"5 kWh：冰箱、灯、路由器、电视和风扇，约 8 小时 15 分。16 kWh：再加一台空调，约 9 小时 30 分。",
 "why.4.t":"是服务，不只是一个盒子",
 "why.4.p":"质保和更换时限写在报价单上，在突尼斯有专人对接，可直接联系。",
 "why.5.t":"全球价格仍处低位",
 "why.5.p":"固定式储能电池：2026 年为 89 美元/kWh，一年上涨 23%，此前 2025 年下降 45%。仍是价格最低的品类（彭博新能源财经，2026 年 12 月）。这是全球批发价，不是突尼斯的价格。",
 "why.6.t":"您的屋顶已经装了光伏？",
 "why.6.p":"配上兼容的混合逆变器，您的光伏板在停电时也能发挥作用；由安装商检查接线。突尼斯已有超过 15 万个屋顶安装了光伏（ANME）。",
 "why.src":"来源：AllAfrica（2026/09/02）、La Presse 和 Tunisie Numérique（2026/07/22）、彭博新能源财经（2026 年 12 月）、Webdo / ANME（2026/09/09）。",
 "resa.p":"SolarMei 工程师将在 24 个工作小时内回电。",
 "resa.btn":"请回电给我",
 "rec.eyebrow":"我能得到什么",
 "rec.title":"所有要点，白纸黑字。",
 "rec.lead":"下单之前，报价单上写明的内容。",
 "rec.th":"报价单上写明的内容",
 "rec.1.k":"价格",
 "rec.1.v":"以报价单为准：固定价格，含安装，人人相同，下单前写明。",
 "rec.2.k":"产地",
 "rec.2.v":"品牌、型号和生产国，写在报价单和铭牌上。",
 "rec.3.k":"质保",
 "rec.3.v":"制造商质保（年限和循环次数）写在报价单上；电池按型号规格书最长 10 年。",
 "rec.4.k":"更换时限",
 "rec.4.v":"写在报价单上；由 SolarMei 与制造商处理质保。",
 "rec.5.k":"STEG 申请",
 "rec.5.v":"设备的 STEG 申请由 SolarMei 提交；您家的 STEG 申请由认证安装商提交。",
 "rec.6.k":"光伏板",
 "rec.6.v":"经 ANME 认证，由合作安装商供货并安装；如您需要，可列在同一张报价单上。",
 "rec.7.k":"联系谁",
 "rec.7.v":"先联系您的安装商，再联系 SolarMei：contact@solarmei.com。",
 "rec.8.k":"报废处理",
 "rec.8.v":"电池报废后应交回；回收渠道正在建立中。",
 "buy.eyebrow":"购买流程",
 "buy.title":"五个步骤，明明白白。",
 "buy.1.t":"上门查看",
 "buy.1.p":"安装商查看您的配电箱、屋顶和电器。免费。",
 "buy.2.t":"清晰的报价单",
 "buy.2.p":"设备和安装价格、品牌和生产国、估算供电时长、交付周期。",
 "buy.3.t":"安装",
 "buy.3.p":"通常一天完成；只有接线时才会断电。",
 "buy.4.t":"STEG 申请",
 "buy.4.p":"由您的认证安装商准备并提交，附设备技术资料。",
 "buy.5.t":"后续服务",
 "buy.5.p":"由您的认证安装商负责后续服务；制造商的应用显示您的发电量和电池状态。",
 "pr.eyebrow":"我们的承诺",
 "pr.title":"承诺不多，全部白纸黑字。",
 "pr.1.t":"写在报价单上的质保",
 "pr.1.p":"制造商质保的年限和循环次数，在下单前写在您的报价单上。我们的磷酸铁锂（LFP）电池规格书标明最长 10 年质保。",
 "pr.2.t":"书面更换时限",
 "pr.2.p":"如有部件故障，更换时限写在您的报价单上，由我们与制造商处理质保。",
 "pr.3.t":"认证安装商",
 "pr.3.p":"安装由经 ANME 认证的安装商完成，我们就每款产品对他们进行培训。",
 "pr.4.t":"STEG 申请",
 "pr.4.p":"设备的 STEG 申请由 SolarMei 提交；您家的申请由 SolarMei 准备、安装商提交。",
 "pr.5.t":"后续服务",
 "pr.5.p":"制造商的应用可显示发电量和电池状态；安装时我们会和您一起设置。",
 "pr.6.t":"数字真实可信",
 "pr.6.p":"供电时长、质保、产地：报价单上写的就是您得到的。设备价格人人相同。",
 "pr.pub.t":"我们的五项公开承诺",
 "pr.pub.1":"每个型号的 STEG 申请均获认可",
 "pr.pub.2":"销售之前先培训安装商",
 "pr.pub.3":"建立报废电池回收渠道",
 "pr.pub.4":"经客户同意，向 STEG 提供用电高峰数据",
 "pr.pub.5":"三年内在突尼斯市组装储能柜",
 "faq.eyebrow":"您的问题",
 "faq.title":"简短、直接的回答。",
 "mm.sum":"查看设备技术资料","hero.k1v":"约 420 第纳尔","hero.k1s":"每年少付：月用电 250 kWh 的家庭，3 kWp 加 10 kWh（估算）","hero.k2v":"8 至 54 小时","hero.k2s":"停电备用：冰箱、照明、网络路由器","hero.phalt":"混合逆变器与磷酸铁锂电池","g2.f.k":"1 · 全年电费","g2.f.1t":"普通家庭 · 每月约 250 kWh","g2.f.1a":"冰箱、洗衣机、电视、照明、一台空调","g2.f.1s":"光伏板 3 kWc + 电池 10 kWh","g2.f.1p":"−75 %","g2.f.1v":"每月约 46 → 11 第纳尔","g2.f.1d":"每年少付约 420 第纳尔","g2.f.2t":"大户型 · 每月约 700 kWh","g2.f.2a":"三台空调、泳池、家电","g2.f.2s":"光伏板 6 kWc + 电池 16 kWh","g2.f.2p":"−80 %","g2.f.2v":"每月约 208 → 37 第纳尔","g2.f.2d":"每年少付约 2,050 第纳尔","g2.f.n":"没有光伏板，电池不会降低电费。","g2.c.k":"2 · 停电时，按型号","g2.c.h1":"冰箱、照明、路由器、电视","g2.c.h2":"+ 一台空调","g2.c.r1":"基础 5 · Signature 5","g2.c.r2":"Signature 10 kWh","g2.c.r3":"舒适 16 kWh","g2.c.r4":"自主 32 kWh","g2.c.v1a":"约 8 小时","g2.c.v1b":"约 3 小时","g2.c.v2a":"约 17 小时","g2.c.v2b":"约 6 小时","g2.c.v3a":"约 27 小时","g2.c.v3b":"约 9 小时 30 分","g2.c.v4a":"约 54 小时","g2.c.v4b":"约 19 小时","g2.c.n":"电池充满。只有选定的线路保持供电。","g2.src":"估算，全年平均。电费：STEG 居民分档电价（每 kWh 176 至 414 米利姆，steg.com.tn），不含税费，不出售余电，每 kWc 每年发电约 1,600 kWh。停电：无日照；高温时按少 20% 计。您的情况按您的账单计算。","ch.1t":"电网正常","ch.1p":"光伏板为住宅供电并给电池充电，电网补足其余部分。","ch.2t":"电网停电","ch.2p":"逆变器自动切换到电池，并与电网断开。","ch.3t":"基本用电继续","ch.3p":"选定的线路保持供电：冰箱、照明、路由器、电视。空调取决于电池容量。","lx.t":"常用词","lx.kw":"可同时运行的电器：逆变器功率。","lx.kwh":"电池的储量。","lx.kwc":"光伏板在充足日照下的功率。","lx.sect":"备用线路","lx.sec":"停电时保留供电的插座，与安装商一起选定。","th.nuit":"沙色","th.clair":"浅色","th.bd":"漫画","qk.u.sig5":"一个机柜，基本用电","qk.u.sig10":"一个机柜，含空调","qk.u.au32":"别墅，超长停电","wp.sig5":"Signature 5 kWh · 一体机柜","wp.sig10":"Signature 10 kWh · 一体机柜，空调约 6 小时","wp.au32":"自主 32 kWh · 超过一天的停电","fig.gain":"每月电费估算。普通家庭，每月 250 kWh，3 kWc 加 10 kWh：之前 46 第纳尔，之后 11，减少 75 %。大户型住宅，每月 700 kWh，6 kWc 加 16 kWh：之前 208，之后 37，减少 80 %。没有光伏板，电池不会降低电费。","fig.archi":"白天：光伏板为住宅供电并给电池充电。傍晚：电池接力。停电：电网中断，电池维持基本用电。","th.lbl":"显示：","fd.q1":"停电期间","fd.q1a":"基本用电","fd.q1b":"基本用电 + 一台空调","fd.q2":"停电通常持续","fd.q2a":"几个小时","fd.q2b":"一整夜","fd.q2c":"一天以上","fd.q3":"形式","fd.q3a":"一体机柜","fd.q3b":"壁挂设备","fd.q3c":"都可以","fd.r":"推荐：","fd.near":"最接近：","fd.h":"备用 {h}，估算","fd.go":"获取报价","fd.see":"查看","th.min":"简约","faq.qbox":"停电时网络路由器（box）还能用吗？","faq.abox":"可以：路由器接在备用电路上，和冰箱、照明一样。只要运营商网络正常，就能上网；如果整个街区长时间停电，运营商的街边设备可能会停止工作。","pv.prod":"发电","pv.stock":"储存","pv.use":"使用","wa.short":"WhatsApp","wp.free":"直接留言",
 "hero.k3v":"可扩展","hero.k3s":"白天为电动汽车充电、水泵、热水器：经评估",
 "g2.srcS":"查看假设","fold.steps":"查看五个步骤","fold.faq":"查看问题与术语",
 "faq.q1":"全屋都能供电吗？",
 "faq.a1":"与您一起选定的备用回路保持供电：冰箱、照明、路由器……在报价单中确定。",
 "faq.q2":"空调能整夜运行吗？",
 "faq.a2":"在冰箱、灯、路由器、电视和风扇之外再加一台变频空调：电池充满时，5 kWh 约 3 小时，10 kWh 约 6 小时，16 kWh 约 9 小时 30 分，32 kWh 约 19 小时。我们和您一起计算。",
 "faq.q3":"什么时候可以安装？",
 "faq.a3":"安装在设备和您家的申请获得 STEG 认可之后进行，始终由认证安装商完成。留下您的电话：SolarMei 会回电，并告知适合您情况的时间安排。",
 "faq.q4":"这合法吗？",
 "faq.a4":"每台并网逆变器在安装前都必须获得 STEG 认可。我们设备的申请正在办理中。您家的申请由认证安装商提交。获得认可之前，您无需付款。",
 "faq.q5":"质保呢？",
 "faq.a5":"制造商质保的年限和循环次数，在下单前写在您的报价单上。SolarMei 是您的对接方。",
 "faq.q6":"价格如何？",
 "faq.a6":"以报价单为准：沟通后，SolarMei 在您下单前发给您固定价格，含税含安装，人人相同。在 STEG 认可并签署报价单之前无需付款。如需分期付款，我们会建议您咨询您的银行、小额信贷机构或伊斯兰金融机构。",
 "faq.q7":"我已经有光伏板了，怎么办？",
 "faq.a7":"混合逆变器替换您现有的逆变器；安装商检查您的光伏板，并提交 STEG 变更申请。",
 "faq.q8":"电池能降低电费吗？",
 "faq.a8":"降低电费的是光伏板。电池让您在停电时多几个小时的电。",
 "faq.q9":"产品来自哪里？",
 "faq.a9":"来自专业制造商。生产国写在每张报价单和铭牌上。",
 "faq.q10":"电池能承受夏季高温吗？",
 "faq.a10":"放在室内阴凉处即可运行，但高温会使其降额：开空调时，备用时间约减少 20%。每款产品我们都会注明降额运行的温度。",
 "faq.q11":"有危险吗？",
 "faq.a11":"电池为磷酸铁锂（LFP），是常见锂电池中热稳定性最好的。电池安装在室内，远离卧室。",
 "faq.q12":"有噪音吗？",
 "faq.a12":"很小：部分逆变器有一个安静的风扇。",
 "faq.q13":"需要哪些维护？",
 "faq.a13":"很少：偶尔查看应用，清除光伏板上的灰尘。",
 "ru.eyebrow":"黄金法则",
 "ru.title":"六条简单规则，让电池更耐用。",
 "ru.1.t":"放在阴凉处",
 "ru.1.p":"电池在 15 至 25 °C 之间工作最佳：绝不暴晒。",
 "ru.2.t":"绝不放卧室",
 "ru.2.p":"放在设备间或通风的车库；绝不放在走廊或疏散通道上。",
 "ru.3.t":"由专业人员安装",
 "ru.3.p":"经 ANME 认证的安装商，配备合适的保护装置。",
 "ru.4.t":"旁边装烟雾探测器",
 "ru.4.p":"大容量电池应放在防火房间内。",
 "ru.5.t":"不要拆开",
 "ru.5.p":"内部没有用户可维修的部件：请联系售后服务。",
 "ru.6.t":"寿命结束后交回",
 "ru.6.p":"寿命结束后应交回；回收渠道正在建立中。",
 "pro.eyebrow":"合作安装商",
 "pro.title":"安装商：携手合作。",
 "pro.lead":"您是认证安装商？请联系我们。我们供应设备及其技术资料；您负责安装、客户后续服务并提交 STEG 申请。",
 "pro.1.t":"只卖 STEG 认可的产品",
 "pro.1.p":"我们只销售 STEG 认可的型号；每次交付都在认可之后。",
 "pro.2.t":"设备经过检验",
 "pro.2.p":"每套设备交付前都经过检验；销量允许后即在突尼斯市备货。",
 "pro.4.t":"STEG 申请材料已备好",
 "pro.4.p":"规格书、认证证书、标准单线图：您收到的是一份可直接补充完成的申请材料。",
 "pro.5.t":"培训",
 "pro.5.p":"半天：产品介绍、备用输出接线、电池储备设置和调试。",
 "pro.6.t":"销售工具",
 "pro.6.p":"一页简明的客户说明和一个供电时长计算器，可当着客户的面为每种情况算出具体数字。",
 "pro.do.t":"我们做什么",
 "pro.do.1":"进口并检验设备",
 "pro.do.2":"提供制造商技术资料",
 "pro.do.3":"为您的项目交付设备",
 "pro.do.4":"解答您的技术问题",
 "pro.dont.t":"我们不做什么",
 "pro.dont.1":"上门安装",
 "pro.dont.2":"销售未获 STEG 认可的逆变器",
 "pro.dont.3":"在安装业务上与合作安装商竞争",
 "pro.join.t":"首批招募十家安装商。",
 "pro.join.p":"条件：贵公司在 ANME 合格安装商名单上。STEG 认可前无需付款。",
 "pro.btn":"联系我们",
 "ab.eyebrow":"关于我们",
 "ab.title":"SolarMei 在突尼斯提供家用太阳能储能电池。",
 "ab.v1.t":"家庭",
 "ab.v1.p":"冰箱制冷、照明、用水、孩子上网：限电期间，备用回路照常供电。",
 "ab.v2.t":"医疗",
 "ab.v2.p":"药房、诊所、实验室保持冷链和设备运转。",
 "ab.v3.t":"工作",
 "ab.v3.p":"商店、面包房、办公室继续为顾客服务。",
 "ab.m.eyebrow":"我们的使命",
 "ab.m.q":"以工程师的标准设计并提供太阳能备用电源方案：合适的设备、合理的选型、获得 STEG 认可，并由认证安装商安装。我们在需要的地方优化每一个环节，从制造商到您的配电箱。",
 "ab.w1.t":"产品",
 "ab.w1.p":"来自知名制造商的电池和逆变器，由我们的工程师逐个型号挑选和核查，并有证书为据。",
 "ab.w2.t":"方案设计",
 "ab.w2.p":"如有需要，我们的工程师为您进行选型：需要备用的电器、备用时长、现有光伏板。",
 "ab.w3.t":"STEG 申请",
 "ab.w3.p":"SolarMei 提交设备的 STEG 申请，并与您的认证安装商一起准备您家的申请。绝不违规安装。",
 "ab.w4.t":"联系方便",
 "ab.w4.p":"工作日 24 小时内回电，可用 WhatsApp，在突尼斯有唯一对接人。质保和更换时限写在报价单上。",
 "ab.who1.t":"两家公司",
 "ab.who1.p":"SolarMei 是一家总部位于 Aïn Zaghouan（突尼斯市）的突尼斯一人有限责任公司（SUARL），负责销售和质保。巴黎的 Anchor Consulting 负责向制造商选品、采购和检验。",
 "ab.who2.t":"团队",
 "ab.who2.p":"Oussema，创始人，工程师，从事能源行业八年。Fatma，工程师，常驻突尼斯市。",
 "ab.who3.t":"地区",
 "ab.who3.p":"先从大突尼斯地区开始，与经认证的合作安装商一起。未来：马格里布和地中海地区。",
 "cta.eyebrow":"联系我们",
 "cta.title":"留下您的电话，SolarMei 会回电给您。",
 "cta.p1":"24 个工作小时内回电，可用法语、突尼斯阿拉伯语或英语。签署报价前无需付款。",
 "cta.p2":"SolarMei 直接给您回电；必要时由我们的工程师进行方案设计，并由您所在地区经 ANME 认证的安装商安装设备。",
 "cta.who":"SolarMei SUARL 是总部位于 Aïn Zaghouan（突尼斯市）的突尼斯公司，以第纳尔销售。产品由 Anchor Consulting（巴黎）选品、采购和检验。",
 "f.nom":"名字",
 "f.tel":"电话 / WhatsApp","f.telErr":"请输入至少 8 位数字的号码。","pm.close":"关闭",
 "f.cc":"国家区号",
 "f.gouv":"省份",
 "f.gouvPh":"请选择…",
 "f.gouvOut":"突尼斯以外",
 "f.kit":"已选方案：",
 "f.kitX":"移除方案","f.dem":"您的需求","f.dBuy":"购买报价","f.dResa":"免付款预订","f.resaNote":"无需付款，不构成承诺：购买前，我们会在报价单中确认价格和交期。","f.kitWa":"更快：通过 WhatsApp 发送此需求","f.refL":"编号","f.refOk":"您的编号：{r}。请保留，以便通过 WhatsApp 或电话与我们跟进您的需求。",
 "f.lieu":"场所类型",
 "l.maison":"住宅",
 "l.appart":"公寓",
 "l.commerce":"商店或办公室",
 "l.pro":"我是安装商",
 "f.app":"停电时需要保持供电的电器",
 "a.frigo":"冰箱",
 "a.lum":"照明和路由器",
 "a.tele":"电视",
 "a.ventil":"风扇",
 "a.clim":"空调",
 "a.pompe":"水泵",
 "f.pv":"是否已安装太阳能光伏板？",
 "pv.oui":"是",
 "pv.non":"否",
 "pv.nsp":"不确定",
 "f.rappel":"回电语言",
 "r.fr":"法语",
 "r.darija":"突尼斯阿拉伯语",
 "r.en":"英语",
 "f.consent":"我同意 SolarMei 仅为就我的咨询回电而使用这些信息。这些信息绝不出售，仅在我同意时才转交合作安装商；我可以发邮件至 contact@solarmei.com 要求删除（突尼斯 2004 年第 63 号组织法）。",
 "f.send":"请回电给我",
 "f.sending":"发送中…",
 "wa.btn":"WhatsApp SolarMei",
 "wa.msg":"您好 SolarMei，我想了解你们的方案，请回电给我。",
 "f.ok":"谢谢，您的请求已发送。",
 "f.mailto":"您的邮件应用已打开，请求已填好：请点击发送。或者直接发邮件至 contact@solarmei.com。",
 "f.err":"发送失败。请发邮件至 contact@solarmei.com。",
 "ft.tag":"突尼斯家用太阳能储能电池。",
 "ft.h1":"了解",
 "ft.h2":"SolarMei",
 "ft.h3":"联系",
 "ft.legal":"© 2026 SolarMei SUARL · 突尼斯公司，Aïn Zaghouan，突尼斯市",
 "ft.mentions":"一般条款",
 "ft.privacy":"隐私",
 "ft.note":"价格以报价单为准，人人相同。供电时长：估算值，电池充满且无日照；您的安装商会计算您的具体情况。",
 "nav.partners":"合作伙伴",
 "pt.eyebrow":"合作伙伴",
 "pt.title":"与 SolarMei 合作",
 "pt.lead":"SolarMei 为突尼斯家庭提供家用储能电池和混合逆变器，由经 ANME 认证的安装商安装，设备逐一申请 STEG 认可。我们正在与三类合作伙伴洽谈。",
 "pt.1.t":"投资方",
 "pt.1.p":"影响力投资者、开发银行和气候基金：欢迎索取计划和数据。",
 "pt.2.t":"制造商",
 "pt.2.p":"愿意为突尼斯市场提供书面质保（以年数和循环次数计），并为每个型号申请 STEG 认可的混合逆变器和磷酸铁锂电池制造商。",
 "pt.3.t":"突尼斯企业",
 "pt.3.p":"低压供电、在停电时损失销售或库存的商店、办公室、诊所和作坊：我们与您一起设计系统。",
 "pt.write":"联系我们：",
 "pt.or":"，或在下方留下电话，我们会回电。",
 "pt.btn":"请回电给我"}};

const GOUVS = [['Ariana','أريانة'],['Béja','باجة'],['Ben Arous','بن عروس'],['Bizerte','بنزرت'],['Gabès','قابس'],['Gafsa','قفصة'],['Jendouba','جندوبة'],['Kairouan','القيروان'],['Kasserine','القصرين'],['Kébili','قبلي'],['Le Kef','الكاف'],['Mahdia','المهدية'],['La Manouba','منوبة'],['Médenine','مدنين'],['Monastir','المنستير'],['Nabeul','نابل'],['Sfax','صفاقس'],['Sidi Bouzid','سيدي بوزيد'],['Siliana','سليانة'],['Sousse','سوسة'],['Tataouine','تطاوين'],['Tozeur','توزر'],['Tunis','تونس'],['Zaghouan','زغوان']];

/* Indicatifs téléphoniques (ISO → indicatif). Pays absents de la liste : Tunisie par défaut. */
const DIALS = {TN:'216',DZ:'213',MA:'212',LY:'218',EG:'20',MR:'222',FR:'33',IT:'39',DE:'49',BE:'32',CH:'41',LU:'352',NL:'31',ES:'34',PT:'351',GB:'44',IE:'353',AT:'43',SE:'46',NO:'47',DK:'45',FI:'358',PL:'48',CZ:'420',GR:'30',MT:'356',TR:'90',CA:'1',US:'1',SA:'966',AE:'971',QA:'974',KW:'965',BH:'973',OM:'968',JO:'962',LB:'961',IQ:'964',SY:'963',PS:'970',SN:'221',CI:'225',ML:'223',BF:'226',NE:'227',CM:'237',GA:'241',CG:'242',CD:'243',TD:'235',GN:'224',BJ:'229',TG:'228',MG:'261',NG:'234',GH:'233',KE:'254',ZA:'27',CN:'86',JP:'81',KR:'82',IN:'91',PK:'92',ID:'62',MY:'60',RU:'7',UA:'380',RO:'40',BR:'55',AU:'61'};
let SM_CC = 'TN';
let smCcTouched = false;

let lang = 'fr';
function T(k){
  const d = I18N[lang]; let v = (d[k] !== undefined) ? d[k] : I18N.fr[k];
  /* typographie française : espace insécable avant : ; ? ! */
  if(lang === 'fr' && typeof v === 'string') v = v.replace(/ ([:;?!»])/g, '\u00A0$1').replace(/« /g, '«\u00A0');
  /* un nombre et son unité ne se séparent pas en fin de ligne */
  if(typeof v === 'string') v = v.replace(/(\d) (kWh|kWc|kWp|kW|GWh|MWh|MW|GW|kVA|W|%|h|DT|TND|BTU|A)(?![A-Za-z])/g, '$1\u00A0$2');
  return v;
}

function smFlag(iso){ return iso; }
function smCountryName(iso){
  try{ return new Intl.DisplayNames([lang === 'ar' ? 'ar' : lang], {type: 'region'}).of(iso) || iso; }catch(e){ return iso; }
}
function smShowCc(sel){
  const box = sel.closest('.tel-cc'); const iso = sel.value || 'TN';
  box.querySelector('.flag').textContent = smFlag(iso);
  box.querySelector('.dial').textContent = '+' + DIALS[iso];
}
function smFillCc(){
  const list = Object.keys(DIALS).map(iso => [iso, smCountryName(iso)]).sort((a, b) => a[1].localeCompare(b[1], lang));
  document.querySelectorAll('select.sel-cc').forEach(sel => {
    const cur = sel.value || SM_CC;
    sel.innerHTML = '';
    list.forEach(([iso, name]) => sel.add(new Option(smFlag(iso) + ' ' + name + ' (+' + DIALS[iso] + ')', iso)));
    sel.value = DIALS[cur] ? cur : 'TN';
    sel.setAttribute('aria-label', T('f.cc'));
    if(!sel.dataset.bound){ sel.dataset.bound = '1'; sel.addEventListener('change', () => { smCcTouched = true; smShowCc(sel); }); }
    smShowCc(sel);
  });
}
/* Pays de connexion : Cloudflare (hébergeur du site) donne le pays de l'adresse IP via /cdn-cgi/trace, sans service tiers. */
/* Langue selon le pays du visiteur (adresse IP lue par Cloudflare) : langue de départ et ordre des boutons.
 * Tunisie et Maghreb : FR, AR, EN · France, Belgique, Suisse : FR, AR, EN · Afrique francophone : FR, EN, AR
 * Golfe et Machrek : AR, EN, FR · Chine : 中文, EN, FR · ailleurs : EN, FR, AR. Le choix du visiteur (bouton ou ?lang=) prime. */
const SM_LANGS = ['fr','en','ar','zh'];
function smLangOrder(cc){
  const has = l => l.includes(cc);
  let o;
  if(has(['TN','DZ','MA','LY','MR','FR','BE','CH','LU','MC'])) o = ['fr','ar','en'];
  else if(has(['SN','CI','ML','BF','NE','CM','GA','CG','CD','TD','GN','BJ','TG','MG','HT','DJ','KM','RW','BI','CF'])) o = ['fr','en','ar'];
  else if(has(['SA','AE','QA','KW','BH','OM','JO','LB','EG','IQ','SY','PS','YE','SD'])) o = ['ar','en','fr'];
  else if(has(['CN','HK','MO','TW'])) o = ['zh','en','fr'];
  else o = ['en','fr','ar'];
  return o.concat(SM_LANGS.filter(l => !o.includes(l)));
}
function smLangChoisie(){
  const q = new URLSearchParams(location.search).get('lang');
  if(q && SM_LANGS.includes(q)){ try{ localStorage.setItem('smLang', q); }catch(e){} return q; }
  try{ const v = localStorage.getItem('smLang'); if(v && SM_LANGS.includes(v)) return v; }catch(e){}
  return null;
}
function smOrdonnerLangues(order){
  document.querySelectorAll('.lang').forEach(box => order.forEach(l => { const b = box.querySelector('button[data-lang="' + l + '"]'); if(b) box.appendChild(b); }));
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { try{ localStorage.setItem('smLang', b.dataset.lang); }catch(e){}
  const u = new URL(location.href); if(u.searchParams.has('lang')){ u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u.pathname + u.search + u.hash); } }));

async function smDetectCc(){
  let loc = '';
  try{
    const r = await fetch('/cdn-cgi/trace', {cache: 'no-store'});
    if(r.ok){ const m = (await r.text()).match(/^loc=([A-Z]{2})$/m); if(m){ loc = m[1]; if(DIALS[loc]) SM_CC = loc; } }
  }catch(e){}
  /* Actualités tunisiennes de l'accueil : affichées seulement aux visiteurs en Tunisie. */
  if(loc) document.documentElement.dataset.cc = loc;
  const order = smLangOrder(loc || 'TN');
  smOrdonnerLangues(order);
  if(!smLangChoisie() && lang !== order[0]) applyLang(order[0]);
  if(!smCcTouched) document.querySelectorAll('select.sel-cc').forEach(sel => { sel.value = SM_CC; smShowCc(sel); });
}
/* Numéro complet envoyé : « +indicatif numéro » (le 0 de tête est retiré). Un numéro tapé avec + ou 00 est gardé tel quel. */
function smTel(form){
  const raw = (form.tel.value || '').trim();
  if(/^(\+|00)/.test(raw)) return raw.replace(/^00/, '+');
  const iso = form.cc ? form.cc.value : 'TN';
  return '+' + DIALS[iso] + ' ' + raw.replace(/^0+/, '') + ' (' + iso + ')';
}

function smFillGouvs(){
  document.querySelectorAll('select.sel-gouv').forEach(sel => {
    const cur = sel.value;
    sel.innerHTML = '';
    const ph = new Option(T('f.gouvPh'), ''); ph.disabled = true; sel.add(ph);
    GOUVS.forEach(([fr, ar]) => sel.add(new Option(lang === 'ar' ? ar : fr, fr)));
    sel.add(new Option(T('f.gouvOut'), 'Hors Tunisie'));
    sel.value = cur || '';
  });
}

/* Schémas : le SVG est inséré dans la page (il prend la police du site) ; ses textes ont data-en / data-ar. */
function smSchemaLang(svg){
  if(!svg.dataset.ariaFr) svg.dataset.ariaFr = svg.getAttribute('aria-label') || '';
  svg.setAttribute('aria-label', lang === 'fr' ? svg.dataset.ariaFr : (svg.getAttribute('data-aria-' + lang) || svg.dataset.ariaFr));
  svg.querySelectorAll('text').forEach(t => {
    if(t.dataset.fr === undefined){ t.dataset.fr = t.textContent; t.dataset.anchor = t.getAttribute('text-anchor') || 'start'; t.dataset.x = t.getAttribute('x'); }
    const v = lang === 'fr' ? t.dataset.fr : (t.getAttribute('data-' + lang) || t.dataset.fr);
    t.textContent = v;
    const rtl = lang === 'ar' && /[؀-ۿ]/.test(v);
    t.setAttribute('direction', rtl ? 'rtl' : 'ltr');
    t.setAttribute('text-anchor', rtl && t.dataset.anchor === 'start' ? 'end' : t.dataset.anchor);
    /* Étiquettes cuivre (MATIN, SANS BATTERIE…) : le cadre s'ajuste à la longueur du texte. */
    const r = t.previousElementSibling;
    if(r && r.tagName === 'rect' && /C2410C/i.test(r.getAttribute('fill') || '') && t.dataset.anchor === 'start'){
      if(!r.dataset.w){ r.dataset.w = r.getAttribute('width'); r.dataset.pad = (parseFloat(t.dataset.x) - parseFloat(r.getAttribute('x'))); }
      let len = 0; try{ len = t.getComputedTextLength(); }catch(e){}
      if(len > 0){
        const pad = parseFloat(r.dataset.pad), w = Math.max(parseFloat(r.dataset.w), len + 2 * pad);
        r.setAttribute('width', w.toFixed(1));
        t.setAttribute('x', (parseFloat(r.getAttribute('x')) + w / 2).toFixed(1)); t.setAttribute('text-anchor', 'middle');
      }
    }
  });
}
/* Schémas gain et architecture : une version par langue, une version téléphone. */
function smFigLang(){
  const suf = lang === 'fr' ? '' : '-' + lang;
  const tel = matchMedia('(max-width:700px)').matches;
  document.querySelectorAll('figure[data-fig]').forEach(async f => {
    const b = 'images/schemas/' + f.dataset.fig;
    const so = f.querySelector('source'), im = f.querySelector('img');
    if(so) so.srcset = b + '-tel' + suf + '.svg?v=3';
    if(im) im.src = b + suf + '.svg?v=3';
    const url = b + (tel ? '-tel' : '') + suf + '.svg?v=3';
    if(f.dataset.cur === url) return;
    f.dataset.cur = url;
    try{
      const txt = await fetch(url).then(r => r.ok ? r.text() : Promise.reject(r.status));
      if(f.dataset.cur !== url) return;
      let box = f.querySelector('.fig-svg');
      if(!box){ box = document.createElement('div'); box.className = 'fig-svg'; f.appendChild(box); }
      box.innerHTML = txt.replace(/<\?xml[^>]*>/, '');
      const sv = box.querySelector('svg');
      if(sv){ sv.setAttribute('role', 'img'); sv.setAttribute('aria-label', im ? im.alt : ''); sv.removeAttribute('width'); sv.removeAttribute('height'); }
      f.classList.add('is-inline');
    }catch(e){ f.classList.remove('is-inline'); }
  });
}
matchMedia('(max-width:700px)').addEventListener('change', () => smFigLang());
function smSchemasLang(){ document.querySelectorAll('.schema svg').forEach(smSchemaLang); }
async function smLoadSchemas(){
  const figs = [...document.querySelectorAll('figure[data-schema]')];
  const cache = {};
  await Promise.all(figs.map(async fig => {
    const url = fig.dataset.schema;
    try{
      if(!cache[url]) cache[url] = fetch(url + '?v=20261207e').then(r => r.ok ? r.text() : Promise.reject(r.status));
      const txt = await cache[url];
      const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
      const svg = doc.documentElement;
      if(svg.nodeName !== 'svg') return;
      if(figs.filter(f => f.dataset.schema === url).indexOf(fig) > 0){
        /* même schéma deux fois dans la page : id distincts */
        svg.querySelectorAll('[id]').forEach(el => { const o = el.id; el.id = o + '-b'; svg.querySelectorAll('*').forEach(n => { for(const a of n.attributes){ if(a.value.includes('#' + o + ')')) n.setAttribute(a.name, a.value.split('#' + o + ')').join('#' + o + '-b)')); } }); });
      }
      fig.replaceChildren(document.importNode(svg, true));
    }catch(e){ /* on garde l'image de secours */ }
  }));
  smSchemasLang();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(smSchemasLang);
}

/* Les unités gardent leur casse dans les titres en capitales (kW, et non KW). */
function smUnitCase(root){
  var re = /\b(kWh|kWc|kWp|kW|MWh|MW|GWh|GW|kVA)\b/g;
  (root || document).querySelectorAll('h1,h2,h3,h4,.eyebrow,.tag,.pcard-badge,.pf-k,.mat-type,.wp-g').forEach(function(el){
    if(getComputedStyle(el).textTransform !== 'uppercase' || !/kW|MW|GW|kVA/.test(el.textContent)) return;
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], x; while((x = w.nextNode())) if(!x.parentNode.classList.contains('sm-unit')) nodes.push(x);
    nodes.forEach(function(n){
      if(!re.test(n.nodeValue)) return; re.lastIndex = 0;
      var f = document.createDocumentFragment(), t = n.nodeValue, last = 0, m;
      while((m = re.exec(t))){ f.appendChild(document.createTextNode(t.slice(last, m.index))); var s = document.createElement('span'); s.className = 'sm-unit'; s.textContent = m[1]; f.appendChild(s); last = m.index + m[1].length; }
      f.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(f, n);
    });
  });
}
function applyLang(l){
  lang = I18N[l] ? l : 'fr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = T(el.getAttribute('data-i18n')); if(v !== undefined) el.textContent = v; });
  smUnitCase();
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = T(el.getAttribute('data-i18n-alt')); if(v !== undefined) el.alt = v; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = T(el.getAttribute('data-i18n-aria')); if(v !== undefined) el.setAttribute('aria-label', v); });
  const bdl = document.getElementById('bdLink'); if(bdl) bdl.href = 'bd.html?lang=' + lang;
  const col = document.getElementById('coLink'); if(col) col.href = 'cours.html?lang=' + lang;
  document.querySelectorAll('#acLink,.ac-page').forEach(a => a.href = 'actualites.html?lang=' + lang);
  document.title = T('meta.title'); const md = document.querySelector('meta[name="description"]'); if(md) md.content = T('meta.desc');
  smRappelDefaut(); smWaLinks();
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  document.documentElement.lang = lang === 'ar' ? 'ar-TN' : lang === 'zh' ? 'zh-CN' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  smFillGouvs(); smFillCc(); smSchemasLang(); smFigLang();
  document.querySelectorAll('.form-ok').forEach(el => { el.textContent = ''; el.className = el.className.replace(/\s?is-(ok|err|info)/g, ''); });
  document.dispatchEvent(new CustomEvent('smlang', {detail: lang}));
}

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
document.getElementById('burger').addEventListener('click', e => { const o = document.getElementById('navlinks').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
document.querySelectorAll('#navlinks a').forEach(a => a.addEventListener('click', () => { document.getElementById('navlinks').classList.remove('open'); document.getElementById('burger').setAttribute('aria-expanded', 'false'); }));
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: 0, rootMargin: '0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* WhatsApp SolarMei : lien wa.me avec un message prérempli dans la langue du site. */
const SM_WA = '21655001879';
function smWaLinks(){
  const href = 'https://wa.me/' + SM_WA + '?text=' + encodeURIComponent(T('wa.msg') || '');
  document.querySelectorAll('a.wa').forEach(a => { a.href = href; });
  smWaList();
}

/* WhatsApp : avant d'ouvrir l'application, le visiteur choisit la solution qui l'intéresse ; le message part prêt. */
const SM_WP = [
  {k:'wp.unsure', m:'wpm.unsure'},
  {g:'wp.g1'}, {k:'wp.sm5', x:'sm5'}, {k:'wp.sig5', x:'sig5'}, {k:'wp.sig10', x:'sig10'}, {k:'wp.sm16', x:'sm16'}, {k:'wp.au32', x:'au32'},
  {g:'wp.g2'}, {k:'wp.pro', m:'wpm.pro'}, {k:'wp.other', m:'wpm.other'}, {k:'wp.free', m:'wa.msg', c:'wp-free'}
];
function smWaMsg(o){
  if(o.m) return T(o.m);
  const p = (typeof PRODUITS !== 'undefined') && PRODUITS.find(q => q.id === o.x);
  const nom = p ? p.name[lang].replace(/[\u2066\u2069]/g, '') : o.x;
  return T('wpm.sol').replace('{x}', nom);
}
function smWaList(){
  const box = document.getElementById('wpList'); if(!box) return;
  box.innerHTML = SM_WP.map(o => o.g ? '<p class="wp-g">' + T(o.g) + '</p>' :
    '<a class="wp-opt' + (o.c ? ' ' + o.c : '') + '" target="_blank" rel="noopener" data-wp="' + (o.x || o.m) + '" href="https://wa.me/' + SM_WA + '?text=' + encodeURIComponent(smWaMsg(o)) + '">' + T(o.k) + '</a>').join('');
  box.querySelectorAll('.wp-opt').forEach(a => a.addEventListener('click', () => {
    if(window.smTrack) smTrack('whatsapp_choice', {choice: a.dataset.wp});
    setTimeout(smWaClose, 300);
  }));
}
let smWaPrev = null;
function smWaOpen(){
  const m = document.getElementById('waPick'); if(!m) return false;
  smWaList(); smWaPrev = document.activeElement;
  m.classList.add('open'); document.documentElement.classList.add('sm-lock');
  m.querySelector('.wp-box').focus();
  return true;
}
function smWaClose(){
  const m = document.getElementById('waPick'); if(!m || !m.classList.contains('open')) return;
  m.classList.remove('open'); document.documentElement.classList.remove('sm-lock');
  if(smWaPrev && smWaPrev.focus) smWaPrev.focus({preventScroll: true});
}
document.addEventListener('click', e => {
  const a = e.target.closest('a.wa');
  if(a && smWaOpen()) e.preventDefault();
});
document.addEventListener('keydown', e => { if(e.key === 'Escape') smWaClose(); });

/* Préselectionne le type de lieu (ex. « Je suis installateur » depuis la section Installateurs) */
function smPreselect(v){ const s = document.getElementById('d-lieu'); if(s) s.value = v; }

/* Langue du rappel : suit la langue du site tant que le visiteur ne l'a pas choisie. */
let smRappelTouched = false;
function smRappelDefaut(){
  if(smRappelTouched) return;
  const v = lang === 'ar' ? 'darija' : lang === 'zh' ? 'en' : lang;
  const r = document.querySelector('#devis input[name="rappel"][value="' + v + '"]');
  if(r) r.checked = true;
}

function smStatus(form, kind, text){
  const box = form.querySelector('.form-ok');
  box.className = box.className.replace(/\s?is-(ok|err|info)/g, '') + ' is-' + kind;
  box.textContent = text;
}

/* Envoie une demande : Web3Forms si la clé est renseignée, sinon messagerie du visiteur (mailto). */
/* Référence de demande : la même sur le formulaire, le message WhatsApp et le mail reçu, pour suivre la commande. */
let SM_REF = '';
function smRef(){
  if(!SM_REF){
    const d = new Date(), p2 = v => String(v).padStart(2, '0');
    SM_REF = 'SM-' + String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + Array.from({length: 4}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
  }
  return SM_REF;
}
async function smEnvoyer(form, sujet, champs){
  if(form.botcheck && form.botcheck.checked) return;
  const corps = Object.entries(champs).map(([k, v]) => k + ' : ' + (v || '-')).join('\n');
  if(!WEB3FORMS_KEY){
    smStatus(form, 'info', T('f.mailto'));
    window.location.href = 'mailto:' + SM_EMAIL + '?subject=' + encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = T('f.sending');
  try{
    const data = Object.assign({access_key: WEB3FORMS_KEY, subject: sujet, from_name: 'Site SolarMei', botcheck: false}, champs);
    const r = await fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}, body: JSON.stringify(data)});
    const j = await r.json().catch(() => ({}));
    if(!r.ok || j.success === false) throw new Error(j.message || r.status);
    const ref = champs['Référence'];
    smStatus(form, 'ok', T('f.ok') + (ref ? ' ' + T('f.refOk').replace('{r}', ref.replace(/-/g, '\u2011')) : ''));
    if(window.smTrack) smTrack('demande_envoyee', {ref: ref || '', type: champs['Type de demande'] || '', kit: champs['Kit choisi'] || ''});
    SM_REF = '';
    const cc = form.cc ? form.cc.value : null;
    form.reset(); form.gouv.value = ''; smFillGouvs(); smRappelTouched = false; smRappelDefaut();
    if(cc){ form.cc.value = cc; smShowCc(form.cc); }
    if(typeof smClearKit === 'function') smClearKit();
  }catch(err){
    smStatus(form, 'err', T('f.err'));
  }finally{
    btn.disabled = false; btn.textContent = label;
  }
}

function smDevis(e){
  e.preventDefault();
  const f = e.target;
  /* au moins 8 chiffres dans le numéro */
  if((f.tel.value.match(/[0-9]/g) || []).length < 8){
    f.tel.setCustomValidity(T('f.telErr')); f.tel.reportValidity();
    f.tel.addEventListener('input', () => f.tel.setCustomValidity(''), {once: true});
    return;
  }
  const fr = k => I18N.fr[k] || k;
  const coches = [...f.querySelectorAll('input[name="app"]:checked')].map(c => fr('a.' + c.value)).join(', ');
  const val = n => { const r = f.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
  const resa = f.kit.value && val('demande') === 'resa';
  const ref = smRef();
  smEnvoyer(f, ref + ' · ' + (f.kit.value ? (resa ? 'Réservation sans paiement' : 'Demande de devis') : 'Demande de rappel') + ' — ' + f.nom.value + (f.kit.value ? ' — ' + f.kit.value : ''), {
    'Référence': ref,
    'Type de demande': f.kit.value ? (resa ? 'Réservation sans paiement' : "Devis d'achat") : 'Rappel',
    'Prénom': f.nom.value, 'Téléphone / WhatsApp': smTel(f), 'Gouvernorat': f.gouv.value,
    'Lieu': fr('l.' + f.lieu.value), 'Appareils à garder': coches,
    'Panneaux déjà posés': fr('pv.' + val('pv')), 'Langue du rappel': fr('r.' + val('rappel')),
    'Voisins intéressés': f.voisins.checked ? 'oui' : 'non', 'Kit choisi': f.kit.value, 'Consentement (loi 2004-63)': f.consent.checked ? 'oui' : 'non',
    'Langue du site': lang.toUpperCase()
  });
}
document.querySelectorAll('#devis input[name="rappel"]').forEach(r => r.addEventListener('change', () => { smRappelTouched = true; }));

applyLang(smLangChoisie() || 'fr');
smLoadSchemas();
smDetectCc();

/* Le bouton WhatsApp flottant se retire quand le bloc de contact est à l'écran (il y a déjà son lien). */
(function(){
  const f = document.querySelector('.wa-float'), c = document.getElementById('cta');
  if(!f || !c || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(es => es.forEach(e => f.classList.toggle('is-hidden', e.isIntersecting)), {threshold: 0.05}).observe(c);
})();

/* Durée : bascule 5 / 16 kWh, barres proportionnelles (05/12/2026) */
const SM_DUR = {1:[8.25,27], 3:[3,9.5], 4:[2.5,8.5]};
let smKwh = 5;
function smDur(){
  const box = document.getElementById('dur'); if(!box) return;
  const i = smKwh === 5 ? 0 : 1;
  box.querySelectorAll('[data-kwh]').forEach(b => b.setAttribute('aria-selected', +b.dataset.kwh === smKwh ? 'true' : 'false'));
  box.querySelectorAll('.dur-r').forEach(r => {
    const n = r.dataset.r, v = SM_DUR[n][i];
    r.querySelector('.dur-h').textContent = T('chg.r' + n + (i ? 'b' : 'a'));
    r.querySelector('.dur-t i').style.width = Math.max(6, Math.round(v / 27 * 100)) + '%';
  });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-kwh]'); if(b){ smKwh = +b.dataset.kwh; smDur(); } });
document.addEventListener('smlang', smDur);
function smHdr(){ const h = document.querySelector('header'); if(h) document.documentElement.style.setProperty('--hdr', h.offsetHeight + 'px'); }
addEventListener('resize', smHdr); smHdr(); smDur();
/* Bulle WhatsApp : visible une fois le haut de page passé (masquée seulement sur téléphone, voir styles.css). */
(function(){const f=document.querySelector('.wa-float');if(!f)return;let t;const s=()=>{f.classList.toggle('on',scrollY>200);f.classList.add('sc');clearTimeout(t);t=setTimeout(()=>f.classList.remove('sc'),700);};addEventListener('scroll',s,{passive:true});s();})();

/* Arrivée sur une ancre (#cta, #faq…) depuis une autre page : les dessins s'insèrent après le saut et allongent la page.
   On garde la cible en vue pendant le chargement, tant que le visiteur n'a pas défilé lui-même. */
(function(){
  const id = decodeURIComponent((location.hash || '').slice(1)); if(!id) return;
  const t = document.getElementById(id); if(!t || !('ResizeObserver' in window)) return;
  let moi = false; const stop = () => { moi = true; ro.disconnect(); };
  ['wheel','touchstart','keydown','mousedown'].forEach(ev => addEventListener(ev, stop, {once: true, passive: true}));
  const go = () => { if(!moi) t.scrollIntoView({block: 'start', behavior: 'instant'}); };
  const ro = new ResizeObserver(go); ro.observe(document.body);
  addEventListener('load', go); setTimeout(() => ro.disconnect(), 6000);
})();
/* Menu téléphone : Échap le ferme. */
document.addEventListener('keydown', e => { if(e.key !== 'Escape') return; const n = document.getElementById('navlinks'); if(n && n.classList.contains('open')){ n.classList.remove('open'); const b = document.getElementById('burger'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });

/* Pivot Produire / Stocker / Utiliser : s'anime une fois ; sur ordinateur, une copie en marge suit la section visible. */
(function(){
  const hero = document.getElementById('pvHero'), rail = document.getElementById('pvRail');
  if(!hero || !('IntersectionObserver' in window)) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = el => { if(still) return; el.classList.add('pv-anim'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in'))); };
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ play(hero); io.disconnect(); } }), {threshold: .3});
  io.observe(hero);
  if(!rail) return;
  const fig = rail.querySelector('.pv-wrap');
  new IntersectionObserver(es => es.forEach(e => rail.classList.toggle('on', !e.isIntersecting))).observe(hero);
  const so = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ if(e.target.dataset.pole) fig.dataset.pole = e.target.dataset.pole; else delete fig.dataset.pole; if(!fig.classList.contains('in')) play(fig); } }), {rootMargin: '-45% 0px -45% 0px'});
  document.querySelectorAll('main > section').forEach(sec => so.observe(sec));
})();
