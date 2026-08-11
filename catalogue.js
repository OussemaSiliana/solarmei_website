/* SolarMei — Catalogue "Nos solutions tout-en-un" · FR / EN / AR-tunisien · devise liée à la langue */
const TAUX_DT = 3.4; /* 1 € = 3,4 DT — seul endroit à modifier */

const CAT_L = {
 fr:{
  eyebrow:'Catalogue', title:'Nos solutions tout-en-un',
  lead:'Des équipements sélectionnés avec rigueur, livrés prêts à brancher ou posés par un installateur qualifié partenaire.',
  foyer:'🏠 Notre foyer de référence : frigo (≈1,2 kWh/jour) · machine à laver (3 cycles/sem.) · 2 climatiseurs inverter (4 h/jour chacun l\u2019été) · TV + box + éclairage. ≈ 14 kWh/jour l\u2019été. Production solaire en Tunisie : ≈ 1 600 kWh/an par kWc.',
  from:'à partir de', details:'Détails', indic:'Prix indicatif — confirmé lors du rappel',
  usage:'Usage', specs:'Caractéristiques techniques', power:'Puissance', price:'Prix',
  plus:'Les +', roi:'ROI & gains', foyerType:'Sur le foyer de référence', origin:'Origine & fabrication', roiLab:'Retour sur investissement',
  add:'Ajouter au panier', call:'Être rappelé', added:'Ajouté au panier',
  note:'Estimations basées sur le foyer de référence et l\u2019ensoleillement moyen tunisien (~1 600 kWh/an/kWc). Prix confirmés lors du rappel.',
  cart:'Panier', cartEmpty:'Votre panier est vide.', cartTitle:'Votre sélection', total:'Total indicatif',
  fNom:'Nom et prénom', fTel:'Téléphone (+216)', fGouv:'Gouvernorat', fUsage:'Votre usage',
  fUsagePh:'Ex. coupures fréquentes, réduire la facture, alimenter une clim…',
  send:'Demander à être rappelé', ok:'On vous rappelle sous 24 h. Merci !',
  remove:'Retirer', close:'Fermer'
 },
 en:{
  eyebrow:'Catalogue', title:'Our all-in-one solutions',
  lead:'Carefully selected equipment, delivered ready to plug in or fitted by a qualified partner installer.',
  foyer:'🏠 Our reference household: fridge (≈1.2 kWh/day) · washing machine (3 cycles/week) · 2 inverter air conditioners (4 h/day each in summer) · TV + router + lighting. ≈ 14 kWh/day in summer. Solar output in Tunisia: ≈ 1,600 kWh/year per kWp.',
  from:'from', details:'Details', indic:'Indicative price — confirmed on callback',
  usage:'Use case', specs:'Technical specifications', power:'Power', price:'Price',
  plus:'Highlights', roi:'ROI & savings', foyerType:'On the reference household', origin:'Origin & manufacturing', roiLab:'Payback',
  add:'Add to cart', call:'Request a callback', added:'Added to cart',
  note:'Estimates based on the reference household and average Tunisian sunlight (~1,600 kWh/year/kWp). Prices confirmed on callback.',
  cart:'Cart', cartEmpty:'Your cart is empty.', cartTitle:'Your selection', total:'Indicative total',
  fNom:'Full name', fTel:'Phone (+216)', fGouv:'Governorate', fUsage:'Your use case',
  fUsagePh:'E.g. frequent outages, cut the bill, run an air conditioner…',
  send:'Request a callback', ok:'We\u2019ll call you back within 24 h. Thank you!',
  remove:'Remove', close:'Close'
 },
 ar:{
  eyebrow:'الكاتالوغ', title:'الحلول متاعنا الكل في واحد',
  lead:'تجهيزات مختارة بالدقة، تجيك حاضرة تبرنشيها ولا يركبها معانا تقني مؤهل.',
  foyer:'🏠 الدار المرجع متاعنا: فريجيدير (≈1,2 كيلوواط/نهار) · ماكينة الغسيل (3 مرات في الجمعة) · زوز مكيفات إنفرتر (4 سوايع في النهار الواحد في الصيف) · تلفزة + بوكس + ضو. ≈ 14 كيلوواط في النهار في الصيف. الإنتاج الشمسي في تونس: ≈ 1 600 كيلوواط في العام على كل كيلوواط مركب.',
  from:'من', details:'التفاصيل', indic:'السوم تقريبي — نأكدوه كي نكلموك',
  usage:'الاستعمال', specs:'الخصائص التقنية', power:'القدرة', price:'السوم',
  plus:'الزايد', roi:'المردود والربح', foyerType:'على الدار المرجع', origin:'الأصل والتصنيع', roiLab:'مردود الاستثمار',
  add:'زيدها للسلة', call:'كلمني', added:'تزادت للسلة',
  note:'التقديرات محسوبة على الدار المرجع وعلى معدل الشمس في تونس (~1 600 كيلوواط/عام/كيلوواط مركب). الأسوام نأكدوها كي نكلموك.',
  cart:'السلة', cartEmpty:'السلة فارغة.', cartTitle:'الاختيار متاعك', total:'المجموع التقريبي',
  fNom:'الاسم واللقب', fTel:'التليفون (216+)', fGouv:'الولاية', fUsage:'الاستعمال متاعك',
  fUsagePh:'مثال: القطعة تجي بالكثرة، نحب أنقص الفاتورة، نشغّل مكيف…',
  send:'أحب تكلموني', ok:'نكلموك في 24 ساعة. شكرا!',
  remove:'نحّيها', close:'سكّر'
 }
};

