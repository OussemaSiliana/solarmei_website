/* SolarMei — textes du site (FR / EN / arabe tunisien) et comportements.
 * Sources des textes : brochure 07 « Le secours solaire », guide 09, vision 06 (Drive « Docs 04_12_2026 »),
 * consignes du 04/12/2026 et brief design. Rien d'interne : ni prix, ni marges, ni noms de fournisseurs.
 * Formulaires : envoi direct via Web3Forms si WEB3FORMS_KEY est renseignée, sinon messagerie (mailto) en secours.
 */
const WEB3FORMS_KEY = 'e22a79d3-c075-4c37-a3cf-6c20f2a30d45';
const SM_EMAIL = 'contact@solarmei.com';

const I18N = {
fr:{
 "nav.how":"Comprendre","nav.gamme":"La gamme","nav.achat":"L'achat","nav.faq":"Questions","nav.pro":"Installateurs","nav.about":"Qui sommes-nous","nav.cta":"Être rappelé",
 "hero.eyebrow":"Batteries solaires · Tunisie",
 "hero.title":"Le solaire qui tient pendant la coupure.",
 "hero.sub":"Quand le courant coupe, l'essentiel continue.",
 "hero.lead":"Une batterie et un onduleur choisis pour votre maison, posés par un installateur agréé. SolarMei dépose le dossier STEG du matériel ; votre installateur agréé dépose celui de votre maison. Prix, pays d'usine et garantie écrits sur le devis.",
 "hero.cta1":"Être rappelé","hero.cta2":"Comprendre en 9 schémas",
 "tag.est":"Estimation","tag.src":"Sourcé",

 "chg.eyebrow":"Ce qui change chez vous",
 "chg.title":"Pendant la coupure, vos circuits secourus restent allumés.",
 "chg.lead":"Le frigo, la lumière, internet, la pompe à eau : vous choisissez à la pose ce qui reste branché sur le circuit secouru.",
 "chg.th1":"Chez vous","chg.th2":"Ce qui reste allumé",
 "chg.r1":"Appartement","chg.r1d":"frigo, lampes, box, télé, ventilateur (≈ 0,48 kW)","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"Maison + pompe à eau","chg.r2d":"les mêmes appareils et la pompe (≈ 1 kW)","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"Maison + 1 clim","chg.r3d":"clim inverter câblée en secours (≈ 1,35 kW)","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"Petit commerce","chg.r4d":"vitrine froide, caisse, éclairage (≈ 1,5 kW)","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"Cabinet médical","chg.r5d":"PC, matériel, clim (≈ 2,6 kW)","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"Batterie pleine au début de la coupure, sans soleil : capacité × 0,81 ÷ consommation moyenne, arrondi vers le bas. La clim ne passe en secours que si c'est prévu à la pose. Votre installateur calcule votre cas exact.",
 "chg.c1.t":"La bascule se fait toute seule","chg.c1.p":"Quand le réseau coupe, l'onduleur passe sur la batterie tout de suite ; la durée exacte figure sur la fiche du modèle. La plupart des appareils ne s'éteignent pas ; une box ou un ordinateur peut redémarrer.",
 "chg.c2.t":"Le jour, le soleil prend le relais","chg.c2.p":"Avec des panneaux, vos circuits secourus restent alimentés pendant les délestages de l'après-midi, et la batterie se recharge.",

 "how.eyebrow":"Comment ça marche",
 "how.title":"Trois appareils, une seule logique : garder vos circuits essentiels allumés.",
 "how.lead":"Des panneaux qui produisent, un onduleur hybride qui décide, une batterie qui garde la réserve. Neuf schémas pour tout comprendre, du soleil jusqu'à votre prise.",
 "how.m1.t":"Le jour","how.m1.p":"Les panneaux alimentent la maison et remplissent la batterie.",
 "how.m2.t":"La coupure","how.m2.p":"La batterie prend le relais tout de suite, sans que vous touchiez à rien.",
 "how.m3.t":"La nuit","how.m3.p":"Le réseau STEG alimente la maison ; la batterie garde sa réserve pour la prochaine coupure.",
 "s01.t":"Six héros pour comprendre le solaire","s01.k":"Chaque personnage a un seul travail.",
 "s01.p":"Le Soleil envoie la lumière, le Panneau l'attrape, Élio l'électron court dans les fils. L'Onduleur transforme le courant pour la maison, la Batterie garde l'énergie pour plus tard, et la STEG apporte le courant de la ville.",
 "s01.alt":"Les six personnages : le Soleil, Élio l'électron, le Panneau, l'Onduleur, la Batterie, la Maison et le réseau STEG",
 "s02.t":"Le soleil fait courir les électrons","s02.k":"Pas de bruit, pas de pièce qui bouge : de la lumière qui devient du courant.",
 "s02.p":"La lumière est faite de petits grains, les photons. Quand ils frappent le panneau, ils poussent les électrons, qui se mettent à courir dans le fil : c'est le courant électrique. Le panneau produit du courant continu ; l'onduleur le transforme en courant alternatif pour vos prises.",
 "s02.alt":"La lumière du soleil frappe le panneau ; les électrons se mettent à courir dans le fil et allument une lampe",
 "s03.t":"Le courant, c'est comme de l'eau","s03.k":"Volt, ampère, watt : trois mots, une seule image.",
 "s03.p":"Le volt, c'est la hauteur de l'eau : la pression qui pousse. L'ampère, c'est le débit : combien d'électrons passent. Le watt, c'est la puissance : le travail fait chaque seconde pour tourner la roue. Watts = volts × ampères. Vos prises sont en 230 volts.",
 "s03.alt":"Analogie de l'eau : le volt est la hauteur du réservoir, l'ampère le débit, le watt la puissance qui fait tourner la roue",
 "s04.t":"kW ou kWh ? Le robinet et le réservoir","s04.k":"L'onduleur se mesure en kW, la batterie en kWh.",
 "s04.p1":"kW, le robinet : c'est la puissance, combien d'appareils l'onduleur peut faire marcher en même temps. Un onduleur de 5 kW peut faire tourner ensemble le frigo, la télé, les lampes et un climatiseur.",
 "s04.p2":"kWh, le réservoir : c'est l'énergie que la batterie a gardée. 5 kWh stockés, c'est environ 4 kWh utilisables : 1 kW pendant environ 4 heures, ou 2 kW pendant environ 2 heures. La STEG facture aussi en kWh.",
 "s04.p3":"kWc, la taille du toit : la puissance des panneaux en plein soleil. À Tunis, 1 kWc produit 3 à 5,5 kWh par jour.",
 "s04.alt":"L'onduleur est comme un robinet, mesuré en kW ; la batterie est comme un réservoir, mesuré en kWh",
 "s05.t":"Une journée à la maison","s05.k":"Le soleil remplit, la batterie redonne.",
 "s05.p":"Le jour, le panneau alimente la maison et remplit la batterie. Le soir, la batterie redonne ce qu'elle a gardé. La nuit, la STEG fournit le reste et la batterie garde une réserve pour la prochaine coupure.",
 "s05.alt":"Quatre cases : le matin la batterie se charge, à midi elle est pleine, le soir elle alimente la maison, la nuit la STEG prend le relais",
 "s06.t":"La coupure STEG","s06.k":"Sans batterie, tout s'arrête. Avec, vos circuits secourus restent allumés.",
 "s06.p1":"Le réseau coupe, vos panneaux coupent aussi, même en plein soleil. C'est une règle de sécurité, partout : l'onduleur s'arrête pour protéger les techniciens qui réparent peut-être la ligne.",
 "s06.p2":"Avec un onduleur hybride et une batterie, votre maison se sépare du réseau et l'onduleur alimente seul, tout de suite, les circuits que vous avez choisis.",
 "s06.alt":"Deux cases : sans batterie, la maison est dans le noir pendant la coupure ; avec batterie, ses circuits secourus restent allumés",
 "s07.t":"Combien de temps ça tient ?","s07.k":"On additionne ce qui marche en même temps.",
 "s07.p":"Le frigo, dix lampes, la box, la télé et un ventilateur tirent ensemble environ 0,48 kW. Une batterie de 5 kWh les fait tourner environ 8 h 15, une de 16 kWh environ 27 h. Plus on branche d'appareils, plus le réservoir se vide vite : le climatiseur est le plus gourmand.",
 "s07.n":"On compte environ 81 % de la batterie vraiment utilisable : on ne la vide jamais complètement.",
 "s07.alt":"Le frigo, les lampes, la box, la télé et un ventilateur tirent environ 0,48 kW ; une batterie de 5 kWh les fait tourner environ 8 h 15, une de 16 kWh environ 27 heures",
 "s08.t":"Deux façons de garder la lumière","s08.k":"Une batterie sur prise ou un onduleur hybride.",
 "s08.p":"La batterie sur prise se branche facilement et garde allumés les appareils branchés sur sa prise : frigo, lampe, box, ventilateur. L'onduleur hybride relie les panneaux, la batterie, le réseau STEG et les circuits secourus de la maison : plus puissant, il peut aussi faire tourner un climatiseur et se remplit au soleil.",
 "s08.n":"La batterie sur prise est en essai chez SolarMei : elle n'est pas encore en vente.",
 "s08.alt":"À gauche, une batterie sur prise qui se recharge sur le réseau ; à droite, un onduleur hybride avec panneaux et batterie pour les circuits secourus de la maison",
 "s09.t":"Et l'hiver ?","s09.k":"Moins de coupures, mais on prépare l'été.",
 "s09.p":"De novembre à avril, les coupures sont rares. Les panneaux continuent de produire et la batterie garde sa réserve. C'est le bon moment pour faire poser : les installateurs sont libres, le dossier STEG a le temps d'être accepté, et tout est prêt pour la prochaine canicule.",
 "s09.f.t":"Et la facture ?","s09.f.p":"Ce sont les panneaux qui baissent la facture, toute l'année. La batterie, elle, garde le courant pendant la coupure.",
 "s09.alt":"En hiver, le soleil remplit la batterie, qui garde sa réserve ; c'est le bon moment pour faire poser avant l'été",
 "s10.alt":"La batterie rappelle ses règles : jamais au soleil, jamais dans une chambre",

 "why.eyebrow":"Pourquoi une batterie","why.title":"Pourquoi une batterie, et pourquoi avec nous","why.lead":"Six raisons, chacune avec sa preuve.",
 "why.1.t":"La coupure tombe le soir","why.1.p":"Grand Tunis, 2 septembre 2026 : coupures de 20 h à 1 h, quand les panneaux ne produisent plus. Sans batterie, tout s'éteint.",
 "why.2.t":"C'est autorisé","why.2.p":"La STEG autorise les batteries chez les particuliers depuis son référentiel du 21 juillet 2026. SolarMei dépose elle-même le dossier du matériel.",
 "why.3.t":"Vous savez ce qui tient","why.3.p":"Avec 5 kWh : frigo, lampes, box, télé et ventilateur, environ 8 h 15. Avec 16 kWh : une clim en plus, environ 9 h 30.",
 "why.4.t":"Un service, pas une boîte","why.4.p":"Garantie et délai d'échange écrits sur le devis, un interlocuteur en Tunisie. Ailleurs, c'est le service après-vente qui a fait défaut, pas la batterie.",
 "why.5.t":"Le stockage n'a jamais coûté aussi peu","why.5.p":"Prix mondial des batteries stationnaires : −45 % en un an (BloombergNEF, décembre 2025).",
 "why.6.t":"Votre toit est déjà solaire ?","why.6.p":"L'onduleur hybride remplace l'actuel, et vos panneaux servent enfin pendant la coupure. Plus de 150 000 toits sont équipés en Tunisie (ANME).",
 "why.src":"Sources : AllAfrica (02/09/2026), La Presse et Tunisie Numérique (22/07/2026), BloombergNEF (09/12/2025), Webdo / ANME (09/09/2026).",

 "resa.p":"Les premières poses suivent l'acceptation STEG, objectif premier semestre 2027. Laissez votre numéro : SolarMei vous rappelle.","resa.btn":"Être rappelé",

 "rec.eyebrow":"Ce que je reçois","rec.title":"Tout ce qui compte, écrit noir sur blanc.","rec.lead":"Ce qui est écrit sur votre devis, avant toute commande.",
 "rec.th":"Ce qui est écrit sur votre devis",
 "rec.1.k":"Prix","rec.1.v":"Prix du matériel identique pour tous ; pose chiffrée par l'installateur, détaillée sur le devis.",
 "rec.2.k":"Origine","rec.2.v":"Marque, modèle et pays d'usine, sur le devis et sur l'étiquette.",
 "rec.3.k":"Garantie","rec.3.v":"Garantie du fabricant pour la Tunisie, pour l'onduleur et la batterie, en années et en cycles, écrite sur le devis. Chiffres publiés dès la signature du contrat fabricant.",
 "rec.4.k":"Délai d'échange","rec.4.v":"Écrit sur le devis ; SolarMei gère la garantie avec le fabricant.",
 "rec.5.k":"Dossier STEG","rec.5.v":"SolarMei dépose le dossier STEG du matériel ; votre installateur agréé dépose celui de votre maison.",
 "rec.6.k":"Panneaux","rec.6.v":"Homologués ANME, fournis et posés par l'installateur partenaire ; sur le même devis si vous le souhaitez.",
 "rec.7.k":"Qui appeler","rec.7.v":"Votre installateur, puis SolarMei : contact@solarmei.com.",
 "rec.8.k":"Fin de vie","rec.8.v":"La batterie se rapporte ; la filière de reprise est en cours d'organisation.",

 "buy.eyebrow":"L'achat","buy.title":"Cinq étapes, sans surprise.",
 "buy.1.t":"Une visite","buy.1.p":"L'installateur regarde votre tableau électrique, votre toit et vos appareils. Gratuit.",
 "buy.2.t":"Un devis clair","buy.2.p":"Prix du matériel et de la pose, marque et pays de fabrication, autonomie estimée, délai.",
 "buy.3.t":"La pose","buy.3.p":"En une journée en général ; le courant n'est coupé que pendant le raccordement.",
 "buy.4.t":"Le dossier STEG","buy.4.p":"Celui du matériel est déposé par SolarMei ; celui de votre maison est préparé par SolarMei et déposé par l'installateur.",
 "buy.5.t":"Le suivi","buy.5.p":"Un interlocuteur, un délai d'échange écrit, et l'application du fabricant pour suivre votre production et votre batterie.",

 "pr.eyebrow":"Nos promesses","pr.title":"Peu de promesses, toutes tenues.",
 "pr.1.t":"Une garantie écrite pour la Tunisie","pr.1.p":"En années et en cycles, écrite sur votre devis. Aucun modèle vendu sans garantie écrite du fabricant pour la Tunisie ; chiffres publiés dès la signature du contrat fabricant.",
 "pr.2.t":"Un délai d'échange écrit","pr.2.p":"Si une pièce tombe en panne, le délai d'échange est écrit sur votre devis, et nous gérons la garantie avec le fabricant.",
 "pr.3.t":"Un installateur agréé","pr.3.p":"Les poses sont faites par des installateurs agréés par l'ANME, que nous formons sur chaque produit.",
 "pr.4.t":"Le dossier STEG","pr.4.p":"SolarMei dépose le dossier du matériel ; votre installateur dépose celui de votre maison, préparé par SolarMei.",
 "pr.5.t":"Un suivi","pr.5.p":"L'application du fabricant montre votre production et votre batterie ; nous la paramétrons avec vous à la pose.",
 "pr.6.t":"La vérité sur les chiffres","pr.6.p":"Autonomie, garantie, origine : ce qui est écrit dans le devis est ce que vous recevez. Prix du matériel identique pour tous.",
 "pr.pub.t":"Nos cinq engagements publics",
 "pr.pub.1":"Des dossiers STEG acceptés, référence par référence","pr.pub.2":"Des installateurs formés avant toute vente","pr.pub.3":"Une filière de reprise des batteries en fin de vie","pr.pub.4":"Des données de pointe proposées à la STEG, avec l'accord des clients","pr.pub.5":"Des armoires assemblées à Tunis d'ici trois ans",

 "faq.eyebrow":"Vos questions","faq.title":"Les réponses courtes, sans détour.",
 "faq.q1":"La maison entière reste-t-elle alimentée ?","faq.a1":"Non : les circuits secourus choisis avec vous (frigo, lumières, box…). On les définit au devis.",
 "faq.q2":"Puis-je faire tourner la clim toute la nuit ?","faq.a2":"Pas avec 5 kWh. Avec 16 kWh, une clim inverter plusieurs heures selon son modèle : on le calcule avec vous.",
 "faq.q3":"Quand puis-je être équipé ?","faq.a3":"Les premières poses se feront après l'acceptation STEG de nos références, objectif premier semestre 2027. Laissez votre numéro : SolarMei vous rappelle et vous prévient dès que c'est possible.",
 "faq.q4":"C'est légal ?","faq.a4":"Oui. La STEG autorise les batteries depuis son référentiel du 21 juillet 2026, et chaque onduleur raccordé au réseau doit être accepté. SolarMei dépose le dossier STEG du matériel ; votre installateur agréé dépose celui de votre maison, et nous vous disons où il en est.",
 "faq.q5":"Et la garantie ?","faq.a5":"Garantie du fabricant pour la Tunisie, en années et en cycles, écrite sur le devis ; aucun modèle vendu sans elle. Chiffres publiés dès la signature du contrat fabricant. SolarMei est votre interlocuteur.",
 "faq.q6":"Les prix ?","faq.a6":"Prix du matériel publié avant les premières poses, le même pour tous ; pose chiffrée par l'installateur et détaillée sur le devis, avant toute commande.",
 "faq.q7":"J'ai déjà des panneaux ?","faq.a7":"L'onduleur hybride remplace votre onduleur actuel ; l'installateur vérifie vos panneaux et dépose un dossier STEG modificatif.",
 "faq.q8":"Est-ce que ça baisse ma facture ?","faq.a8":"Ce sont les panneaux qui baissent la facture. La batterie, elle, vous achète des heures de courant pendant la coupure.",
 "faq.q9":"D'où viennent les produits ?","faq.a9":"De fabricants spécialisés. Le pays d'usine est écrit sur chaque devis et sur l'étiquette.",
 "faq.q10":"Ça tient la chaleur de l'été ?","faq.a10":"Oui si la batterie est à l'ombre et à l'intérieur. Nous indiquons pour chaque produit la température à partir de laquelle il ralentit.",
 "faq.q11":"C'est dangereux ?","faq.a11":"Les batteries sont au lithium-fer-phosphate (LFP), la plus stable des chimies lithium courantes face à la chaleur. Elles se posent à l'intérieur, loin des chambres.",
 "faq.q12":"Ça fait du bruit ?","faq.a12":"Très peu : un léger ventilateur sur certains onduleurs.",
 "faq.q13":"Et l'entretien ?","faq.a13":"Presque rien : un coup d'œil à l'application, la poussière sur les panneaux.",

 "ru.eyebrow":"Les règles d'or","ru.title":"Six règles simples pour une batterie qui dure.",
 "ru.1.t":"À l'ombre et au frais","ru.1.p":"La batterie aime 15 à 25 °C : jamais en plein soleil.",
 "ru.2.t":"Jamais dans une chambre","ru.2.p":"Dans un local technique ou un garage aéré ; jamais dans un couloir ni sur un passage de sortie.",
 "ru.3.t":"Posée par un pro","ru.3.p":"Un installateur agréé ANME, avec les bonnes protections.",
 "ru.4.t":"Un détecteur de fumée à côté","ru.4.p":"Pour les grosses batteries, un local qui résiste au feu.",
 "ru.5.t":"Ne pas l'ouvrir","ru.5.p":"Il n'y a rien à réparer dedans : on appelle le service après-vente.",
 "ru.6.t":"On la recycle","ru.6.p":"En fin de vie, on la rapporte : la filière de reprise est en cours d'organisation.",

 "pro.eyebrow":"Installateurs partenaires","pro.title":"Vendez la batterie solaire. Nous nous occupons du reste.",
 "pro.lead":"Vous posez du solaire dans le Grand Tunis ? Nous ne posons pas : nous fournissons, nous garantissons, et nous montons le dossier STEG avec vous.",
 "pro.1.t":"Accepté par la STEG, ou rien","pro.1.p":"Nous ne vendrons que des références acceptées par la STEG. Rien ne sera livré avant cette acceptation.",
 "pro.2.t":"Matériel contrôlé","pro.2.p":"Chaque pack est contrôlé avant livraison ; stock à Tunis dès que les volumes le permettent.",
 "pro.3.t":"Un délai d'échange écrit","pro.3.p":"Pour une panne couverte par la garantie, le délai d'échange est écrit sur le devis et dans notre contrat.",
 "pro.4.t":"Le dossier STEG préparé","pro.4.p":"Fiches, certificats, schéma unifilaire type : vous recevez un dossier prêt à compléter.",
 "pro.5.t":"Une formation","pro.5.p":"Une demi-journée : le produit, le câblage de la sortie secours, la réserve de batterie et la mise en service.",
 "pro.6.t":"Des supports de vente","pro.6.p":"Une fiche client simple et un calculateur d'autonomie pour chiffrer chaque cas devant votre client.",
 "pro.do.t":"Nous faisons","pro.do.1":"Importer, contrôler, stocker","pro.do.2":"Garantir et échanger","pro.do.3":"Préparer le dossier STEG","pro.do.4":"Former vos équipes",
 "pro.dont.t":"Nous ne faisons pas","pro.dont.1":"Poser chez le client","pro.dont.2":"Vendre un onduleur non accepté par la STEG","pro.dont.3":"Concurrencer nos installateurs sur la pose",
 "pro.join.t":"Nous cherchons dix installateurs pour démarrer.","pro.join.p":"Condition : votre société est inscrite sur la liste ANME des installateurs éligibles. Aucun paiement avant l'acceptation STEG ; premières livraisons visées au premier semestre 2027.",
 "pro.btn":"Devenir partenaire",

 "ab.eyebrow":"Qui sommes-nous","ab.title":"Notre vision : le solaire qui tient pendant la coupure.",
 "ab.v1.t":"La maison","ab.v1.p":"Le froid du réfrigérateur, la lumière, l'eau, la connexion des enfants : vos circuits secourus continuent pendant le délestage.",
 "ab.v2.t":"Le soin","ab.v2.p":"Une pharmacie, un cabinet, un laboratoire gardent la chaîne du froid et leurs appareils.",
 "ab.v3.t":"Le travail","ab.v3.p":"Un commerce, une boulangerie, un bureau continuent de servir leurs clients.",
 "ab.m.eyebrow":"Notre mission",
 "ab.m.q":"Donner aux installateurs agréés des batteries solaires acceptées par la STEG, avec un délai d'échange écrit au contrat, pour que leurs clients restent alimentés, légalement, pendant la coupure.",
 "ab.w1.t":"Dossier STEG","ab.w1.p":"SolarMei dépose le dossier STEG du matériel ; votre installateur agréé dépose celui de votre maison. Jamais de pose hors des règles.",
 "ab.w2.t":"Stock à Tunis : notre objectif","ab.w2.p":"Dès les premières livraisons : pas de promesse sans stock.",
 "ab.w3.t":"Délai d'échange écrit","ab.w3.p":"Des pièces de rechange à Tunis, un délai mesuré et publié.",
 "ab.w4.t":"Écrit dans le contrat","ab.w4.p":"Une garantie adossée au fabricant, demandée par écrit pour la Tunisie.",
 "ab.who1.t":"Deux sociétés","ab.who1.p":"SolarMei, SARL en création à Tunis, vend et garantit. Anchor Consulting, à Paris, sélectionne, achète et contrôle les produits auprès des fabricants.",
 "ab.who2.t":"L'équipe","ab.who2.p":"Oussema, fondateur, ingénieur, huit ans dans l'énergie. Fatma, ingénieure, à Tunis.",
 "ab.who3.t":"Où","ab.who3.p":"Le Grand Tunis d'abord, avec des installateurs agréés partenaires. Demain : le Maghreb et la Méditerranée.",

 "cta.eyebrow":"Parlons-en","cta.title":"Laissez votre numéro, SolarMei vous rappelle.",
 "cta.p1":"SolarMei vous rappelle sous 3 jours ouvrés, en français ou en darija ; l'étude chez vous suit l'acceptation STEG (objectif premier semestre 2027) ; rien à payer avant de signer.",
 "cta.p2":"SolarMei vous rappelle elle-même ; un installateur agréé ANME de votre région fera l'étude chez vous dès les premières poses.",
 "cta.who":"SolarMei SARL (Tunis, en création) vend en dinars. Les produits sont sélectionnés, achetés et contrôlés par Anchor Consulting (Paris).",
 "f.nom":"Prénom","f.tel":"Téléphone / WhatsApp","f.cc":"Indicatif du pays","f.gouv":"Gouvernorat","f.gouvPh":"Choisir…","f.gouvOut":"Hors Tunisie",
 "f.kit":"Kit choisi :","f.kitX":"Retirer le kit","f.lieu":"Type de lieu","l.maison":"Maison","l.appart":"Appartement","l.commerce":"Commerce ou bureau","l.pro":"Je suis installateur","f.app":"Les appareils à garder allumés pendant la coupure","a.frigo":"Frigo","a.lum":"Lumières et box","a.tele":"Télé","a.ventil":"Ventilateur","a.clim":"Clim","a.pompe":"Pompe à eau","f.pv":"Des panneaux solaires sont-ils déjà posés ?","pv.oui":"Oui","pv.non":"Non","pv.nsp":"Je ne sais pas","f.rappel":"Langue du rappel","r.fr":"Français","r.darija":"Darija","r.en":"Anglais","f.consent":"J'accepte que SolarMei utilise ces informations uniquement pour me rappeler au sujet de ma demande. Elles ne sont ni vendues ni partagées ; je peux demander leur suppression à contact@solarmei.com (loi organique 2004-63).",
 "f.send":"Être rappelé","f.sending":"Envoi…",
 "wa.btn":"WhatsApp SolarMei","wa.msg":"Bonjour SolarMei, je voudrais être rappelé au sujet d'une batterie solaire.",

 "f.ok":"Merci, votre demande est envoyée.",
 "f.mailto":"Votre messagerie s'ouvre avec la demande prête : il reste à l'envoyer. Sinon, écrivez à contact@solarmei.com.",
 "f.err":"L'envoi n'a pas abouti. Écrivez-nous à contact@solarmei.com.",
 "ft.tag":"Batteries solaires pour la maison, en Tunisie. Plug into the sun.",
 "ft.h1":"Comprendre","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei · Tunisie","ft.mentions":"Mentions légales","ft.privacy":"Confidentialité",
 "ft.note":"Prix du matériel publié avant les premières poses, le même pour tous. Autonomies : estimations, batterie pleine et sans soleil ; votre installateur calcule votre cas."
},
en:{
 "nav.how":"How it works","nav.gamme":"The range","nav.achat":"Buying","nav.faq":"Questions","nav.pro":"Installers","nav.about":"About us","nav.cta":"Get a call back",
 "hero.eyebrow":"Solar batteries · Tunisia",
 "hero.title":"Solar power that holds during the outage.",
 "hero.sub":"When the power cuts, the essentials keep running.",
 "hero.lead":"A battery and an inverter chosen for your home, fitted by an approved installer. SolarMei files the STEG application for the equipment; your approved installer files the one for your home. Price, factory country and warranty written on the quote.",
 "hero.cta1":"Get a call back","hero.cta2":"Understand it in 9 diagrams",
 "tag.est":"Estimate","tag.src":"Sourced",

 "chg.eyebrow":"What changes for you",
 "chg.title":"During the outage, your backed-up circuits stay on.",
 "chg.lead":"Fridge, lights, internet, water pump: at installation you choose what stays on the backed-up circuit.",
 "chg.th1":"Your place","chg.th2":"What stays on",
 "chg.r1":"Flat","chg.r1d":"fridge, lamps, router, TV, fan (≈ 0.48 kW)","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"House + water pump","chg.r2d":"the same appliances and the pump (≈ 1 kW)","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"House + 1 A/C","chg.r3d":"inverter A/C wired to the backup circuit (≈ 1.35 kW)","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"Small shop","chg.r4d":"chiller cabinet, till, lighting (≈ 1.5 kW)","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"Medical practice","chg.r5d":"PC, equipment, A/C (≈ 2.6 kW)","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"Battery full at the start of the outage, no sun: capacity × 0.81 ÷ average load, rounded down. The A/C is only backed up if planned at installation. Your installer works out your exact case.",
 "chg.c1.t":"The switchover happens by itself","chg.c1.p":"When the grid cuts, the inverter switches to the battery right away; the exact time is on the model's datasheet. Most appliances stay on; a router or a computer may restart.",
 "chg.c2.t":"In daytime, the sun takes over","chg.c2.p":"With panels, your backed-up circuits stay powered during afternoon load-shedding, and the battery recharges.",

 "how.eyebrow":"How it works",
 "how.title":"Three devices, one logic: keep your essential circuits on.",
 "how.lead":"Panels that produce, a hybrid inverter that decides, a battery that keeps the reserve. Nine diagrams to understand it all, from the sun to your socket.",
 "how.m1.t":"Daytime","how.m1.p":"The panels power the house and fill the battery.",
 "how.m2.t":"The outage","how.m2.p":"The battery takes over right away, without you touching anything.",
 "how.m3.t":"Night","how.m3.p":"The STEG grid powers the house; the battery keeps its reserve for the next outage.",
 "s01.t":"Six heroes to understand solar power","s01.k":"Each character has a single job.",
 "s01.p":"The Sun sends the light, the Panel catches it, Élio the electron runs through the wires. The Inverter converts the current for the house, the Battery keeps energy for later, and STEG brings power from the city.",
 "s01.alt":"The six characters: the Sun, Élio the electron, the Panel, the Inverter, the Battery, the House and the STEG grid",
 "s02.t":"The sun sets electrons running","s02.k":"No noise, no moving parts: light that becomes current.",
 "s02.p":"Light is made of tiny grains called photons. When they hit the panel, they push the electrons, which start running along the wire: that is electric current. The panel produces direct current; the inverter turns it into alternating current for your sockets.",
 "s02.alt":"Sunlight hits the panel; the electrons start running along the wire and light a lamp",
 "s03.t":"Current is like water","s03.k":"Volt, amp, watt: three words, one picture.",
 "s03.p":"The volt is the height of the water: the pressure that pushes. The amp is the flow: how many electrons pass. The watt is the power: the work done every second to turn the wheel. Watts = volts × amps. Your sockets run at 230 volts.",
 "s03.alt":"Water analogy: the volt is the height of the tank, the amp the flow, the watt the power that turns the wheel",
 "s04.t":"kW or kWh? The tap and the tank","s04.k":"The inverter is measured in kW, the battery in kWh.",
 "s04.p1":"kW, the tap: this is power, how many appliances the inverter can run at the same time. A 5 kW inverter can run the fridge, the TV, the lamps and an air conditioner together.",
 "s04.p2":"kWh, the tank: this is the energy the battery has stored. 5 kWh stored is about 4 kWh usable: 1 kW for about 4 hours, or 2 kW for about 2 hours. STEG also bills in kWh.",
 "s04.p3":"kWp, the size of the roof: the panels' power in full sun. In Tunis, 1 kWp produces 3 to 5.5 kWh a day.",
 "s04.alt":"The inverter is like a tap, measured in kW; the battery is like a tank, measured in kWh",
 "s05.t":"A day at home","s05.k":"The sun fills, the battery gives back.",
 "s05.p":"In daytime, the panel powers the house and fills the battery. In the evening, the battery gives back what it stored. At night, STEG supplies the rest and the battery keeps a reserve for the next outage.",
 "s05.alt":"Four panels: in the morning the battery charges, at noon it is full, in the evening it powers the house, at night STEG takes over",
 "s06.t":"The STEG outage","s06.k":"Without a battery, everything stops. With one, your backed-up circuits stay on.",
 "s06.p1":"When the grid cuts, your panels cut too, even in full sun. It is a safety rule everywhere: the inverter stops to protect the technicians who may be repairing the line.",
 "s06.p2":"With a hybrid inverter and a battery, your house disconnects from the grid and the inverter alone powers the circuits you chose, right away.",
 "s06.alt":"Two panels: without a battery the house goes dark during the outage; with a battery its backed-up circuits stay on",
 "s07.t":"How long does it last?","s07.k":"Add up what runs at the same time.",
 "s07.p":"The fridge, ten lamps, the router, the TV and a fan draw about 0.48 kW together. A 5 kWh battery runs them for about 8 h 15, a 16 kWh one for about 27 h. The more you plug in, the faster the tank empties: the air conditioner is the hungriest.",
 "s07.n":"We count about 81% of the battery as truly usable: it is never fully emptied.",
 "s07.alt":"The fridge, lamps, router, TV and a fan draw about 0.48 kW; a 5 kWh battery runs them for about 8 h 15, a 16 kWh one for about 27 hours",
 "s08.t":"Two ways to keep the lights on","s08.k":"A plug-in battery or a hybrid inverter.",
 "s08.p":"The plug-in battery is easy to connect and keeps the appliances plugged into it running: fridge, lamp, router, fan. The hybrid inverter links the panels, the battery, the STEG grid and the house's backed-up circuits: more powerful, it can also run an air conditioner and fills up from the sun.",
 "s08.n":"The plug-in battery is being trialled by SolarMei: it is not on sale yet.",
 "s08.alt":"Left, a plug-in battery that recharges from the grid; right, a hybrid inverter with panels and battery for the house's backed-up circuits",
 "s09.t":"And in winter?","s09.k":"Fewer outages, but we get ready for summer.",
 "s09.p":"From November to April, outages are rare. The panels keep producing and the battery keeps its reserve. It is the right time to have it installed: installers are available, the STEG application has time to be accepted, and everything is ready for the next heatwave.",
 "s09.f.t":"And the bill?","s09.f.p":"It is the panels that lower the bill, all year round. The battery keeps the power on during the outage.",
 "s09.alt":"In winter, the sun fills the battery, which keeps its reserve; it is the right time to have it installed before summer",
 "s10.alt":"The battery states its rules: never in the sun, never in a bedroom",

 "why.eyebrow":"Why a battery","why.title":"Why a battery, and why with us","why.lead":"Six reasons, each with its proof.",
 "why.1.t":"Outages come in the evening","why.1.p":"Greater Tunis, 2 September 2026: outages from 8 pm to 1 am, when panels no longer produce. Without a battery, everything goes off.",
 "why.2.t":"It is allowed","why.2.p":"STEG has allowed batteries in homes since its technical framework of 21 July 2026. SolarMei files the equipment application itself.",
 "why.3.t":"You know what keeps running","why.3.p":"With 5 kWh: fridge, lamps, router, TV and fan, about 8 h 15. With 16 kWh: one A/C as well, about 9 h 30.",
 "why.4.t":"A service, not a box","why.4.p":"Warranty and replacement time written on the quote, one contact in Tunisia. Elsewhere, it was after-sales service that failed, not the battery.",
 "why.5.t":"Storage has never cost so little","why.5.p":"World price of stationary batteries: −45% in one year (BloombergNEF, December 2025).",
 "why.6.t":"Your roof already has solar?","why.6.p":"The hybrid inverter replaces your current one, and your panels finally work during the outage. More than 150,000 roofs are equipped in Tunisia (ANME).",
 "why.src":"Sources: AllAfrica (02/09/2026), La Presse and Tunisie Numérique (22/07/2026), BloombergNEF (09/12/2025), Webdo / ANME (09/09/2026).",

 "resa.p":"The first installations follow STEG acceptance, aiming for the first half of 2027. Leave your number: SolarMei calls you back.","resa.btn":"Get a call back",

 "rec.eyebrow":"What I get","rec.title":"Everything that matters, in black and white.","rec.lead":"What is written on your quote, before any order.",
 "rec.th":"What is written on your quote",
 "rec.1.k":"Price","rec.1.v":"Same equipment price for everyone; installation priced by the installer, itemised on the quote.",
 "rec.2.k":"Origin","rec.2.v":"Brand, model and factory country, on the quote and on the label.",
 "rec.3.k":"Warranty","rec.3.v":"The manufacturer's warranty for Tunisia, for the inverter and the battery, in years and in cycles, written on the quote. Figures published as soon as the manufacturer contract is signed.",
 "rec.4.k":"Replacement time","rec.4.v":"Written on the quote; SolarMei handles the warranty with the manufacturer.",
 "rec.5.k":"STEG application","rec.5.v":"SolarMei files the STEG application for the equipment; your approved installer files the one for your home.",
 "rec.6.k":"Panels","rec.6.v":"ANME-approved, supplied and fitted by the partner installer; on the same quote if you wish.",
 "rec.7.k":"Who to call","rec.7.v":"Your installer, then SolarMei: contact@solarmei.com.",
 "rec.8.k":"End of life","rec.8.v":"The battery is taken back; the take-back scheme is being set up.",

 "buy.eyebrow":"Buying","buy.title":"Five steps, no surprises.",
 "buy.1.t":"A visit","buy.1.p":"The installer looks at your fuse box, your roof and your appliances. Free.",
 "buy.2.t":"A clear quote","buy.2.p":"Equipment and installation prices, brand and country of manufacture, estimated backup time, lead time.",
 "buy.3.t":"Installation","buy.3.p":"Usually in one day; the power is only off while connecting.",
 "buy.4.t":"The STEG application","buy.4.p":"The equipment file is filed by SolarMei; your home's file is prepared by SolarMei and filed by the installer.",
 "buy.5.t":"Follow-up","buy.5.p":"One contact, a written replacement time, and the manufacturer's app to follow your production and your battery.",

 "pr.eyebrow":"Our promises","pr.title":"Few promises, all kept.",
 "pr.1.t":"A written warranty for Tunisia","pr.1.p":"In years and in cycles, written on your quote. No model sold without the manufacturer's written warranty for Tunisia; figures published as soon as the manufacturer contract is signed.",
 "pr.2.t":"A written replacement time","pr.2.p":"If a part fails, the replacement time is written on your quote, and we handle the warranty with the manufacturer.",
 "pr.3.t":"An approved installer","pr.3.p":"Installations are done by ANME-approved installers, whom we train on each product.",
 "pr.4.t":"The STEG application","pr.4.p":"SolarMei files the equipment application; your installer files the one for your home, prepared by SolarMei.",
 "pr.5.t":"Follow-up","pr.5.p":"The manufacturer's app shows your production and your battery; we set it up with you at installation.",
 "pr.6.t":"The truth about the figures","pr.6.p":"Backup time, warranty, origin: what is written on the quote is what you get. Same equipment price for everyone.",
 "pr.pub.t":"Our five public commitments",
 "pr.pub.1":"STEG applications accepted, item by item","pr.pub.2":"Installers trained before any sale","pr.pub.3":"A take-back scheme for end-of-life batteries","pr.pub.4":"Peak-time data offered to STEG, with customers' consent","pr.pub.5":"Cabinets assembled in Tunis within three years",

 "faq.eyebrow":"Your questions","faq.title":"Short, straight answers.",
 "faq.q1":"Does the whole house stay powered?","faq.a1":"No: the backed-up circuits chosen with you (fridge, lights, router…). We define them on the quote.",
 "faq.q2":"Can I run the A/C all night?","faq.a2":"Not with 5 kWh. With 16 kWh, an inverter A/C for several hours depending on its model: we work it out with you.",
 "faq.q3":"When can I get it installed?","faq.a3":"The first installations will follow STEG's acceptance of our products, aiming for the first half of 2027. Leave your number: SolarMei calls you back and lets you know as soon as it is possible.",
 "faq.q4":"Is it legal?","faq.a4":"Yes. STEG has allowed batteries since its technical framework of 21 July 2026, and every grid-connected inverter must be accepted. SolarMei files the STEG application for the equipment; your approved installer files the one for your home, and we tell you where it stands.",
 "faq.q5":"What about the warranty?","faq.a5":"The manufacturer's warranty for Tunisia, in years and in cycles, written on the quote; no model is sold without it. Figures published as soon as the manufacturer contract is signed. SolarMei is your contact.",
 "faq.q6":"Prices?","faq.a6":"Equipment price published before the first installations, the same for everyone; installation priced by the installer and itemised on the quote, before any order.",
 "faq.q7":"I already have panels?","faq.a7":"The hybrid inverter replaces your current inverter; the installer checks your panels and files an amended STEG application.",
 "faq.q8":"Will it lower my bill?","faq.a8":"It is the panels that lower the bill. The battery buys you hours of power during the outage.",
 "faq.q9":"Where do the products come from?","faq.a9":"From specialised manufacturers. The factory country is written on every quote and on the label.",
 "faq.q10":"Can it take the summer heat?","faq.a10":"Yes, if the battery is in the shade and indoors. For each product we state the temperature above which it slows down.",
 "faq.q11":"Is it dangerous?","faq.a11":"The batteries are lithium iron phosphate (LFP), the most heat-stable of the common lithium chemistries. They are installed indoors, away from bedrooms.",
 "faq.q12":"Is it noisy?","faq.a12":"Very little: a quiet fan on some inverters.",
 "faq.q13":"What about maintenance?","faq.a13":"Almost none: a glance at the app, dust on the panels.",

 "ru.eyebrow":"The golden rules","ru.title":"Six simple rules for a battery that lasts.",
 "ru.1.t":"In the shade, kept cool","ru.1.p":"The battery likes 15 to 25 °C: never in full sun.",
 "ru.2.t":"Never in a bedroom","ru.2.p":"In a utility room or a ventilated garage; never in a corridor or on an escape route.",
 "ru.3.t":"Fitted by a pro","ru.3.p":"An ANME-approved installer, with the right protections.",
 "ru.4.t":"A smoke detector nearby","ru.4.p":"For large batteries, a fire-resistant room.",
 "ru.5.t":"Do not open it","ru.5.p":"There is nothing to repair inside: call after-sales service.",
 "ru.6.t":"It gets recycled","ru.6.p":"At end of life, bring it back: the take-back scheme is being set up.",

 "pro.eyebrow":"Partner installers","pro.title":"Sell the solar battery. We take care of the rest.",
 "pro.lead":"Do you install solar in Greater Tunis? We do not install: we supply, we guarantee, and we build the STEG application with you.",
 "pro.1.t":"STEG-accepted, or nothing","pro.1.p":"We will only sell products accepted by STEG. Nothing will be delivered before that acceptance.",
 "pro.2.t":"Checked equipment","pro.2.p":"Every pack is checked before delivery; stock in Tunis as soon as volumes allow.",
 "pro.3.t":"A written replacement time","pro.3.p":"For a fault covered by the warranty, the replacement time is written on the quote and in our contract.",
 "pro.4.t":"The STEG file, prepared","pro.4.p":"Datasheets, certificates, standard single-line diagram: you receive a file ready to complete.",
 "pro.5.t":"Training","pro.5.p":"Half a day: the product, wiring the backup output, the battery reserve and commissioning.",
 "pro.6.t":"Sales materials","pro.6.p":"A simple customer sheet and a backup-time calculator to price each case in front of your customer.",
 "pro.do.t":"What we do","pro.do.1":"Import, check, stock","pro.do.2":"Guarantee and replace","pro.do.3":"Prepare the STEG application","pro.do.4":"Train your teams",
 "pro.dont.t":"What we don't do","pro.dont.1":"Install at the customer's","pro.dont.2":"Sell an inverter not accepted by STEG","pro.dont.3":"Compete with our installers on installation",
 "pro.join.t":"We are looking for ten installers to start.","pro.join.p":"Requirement: your company is on the ANME list of eligible installers. No payment before STEG acceptance; first deliveries targeted for the first half of 2027.",
 "pro.btn":"Become a partner",

 "ab.eyebrow":"About us","ab.title":"Our vision: solar power that holds during the outage.",
 "ab.v1.t":"Home","ab.v1.p":"The cold of the fridge, the light, the water, the children's connection: your backed-up circuits keep going during load-shedding.",
 "ab.v2.t":"Care","ab.v2.p":"A pharmacy, a practice, a laboratory keep the cold chain and their equipment running.",
 "ab.v3.t":"Work","ab.v3.p":"A shop, a bakery, an office keep serving their customers.",
 "ab.m.eyebrow":"Our mission",
 "ab.m.q":"To give approved installers solar batteries accepted by STEG, with a replacement time written into the contract, so that their customers stay powered, legally, during the outage.",
 "ab.w1.t":"STEG application","ab.w1.p":"SolarMei files the STEG application for the equipment; your approved installer files the one for your home. Never an installation outside the rules.",
 "ab.w2.t":"Stock in Tunis: our aim","ab.w2.p":"From the first deliveries: no promise without stock.",
 "ab.w3.t":"Written replacement time","ab.w3.p":"Spare parts in Tunis, a lead time that is measured and published.",
 "ab.w4.t":"Written into the contract","ab.w4.p":"A warranty backed by the manufacturer, requested in writing for Tunisia.",
 "ab.who1.t":"Two companies","ab.who1.p":"SolarMei, an SARL being set up in Tunis, sells and guarantees. Anchor Consulting, in Paris, selects, buys and checks the products from the manufacturers.",
 "ab.who2.t":"The team","ab.who2.p":"Oussema, founder, engineer, eight years in energy. Fatma, engineer, in Tunis.",
 "ab.who3.t":"Where","ab.who3.p":"Greater Tunis first, with approved partner installers. Tomorrow: the Maghreb and the Mediterranean.",

 "cta.eyebrow":"Let's talk","cta.title":"Leave your number, SolarMei calls you back.",
 "cta.p1":"SolarMei calls you back within 3 working days, in French, Darija or English; the survey at your home follows STEG acceptance (target: first half of 2027); nothing to pay before you sign.",
 "cta.p2":"SolarMei calls you itself; an ANME-approved installer from your region will carry out the survey at your home once the first installations begin.",
 "cta.who":"SolarMei SARL (Tunis, being set up) sells in dinars. The products are selected, bought and checked by Anchor Consulting (Paris).",
 "f.nom":"First name","f.tel":"Phone / WhatsApp","f.cc":"Country code","f.gouv":"Governorate","f.gouvPh":"Choose…","f.gouvOut":"Outside Tunisia",
 "f.kit":"Chosen kit:","f.kitX":"Remove the kit","f.lieu":"Type of place","l.maison":"House","l.appart":"Flat","l.commerce":"Shop or office","l.pro":"I am an installer","f.app":"Appliances to keep on during the outage","a.frigo":"Fridge","a.lum":"Lights and router","a.tele":"TV","a.ventil":"Fan","a.clim":"A/C","a.pompe":"Water pump","f.pv":"Are solar panels already installed?","pv.oui":"Yes","pv.non":"No","pv.nsp":"I don't know","f.rappel":"Language for the call","r.fr":"French","r.darija":"Darija","r.en":"English","f.consent":"I agree that SolarMei may use this information only to call me back about my request. It is neither sold nor shared; I can ask for it to be deleted at contact@solarmei.com (Tunisian Organic Law 2004-63).",
 "f.send":"Get a call back","f.sending":"Sending…",
 "wa.btn":"WhatsApp SolarMei","wa.msg":"Hello SolarMei, I would like a call back about a solar battery.",

 "f.ok":"Thank you, your request has been sent.",
 "f.mailto":"Your email app opens with the request ready: you just need to send it. Otherwise, write to contact@solarmei.com.",
 "f.err":"Sending failed. Write to us at contact@solarmei.com.",
 "ft.tag":"Solar batteries for the home, in Tunisia. Plug into the sun.",
 "ft.h1":"Understand","ft.h2":"SolarMei","ft.h3":"Contact",
 "ft.legal":"© 2026 SolarMei · Tunisia","ft.mentions":"Legal notice","ft.privacy":"Privacy",
 "ft.note":"Equipment price published before the first installations, the same for everyone. Backup times: estimates, full battery and no sun; your installer works out your case."
},
ar:{
 "nav.how":"افهم","nav.gamme":"المنتوجات","nav.achat":"الشراء","nav.faq":"أسئلة","nav.pro":"المركّبين","nav.about":"شكون احنا","nav.cta":"كلّموني",
 "hero.eyebrow":"باتريات شمسية · تونس",
 "hero.title":"الطاقة الشمسية اللي تشدّ وقت القصّة.",
 "hero.sub":"كي يقصّ الضو، الضروري يكمّل يخدم.",
 "hero.lead":"باتري وأوندولور مختارين على قياس دارك، يركّبهم تقني مرخّص. SolarMei تحطّ ملف الستاغ متاع المعدّات؛ والتقني المرخّص متاعك يحطّ ملف الدار. السوم، بلاد المصنع والضمان مكتوبين في الدوفي.",
 "hero.cta1":"كلّموني","hero.cta2":"افهم في 9 رسومات",
 "tag.est":"تقدير","tag.src":"بالمصدر",

 "chg.eyebrow":"شنوّة يتبدّل عندك",
 "chg.title":"وقت القصّة، الدوائر المؤمّنة متاعك تبقى شاعلة.",
 "chg.lead":"الفريجيدار، الضو، الإنترنت، البومبة متاع الماء: وقت التركيب تختار شنوّة يبقى مركّب على الدائرة المؤمّنة.",
 "chg.th1":"عندك","chg.th2":"شنوّة يبقى شاعل",
 "chg.r1":"شقّة","chg.r1d":"فريجيدار، لمبات، بوكس، تلفزة، فنتيلاتور ⁦(≈ 0,48 kW)⁩","chg.r1a":"8 h 15","chg.r1b":"27 h",
 "chg.r2":"دار + بومبة ماء","chg.r2d":"نفس الأجهزة والبومبة ⁦(≈ 1 kW)⁩","chg.r2a":"4 h","chg.r2b":"12 h 45",
 "chg.r3":"دار + مكيّف واحد","chg.r3d":"مكيّف إنفرتر مربوط على الدائرة المؤمّنة ⁦(≈ 1,35 kW)⁩","chg.r3a":"3 h","chg.r3b":"9 h 30",
 "chg.r4":"حانوت صغير","chg.r4d":"فيترينة باردة، كاسة، ضو ⁦(≈ 1,5 kW)⁩","chg.r4a":"2 h 30","chg.r4b":"8 h 30",
 "chg.r5":"عيادة طبيب","chg.r5d":"PC، معدّات، مكيّف ⁦(≈ 2,6 kW)⁩","chg.r5a":"1 h 30","chg.r5b":"4 h 45",
 "chg.note":"الباتري مشحونة في أوّل القصّة، وبلاش شمس: السعة × 0,81 ÷ الاستهلاك المتوسّط، ومقرّبة للتحت. المكيّف ما يدخلش في الدائرة المؤمّنة كان إذا تحسب حسابو وقت التركيب. التقني متاعك يحسب الحالة متاعك بالضبط.",
 "chg.c1.t":"التحويل يصير وحدو","chg.c1.p":"كي الشبكة تقصّ، الأوندولور يتحوّل للباتري طول؛ المدّة بالضبط مكتوبة في الفيشة متاع الموديل. أغلب الأجهزة ما تطفاش؛ البوكس ولا الكمبيوتر ينجّم يعاود يقلع.",
 "chg.c2.t":"في النهار، الشمس تاخو البلاصة","chg.c2.p":"بالألواح، الدوائر المؤمّنة متاعك تبقى تخدم وقت القصّان متاع العشيّة، والباتري تتشحن.",

 "how.eyebrow":"كيفاش تمشي",
 "how.title":"ثلاثة أجهزة، ومنطق واحد: الدوائر الضرورية متاعك تبقى شاعلة.",
 "how.lead":"ألواح تنتج، أوندولور هيبريد يقرّر، وباتري تخبّي الاحتياط. تسعة رسومات باش تفهم كل شي، من الشمس حتى للبريزة متاعك.",
 "how.m1.t":"في النهار","how.m1.p":"الألواح تعطي الضو للدار وتعبّي الباتري.",
 "how.m2.t":"وقت القصّة","how.m2.p":"الباتري تاخو البلاصة طول، من غير ما تمسّ حتى شي.",
 "how.m3.t":"في الليل","how.m3.p":"شبكة الستاغ تعطي الضو للدار؛ والباتري تخبّي الاحتياط متاعها للقصّة الجاية.",
 "s01.t":"ستّة أبطال باش تفهم الطاقة الشمسية","s01.k":"كل شخصيّة عندها خدمة وحدة.",
 "s01.p":"الشمس تبعث الضو، اللوحة تشدّو، وإيليو الإلكترون يجري في الخيوط. الأوندولور يبدّل التيار للدار، الباتري تخبّي الطاقة لبعد، والستاغ تجيب الضو متاع المدينة.",
 "s01.alt":"الشخصيات: الشمس، إيليو الإلكترون، اللوحة، الأوندولور، الباتري، الدار وشبكة الستاغ",
 "s02.t":"الشمس تخلّي الإلكترونات تجري","s02.k":"بلاش حس، بلاش قطعة تتحرّك: ضو يولّي تيار.",
 "s02.p":"الضو مصنوع من حبّات صغار اسمهم الفوتونات. كي يضربو اللوحة، يدزّو الإلكترونات اللي يبداو يجريو في الخيط: هاذا هو التيار الكهربائي. اللوحة تنتج تيار مستمر؛ والأوندولور يبدّلو لتيار متناوب للبريزات متاعك.",
 "s02.alt":"ضو الشمس يضرب اللوحة؛ الإلكترونات تبدا تجري في الخيط وتشعل لمبة",
 "s03.t":"التيار كيف الماء","s03.k":"فولت، أمبير، واط: ثلاثة كلمات، وتصويرة وحدة.",
 "s03.p":"الفولت هو علوّ الماء: الضغط اللي يدزّ. الأمبير هو الدفق: قدّاش من إلكترون يتعدّى. الواط هو القوّة: الخدمة اللي تصير كل ثانية باش العجلة تدور. واط = فولت × أمبير. البريزات متاعك فيها 230 فولت.",
 "s03.alt":"مثال الماء: الفولت هو علوّ الخزّان، الأمبير هو الدفق، والواط هو القوّة اللي تدوّر العجلة",
 "s04.t":"kW ولا kWh؟ الروبيني والخزّان","s04.k":"الأوندولور يتقاس بالـ kW، والباتري بالـ kWh.",
 "s04.p1":"kW، الروبيني: هي القوّة، قدّاش من جهاز ينجّم الأوندولور يخدّم في نفس الوقت. أوندولور 5 kW ينجّم يخدّم الفريجيدار، التلفزة، اللمبات ومكيّف مع بعضهم.",
 "s04.p2":"kWh، الخزّان: هي الطاقة اللي خبّاتها الباتري. 5 kWh مخبّية، يعني قريب 4 kWh تنجّم تستعملهم: 1 kW مدّة قريب 4 سوايع، ولا 2 kW مدّة قريب ساعتين. الستاغ زادة تفوتر بالـ kWh.",
 "s04.p3":"kWc، قدّ السطح: قوّة الألواح في الشمس القويّة. في تونس، 1 kWc ينتج من 3 لـ 5,5 kWh في النهار.",
 "s04.alt":"الأوندولور كيف الروبيني، يتقاس بالـ kW؛ والباتري كيف الخزّان، تتقاس بالـ kWh",
 "s05.t":"نهار في الدار","s05.k":"الشمس تعبّي، والباتري ترجّع.",
 "s05.p":"في النهار، اللوحة تعطي الضو للدار وتعبّي الباتري. في العشيّة، الباتري ترجّع اللي خبّاتو. في الليل، الستاغ تعطي الباقي والباتري تخبّي احتياط للقصّة الجاية.",
 "s05.alt":"أربعة تصاور: في الصباح الباتري تتشحن، في القايلة تتعبّى، في العشيّة تعطي الضو للدار، وفي الليل الستاغ تاخو البلاصة",
 "s06.t":"القصّة متاع الستاغ","s06.k":"بلاش باتري، كل شي يوقف. بالباتري، الدوائر المؤمّنة تبقى شاعلة.",
 "s06.p1":"كي الشبكة تقصّ، الألواح متاعك تقصّ زادة، حتى في الشمس القويّة. هاذي قاعدة سلامة في كل بلاصة: الأوندولور يوقف باش يحمي التقنيين اللي ينجّم يكونو يصلحو في الخيط.",
 "s06.p2":"بأوندولور هيبريد وباتري، الدار متاعك تتفصل على الشبكة والأوندولور وحدو يعطي الضو، طول، للدوائر اللي اخترتها.",
 "s06.alt":"زوز تصاور: بلاش باتري الدار تبقى في الظلام وقت القصّة؛ بالباتري الدوائر المؤمّنة تبقى شاعلة",
 "s07.t":"قدّاش تشدّ؟","s07.k":"نجمعو الحاجات اللي تخدم في نفس الوقت.",
 "s07.p":"الفريجيدار، عشرة لمبات، البوكس، التلفزة وفنتيلاتور ياكلو مع بعضهم قريب 0,48 kW. باتري 5 kWh تخدّمهم قريب 8 سوايع و ربع، وباتري 16 kWh قريب 27 ساعة. كل ما تركّب أجهزة أكثر، كل ما الخزّان يفرغ أسرع: المكيّف هو اللي ياكل أكثر.",
 "s07.n":"نحسبو قريب 81 % من الباتري تنجّم تستعملها بالحق: عمرنا ما نفرغوها الكل.",
 "s07.alt":"الفريجيدار، اللمبات، البوكس، التلفزة والفنتيلاتور ياكلو قريب 0,48 kW؛ باتري 5 kWh تشدّهم قريب 8 سوايع و ربع، وباتري 16 kWh قريب 27 ساعة",
 "s08.t":"زوز طرق باش يبقى الضو","s08.k":"باتري على البريزة ولا أوندولور هيبريد.",
 "s08.p":"الباتري على البريزة تتركّب بالساهل وتخلّي الأجهزة المركّبة عليها تخدم: الفريجيدار، اللمبة، البوكس، الفنتيلاتور. الأوندولور الهيبريد يربط الألواح، الباتري، شبكة الستاغ والدوائر المؤمّنة متاع الدار: أقوى، ينجّم زادة يخدّم مكيّف ويتعبّى بالشمس.",
 "s08.n":"الباتري على البريزة في التجربة عند SolarMei: مازالت ما تتباعش.",
 "s08.alt":"على اليسار، باتري على البريزة تتشحن من الشبكة؛ على اليمين، أوندولور هيبريد مع ألواح وباتري للدوائر المؤمّنة متاع الدار",
 "s09.t":"والشتاء؟","s09.k":"القصّان أقل، أما نحضّرو للصيف.",
 "s09.p":"من نوفمبر لأفريل، القصّان قليل. الألواح تكمّل تنتج والباتري تخبّي الاحتياط متاعها. هاذا هو الوقت الباهي باش تركّب: التقنيين فارغين، ملف الستاغ عندو الوقت باش يتقبل، وكل شي يكون حاضر للسخانة الجاية.",
 "s09.f.t":"والفاتورة؟","s09.f.p":"الألواح هوما اللي ينقّصو الفاتورة، العام الكل. أما الباتري، تخلّي الضو وقت القصّة.",
 "s09.alt":"في الشتاء، الشمس تعبّي الباتري اللي تخبّي الاحتياط متاعها؛ هاذا هو الوقت الباهي باش تركّب قبل الصيف",
 "s10.alt":"الباتري تقول القواعد متاعها: عمرها ما تكون في الشمس، ولا في بيت رقاد",

 "why.eyebrow":"علاش باتري","why.title":"علاش باتري، وعلاش معانا","why.lead":"ستّة أسباب، وكل سبب بالدليل متاعو.",
 "why.1.t":"القصّة تجي في الليل","why.1.p":"تونس الكبرى، 2 سبتمبر 2026: قصّان من 20h لـ 1h، وقت اللي الألواح ما عادش تنتج. بلاش باتري، كل شي يطفى.",
 "why.2.t":"مسموح بيه","why.2.p":"الستاغ تسمح بالباتريات عند العباد من المرجع التقني متاعها نهار 21 جويلية 2026. وSolarMei هي اللي تحطّ ملف المعدّات.",
 "why.3.t":"تعرف شنوّة يشدّ","why.3.p":"بـ 5 kWh: الفريجيدار، اللمبات، البوكس، التلفزة والفنتيلاتور، قريب 8 سوايع وربع. بـ 16 kWh: ومكيّف زيادة، قريب 9 سوايع ونص.",
 "why.4.t":"خدمة، موش كرذونة","why.4.p":"الضمان ومدّة التبديل مكتوبين في الدوفي، ومخاطب واحد في تونس. في بلايص أخرى، اللي خيّب هو الخدمة بعد البيع، موش الباتري.",
 "why.5.t":"التخزين عمرو ما كان رخيص هكّا","why.5.p":"السوم العالمي متاع الباتريات الثابتة: −45 % في عام (BloombergNEF، ديسمبر 2025).",
 "why.6.t":"السطح متاعك فيه ألواح من قبل؟","why.6.p":"الأوندولور الهيبريد يعوّض اللي عندك، والألواح متاعك ولّات تنفع وقت القصّة. أكثر من 150 000 سطح مجهّز في تونس (ANME).",
 "why.src":"المصادر: AllAfrica (02/09/2026)، La Presse وTunisie Numérique (22/07/2026)، BloombergNEF (09/12/2025)، Webdo / ANME (09/09/2026).",

 "resa.p":"أوّل تركيبات تجي بعد قبول الستاغ، والهدف النص الأوّل من 2027. خلّي النومرو متاعك: SolarMei تعاود تكلّمك.","resa.btn":"كلّموني",

 "rec.eyebrow":"شنوّة نستلم","rec.title":"كل شي مهم، مكتوب بالأسود على الأبيض.","rec.lead":"اللي مكتوب في الدوفي متاعك، قبل أي كوموند.",
 "rec.th":"اللي مكتوب في الدوفي متاعك",
 "rec.1.k":"السوم","rec.1.v":"سوم المعدّات نفسو للناس الكل؛ التركيب يحسبو التقني ومفصّل في الدوفي.",
 "rec.2.k":"الأصل","rec.2.v":"الماركة، الموديل وبلاد المصنع، في الدوفي وعلى الإتيكات.",
 "rec.3.k":"الضمان","rec.3.v":"ضمان الصانع لتونس، للأوندولور وللباتري، بالسنين وبالدورات، مكتوب في الدوفي. الأرقام تتنشر كي نصحّحو العقد مع الصانع.",
 "rec.4.k":"مدّة التبديل","rec.4.v":"مكتوبة في الدوفي؛ وSolarMei تتبّع الضمان مع الصانع.",
 "rec.5.k":"ملف الستاغ","rec.5.v":"SolarMei تحطّ ملف الستاغ متاع المعدّات؛ والتقني المرخّص متاعك يحطّ ملف الدار.",
 "rec.6.k":"الألواح","rec.6.v":"مصادق عليها من ANME، يجيبها ويركّبها التقني الشريك؛ في نفس الدوفي كان تحب.",
 "rec.7.k":"شكون تكلّم","rec.7.v":"التقني متاعك، ومن بعد SolarMei: contact@solarmei.com.",
 "rec.8.k":"آخر العمر","rec.8.v":"الباتري ترجع؛ والطريقة متاع الاسترجاع قاعدة تتنظّم.",

 "buy.eyebrow":"الشراء","buy.title":"خمسة مراحل، بلاش مفاجآت.",
 "buy.1.t":"زيارة","buy.1.p":"التقني يشوف التابلو الكهربائي، السطح والأجهزة متاعك. بلاش.",
 "buy.2.t":"دوفي واضح","buy.2.p":"سوم المعدّات والتركيب، الماركة وبلاد التصنيع، قدّاش تشدّ بالتقريب، والمدّة.",
 "buy.3.t":"التركيب","buy.3.p":"في نهار واحد عادةً؛ الضو ما يتقصّش كان وقت الربط.",
 "buy.4.t":"ملف الستاغ","buy.4.p":"ملف المعدّات تحطّو SolarMei؛ وملف الدار تحضّرو SolarMei ويحطّو التقني.",
 "buy.5.t":"المتابعة","buy.5.p":"مخاطب واحد، مدّة تبديل مكتوبة، والأبليكاسيون متاع الصانع باش تتابع الإنتاج والباتري متاعك.",

 "pr.eyebrow":"الوعود متاعنا","pr.title":"وعود قليلة، والكل نوفيو بيها.",
 "pr.1.t":"ضمان مكتوب لتونس","pr.1.p":"بالسنين وبالدورات، مكتوب في الدوفي متاعك. حتى موديل ما يتباع من غير ضمان مكتوب من الصانع لتونس؛ الأرقام تتنشر كي نصحّحو العقد مع الصانع.",
 "pr.2.t":"مدّة تبديل مكتوبة","pr.2.p":"كان قطعة طاحت في الخسارة، مدّة التبديل مكتوبة في الدوفي متاعك، واحنا نتبّعو الضمان مع الصانع.",
 "pr.3.t":"تقني مرخّص","pr.3.p":"التركيب يعملوه تقنيين مرخّصين من ANME، نكوّنوهم على كل منتوج.",
 "pr.4.t":"ملف الستاغ","pr.4.p":"SolarMei تحطّ ملف المعدّات؛ والتقني متاعك يحطّ ملف الدار، اللي تحضّرو SolarMei.",
 "pr.5.t":"متابعة","pr.5.p":"الأبليكاسيون متاع الصانع توريك الإنتاج والباتري متاعك؛ نظبطوهالك وقت التركيب.",
 "pr.6.t":"الصحيح في الأرقام","pr.6.p":"قدّاش تشدّ، الضمان، الأصل: اللي مكتوب في الدوفي هو اللي تستلمو. نفس سوم المعدّات للناس الكل.",
 "pr.pub.t":"الخمسة التزامات العلنية متاعنا",
 "pr.pub.1":"ملفات الستاغ مقبولة، مرجع بمرجع","pr.pub.2":"تقنيين مكوّنين قبل أي بيعة","pr.pub.3":"طريقة لاسترجاع الباتريات في آخر عمرها","pr.pub.4":"معطيات وقت الذروة نعرضوها على الستاغ، بموافقة الحرفاء","pr.pub.5":"خزاين تتركّب في تونس في ظرف ثلاث سنين",

 "faq.eyebrow":"أسئلتكم","faq.title":"إجابات قصيرة، ديراكت.",
 "faq.q1":"الدار الكل تبقى فيها الضو؟","faq.a1":"لا: كان الدوائر المؤمّنة اللي نختاروها معاك (الفريجيدار، الضو، البوكس…). نحدّدوها في الدوفي.",
 "faq.q2":"نجّم نخدّم المكيّف الليل الكل؟","faq.a2":"موش بـ 5 kWh. بـ 16 kWh، مكيّف إنفرتر برشة سوايع على حساب الموديل متاعو: نحسبوها معاك.",
 "faq.q3":"وقتاش نجّم نركّب؟","faq.a3":"أوّل تركيبات يكونو بعد ما الستاغ تقبل المنتوجات متاعنا، والهدف هو النص الأوّل من 2027. خلّي النومرو متاعك: SolarMei تعاود تكلّمك وتعلمك أوّل ما يولّي ممكن.",
 "faq.q4":"هاذا قانوني؟","faq.a4":"إيه. الستاغ تسمح بالباتريات من المرجع التقني متاعها نهار 21 جويلية 2026، وكل أوندولور مربوط بالشبكة لازمو يتقبل. SolarMei تحطّ ملف الستاغ متاع المعدّات؛ والتقني المرخّص متاعك يحطّ ملف الدار، ونقولولك وين وصل.",
 "faq.q5":"والضمان؟","faq.a5":"ضمان الصانع لتونس، بالسنين وبالدورات، مكتوب في الدوفي؛ حتى موديل ما يتباع من غيرو. الأرقام تتنشر كي نصحّحو العقد مع الصانع. وSolarMei هي المخاطب متاعك.",
 "faq.q6":"والأسوام؟","faq.a6":"سوم المعدّات يتنشر قبل أوّل تركيبات، نفس السوم للناس الكل؛ والتركيب يحسبو التقني ويتفصّل في الدوفي، قبل أي كوموند.",
 "faq.q7":"عندي ألواح من قبل؟","faq.a7":"الأوندولور الهيبريد يعوّض الأوندولور اللي عندك؛ التقني يثبّت في الألواح متاعك ويحطّ ملف تعديل للستاغ.",
 "faq.q8":"تنقّصلي في الفاتورة؟","faq.a8":"الألواح هوما اللي ينقّصو الفاتورة. أما الباتري، تشريلك سوايع ضو وقت القصّة.",
 "faq.q9":"المنتوجات منين جايين؟","faq.a9":"من صنّاع مختصّين. بلاد المصنع مكتوبة في كل دوفي وعلى الإتيكات.",
 "faq.q10":"تصبر على سخانة الصيف؟","faq.a10":"إيه، كان الباتري في الظل وداخل الدار. لكل منتوج نقولولك من قدّاش من درجة يبدا يبطى.",
 "faq.q11":"فيها خطر؟","faq.a11":"الباتريات ليثيوم-حديد-فوسفات (LFP)، أكثر كيمياء ليثيوم ثابتة قدّام السخانة. تتركّب داخل الدار، بعيد على بيوت الرقاد.",
 "faq.q12":"تعمل حس؟","faq.a12":"شويّة برشا: فنتيلاتور خفيف في بعض الأوندولورات.",
 "faq.q13":"والصيانة؟","faq.a13":"تقريب حتى شي: تلفت للأبليكاسيون، وتنحّي الغبرة من على الألواح.",

 "ru.eyebrow":"القواعد الذهبية","ru.title":"ستّة قواعد ساهلة لباتري تعيش.",
 "ru.1.t":"في الظل والبرد","ru.1.p":"الباتري تحب من 15 لـ 25 درجة: عمرها ما تكون في الشمس.",
 "ru.2.t":"عمرها ما تكون في بيت رقاد","ru.2.p":"في بيت تقنية ولا قاراج فيه هواء؛ عمرها ما تكون في كولوار ولا في ثنية الخروج.",
 "ru.3.t":"يركّبها محترف","ru.3.p":"تقني مرخّص من ANME، بالحمايات الكل.",
 "ru.4.t":"كاشف دخان بحذاها","ru.4.p":"للباتريات الكبار، بيت تصبر على النار.",
 "ru.5.t":"ما تحلّهاش","ru.5.p":"ما فيها حتى شي يتصلّح من داخل: كلّم الخدمة بعد البيع.",
 "ru.6.t":"ترجع تتعاود تتصنّع","ru.6.p":"في آخر عمرها، رجّعها: الطريقة متاع الاسترجاع قاعدة تتنظّم.",

 "pro.eyebrow":"المركّبين الشركاء","pro.title":"بيع الباتري الشمسية. والباقي علينا.",
 "pro.lead":"تركّب في الطاقة الشمسية في تونس الكبرى؟ احنا ما نركّبوش: نوفّرو، نضمنو، ونحضّرو ملف الستاغ معاك.",
 "pro.1.t":"مقبول من الستاغ، ولا لا","pro.1.p":"ما نبيعو كان المراجع اللي قبلتها الستاغ. حتى شي ما يتسلّم قبل القبول هاذا.",
 "pro.2.t":"معدّات مراقبة","pro.2.p":"كل باك يتراقب قبل التسليم؛ ستوك في تونس كي الكمّيات تسمح.",
 "pro.3.t":"مدّة تبديل مكتوبة","pro.3.p":"لعطب يدخل في الضمان، مدّة التبديل مكتوبة في الدوفي وفي العقد متاعنا.",
 "pro.4.t":"ملف الستاغ حاضر","pro.4.p":"فيشات، شهائد، رسم أحادي الخط نموذجي: يوصلك ملف حاضر تكمّلو.",
 "pro.5.t":"تكوين","pro.5.p":"نص نهار: المنتوج، تكبيل خرجة الإغاثة، احتياط الباتري، والتشغيل.",
 "pro.6.t":"وسائل بيع","pro.6.p":"فيشة حريف ساهلة وحاسبة متاع قدّاش تشدّ باش تحسب كل حالة قدّام الحريف متاعك.",
 "pro.do.t":"شنوّة نعملو","pro.do.1":"نستوردو، نراقبو، نخزّنو","pro.do.2":"نضمنو ونبدّلو","pro.do.3":"نحضّرو ملف الستاغ","pro.do.4":"نكوّنو الفرق متاعك",
 "pro.dont.t":"شنوّة ما نعملوش","pro.dont.1":"نركّبو عند الحريف","pro.dont.2":"نبيعو أوندولور ما قبلتوش الستاغ","pro.dont.3":"نزاحمو المركّبين متاعنا في التركيب",
 "pro.join.t":"نلوّجو على عشرة مركّبين باش نبداو.","pro.join.p":"الشرط: الشركة متاعك مسجّلة في قائمة ANME متاع المركّبين المؤهّلين. حتى خلاص قبل قبول الستاغ؛ أوّل تسليمات مبرمجة في النص الأوّل من 2027.",
 "pro.btn":"ولّي شريك",

 "ab.eyebrow":"شكون احنا","ab.title":"الرؤية متاعنا: طاقة شمسية تشدّ وقت القصّة.",
 "ab.v1.t":"الدار","ab.v1.p":"برودة الفريجيدار، الضو، الماء، الكونكسيون متاع الصغار: الدوائر المؤمّنة متاعك تكمّل وقت القصّان.",
 "ab.v2.t":"الصحّة","ab.v2.p":"صيدلية، عيادة، مخبر يحافظو على سلسلة التبريد والمعدّات متاعهم.",
 "ab.v3.t":"الخدمة","ab.v3.p":"حانوت، كوشة، مكتب يكمّلو يخدمو الحرفاء متاعهم.",
 "ab.m.eyebrow":"المهمّة متاعنا",
 "ab.m.q":"نعطيو للتقنيين المرخّصين باتريات شمسية مقبولة من الستاغ، بمدّة تبديل مكتوبة في العقد، باش الحرفاء متاعهم يبقى عندهم الضو، بالقانون، وقت القصّة.",
 "ab.w1.t":"ملف الستاغ","ab.w1.p":"SolarMei تحطّ ملف الستاغ متاع المعدّات؛ والتقني المرخّص متاعك يحطّ ملف الدار. عمرنا ما نركّبو برّا القانون.",
 "ab.w2.t":"ستوك في تونس: الهدف متاعنا","ab.w2.p":"من أوّل التوصيلات: حتى وعد من غير ستوك.",
 "ab.w3.t":"مدّة تبديل مكتوبة","ab.w3.p":"قطع غيار في تونس، ومدّة محسوبة ومنشورة.",
 "ab.w4.t":"مكتوب في العقد","ab.w4.p":"ضمان مسنود على الصانع، مطلوب بالكتيبة لتونس.",
 "ab.who1.t":"زوز شركات","ab.who1.p":"SolarMei، شركة SARL في طور التأسيس في تونس، تبيع وتضمن. Anchor Consulting في باريس، تختار، تشري وتراقب المنتوجات عند الصنّاع.",
 "ab.who2.t":"الفريق","ab.who2.p":"أسامة، المؤسّس، مهندس، ثمانية سنين في الطاقة. فاطمة، مهندسة، في تونس.",
 "ab.who3.t":"وين","ab.who3.p":"تونس الكبرى قبل كل شي، مع تقنيين مرخّصين شركاء. وغدوة: المغرب العربي والمتوسط.",

 "cta.eyebrow":"نحكيو","cta.title":"خلّي النومرو متاعك، SolarMei تعاود تكلّمك.",
 "cta.p1":"SolarMei تكلّمك في ظرف 3 أيّام خدمة، بالفرنسي ولا بالدارجة؛ الدراسة في دارك تجي بعد قبول الستاغ (الهدف: النص الأوّل من 2027)؛ حتى شي ما تخلّصو قبل ما تصحّح.",
 "cta.p2":"SolarMei هي اللي تكلّمك بروحها؛ وتقني مرخّص من ANME من جهتك يعمل الدراسة في دارك من أوّل التركيبات.",
 "cta.who":"SolarMei SARL (تونس، في طور التأسيس) تبيع بالدينار. المنتوجات تختارها، تشريها وتراقبها Anchor Consulting (باريس).",
 "f.nom":"الاسم","f.tel":"التليفون / واتساب","f.cc":"مفتاح البلاد","f.gouv":"الولاية","f.gouvPh":"اختار…","f.gouvOut":"برّا تونس",
 "f.kit":"الكيت اللي اخترتو:","f.kitX":"نحّي الكيت","f.lieu":"شنوّة البلاصة","l.maison":"دار","l.appart":"أبارتمان","l.commerce":"حانوت ولا مكتب","l.pro":"أنا تقني مركّب","f.app":"الأجهزة اللي تحبّها تخدم وقت القصّة","a.frigo":"الفريجيدار","a.lum":"الضو والبوكس","a.tele":"التلفزة","a.ventil":"الفنتيلاتور","a.clim":"المكيّف","a.pompe":"بومبة الماء","f.pv":"عندك ألواح شمسية مركّبة؟","pv.oui":"إيه","pv.non":"لا","pv.nsp":"ما نعرفش","f.rappel":"بأي لغة نكلموك","r.fr":"بالفرنسي","r.darija":"بالدارجة","r.en":"بالأنقليزي","f.consent":"نقبل اللي SolarMei تستعمل المعلومات هاذي كان باش تعاود تكلّمني على الطلب متاعي. ما تتباعش وما تتعطاش لحدّ؛ نجّم نطلب نفسخها على contact@solarmei.com (القانون الأساسي 2004-63).",
 "f.send":"كلّموني","f.sending":"قاعد يتبعث…",
 "wa.btn":"واتساب SolarMei","wa.msg":"عسلامة SolarMei، نحب تكلّموني على باتري شمسية.",

 "f.ok":"يعيشك، الطلب متاعك تبعث.",
 "f.mailto":"الميساجري متاعك تتحلّ والطلب حاضر: باقي كان تبعثو. وإلا اكتبلنا على contact@solarmei.com.",
 "f.err":"الطلب ما تبعثش. اكتبلنا على contact@solarmei.com.",
 "ft.tag":"باتريات شمسية للديار، في تونس. Plug into the sun.",
 "ft.h1":"افهم","ft.h2":"SolarMei","ft.h3":"اتصل بينا",
 "ft.legal":"© 2026 SolarMei · تونس","ft.mentions":"المعطيات القانونية","ft.privacy":"الخصوصية",
 "ft.note":"سوم المعدّات يتنشر قبل أوّل تركيبات، نفس السوم للناس الكل. قدّاش تشدّ: تقديرات، بباتري مشحونة وبلاش شمس؛ التقني متاعك يحسب الحالة متاعك."
}};

