/* SolarMei — La gamme Accès (Maison 5 / 10 kWh, Villa 16 kWh, Batterie sur prise) · FR / EN / AR-tunisien / ZH
 * Marques retenues affichées avec leur statut (contrat fournisseur en cours, dossier STEG).
 * Heures de secours : capacité × 0,81 ÷ puissance, arrondi vers le bas (batterie pleine, sans soleil).
 * Aucun prix affiché : prix ferme sur devis, le même pour tous. Aucun paiement en ligne. */

const CAT_L = {
 fr:{
  aioT:'Tout-en-un, vraiment simple',
  aioA:'Batterie + onduleur',
  aioAs:'Livrés ensemble, déjà assortis',
  aioB:'+ Vos panneaux',
  aioBs:'Si vous en avez ou en voulez, posés par l’installateur',
  aioC:'= Circuits secourus',
  aioCs:'Le kit prend le relais tout seul à la coupure',
  aioP:'Batterie sur prise : tout-en-un, même sans panneaux. Branchez-la, c’est prêt.',
  aioTag:'Tout-en-un · batterie + onduleur',
  aioTagP:'Tout-en-un · sans panneaux, sur prise',
  plusT:'Les plus',
  eyebrow:'La gamme Accès', title:'Choisissez vos heures de secours.',
  lead:'Onduleur hybride et batterie lithium-fer-phosphate (LFP) de marques présentes en Europe, posés par un installateur agréé. Heures estimées batterie pleine, sans soleil.',
  hoursLbl:'Heures de secours, selon ce qui est branché', clim:'Maison + une clim inverter', climP:'Une clim inverter branchée dessus', price:'Prix sur devis',
  details:'Détails', notify:'Être prévenu', callKit:'Demander ce kit', resaKit:'Réserver sans paiement', waBuy:'Bonjour SolarMei, je voudrais un devis pour le kit {k}.', waResa:'Bonjour SolarMei, je voudrais réserver le kit {k}, sans paiement.',
  compo:'Composition', usage:'Ce qui tient', autonomy:'Heures de secours', warranty:'Garantie', panels:'Panneaux', how:'Comment ça marche',
  status:'Marques retenues · contrat fournisseur en cours · vous recevez la marque acceptée par la STEG, écrite sur votre devis. Dossiers STEG : onduleur Solinteg déposé en octobre 2026, SAJ en préparation.',
  money:'Prix ferme sur devis, pose comprise, le même pour tous, écrit avant toute commande. Vous ne payez rien avant l’acceptation du matériel par la STEG et la signature de votre devis. Pour payer en plusieurs fois, nous vous orientons vers votre banque, la microfinance ou la finance islamique.',
  ref:'Gamme Référence : onduleur hybride Kostal et batterie BYD, après nos produits Accès. Pas encore accepté par la STEG ; fiche, prix et délai sur devis.',
  panneaux:'Panneaux : homologués ANME, fournis et posés par l’installateur partenaire.',
  heat:'Par forte chaleur, avec la clim, comptez environ 20 % de moins.',
  warrantyTxt:'La garantie du fabricant, en années et en cycles, est écrite sur votre devis avant toute commande. Les fiches de nos batteries LFP annoncent jusqu’à 10 ans. SolarMei est votre interlocuteur.',
  panelsTxt:'Homologués ANME, fournis et posés par l’installateur partenaire. Vous avez déjà des panneaux ? L’installateur vérifie qu’ils conviennent à l’onduleur avant de les raccorder ; vous pouvez aussi en ajouter plus tard.'
 },
 en:{
  aioT:'All-in-one, truly simple',
  aioA:'Battery + inverter',
  aioAs:'Delivered together, already matched',
  aioB:'+ Your solar panels',
  aioBs:'If you have or want them, fitted by the installer',
  aioC:'= Circuits backed up',
  aioCs:'The kit takes over on its own when the power cuts',
  aioP:'Plug-in battery: all-in-one, no panels needed. Plug it in and you are set.',
  aioTag:'All-in-one · battery + inverter',
  aioTagP:'All-in-one · no panels, plugs in',
  plusT:'Extras',
  eyebrow:'The Accès range', title:'Choose your hours of backup.',
  lead:'Hybrid inverter and lithium iron phosphate (LFP) battery from brands sold in Europe, fitted by an approved installer. Hours estimated on a full battery, without sun.',
  hoursLbl:'Backup time, depending on what is plugged in', clim:'Home + one inverter A/C', climP:'One inverter A/C plugged into it', price:'Price on quotation',
  details:'Details', notify:'Notify me', callKit:'Request this kit', resaKit:'Reserve, no payment', waBuy:'Hello SolarMei, I would like a quote for the {k} kit.', waResa:'Hello SolarMei, I would like to reserve the {k} kit, with no payment.',
  compo:'What’s included', usage:'What it runs', autonomy:'Hours of backup', warranty:'Warranty', panels:'Panels', how:'How it works',
  status:'Selected brands · supplier contract in progress · you receive the STEG-accepted brand, written on your quote. STEG applications: Solinteg inverter filed in October 2026, SAJ in preparation.',
  money:'Firm price on the quote, installation included, the same for everyone, written before any order. You pay nothing until STEG has accepted the equipment and you have signed your quote. To pay in instalments, we can point you to your bank, microfinance or Islamic finance.',
  ref:'Reference range: Kostal hybrid inverter with a BYD battery, after our Accès products. Not yet STEG-accepted; datasheet, price and lead time on the quote.',
  panneaux:'Panels: ANME-approved, supplied and fitted by the partner installer.',
  heat:'In strong heat, with the A/C on, allow about 20% less.',
  warrantyTxt:'The manufacturer’s warranty, in years and in cycles, is written on your quote before you order. Our LFP batteries’ datasheets state up to 10 years. SolarMei is your point of contact.',
  panelsTxt:'ANME-approved, supplied and fitted by the partner installer. Already have panels? The installer checks they suit the inverter before connecting them; you can also add more later.'
 },
 ar:{
  aioT:'الكلّ في واحد، وبسيط حقًا',
  aioA:'بطارية + عاكس',
  aioAs:'يُسلَّمان معًا ومتوافقان مسبقًا',
  aioB:'+ ألواحك الشمسية',
  aioBs:'إن كانت لديك أو أردتها، يركّبها المركّب',
  aioC:'= الدوائر المؤمَّنة',
  aioCs:'يتولّى الطقم التزويد تلقائيًا عند الانقطاع',
  aioP:'بطارية على المقبس: الكلّ في واحد، حتى دون ألواح. صِلها بالمقبس وتصبح جاهزة.',
  aioTag:'الكلّ في واحد · بطارية + عاكس',
  aioTagP:'الكلّ في واحد · دون ألواح، على المقبس',
  plusT:'المزايا',
  eyebrow:'مجموعة Accès', title:'اختر ساعات التشغيل الاحتياطي.',
  lead:'عاكس هجين وبطارية ليثيوم-حديد-فوسفات (LFP) من علامات حاضرة في أوروبا، يركّبهما مركّب معتمد. الساعات مقدّرة والبطارية مشحونة بالكامل، ودون شمس.',
  hoursLbl:'تشغيل احتياطي، حسب الأجهزة الموصولة', clim:'المنزل + مكيّف إنفرتر', climP:'مكيّف إنفرتر موصول بها', price:'السعر حسب عرض السعر',
  details:'التفاصيل', notify:'أعلمني', callKit:'اطلب هذا الطقم', resaKit:'احجز دون دفع', waBuy:'مرحبًا SolarMei، أودّ عرض سعر لطقم «{k}».', waResa:'مرحبًا SolarMei، أودّ حجز طقم «{k}»، دون دفع.',
  compo:'المكوّنات', usage:'ما يمكن تشغيله', autonomy:'ساعات التشغيل الاحتياطي', warranty:'الضمان', panels:'الألواح', how:'طريقة العمل',
  status:'علامات مختارة · عقد المورّد قيد الإبرام · تحصل على العلامة التي قبلتها الستاغ، مكتوبة في عرض السعر الخاص بك. ملفات الستاغ: قُدّم ملف عاكس Solinteg في أكتوبر 2026، وملف SAJ قيد الإعداد.',
  money:'سعر نهائي في عرض السعر، شامل التركيب، نفسه للجميع، ومكتوب قبل أي طلب شراء. لا تدفع شيئًا قبل قبول الستاغ للمعدّات وتوقيعك على عرض السعر. وللدفع بالتقسيط، نوجّهك نحو بنكك أو التمويل الصغير أو التمويل الإسلامي.',
  ref:'مجموعة Référence: عاكس هجين Kostal مع بطارية BYD، بعد منتجات Accès. لم تقبله الستاغ بعد؛ البطاقة التقنية والسعر والآجال في عرض السعر.',
  panneaux:'الألواح: معتمدة من الوكالة الوطنية للتحكم في الطاقة، يوفّرها ويركّبها المركّب الشريك.',
  heat:'في الحرّ الشديد، ومع تشغيل المكيّف، توقّع مدة أقل بنحو 20 %.',
  warrantyTxt:'ضمان الشركة المصنّعة، بالسنوات وبعدد الدورات، مكتوب في عرض السعر قبل أي طلب شراء. وتُعلن البطاقات التقنية لبطارياتنا LFP ضمانًا يصل إلى 10 سنوات. وSolarMei هي مخاطَبك.',
  panelsTxt:'معتمدة من الوكالة الوطنية للتحكم في الطاقة، يوفّرها ويركّبها المركّب الشريك. لديكم ألواح من قبل؟ يتحقّق المركّب من ملاءمتها للعاكس قبل ربطها، ويمكنكم أيضًا إضافة ألواح لاحقًا.'
 },
 zh:{
  aioT:'一体化，真正简单',
  aioA:'电池 + 逆变器',
  aioAs:'一起交付，预先匹配',
  aioB:'+ 您的光伏板',
  aioBs:'已有或想加装的光伏板，由安装商安装',
  aioC:'= 备用电路',
  aioCs:'停电时套装自动接管',
  aioP:'插座式电池：一体化，无需光伏板。插上即可使用。',
  aioTag:'一体化 · 电池 + 逆变器',
  aioTagP:'一体化 · 无需光伏板，即插即用',
  plusT:'附加优势',
  eyebrow:'Accès 系列', title:'选择您需要的备用时长。',
  lead:'欧洲市场在售品牌的混合逆变器和磷酸铁锂（LFP）电池，由认证安装商安装。时长按电池充满、无日照估算。',
  hoursLbl:'备用时长，视所接电器而定', clim:'住宅 + 一台变频空调', climP:'直接接一台变频空调', price:'价格以报价单为准',
  details:'详情', notify:'上市时通知我', callKit:'咨询购买此套装', resaKit:'免付款预订', waBuy:'您好 SolarMei，我想获取 {k} 套装的报价。', waResa:'您好 SolarMei，我想预订 {k} 套装（暂不付款）。',
  compo:'包含内容', usage:'可带动的电器', autonomy:'备用时长', warranty:'质保', panels:'光伏板', how:'工作原理',
  status:'选定品牌 · 供应商合同洽谈中 · 您将获得经 STEG 认可的品牌，写在报价单上。STEG 申请：Solinteg 逆变器已于 2026 年 10 月提交，SAJ 准备中。',
  money:'固定价格写在报价单上，含安装，人人相同，下单前写明。在 STEG 认可设备且您签署报价单之前，无需任何付款。如需分期付款，我们会建议您咨询您的银行、小额信贷机构或伊斯兰金融机构。',
  ref:'Référence 系列：Kostal 混合逆变器配 BYD 电池，在 Accès 产品之后推出。尚未获 STEG 认可；规格书、价格和交期见报价单。',
  panneaux:'光伏板：经 ANME 认证，由合作安装商供货并安装。',
  heat:'高温天气下开空调，时长约减少 20%。',
  warrantyTxt:'制造商质保的年限和循环次数，在下单前写在您的报价单上。我们的磷酸铁锂电池规格书标明最长 10 年质保。SolarMei 是您的对接方。',
  panelsTxt:'经 ANME 认证，由合作安装商供货并安装。已有光伏板？安装商会先确认其与逆变器匹配，再进行接入；日后也可加装。'
 }
};