const PRODUITS = [
 {id:'ac70', roiShort:{"fr":"Produit de secours — ≈ 28 €/an de solaire","en":"Backup product — ≈ €28/year of solar","ar":"منتج إنقاذ — ≈ 28 € في العام"}, origin:{"fr":"BLUETTI — marque chinoise (Shenzhen, PowerOak). Cellules LFP EVE/CATL, assemblage Chine. Conformité CE/RoHS, prise EU.","en":"BLUETTI — Chinese brand (Shenzhen, PowerOak). EVE/CATL LFP cells, assembled in China. CE/RoHS compliant, EU plug.","ar":"BLUETTI — ماركة صينية (شنجن، PowerOak). خلايا LFP من EVE/CATL، التركيب في الصين. مطابقة CE/RoHS، بريز أوروبي."}, brand:'BLUETTI', name:'AC70 + panneau pliable 200 W', eur:830, power:'1 000 W',
  powerSub:{fr:'pointe 2 000 W', en:'2,000 W peak', ar:'ذروة 2 000 واط'},
  badge:{fr:'Secours · 768 Wh', en:'Backup · 768 Wh', ar:'إنقاذ · 768 واط/ساعة'},
  usage:{fr:'L\u2019assurance anti-coupure immédiate. Zéro installation : on branche frigo, box, TV, lumières dessus quand le courant saute.',
         en:'Immediate outage insurance. Zero installation: plug the fridge, router, TV and lights into it when the power goes.',
         ar:'الضمانة ضد القطعة، وقتها وقتها. حتى تركيب ما فيهاش: تبرنشي الفريجيدير، البوكس، التلفزة والضو عليها كي يقطع الضو.'},
  specs:{"fr":["Batterie LFP 768 Wh · > 3 000 cycles à 80 %","Sortie AC pure sine 1 000 W · pointe 2 000 W","Entrée solaire max 500 W (MPPT intégré)","Panneau pliable 200 W monocristallin (IP65)","Recharge secteur 80 % en 45 min · 100 % en 75 min","Sorties : 2× AC, 2× USB-C 100 W, USB-A, 12 V","Poids 10,2 kg · 31 × 21 × 25 cm","Garantie 5 ans"],"en":["768 Wh LFP battery · > 3,000 cycles at 80 %","1,000 W pure sine AC output · 2,000 W peak","Max solar input 500 W (built-in MPPT)","200 W monocrystalline folding panel (IP65)","Mains recharge 80 % in 45 min · 100 % in 75 min","Outputs: 2× AC, 2× USB-C 100 W, USB-A, 12 V","Weight 10.2 kg · 31 × 21 × 25 cm","5-year warranty"],"ar":["بطارية LFP 768 واط/ساعة · أكثر من 3 000 دورة على 80 %","خروج AC نقي 1 000 واط · ذروة 2 000 واط","دخول شمسي أقصى 500 واط (MPPT مدمج)","لوح قابل للطي 200 واط مونوكريستالين (IP65)","يعمّر من الشبكة 80 % في 45 دقيقة · 100 % في 75 دقيقة","مخارج: 2× AC، 2× USB-C 100 واط، USB-A، 12 فولت","الوزن 10,2 كغ · 31 × 21 × 25 صم","ضمان 5 سنين"]},
  foyer:{fr:'Tient frigo + box + TV + éclairage pendant 4-6 h de coupure (clims exclues sur ce format).',
         en:'Runs fridge + router + TV + lighting for 4-6 h of outage (air conditioners not covered at this size).',
         ar:'تشدّ الفريجيدير + البوكس + التلفزة + الضو من 4 لـ6 سوايع وقت القطعة (المكيف ما يدخلش في هذا الحجم).'},
  plus:{fr:['Aucune démarche','Transportable','Se recharge au soleil'],
        en:['No paperwork','Portable','Recharges from the sun'],
        ar:['ما فيها لا ورق لا إجراءات','تتنقل معاك','تعمّر بالشمس']},
  roi:{fr:'Produit d\u2019assurance, pas d\u2019économie (~28 €/an de solaire) — sa valeur : aliments sauvés, soirées normales.',
       en:'An insurance product, not a savings one (~€28/year of solar) — its value: food saved, normal evenings.',
       ar:'هذا منتج ضمانة، ماهوش منتج توفير (~28 € في العام من الشمس) — قيمتو: الماكلة ما تخسرش، والليل يتعدّى عادي.'}},

 {id:'sb3', roiShort:{"fr":"≈ 155 €/an · ROI ≈ 13 ans","en":"≈ €155/year · payback ≈ 13 years","ar":"≈ 155 € في العام · مردود ≈ 13 عام"}, origin:{"fr":"ANKER SOLIX — marque chinoise (Anker Innovations, Changsha/Shenzhen), R&D et SAV Europe (Allemagne). Cellules LFP grade A, assemblage Chine. Certifié CE, VDE-AR-N 4105.","en":"ANKER SOLIX — Chinese brand (Anker Innovations, Changsha/Shenzhen), European R&D and support (Germany). Grade-A LFP cells, assembled in China. CE, VDE-AR-N 4105 certified.","ar":"ANKER SOLIX — ماركة صينية (Anker Innovations، تشانغشا/شنجن)، بحث ودعم في أوروبا (ألمانيا). خلايا LFP درجة A، التركيب في الصين. مطابقة CE و VDE-AR-N 4105."}, brand:'ANKER SOLIX', name:'Solarbank 3 + 2 panneaux 540 W', eur:2070, power:'1 200 W',
  powerSub:{fr:'sortie continue', en:'continuous output', ar:'خروج متواصل'},
  badge:{fr:'Stockage extensible · 16 kWh', en:'Expandable storage · 16 kWh', ar:'تخزين يتوسّع · 16 كيلوواط/ساعة'},
  usage:{fr:'La centrale de terrasse intelligente — produit le jour, stocke, restitue le soir, tient les essentiels pendant la coupure.',
         en:'The smart terrace power station — produces by day, stores, gives back in the evening, keeps the essentials running during an outage.',
         ar:'المحطة الذكية متاع التراس — تنتج في النهار، تخزّن، وترجّع في الليل، وتشدّ الضروري وقت القطعة.'},
  specs:{"fr":["Batterie LFP 2 688 Wh · extensible à ~16 kWh (modules 1 600 Wh)","> 6 000 cycles · 15 ans de durée de vie annoncée","Onduleur hybride 1 200 W · MPPT 4 entrées","2 panneaux monocristallins 540 W = 1,08 kWc","Pilotage IA par app (prévision météo, tarifs, priorités)","Étanchéité IP65 · fonctionnement −20 à +55 °C","Garantie 10 ans"],"en":["2,688 Wh LFP battery · expandable to ~16 kWh (1,600 Wh modules)","> 6,000 cycles · 15-year stated lifespan","1,200 W hybrid inverter · 4-input MPPT","2 × 540 W monocrystalline panels = 1.08 kWp","AI control via app (weather forecast, tariffs, priorities)","IP65 rated · operates −20 to +55 °C","10-year warranty"],"ar":["بطارية LFP 2 688 واط/ساعة · تتوسّع حتى ~16 كيلوواط/ساعة (موديلات 1 600)","أكثر من 6 000 دورة · عمر معلن 15 عام","أندولور هجين 1 200 واط · MPPT بـ4 مداخل","زوز ألواح مونوكريستالين 540 واط = 1,08 كيلوواط","تحكّم بالذكاء الاصطناعي (توقّع الطقس، التعريفة، الأولويات)","عزل IP65 · يخدم من −20 حتى +55 °م","ضمان 10 سنين"]},
  foyer:{fr:'≈ 1 700 kWh/an = frigo + machine à laver + box/TV + éclairage à l\u2019année ; en coupure : ces essentiels + 1 clim ~2 h.',
         en:'≈ 1,700 kWh/year = fridge + washing machine + router/TV + lighting all year; during an outage: those essentials + 1 A/C for ~2 h.',
         ar:'≈ 1 700 كيلوواط في العام = فريجيدير + ماكينة غسيل + بوكس/تلفزة + ضو طول العام؛ ووقت القطعة: هذا الكل + مكيف واحد ~ساعتين.'},
  plus:{fr:['Évolutif sans rien remplacer','Meilleure app du marché','Design'],
        en:['Expandable without replacing anything','Best app on the market','Design'],
        ar:['تتوسّع بلا ما تبدّل شي','أحسن أبليكاسيون في السوق','ديزاين']},
  roi:{fr:'≈ 150-160 €/an d\u2019économie → ~13 ans sur la facture seule ; se choisit pour le combiné économies + coupures réglées + évolutivité.',
       en:'≈ €150-160/year saved → ~13 years on the bill alone; chosen for the combination of savings + outages solved + expandability.',
       ar:'≈ 150-160 € توفير في العام → ~13 عام على الفاتورة وحدها؛ تتاخذ على التوليفة: توفير + القطعة محلولة + قابلة للتوسيع.'}},

 {id:'ef800', roiShort:{"fr":"≈ 118 €/an · ROI ≈ 5,5–6 ans","en":"≈ €118/year · payback ≈ 5.5–6 years","ar":"≈ 118 € في العام · مردود ≈ 5,5–6 سنين"}, origin:{"fr":"ECOFLOW — marque chinoise (Shenzhen), filiale européenne (Pays-Bas). Micro-onduleur et panneaux assemblés en Chine, cellules TOPCon. Certifié CE, NF C 15-100 compatible, VDE-AR-N 4105.","en":"ECOFLOW — Chinese brand (Shenzhen), European subsidiary (Netherlands). Micro-inverter and panels assembled in China, TOPCon cells. CE certified, NF C 15-100 compatible, VDE-AR-N 4105.","ar":"ECOFLOW — ماركة صينية (شنجن)، فرع أوروبي (هولندا). الميكرو أندولور والألواح مركّبين في الصين، خلايا TOPCon. مطابقة CE، متوافقة NF C 15-100 و VDE-AR-N 4105."}, brand:'ECOFLOW', name:'Kit balcon 800 W', eur:660, power:'800 W',
  powerSub:{fr:'micro-onduleur', en:'micro-inverter', ar:'ميكرو أندولور'},
  badge:{fr:'ROI ≈ 5,5–6 ans', en:'ROI ≈ 5.5–6 years', ar:'مردود ≈ 5,5–6 سنين'},
  usage:{fr:'L\u2019entrée dans le solaire — produire dès demain, au meilleur prix. Prêt à recevoir une batterie plus tard.',
         en:'The way into solar — producing from tomorrow, at the best price. Ready to take a battery later.',
         ar:'الدخلة للشمسي — تنتج من غدوة، وبأحسن سوم. وحاضرة تقبل بطارية من بعد.'},
  specs:{"fr":["Micro-onduleur 800 W · rendement ≈ 96,5 %","2 panneaux monocristallins 400 W (cellules TOPCon)","Production ≈ 1 280 kWh/an sous 1 600 kWh/kWc","Pré-câblé, prise Schuko · pose ≈ 1 h sans électricien","Suivi de production par app (Wi-Fi/Bluetooth)","Panneaux IP68 · résistance grêle et vent 2 400 Pa","Garantie 10 ans (panneaux 25 ans de rendement)"],"en":["800 W micro-inverter · ≈ 96.5 % efficiency","2 × 400 W monocrystalline panels (TOPCon cells)","Output ≈ 1,280 kWh/year at 1,600 kWh/kWp","Pre-wired, Schuko plug · ≈ 1 h install, no electrician","Production monitoring via app (Wi-Fi/Bluetooth)","IP68 panels · hail and 2,400 Pa wind resistant","10-year warranty (25-year panel output)"],"ar":["ميكرو أندولور 800 واط · مردود ≈ 96,5 %","زوز ألواح مونوكريستالين 400 واط (خلايا TOPCon)","إنتاج ≈ 1 280 كيلوواط في العام على 1 600 كيلوواط/كيلوواط","مسلّكة مسبقا، بريز Schuko · التركيب ≈ ساعة بلا كهربائي","متابعة الإنتاج بالأبليكاسيون (واي فاي/بلوتوث)","ألواح IP68 · تقاوم البرد والريح 2 400 پاسكال","ضمان 10 سنين (مردود الألواح 25 عام)"]},
  foyer:{fr:'≈ 1 280 kWh/an = frigo + machine à laver + box/TV effacés de la facture.',
         en:'≈ 1,280 kWh/year = fridge + washing machine + router/TV wiped off the bill.',
         ar:'≈ 1 280 كيلوواط في العام = فريجيدير + ماكينة غسيل + بوكس/تلفزة يتمحيوا من الفاتورة.'},
  plus:{fr:['Meilleur prix au watt','Réversible','Upgrade batterie possible'],
        en:['Best price per watt','Reversible','Battery upgrade possible'],
        ar:['أحسن سوم على الواط','تقدر ترجّعها','تنجّم تزيدها بطارية']},
  roi:{fr:'≈ 115-120 €/an → RETOUR EN ≈ 5,5-6 ANS, puis ~15 ans de production quasi gratuite. Le champion du retour sur investissement.',
       en:'≈ €115-120/year → PAYBACK IN ≈ 5.5-6 YEARS, then ~15 years of near-free production. The ROI champion.',
       ar:'≈ 115-120 € في العام → ترجع فلوسك في ≈ 5,5-6 سنين، ومن بعد ~15 عام إنتاج تقريبا بالباطل. بطل المردود.'}},

 {id:'ak890', roiShort:{"fr":"≈ 130 €/an · ROI ≈ 6 ans","en":"≈ €130/year · payback ≈ 6 years","ar":"≈ 130 € في العام · مردود ≈ 6 سنين"}, origin:{"fr":"ANKER SOLIX — marque chinoise (Anker Innovations), R&D et SAV Europe (Allemagne). Panneaux et micro-onduleur assemblés en Chine. Certifié CE, VDE-AR-N 4105.","en":"ANKER SOLIX — Chinese brand (Anker Innovations), European R&D and support (Germany). Panels and micro-inverter assembled in China. CE, VDE-AR-N 4105 certified.","ar":"ANKER SOLIX — ماركة صينية (Anker Innovations)، بحث ودعم في أوروبا (ألمانيا). الألواح والميكرو أندولور مركّبين في الصين. مطابقة CE و VDE-AR-N 4105."}, brand:'ANKER SOLIX', name:'Kit balcon 890 W', eur:800, power:'800 W',
  powerSub:{fr:'2 panneaux 445 W', en:'2 × 445 W panels', ar:'زوز ألواح 445 واط'},
  badge:{fr:'890 W · 2 × 445 W', en:'890 W · 2 × 445 W', ar:'890 واط · 2 × 445 واط'},
  usage:{fr:'Même principe que le kit 800 W, en plus puissant, conçu d\u2019origine pour accueillir la batterie Solarbank le jour venu.',
         en:'Same principle as the 800 W kit, more powerful, designed from the start to take the Solarbank battery when the time comes.',
         ar:'نفس فكرة الـ800 واط، أما أقوى، ومصمّمة من الأصل تقبل بطارية Solarbank كي تحب.'},
  specs:{"fr":["Micro-onduleur 800 W · rendement ≈ 96,5 %","2 panneaux monocristallins 445 W = 890 Wc","Production ≈ 1 420 kWh/an sous 1 600 kWh/kWc","Fixation balcon/terrasse incluse (angle réglable)","Prêt pour batterie Solarbank sans rien remplacer","Panneaux IP68 · charge neige/vent 5 400 / 2 400 Pa","Garantie 10 ans (panneaux 15 ans produit, 25 ans rendement)"],"en":["800 W micro-inverter · ≈ 96.5 % efficiency","2 × 445 W monocrystalline panels = 890 Wp","Output ≈ 1,420 kWh/year at 1,600 kWh/kWp","Balcony/terrace mount included (adjustable angle)","Solarbank-battery ready, nothing to replace","IP68 panels · 5,400 / 2,400 Pa snow/wind load","10-year warranty (15-year panel product, 25-year output)"],"ar":["ميكرو أندولور 800 واط · مردود ≈ 96,5 %","زوز ألواح مونوكريستالين 445 واط = 890 واط","إنتاج ≈ 1 420 كيلوواط في العام على 1 600 كيلوواط/كيلوواط","تثبيت للبالكون/التراس موجود (زاوية تتعدّل)","حاضرة لبطارية Solarbank بلا ما تبدّل شي","ألواح IP68 · تحمّل ثلج/ريح 5 400 / 2 400 پاسكال","ضمان 10 سنين (اللوح 15 عام، المردود 25 عام)"]},
  foyer:{fr:'≈ 1 420 kWh/an = les essentiels + une partie éclairage/petits appareils.',
         en:'≈ 1,420 kWh/year = the essentials + part of the lighting/small appliances.',
         ar:'≈ 1 420 كيلوواط في العام = الضروري + شية من الضو والأجهزة الصغيرة.'},
  plus:{fr:['Qualité de fabrication supérieure','Chemin d\u2019évolution garanti sans rien jeter'],
        en:['Superior build quality','A guaranteed upgrade path with nothing thrown away'],
        ar:['جودة صناعة أعلى','طريق توسيع مضمون بلا ما تلوّح شي']},
  roi:{fr:'≈ 125-135 €/an → retour ≈ 6 ans.', en:'≈ €125-135/year → payback ≈ 6 years.',
       ar:'≈ 125-135 € في العام → ترجع فلوسك في ≈ 6 سنين.'}},

 {id:'zd2000', roiShort:{"fr":"+ 30–45 €/an · autonomie du soir","en":"+ €30–45/year · evening autonomy","ar":"+ 30–45 € في العام · استقلالية الليل"}, origin:{"fr":"ZENDURE — marque chinoise (Shenzhen), filiale européenne (Allemagne). Cellules LFP grade A, assemblage Chine. Certifié CE, VDE-AR-N 4105, IP65.","en":"ZENDURE — Chinese brand (Shenzhen), European subsidiary (Germany). Grade-A LFP cells, assembled in China. CE, VDE-AR-N 4105, IP65 certified.","ar":"ZENDURE — ماركة صينية (شنجن)، فرع أوروبي (ألمانيا). خلايا LFP درجة A، التركيب في الصين. مطابقة CE و VDE-AR-N 4105 و IP65."}, brand:'ZENDURE', name:'SolarFlow Hyper 2000', eur:1450, power:'1 200 W',
  powerSub:{fr:'puissance de sortie', en:'output power', ar:'قدرة الخروج'},
  badge:{fr:'Batterie additionnelle · 23 kWh', en:'Add-on battery · 23 kWh', ar:'بطارية إضافية · 23 كيلوواط/ساعة'},
  usage:{fr:'La batterie qui s\u2019insère entre les panneaux et la prise — s\u2019ajoute à n\u2019importe quel kit existant sans rien remplacer.',
         en:'The battery that sits between the panels and the socket — adds to any existing kit without replacing anything.',
         ar:'البطارية اللي تتحل بين الألواح والبريز — تتزاد على أي كيت موجود بلا ما تبدّل شي.'},
  specs:{"fr":["Batterie LFP 2 kWh · extensible à ~23 kWh","Sortie 1 200 W · entrée solaire 2 × 1 200 W MPPT","S’insère entre panneaux et prise : compatible tout kit","> 6 000 cycles · 15 ans de durée de vie annoncée","Chauffage batterie intégré (fonctionne jusqu’à −20 °C)","Étanchéité IP65 · pilotage et priorités par app","Garantie 10 ans"],"en":["2 kWh LFP battery · expandable to ~23 kWh","1,200 W output · 2 × 1,200 W MPPT solar input","Sits between panels and socket: fits any kit","> 6,000 cycles · 15-year stated lifespan","Built-in battery heater (works down to −20 °C)","IP65 rated · app control and priorities","10-year warranty"],"ar":["بطارية LFP 2 كيلوواط/ساعة · تتوسّع حتى ~23 كيلوواط/ساعة","خروج 1 200 واط · دخول شمسي 2 × 1 200 واط MPPT","تتحلّ بين الألواح والبريز: تمشي مع أي كيت","أكثر من 6 000 دورة · عمر معلن 15 عام","تسخين بطارية مدمج (تخدم حتى −20 °م)","عزل IP65 · تحكّم وأولويات بالأبليكاسيون","ضمان 10 سنين"]},
  foyer:{fr:'Déplace la production du jour vers le soir ; tient frigo + box + TV + éclairage 6-8 h de coupure, extensible jusqu\u2019à couvrir une clim.',
         en:'Shifts daytime production to the evening; runs fridge + router + TV + lighting for 6-8 h of outage, expandable to cover an A/C.',
         ar:'تنقّل إنتاج النهار للليل؛ تشدّ الفريجيدير + البوكس + التلفزة + الضو من 6 لـ8 سوايع وقت القطعة، وتتوسّع حتى تشدّ مكيف.'},
  plus:{fr:['Transforme un kit existant en système à batterie','Extension record'],
        en:['Turns an existing kit into a battery system','Record expandability'],
        ar:['تحوّل كيت موجود لنظام ببطارية','توسيع قياسي']},
  roi:{fr:'+30-45 €/an en autoconsommation — sa vraie valeur : l\u2019autonomie du soir et la coupure réglée.',
       en:'+€30-45/year in self-consumption — its real value: evening autonomy and outages solved.',
       ar:'+30-45 € في العام من الاستهلاك الذاتي — قيمتها الحقيقية: استقلالية الليل، والقطعة محلولة.'}}
];