const GOUVS = [['Ariana','أريانة'],['Béja','باجة'],['Ben Arous','بن عروس'],['Bizerte','بنزرت'],['Gabès','قابس'],['Gafsa','قفصة'],['Jendouba','جندوبة'],['Kairouan','القيروان'],['Kasserine','القصرين'],['Kébili','قبلي'],['Le Kef','الكاف'],['Mahdia','المهدية'],['La Manouba','منوبة'],['Médenine','مدنين'],['Monastir','المنستير'],['Nabeul','نابل'],['Sfax','صفاقس'],['Sidi Bouzid','سيدي بوزيد'],['Siliana','سليانة'],['Sousse','سوسة'],['Tataouine','تطاوين'],['Tozeur','توزر'],['Tunis','تونس'],['Zaghouan','زغوان']];

/* Indicatifs téléphoniques (ISO → indicatif). Pays absents de la liste : Tunisie par défaut. */
const DIALS = {TN:'216',DZ:'213',MA:'212',LY:'218',EG:'20',MR:'222',FR:'33',IT:'39',DE:'49',BE:'32',CH:'41',LU:'352',NL:'31',ES:'34',PT:'351',GB:'44',IE:'353',AT:'43',SE:'46',NO:'47',DK:'45',FI:'358',PL:'48',CZ:'420',GR:'30',MT:'356',TR:'90',CA:'1',US:'1',SA:'966',AE:'971',QA:'974',KW:'965',BH:'973',OM:'968',JO:'962',LB:'961',IQ:'964',SY:'963',PS:'970',SN:'221',CI:'225',ML:'223',BF:'226',NE:'227',CM:'237',GA:'241',CG:'242',CD:'243',TD:'235',GN:'224',BJ:'229',TG:'228',MG:'261',NG:'234',GH:'233',KE:'254',ZA:'27',CN:'86',JP:'81',KR:'82',IN:'91',PK:'92',ID:'62',MY:'60',RU:'7',UA:'380',RO:'40',BR:'55',AU:'61'};
let SM_CC = 'TN';
let smCcTouched = false;