const INV = {
 fr:'Onduleur hybride SAJ H2 6 kW ou Solinteg M2HS 5 kW', en:'SAJ H2 6 kW or Solinteg M2HS 5 kW hybrid inverter',
 ar:'عاكس هجين SAJ H2 6 kW أو Solinteg M2HS 5 kW', zh:'SAJ H2 6 kW 或 Solinteg M2HS 5 kW 混合逆变器'};

const PRODUITS = [
 {id:'sm5', kwh:5, vente:true, brand:'SAJ · Solinteg',
  plus:{fr:['Bascule automatique en coupure', 'Vos panneaux existants : raccordables', 'Suivi sur l’application du fabricant'],en:['Automatic switch-over in an outage', 'Connects to your existing panels', 'Monitoring in the maker’s app'],ar:['تحويل تلقائي عند الانقطاع', 'يُربط بألواحكم الموجودة', 'متابعة عبر تطبيق المصنّع'],zh:['停电时自动切换', '可接入您现有的光伏板', '通过厂家应用监控']},
    name:{fr:'Essentiel 5 kWh', en:'Essential 5 kWh', ar:'الأساسي \u20665 kWh\u2069', zh:'基础 5 kWh'},
  hours:{fr:'1 h 30 → 8 h 15', en:'1.5 h → 8 h 15 min', ar:'من 1h30 إلى 8h15', zh:'1 小时 30 分 → 8 小时 15 分'},
  range:{fr:'de 2,6 kW à 480 W', en:'from 2.6 kW to 480 W', ar:'من ⁦2,6 kW⁩ إلى ⁦480 W⁩', zh:'负载 2.6 kW 至 480 W'},
  climH:{fr:'≈ 3 h', en:'≈ 3 h', ar:'≈ 3h', zh:'约 3 小时'},
  usage:{fr:'Frigo, lumières, box, télé et ventilateur : environ 8 h 15.', en:'Fridge, lights, router, TV and fan: about 8 h 15 min.', ar:'الثلاجة والإنارة والمودم والتلفاز والمروحة: نحو 8 ساعات وربع.', zh:'冰箱、照明、路由器、电视和风扇：约 8 小时 15 分。'},
  compo:{fr:[INV.fr,'Batterie LFP 5 kWh de la même marque','Marque acceptée par la STEG écrite sur votre devis'],
         en:[INV.en,'5 kWh LFP battery from the same brand','STEG-accepted brand written on your quote'],
         ar:[INV.ar,'بطارية LFP 5 kWh من العلامة نفسها','العلامة التي قبلتها الستاغ مكتوبة في عرض السعر الخاص بك'],
         zh:[INV.zh,'同品牌 5 kWh 磷酸铁锂电池','经 STEG 认可的品牌写在报价单上']}},

 {id:'sm10', kwh:10, vente:true, brand:'SAJ · Solinteg',
  plus:{fr:['Version Solinteg : extensible à 20 kWh', 'Vos panneaux existants : raccordables', 'Suivi sur l’application du fabricant'],en:['Solinteg version: expandable to 20 kWh', 'Connects to your existing panels', 'Monitoring in the maker’s app'],ar:['نسخة Solinteg: قابلة للتوسعة إلى ⁦20 kWh⁩', 'يُربط بألواحكم الموجودة', 'متابعة عبر تطبيق المصنّع'],zh:['Solinteg 版本：可扩展至 20 kWh', '可接入您现有的光伏板', '通过厂家应用监控']},
    name:{fr:'Fiabilité 10 kWh', en:'Reliable 10 kWh', ar:'الموثوقية \u206610 kWh\u2069', zh:'可靠 10 kWh'},
  hours:{fr:'2 h → 16 h 45', en:'2 h → 16 h 45 min', ar:'من 2h إلى 16h45', zh:'2 小时 → 16 小时 45 分'},
  range:{fr:'de 4 kW à 480 W', en:'from 4 kW to 480 W', ar:'من ⁦4 kW⁩ إلى ⁦480 W⁩', zh:'负载 4 kW 至 480 W'},
  climH:{fr:'≈ 6 h', en:'≈ 6 h', ar:'≈ 6h', zh:'约 6 小时'},
  usage:{fr:'10 kWh : toute la soirée, et la clim environ 6 h.', en:'10 kWh: the whole evening, and the A/C for about 6 h.', ar:'مع ⁦10 kWh⁩: السهرة كلها، والمكيّف نحو 6 ساعات.', zh:'10 kWh：可用整个晚间，空调约 6 小时。'},
  compo:{fr:[INV.fr,'2 batteries SAJ B3 de 5 kWh, ou 1 batterie Solinteg de 10 kWh (LFP)','Marque acceptée par la STEG écrite sur votre devis'],
         en:[INV.en,'2 × 5 kWh SAJ B3 batteries, or 1 × 10 kWh Solinteg battery (LFP)','STEG-accepted brand written on your quote'],
         ar:[INV.ar,'بطاريتان SAJ B3 من ⁦5 kWh⁩، أو بطارية Solinteg واحدة من ⁦10 kWh⁩ (LFP)','العلامة التي قبلتها الستاغ مكتوبة في عرض السعر الخاص بك'],
         zh:[INV.zh,'2 台 SAJ B3 5 kWh 电池，或 1 台 Solinteg 10 kWh 电池（磷酸铁锂）','经 STEG 认可的品牌写在报价单上']}},

 {id:'sm16', kwh:16, vente:true, brand:'SAJ',
  plus:{fr:['Bascule automatique en coupure', 'Vos panneaux existants : raccordables', 'Silencieux : ni bruit ni carburant'],en:['Automatic switch-over in an outage', 'Connects to your existing panels', 'Silent: no noise, no fuel'],ar:['تحويل تلقائي عند الانقطاع', 'يُربط بألواحكم الموجودة', 'صامت: بلا ضجيج ولا وقود'],zh:['停电时自动切换', '可接入您现有的光伏板', '静音：无噪音、无燃料']},
    name:{fr:'Confort 16 kWh', en:'Comfort 16 kWh', ar:'الراحة \u206616 kWh\u2069', zh:'舒适 16 kWh'},
  hours:{fr:'3 h → 27 h', en:'3 h → 27 h', ar:'من 3h إلى 27h', zh:'3 小时 → 27 小时'},
  range:{fr:'de 4 kW à 480 W', en:'from 4 kW to 480 W', ar:'من ⁦4 kW⁩ إلى ⁦480 W⁩', zh:'负载 4 kW 至 480 W'},
  climH:{fr:'≈ 9 h 30', en:'≈ 9 h 30 min', ar:'≈ 9h30', zh:'约 9 小时 30 分'},
  usage:{fr:'Toute la coupure du soir, la clim comprise : environ 9 h 30 avec une clim inverter.', en:'The whole evening outage, A/C included: about 9 h 30 min with one inverter A/C.', ar:'طوال انقطاع المساء، بما في ذلك المكيّف: نحو 9 ساعات ونصف مع مكيّف إنفرتر واحد.', zh:'整个晚间停电期间都有电，包括空调：一台变频空调约 9 小时 30 分。'},
  compo:{fr:['Onduleur hybride SAJ H2 6 kW','Batterie SAJ B3 LFP 16 kWh, un seul bloc','Bloc de plus de 15 kWh : posé dans un local adapté'],
         en:['SAJ H2 6 kW hybrid inverter','SAJ B3 16 kWh LFP battery, single block','Block above 15 kWh: installed in a suitable room'],
         ar:['عاكس هجين SAJ H2 6 kW','بطارية SAJ B3 LFP 16 kWh، كتلة واحدة','كتلة تفوق ⁦15 kWh⁩: تُركَّب في غرفة مناسبة'],
         zh:['SAJ H2 6 kW 混合逆变器','SAJ B3 16 kWh 磷酸铁锂电池，单台整机','超过 15 kWh 的电池需安装在合适的房间']}},

 {id:'prise', kwh:5, vente:false, brand:'Marstek Venus E 3.0',
  plus:{fr:['Aucun chantier : elle se branche sur une prise', 'Extensible à 15 kWh, selon le fabricant', 'Suivi sur l’application du fabricant'],en:['No building work: it plugs into a socket', 'Expandable to 15 kWh, per the maker', 'Monitoring in the maker’s app'],ar:['بلا أشغال: تُوصَل بمقبس', 'قابلة للتوسعة إلى ⁦15 kWh⁩ حسب المصنّع', 'متابعة عبر تطبيق المصنّع'],zh:['无需施工：插上插座即可', '厂家标称可扩展至 15 kWh', '通过厂家应用监控']},
    name:{fr:'Express 5 kWh', en:'Express 5 kWh', ar:'إكسبرس \u20665 kWh\u2069', zh:'快装 5 kWh'},
  hours:{fr:'1 h 30 → 27 h', en:'1.5 h → 27 h', ar:'من 1h30 إلى 27h', zh:'1 小时 30 分 → 27 小时'},
  range:{fr:'de 2,5 kW à 150 W', en:'from 2.5 kW to 150 W', ar:'من ⁦2,5 kW⁩ إلى ⁦150 W⁩', zh:'负载 2.5 kW 至 150 W'},
  climH:{fr:'≈ 3 h', en:'≈ 3 h', ar:'≈ 3h', zh:'约 3 小时'},
  title:{fr:'Restez connecté pendant les coupures.', en:'Stay connected through power cuts.', ar:'ابقَ متصلاً أثناء انقطاع الكهرباء.', zh:'停电时保持在线。'},
  steps:{fr:['Branchez-la directement sur une prise murale 16 A avec terre : elle se recharge en 2 à 6 h selon la puissance de charge choisie avec vous.','Branchez sur elle la box internet, le frigo, la télé ou une clim inverter jusqu’à 12 000 BTU (environ 1 kW électrique, sur une prise posée par l’électricien), et laissez-les branchés.','Coupure : elle prend le relais toute seule, pour ce qui est branché sur elle.'],
         en:['Plug it straight into an earthed 16 A wall socket: it recharges in 2 to 6 h, depending on the charging power set with you.','Plug the internet router, fridge, TV or an inverter A/C up to 12,000 BTU (about 1 kW of electricity, on a socket fitted by an electrician) into it, and leave them plugged in.','Power cut: it takes over on its own, for whatever is plugged into it.'],
         ar:['صِلها مباشرة بمقبس جداري مؤرَّض ⁦16 A⁩: تُشحن في 2 إلى 6 ساعات حسب قدرة الشحن التي نضبطها معك.','صِل بها المودم أو الثلاجة أو التلفاز أو مكيّف إنفرتر حتى ⁦12 000 BTU⁩ (نحو ⁦1 kW⁩ كهربائي، على مقبس يركّبه الكهربائي)، واتركها موصولة.','عند الانقطاع: تتولّى التزويد تلقائيًا للأجهزة الموصولة بها.'],
         zh:['直接插入带接地的 16 A 墙壁插座：根据与您商定的充电功率，2 至 6 小时充满。','把路由器、冰箱、电视或 12,000 BTU 以内的变频空调（电功率约 1 kW，需接在电工安装的插座上）插在它上面，并保持插着。','停电时：自动为插在它上面的电器接管供电。']},
  note:{fr:'Branchez-la directement sur la prise murale.', en:'Plug it straight into the wall socket.', ar:'صِلها مباشرة بالمقبس الجداري.', zh:'请直接插在墙壁插座上。'},
  warranty:{fr:'Garantie : écrite sur le devis.', en:'Warranty: written on the quote.', ar:'الضمان: مكتوب في عرض السعر.', zh:'质保：写在报价单上。'},
  status:{fr:'Disponibilité et délai : sur devis.', en:'Availability and lead time: on quotation.', ar:'التوفّر والآجال: حسب عرض السعر.', zh:'供货与交期：以报价单为准。'},
  compo:{fr:['Batterie LFP 5,12 kWh et onduleur intégré 2,5 kW','Prise secours : vos appareils se branchent dessus','Usage en secours uniquement'],
         en:['5.12 kWh LFP battery with built-in 2.5 kW inverter','Backup socket: your appliances plug into it','Backup use only'],
         ar:['بطارية LFP ⁦5,12 kWh⁩ وعاكس مدمج ⁦2,5 kW⁩','مقبس احتياطي: تُوصَل به أجهزتك','للاستعمال الاحتياطي فقط'],
         zh:['5.12 kWh 磷酸铁锂电池，内置 2.5 kW 逆变器','备用插座：电器直接插在上面','仅作备用电源']}}
];