const GOUVS = ['Ariana','Béja','Ben Arous','Bizerte','Gabès','Gafsa','Jendouba','Kairouan','Kasserine','Kébili','Le Kef','Mahdia','La Manouba','Médenine','Monastir','Nabeul','Sfax','Sidi Bouzid','Siliana','Sousse','Tataouine','Tozeur','Tunis','Zaghouan'];

let CATLANG = 'fr';
let PANIER = [];

function smPrixTxt(eur){
  if(CATLANG === 'ar'){
    const dt = Math.round(eur * TAUX_DT / 10) * 10;
    return dt.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ') + ' DT';
  }
  if(CATLANG === 'en') return '€' + eur.toLocaleString('en-US');
  return eur.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ') + ' €';
}
function smPrix(eur){return '<span class="num">'+smPrixTxt(eur)+'</span>';}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

function smRenderCatalogue(){
  const t = CAT_L[CATLANG];
  const q = (id) => document.getElementById(id);
  q('catEyebrow').textContent = t.eyebrow;
  q('catTitle').textContent = t.title;
  q('catLead').textContent = t.lead;
  q('catFoyer').textContent = t.foyer;
  q('catNote').textContent = t.note;
  q('cartLabel').textContent = t.cart;

  q('catGrid').innerHTML = PRODUITS.map(p => (
    '<article class="pcard reveal in" onclick="smOpenProd(\'' + p.id + '\')">' +
      '<div class="pcard-img"><image-slot id="ps-' + p.id + '" shape="rounded" radius="12" placeholder="' + esc(p.brand + ' ' + p.name) + '"></image-slot></div>' +
      '<span class="pcard-badge">' + esc(p.badge[CATLANG]) + '</span>' +
      '<div class="pcard-brand">' + esc(p.brand) + '</div>' +
      '<h3 class="pcard-name">' + esc(p.name) + '</h3>' +
      '<div class="pcard-pow">' + esc(p.power) + '</div>' +
      '<div class="pcard-roi"><span>' + esc(t.roiLab) + '</span><b>' + esc(p.roiShort[CATLANG]) + '</b></div>' +
      '<div class="pcard-foot">' +
        '<div class="pcard-price"><small>' + esc(t.from) + '</small><b>' + smPrix(p.eur) + '</b></div>' +
        '<span class="btn btn--teal btn--sm">' + esc(t.details) + '</span>' +
      '</div>' +
    '</article>'
  )).join('');
}