let lang = 'fr';
function T(k){
  const d = I18N[lang]; let v = (d[k] !== undefined) ? d[k] : I18N.fr[k];
  /* typographie française : espace insécable avant : ; ? ! */
  if(lang === 'fr' && typeof v === 'string') v = v.replace(/ ([:;?!])/g, '\u00A0$1');
  return v;
}

function smFlag(iso){ return String.fromCodePoint(...[...iso].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)); }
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
async function smDetectCc(){
  try{
    const r = await fetch('/cdn-cgi/trace', {cache: 'no-store'});
    if(r.ok){ const m = (await r.text()).match(/^loc=([A-Z]{2})$/m); if(m && DIALS[m[1]]) SM_CC = m[1]; }
  }catch(e){}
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
    if(rtl) t.setAttribute('direction', 'rtl'); else t.removeAttribute('direction');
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
function smSchemasLang(){ document.querySelectorAll('.schema svg').forEach(smSchemaLang); }
async function smLoadSchemas(){
  const figs = [...document.querySelectorAll('figure[data-schema]')];
  const cache = {};
  await Promise.all(figs.map(async fig => {
    const url = fig.dataset.schema;
    try{
      if(!cache[url]) cache[url] = fetch(url).then(r => r.ok ? r.text() : Promise.reject(r.status));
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

function applyLang(l){
  lang = I18N[l] ? l : 'fr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = T(el.getAttribute('data-i18n')); if(v !== undefined) el.textContent = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = T(el.getAttribute('data-i18n-alt')); if(v !== undefined) el.alt = v; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = T(el.getAttribute('data-i18n-aria')); if(v !== undefined) el.setAttribute('aria-label', v); });
  smRappelDefaut(); smWaLinks();
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  document.documentElement.lang = lang === 'ar' ? 'ar-TN' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  smFillGouvs(); smFillCc(); smSchemasLang();
  document.querySelectorAll('.form-ok').forEach(el => { el.textContent = ''; el.className = el.className.replace(/\s?is-(ok|err|info)/g, ''); });
  document.dispatchEvent(new CustomEvent('smlang', {detail: lang}));
}

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
document.getElementById('burger').addEventListener('click', () => document.getElementById('navlinks').classList.toggle('open'));
document.querySelectorAll('#navlinks a').forEach(a => a.addEventListener('click', () => document.getElementById('navlinks').classList.remove('open')));
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* WhatsApp SolarMei : lien wa.me avec un message prérempli dans la langue du site. */
const SM_WA = '33635321561';
function smWaLinks(){
  const href = 'https://wa.me/' + SM_WA + '?text=' + encodeURIComponent(T('wa.msg') || '');
  document.querySelectorAll('a.wa').forEach(a => { a.href = href; });
}

/* Préselectionne le type de lieu (ex. « Je suis installateur » depuis la section Installateurs) */
function smPreselect(v){ const s = document.getElementById('d-lieu'); if(s) s.value = v; }

/* Langue du rappel : suit la langue du site tant que le visiteur ne l'a pas choisie. */
let smRappelTouched = false;
function smRappelDefaut(){
  if(smRappelTouched) return;
  const v = lang === 'ar' ? 'darija' : lang;
  const r = document.querySelector('#devis input[name="rappel"][value="' + v + '"]');
  if(r) r.checked = true;
}

function smStatus(form, kind, text){
  const box = form.querySelector('.form-ok');
  box.className = box.className.replace(/\s?is-(ok|err|info)/g, '') + ' is-' + kind;
  box.textContent = text;
}

/* Envoie une demande : Web3Forms si la clé est renseignée, sinon messagerie du visiteur (mailto). */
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
    smStatus(form, 'ok', T('f.ok'));
    const cc = form.cc ? form.cc.value : null;
    form.reset(); smFillGouvs(); smRappelTouched = false; smRappelDefaut();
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
  const fr = k => I18N.fr[k] || k;
  const coches = [...f.querySelectorAll('input[name="app"]:checked')].map(c => fr('a.' + c.value)).join(', ');
  const val = n => { const r = f.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
  smEnvoyer(f, 'Demande de rappel — ' + f.nom.value + (f.kit.value ? ' — ' + f.kit.value : ''), {
    'Prénom': f.nom.value, 'Téléphone / WhatsApp': smTel(f), 'Gouvernorat': f.gouv.value,
    'Lieu': fr('l.' + f.lieu.value), 'Appareils à garder': coches,
    'Panneaux déjà posés': fr('pv.' + val('pv')), 'Langue du rappel': fr('r.' + val('rappel')),
    'Kit choisi': f.kit.value, 'Consentement (loi 2004-63)': f.consent.checked ? 'oui' : 'non',
    'Langue du site': lang.toUpperCase()
  });
}
document.querySelectorAll('#devis input[name="rappel"]').forEach(r => r.addEventListener('change', () => { smRappelTouched = true; }));

applyLang('fr');
smLoadSchemas();
smDetectCc();