let CATLANG = 'fr';
const SEP = {fr:', ', en:', ', ar:'، ', zh:'，'};
const COL = {fr:'\u00a0: ', en:': ', ar:': ', zh:'：'};

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

/* Batterie en perspective : un bloc par 5 kWh (16 kWh : un grand bloc), jauge ciel. */
/* Visuel de carte : photo fabricant de la batterie du kit. Le dessin « maison, panneaux, prise » ne sert plus qu'une fois, dans la planche réseau. */
const SM_PHOTO = {sm5:['saj-b3-5-0','SAJ B3-5.0'], sm10:['solinteg-e2ba-b10k3','Solinteg E2BA-B10K3'], sm16:['saj-b3-16-0','SAJ B3-16.0']};
const SM_PHOTO_T = {fr:'Photo fabricant', en:'Manufacturer photo', ar:'صورة المصنّع', zh:'制造商图片'};
function smVisuel(p){
  const f = SM_PHOTO[p.id];
  if(f) return '<img class="vis-photo" src="images/produits/' + f[0] + '.webp" alt="' + esc(f[1]) + '" width="450" height="300" loading="lazy" decoding="async"><span class="vis-cap">' + esc(SM_PHOTO_T[CATLANG] || SM_PHOTO_T.fr) + ' · <span dir="ltr">' + esc(f[1]) + '</span></span>';
  return '<span class="vis-plug" aria-hidden="true">' + SM_IC.plug + '</span>';
}