function smOpenProd(id){
  const p = PRODUITS.find(x => x.id === id), t = CAT_L[CATLANG];
  document.getElementById('pmBadge').textContent = p.badge[CATLANG];
  document.getElementById('pmBrand').textContent = p.brand;
  document.getElementById('pmName').textContent = p.name;
  document.getElementById('pmBody').innerHTML =
    '<div class="pm-power"><span class="pm-lab">' + esc(t.power) + '</span><b>' + esc(p.power) + '</b><em>' + esc(p.powerSub[CATLANG]) + '</em></div>' +
    '<div class="pm-block"><h4>' + esc(t.usage) + '</h4><p>' + esc(p.usage[CATLANG]) + '</p></div>' +
    '<div class="pm-block"><h4>' + esc(t.specs) + '</h4><ul>' + p.specs[CATLANG].map(s => '<li>' + esc(s) + '</li>').join('') + '</ul></div>' +
    '<div class="pm-block"><h4>' + esc(t.price) + '</h4><p class="pm-price">' + smPrix(p.eur) + '</p><span class="pm-indic">' + esc(t.indic) + '</span></div>' +
    '<div class="pm-block"><h4>' + esc(t.origin) + '</h4><p>' + esc(p.origin[CATLANG]) + '</p></div>' +
    '<div class="pm-block"><h4>' + esc(t.plus) + '</h4><ul>' + p.plus[CATLANG].map(s => '<li>' + esc(s) + '</li>').join('') + '</ul></div>' +
    '<div class="pm-block pm-roi"><h4>' + esc(t.roi) + '</h4><p class="pm-roin">' + esc(p.roiShort[CATLANG]) + '</p><p><strong>' + esc(t.foyerType) + '</strong> — ' + esc(p.foyer[CATLANG]) + '</p><p>' + esc(p.roi[CATLANG]) + '</p></div>';
  document.getElementById('pmAdd').textContent = t.add;
  document.getElementById('pmCall').textContent = t.call;
  document.getElementById('pmAdd').setAttribute('onclick', "smAddPanier('" + p.id + "')");
  document.getElementById('pmodal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function smCloseProd(){document.getElementById('pmodal').classList.remove('open');document.body.style.overflow='';}

function smAddPanier(id){
  if(!PANIER.includes(id)) PANIER.push(id);
  smCloseProd(); smRenderPanier(); smOpenPanier();
}
function smRmPanier(id){PANIER = PANIER.filter(x => x !== id); smRenderPanier();}
function smRenderPanier(){
  const t = CAT_L[CATLANG];
  document.getElementById('cartCount').textContent = PANIER.length;
  document.getElementById('cartCount').style.display = PANIER.length ? 'grid' : 'none';
  document.getElementById('cartTitle').textContent = t.cartTitle;
  const box = document.getElementById('cartItems');
  if(!PANIER.length){ box.innerHTML = '<p class="cart-empty">' + esc(t.cartEmpty) + '</p>'; }
  else {
    const items = PANIER.map(id => PRODUITS.find(p => p.id === id));
    const total = items.reduce((s, p) => s + p.eur, 0);
    box.innerHTML = items.map(p =>
      '<div class="cart-row"><div><b>' + esc(p.brand) + '</b> ' + esc(p.name) + '</div>' +
      '<div class="cart-r"><span>' + smPrix(p.eur) + '</span>' +
      '<button type="button" class="cart-x" onclick="smRmPanier(\'' + p.id + '\')" aria-label="' + esc(t.remove) + '">×</button></div></div>'
    ).join('') + '<div class="cart-total"><span>' + esc(t.total) + '</span><b>' + smPrix(total) + '</b></div>' +
    '<p class="pm-indic">' + esc(t.indic) + '</p>';
  }
  const f = document.getElementById('cartForm');
  f.querySelector('[data-l="nom"]').textContent = t.fNom;
  f.querySelector('[data-l="tel"]').textContent = t.fTel;
  f.querySelector('[data-l="gouv"]').textContent = t.fGouv;
  f.querySelector('[data-l="usage"]').textContent = t.fUsage;
  f.usage.placeholder = t.fUsagePh;
  document.getElementById('cartSend').textContent = t.send;
  document.getElementById('cartOk').textContent = t.ok;
  const sel = f.gouv;
  if(!sel.options.length) GOUVS.forEach(g => sel.add(new Option(g, g)));
}
function smOpenPanier(){document.getElementById('cart').classList.add('open');document.body.style.overflow='hidden';}
function smClosePanier(){document.getElementById('cart').classList.remove('open');document.body.style.overflow='';}

function smCartSubmit(e){
  e.preventDefault();
  const f = e.target;
  const items = PANIER.map(id => { const p = PRODUITS.find(x => x.id === id); return '- ' + p.brand + ' ' + p.name + ' (' + smPrixTxt(p.eur) + ')'; }).join('\n') || '-';
  const body = encodeURIComponent('Nom: ' + f.nom.value + '\nTel: ' + f.tel.value + '\nGouvernorat: ' + f.gouv.value + '\nUsage: ' + f.usage.value + '\n\nSélection:\n' + items);
  document.getElementById('cartOk').style.display = 'block';
  window.location.href = 'mailto:contact@solarmei.com?subject=' + encodeURIComponent('Demande de rappel — SolarMei') + '&body=' + body;
}

function smCatLang(l){
  CATLANG = (l === 'ar' || l === 'en') ? l : 'fr';
  document.documentElement.lang = CATLANG === 'ar' ? 'ar-TN' : CATLANG;
  document.documentElement.dir = CATLANG === 'ar' ? 'rtl' : 'ltr';
  smRenderCatalogue(); smRenderPanier();
}
document.addEventListener('smlang', e => smCatLang(e.detail));
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ smCloseProd(); smClosePanier(); } });
smCatLang('fr');