/* Pictos « tout-en-un » : trait 1,8, coins ronds, palette du site. */
const SM_IC = {
  kit:'<svg viewBox="0 0 32 32"><rect x="4" y="6" width="11" height="20" rx="2.5" fill="#DFF2FA" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 15h4M7.5 19h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="17" y="9" width="11" height="17" rx="2.5" fill="#FFF3E6" stroke="currentColor" stroke-width="1.8"/><path d="M23.6 12.5l-2.4 4.2h3l-2.4 4.3" fill="none" stroke="#C2410C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pan:'<svg viewBox="0 0 32 32"><path d="M5 22l4-12h18l-4 12z" fill="#DFF2FA" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M11.7 10l-2.7 12M18.3 10l-2.7 12M7 16h18" stroke="currentColor" stroke-width="1.4"/><path d="M14 22v4M10 26h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="26" cy="5.5" r="2.4" fill="#FF883F"/></svg>',
  home:'<svg viewBox="0 0 32 32"><path d="M5 15L16 6l11 9v11H5z" fill="#FFF3E6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="13" y="17" width="6" height="9" rx="1" fill="#FF883F" stroke="currentColor" stroke-width="1.6"/></svg>',
  plug:'<svg viewBox="0 0 32 32"><rect x="7" y="4" width="18" height="24" rx="4" fill="#DFF2FA" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="16" r="5.5" fill="#fff" stroke="currentColor" stroke-width="1.6"/><circle cx="14" cy="16" r="1.1" fill="currentColor"/><circle cx="18" cy="16" r="1.1" fill="currentColor"/></svg>'
};

function smRenderCatalogue(){
  const t = CAT_L[CATLANG], L = CATLANG;
  const q = id => document.getElementById(id);
  q('catEyebrow').textContent = t.eyebrow;
  q('catTitle').textContent = t.title;
  q('catLead').textContent = t.lead;
  q('catPanneaux').textContent = t.panneaux;
  q('catNote').textContent = t.heat;
  const s = q('catStatus'); if(s) s.textContent = t.status;
  const m = q('catMoney'); if(m) m.textContent = t.money;
  const r = q('catRef'); if(r) r.textContent = t.ref;
  const a = q('catAio'); if(a) a.innerHTML =
    '<p class="aio-t">' + esc(t.aioT) + '</p><ol class="aio-eq">' +
    '<li><a class="aio-i aio-i--kit" href="#catGrid"><span class="aio-ic" aria-hidden="true">' + SM_IC.kit + '</span><b>' + esc(t.aioA) + '</b><small>' + esc(t.aioAs) + '</small></a></li>' +
    '<li><a class="aio-i" href="#faq"><span class="aio-ic" aria-hidden="true">' + SM_IC.pan + '</span><b>' + esc(t.aioB) + '</b><small>' + esc(t.aioBs) + '</small></a></li>' +
    '<li><a class="aio-i aio-i--ok" href="#change"><span class="aio-ic" aria-hidden="true">' + SM_IC.home + '</span><b>' + esc(t.aioC) + '</b><small>' + esc(t.aioCs) + '</small></a></li>' +
    '</ol><a class="aio-p" href="#catGrid" onclick="smOpenProd(\'prise\');return false"><span class="aio-ic aio-ic--s" aria-hidden="true">' + SM_IC.plug + '</span>' + esc(t.aioP) + '</a>';

  q('catGrid').innerHTML = PRODUITS.map(p => {
    const action = '<a href="#cta" class="btn ' + 'btn--teal' + ' btn--sm" onclick="event.stopPropagation();smPickKit(\'' + p.id + '\')">' + esc(t.callKit) + '</a>';
    const share = '<a class="share-kit" data-kit="' + p.id + '" target="_blank" rel="noopener" onclick="event.stopPropagation()" href="https://wa.me/?text=' + encodeURIComponent(T('share.msg') + ' ' + p.name[L] + ' (' + p.brand + ') · ' + p.hours[L] + ' — https://solarmei.com/#catalogue') + '" aria-label="' + esc(T('share') + ' · ' + p.name[L]) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="18" cy="5" r="2.6" fill="currentColor"/><circle cx="6" cy="12" r="2.6" fill="currentColor"/><circle cx="18" cy="19" r="2.6" fill="currentColor"/></svg>' + esc(T('share')) + '</a>';
    const body = p.steps
      ? '<p class="pcard-use"><b>' + esc(p.title[L]) + '</b></p><ol class="pcard-steps">' + p.steps[L].map(x => '<li>' + esc(x) + '</li>').join('') + '</ol><p class="pcard-ex">' + esc(p.note[L]) + '</p><p class="pcard-status">' + esc(p.status[L]) + '</p>'
      : '<p class="pcard-use">' + esc(p.usage[L]) + '</p>';
    const head = '<div class="pcard-vis">' + smVisuel(p) + '</div>' +
      '<span class="pcard-badge" dir="ltr">' + esc(p.brand) + '</span>' +
      '<span class="pcard-aio">' + (p.vente ? SM_IC.kit : SM_IC.plug) + esc(p.vente ? t.aioTag : t.aioTagP) + '</span>' +
      '<h3 class="pcard-name">' + esc(p.name[L]) + '</h3>' +
      '<div class="pcard-pow"><span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.hours[L]) + '</span></div>' +
      '<div class="pcard-sub">' + esc(t.hoursLbl) + SEP[L] + '<span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.range[L]) + '</span></div>' +
      '<p class="pcard-clim">' + esc(p.vente ? t.clim : t.climP) + COL[L] + '<b class="num">' + esc(p.climH[L]) + '</b></p>' +
      (p.plus ? '<ul class="pcard-plus" aria-label="' + esc(t.plusT) + '">' + p.plus[L].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '');
    const foot = '<div class="pcard-foot">' +
        (p.vente ? '<div class="pcard-price"><b>' + esc(t.price) + '</b></div>' : '<span></span>') + '<span class="pcard-acts">' + share + action + '</span>' +
      '</div>';
    const open = '<article class="pcard' + (p.vente ? '' : ' pcard--wide') + '" tabindex="0" role="button" onclick="smOpenProd(\'' + p.id + '\')" onkeydown="if(event.key===\'Enter\')smOpenProd(\'' + p.id + '\')">';
    return p.steps
      ? open + '<div class="pw-a">' + head + '</div><div class="pw-b">' + body + foot + '</div></article>'
      : open + head + body + foot + '</article>';
  }).join('');
  if(typeof smUnitCase === 'function') smUnitCase(q('catGrid'));
}

function smOpenProd(id){
  const p = PRODUITS.find(x => x.id === id), t = CAT_L[CATLANG], L = CATLANG;
  document.getElementById('pmBadge').textContent = p.brand;
  document.getElementById('pmName').textContent = p.name[L];
  const blk = (h, inner) => '<div class="pm-block"><h4>' + esc(h) + '</h4>' + inner + '</div>';
  document.getElementById('pmBody').innerHTML =
    '<div class="pm-power"><b><span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.hours[L]) + '</span></b><em>' + esc(t.hoursLbl) + SEP[L] + '<span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.range[L]) + '</span></em></div>' +
    (p.status ? '<p class="pcard-status">' + esc(p.status[L]) + '</p>' : '') +
    (p.steps ? blk(t.how, '<ol class="pcard-steps">' + p.steps[L].map(x => '<li>' + esc(x) + '</li>').join('') + '</ol><p>' + esc(p.note[L]) + '</p>')
             : blk(t.usage, '<p>' + esc(p.usage[L]) + '</p>')) +
    blk(t.autonomy, '<p>' + esc(p.vente ? t.clim : t.climP) + COL[L] + '<b class="num">' + esc(p.climH[L]) + '</b>. ' + esc(t.heat) + '</p>') +
    (p.plus ? blk(t.plusT, '<ul class="pm-plus">' + p.plus[L].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>') : '') +
    blk(t.compo, '<ul>' + p.compo[L].map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>') +
    blk(t.warranty, '<p>' + esc(p.warranty ? p.warranty[L] : t.warrantyTxt) + '</p>') +
    (p.vente ? blk(t.panels, '<p>' + esc(t.panelsTxt) + '</p>') : '') +
    (p.vente ? blk(t.price, '<p>' + esc(t.money) + '</p>') : '');
  if(typeof smUnitCase === 'function') smUnitCase(document.getElementById('pmodal'));
  /* Accès direct : demande d'achat, réservation sans paiement, ou WhatsApp prérempli avec le kit. */
  const add = document.getElementById('pmAdd'), resa = document.getElementById('pmResa'), wa = document.getElementById('pmWa');
  add.textContent = t.callKit; add.onclick = () => smPickKit(p.id, 'achat');
  resa.textContent = t.resaKit; resa.onclick = () => smPickKit(p.id, 'resa');
  wa.href = 'https://wa.me/' + SM_WA + '?text=' + encodeURIComponent(t.waBuy.replace('{k}', p.name[L]) + ' ' + T('f.refL') + ' ' + smRef());
  wa.onclick = () => { if(window.smTrack) smTrack('kit_request', {kit: p.id, via: 'whatsapp', ref: smRef()}); };
  smPmPrev = document.activeElement;
  const pm = document.getElementById('pmodal'); pm.classList.add('open'); pm.scrollTop = 0;
  document.documentElement.classList.add('sm-lock');
  document.querySelector('#pmodal .pm-box').focus({preventScroll: true});
}
let smPmPrev = null;
function smCloseProd(back){
  const m = document.getElementById('pmodal');
  if(!m.classList.contains('open')) return;
  m.classList.remove('open'); document.documentElement.classList.remove('sm-lock');
  if(back !== false && smPmPrev && smPmPrev.focus) smPmPrev.focus({preventScroll: true});
}
/* Tab reste dans la fenêtre détail */
document.addEventListener('keydown', e => {
  const m = document.getElementById('pmodal');
  if(e.key !== 'Tab' || !m || !m.classList.contains('open')) return;
  const f = [...m.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(x => x.offsetParent);
  if(!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if(e.shiftKey && (document.activeElement === first || document.activeElement === m.querySelector('.pm-box'))){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

/* « Être rappelé avec ce kit » : le kit choisi s'affiche au-dessus du formulaire et part avec la demande. */
let KIT = '';
function smPickKit(id, intent){
  KIT = id; smCloseProd(false);
  const r = document.querySelector('#devis input[name="demande"][value="' + (intent === 'resa' ? 'resa' : 'achat') + '"]');
  if(r) r.checked = true;
  smRenderKit();
  if(window.smTrack) smTrack('kit_request', {kit: id, via: intent === 'resa' ? 'reservation' : 'form', ref: smRef()});
  document.getElementById('kitPick').scrollIntoView({behavior: 'smooth', block: 'center'});
}
function smRenderKit(){
  const box = document.getElementById('kitPick'), inp = document.getElementById('d-kit');
  if(!box) return;
  const p = PRODUITS.find(x => x.id === KIT);
  inp.value = p ? p.name.fr + ' (' + p.brand + ')' : '';
  box.hidden = !p;
  const f = document.getElementById('devis');
  f.classList.toggle('has-kit', !!p);
  const resa = !!f.querySelector('input[name="demande"][value="resa"]:checked');
  document.getElementById('kitNote').hidden = !(p && resa);
  if(p){
    box.querySelector('b').textContent = p.name[CATLANG];
    const t = CAT_L[CATLANG], wa = document.getElementById('kitWa');
    wa.href = 'https://wa.me/' + SM_WA + '?text=' + encodeURIComponent((resa ? t.waResa : t.waBuy).replace('{k}', p.name[CATLANG]) + ' ' + T('f.refL') + ' ' + smRef());
  }
}
document.addEventListener('change', e => { if(e.target.name === 'demande') smRenderKit(); });
function smClearKit(){ KIT = ''; smRenderKit(); }

/* Accueil : les solutions d'un coup d'œil (dessin, marque, puissance de secours, heures). Aucun prix. */
const QK_KW = {prise:2.5, sm5:2.6, sm10:4, sm16:4};
const QK_REF = '<svg viewBox="0 0 72 72" width="88" height="88" fill="none" aria-hidden="true"><rect x="10" y="12" width="26" height="40" rx="4" fill="#fff" stroke="#226C69" stroke-width="2.5"/><circle cx="23" cy="24" r="5" stroke="#226C69" stroke-width="2"/><path d="M16 38h14M16 44h14" stroke="#226C69" stroke-width="2" stroke-linecap="round"/><path d="M36 32h6" stroke="#226C69" stroke-width="2.5"/><rect x="42" y="20" width="20" height="40" rx="3" fill="#fff" stroke="#226C69" stroke-width="2.5"/><path d="M42 33h20M42 46h20" stroke="#226C69" stroke-width="2"/><rect x="47" y="25" width="10" height="4" rx="1" fill="#FF883F"/></svg>';
const QK_STUDY = '<svg viewBox="0 0 72 72" width="88" height="88" fill="none" aria-hidden="true"><rect x="14" y="10" width="38" height="50" rx="4" fill="#fff" stroke="#226C69" stroke-width="2.5"/><path d="M22 22h22M22 30h22M22 38h14" stroke="#226C69" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="48" r="10" fill="#fff" stroke="#FF883F" stroke-width="2.5"/><path d="M55 55l7 7" stroke="#FF883F" stroke-width="3" stroke-linecap="round"/></svg>';
let SM_AUD = 'part';
function smRenderQuick(){
  const box = document.getElementById('qkSols'); if(!box) return;
  const L = CATLANG, n = v => (L === 'en' || L === 'zh' ? String(v) : String(v).replace('.', ',')) + ' kW';
  const iso = v => L === 'ar' ? '⁦' + v + '⁩' : v;
  const nb = x => String(x).replace(/(\d) (k?Wh?)/g, '$1 $2');
  const card = (vis, brand, tag, name, kw, h, go, href) =>
    '<a class="sol" href="' + (href || '#catGrid') + '"' + (go ? ' onclick="' + go + ';return false"' : '') + '><span class="sol-vis">' + vis + '</span><span class="sol-txt">' +
    '<span class="sol-tags"><span class="sol-brand" dir="ltr">' + esc(brand) + '</span>' + (tag ? '<span class="sol-tag">' + esc(tag) + '</span>' : '') + '</span>' +
    '<b class="sol-name">' + esc(nb(name)) + '</b><span class="sol-kw">' + esc(nb(kw)) + '</span><span class="sol-h">' + esc(nb(h)) + '</span></span></a>';
  const P = id => PRODUITS.find(x => x.id === id);
  const kit = (id, name, use) => { const p = P(id); if(!p) return '';
    const brand = id === 'prise' ? 'Marstek' : p.brand;
    /* Ligne orange : à quoi sert le kit. Ligne grise : la puissance de secours, ou l'usage pro. */
    return card(smVisuel(p), brand, '', name || p.name[L], T('qk.u.' + id),
      use || T('qk.kw').replace('{x}', iso(n(QK_KW[id]))), "smOpenProd('" + id + "')"); };
  const ref = card(QK_REF, 'Kostal · BYD', '', T('qk.refN'), T('qk.refK'), T('qk.refH'), "var d=document.getElementById('matMore');if(d)d.open=true;document.getElementById('materiel').scrollIntoView({behavior:'smooth'})");
  let html;
  if(SM_AUD === 'pro'){
    html = kit('sm10', '', T('qk.n4s')) + kit('sm16', '', T('qk.proU2')) + ref +
      card(QK_STUDY, 'SolarMei', '', T('qk.stN'), T('qk.stK'), T('qk.stH'), '', '#cta');
  } else if(SM_AUD === 'inst'){
    /* Installateurs : les mêmes produits, puis une seule carte partenaire. Aucune promesse de service. */
    html = ['sm5', 'sm10', 'sm16'].map(id => kit(id)).join('') + ref +
      card(QK_STUDY, 'SolarMei', '', T('qk.iGoN'), T('qk.iGoK'), T('qk.stH'), '', '#installateurs');
  } else {
    html = ['prise', 'sm5', 'sm10', 'sm16'].map(id => kit(id)).join('') + ref;
  }
  box.innerHTML = html;
  const h = document.getElementById('qkHead'); if(h) h.textContent = T({part:'qk.hPart', pro:'qk.hPro', inst:'qk.hInst'}[SM_AUD]);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-aud]'); if(!b) return;
  SM_AUD = b.dataset.aud;
  document.querySelectorAll('[data-aud]').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
  smRenderQuick();
});

function smCatLang(l){
  CATLANG = CAT_L[l] ? l : 'fr';
  smRenderCatalogue(); smRenderKit(); smRenderQuick();
}
document.addEventListener('smlang', e => smCatLang(e.detail));
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ smCloseProd(); } });
smCatLang(typeof lang !== 'undefined' ? lang : 'fr');
