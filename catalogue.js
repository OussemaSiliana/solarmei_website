/* SolarMei — La gamme du lancement : Essentiel 5, Signature 5 et 10 (tout-en-un), Confort 16, Autonomie 32 · FR / EN / AR / ZH
 * Deux formats : onduleur et batterie séparés, ou tout-en-un. Modèle exact écrit sur le devis.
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
  aioCs:'L\'onduleur prend le relais tout seul à la coupure',
  aioP:'Signature : onduleur et batterie dans un seul meuble, empilable.',
  aioTag:'Onduleur + batterie, assortis',
  aioTagP:'Tout-en-un · un seul meuble',
  plusT:'Les plus',
  eyebrow:'La gamme', title:'Choisissez vos heures de secours.',
  lead:'Onduleur hybride et batterie lithium-fer-phosphate (LFP), séparés ou dans un seul meuble, posés par un installateur agréé. Heures estimées batterie pleine, sans soleil.',
  hoursLbl:'Heures de secours, selon ce qui est branché', clim:'Maison + une clim inverter', climP:'Une clim inverter branchée dessus', price:'Prix sur devis',
  details:'Détails', notify:'Être prévenu', callKit:'Demander un devis', resaKit:'Réserver sans paiement', waBuy:'Bonjour SolarMei, je voudrais un devis pour la solution {k}.', waResa:'Bonjour SolarMei, je voudrais réserver la solution {k}, sans paiement.',
  compo:'Composition', usage:'Ce qui tient', autonomy:'Heures de secours', warranty:'Garantie', panels:'Panneaux', how:'Comment ça marche',
  status:'Deux formats : onduleur et batterie séparés, ou tout-en-un. Contrat fournisseur en cours. Le modèle exact, accepté par la STEG, est écrit sur votre devis.',
  money:'Prix ferme sur devis, pose comprise, le même pour tous, écrit avant toute commande. Vous ne payez rien avant l’acceptation du matériel par la STEG et la signature de votre devis. Pour payer en plusieurs fois, nous vous orientons vers votre banque, la microfinance ou la finance islamique.',
  ref:'Plus de 15 kWh (Confort 16, Autonomie 32) : batterie posée dans un local adapté, vérifié à la visite.',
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
  aioCs:'The inverter takes over on its own when the power cuts',
  aioP:'Signature: inverter and battery in one cabinet, stackable.',
  aioTag:'Inverter + battery, matched',
  aioTagP:'All-in-one · single cabinet',
  plusT:'Extras',
  eyebrow:'The range', title:'Choose your hours of backup.',
  lead:'Hybrid inverter and lithium iron phosphate (LFP) battery, separate or in one cabinet, fitted by an approved installer. Hours estimated on a full battery, without sun.',
  hoursLbl:'Backup time, depending on what is plugged in', clim:'Home + one inverter A/C', climP:'One inverter A/C plugged into it', price:'Price on quotation',
  details:'Details', notify:'Notify me', callKit:'Request a quote', resaKit:'Reserve, no payment', waBuy:'Hello SolarMei, I would like a quote for the {k} solution.', waResa:'Hello SolarMei, I would like to reserve the {k} solution, with no payment.',
  compo:'What’s included', usage:'What it runs', autonomy:'Hours of backup', warranty:'Warranty', panels:'Panels', how:'How it works',
  status:'Two formats: separate inverter and battery, or all-in-one. Supplier contract in progress. The exact model, accepted by STEG, is written on your quote.',
  money:'Firm price on the quote, installation included, the same for everyone, written before any order. You pay nothing until STEG has accepted the equipment and you have signed your quote. To pay in instalments, we can point you to your bank, microfinance or Islamic finance.',
  ref:'Above 15 kWh (Comfort 16, Autonomy 32): battery installed in a suitable room, checked at the visit.',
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
  aioCs:'يتولّى العاكس التزويد تلقائيًا عند الانقطاع',
  aioP:'⁦Signature⁩: العاكس والبطارية في خزانة واحدة، قابلة للتكديس.',
  aioTag:'عاكس + بطارية، متوافقان',
  aioTagP:'الكلّ في واحد · خزانة واحدة',
  plusT:'المزايا',
  eyebrow:'المجموعة', title:'اختر ساعات التشغيل الاحتياطي.',
  lead:'عاكس هجين وبطارية ليثيوم-حديد-فوسفات (LFP)، منفصلان أو في خزانة واحدة، يركّبهما مركّب معتمد. الساعات مقدّرة والبطارية مشحونة بالكامل، ودون شمس.',
  hoursLbl:'تشغيل احتياطي، حسب الأجهزة الموصولة', clim:'المنزل + مكيّف إنفرتر', climP:'مكيّف إنفرتر موصول بها', price:'السعر حسب عرض السعر',
  details:'التفاصيل', notify:'أعلمني', callKit:'اطلب عرض سعر', resaKit:'احجز دون دفع', waBuy:'مرحبًا SolarMei، أودّ عرض سعر لحلّ «{k}».', waResa:'مرحبًا SolarMei، أودّ حجز حلّ «{k}»، دون دفع.',
  compo:'المكوّنات', usage:'ما يمكن تشغيله', autonomy:'ساعات التشغيل الاحتياطي', warranty:'الضمان', panels:'الألواح', how:'طريقة العمل',
  status:'صيغتان: عاكس وبطارية منفصلان، أو الكلّ في واحد. عقد المورّد قيد الإبرام. الطراز الدقيق، الذي قبلته الستاغ، مكتوب في عرض السعر الخاص بك.',
  money:'سعر نهائي في عرض السعر، شامل التركيب، نفسه للجميع، ومكتوب قبل أي طلب شراء. لا تدفع شيئًا قبل قبول الستاغ للمعدّات وتوقيعك على عرض السعر. وللدفع بالتقسيط، نوجّهك نحو بنكك أو التمويل الصغير أو التمويل الإسلامي.',
  ref:'أكثر من ⁦15 kWh⁩ (الراحة ⁦16⁩، الاستقلالية ⁦32⁩): تُركَّب البطارية في غرفة مناسبة، يُتحقَّق منها عند الزيارة.',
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
  aioCs:'停电时逆变器自动接管',
  aioP:'Signature：逆变器与电池集于一个机柜，可堆叠。',
  aioTag:'逆变器 + 电池，预先匹配',
  aioTagP:'一体化 · 单一机柜',
  plusT:'附加优势',
  eyebrow:'产品系列', title:'选择您需要的备用时长。',
  lead:'混合逆变器和磷酸铁锂（LFP）电池，分体或一体机柜，由认证安装商安装。时长按电池充满、无日照估算。',
  hoursLbl:'备用时长，视所接电器而定', clim:'住宅 + 一台变频空调', climP:'直接接一台变频空调', price:'价格以报价单为准',
  details:'详情', notify:'上市时通知我', callKit:'获取报价', resaKit:'免付款预订', waBuy:'您好 SolarMei，我想获取 {k} 方案的报价。', waResa:'您好 SolarMei，我想预订 {k} 方案（暂不付款）。',
  compo:'包含内容', usage:'可带动的电器', autonomy:'备用时长', warranty:'质保', panels:'光伏板', how:'工作原理',
  status:'两种形式：逆变器与电池分体，或一体机。供应商合同洽谈中。经 STEG 认可的具体型号写在您的报价单上。',
  money:'固定价格写在报价单上，含安装，人人相同，下单前写明。在 STEG 认可设备且您签署报价单之前，无需任何付款。如需分期付款，我们会建议您咨询您的银行、小额信贷机构或伊斯兰金融机构。',
  ref:'超过 15 kWh（舒适 16、自主 32）：电池安装在合适的房间，上门时核实。',
  panneaux:'光伏板：经 ANME 认证，由合作安装商供货并安装。',
  heat:'高温天气下开空调，时长约减少 20%。',
  warrantyTxt:'制造商质保的年限和循环次数，在下单前写在您的报价单上。我们的磷酸铁锂电池规格书标明最长 10 年质保。SolarMei 是您的对接方。',
  panelsTxt:'经 ANME 认证，由合作安装商供货并安装。已有光伏板？安装商会先确认其与逆变器匹配，再进行接入；日后也可加装。'
 }
};

const INV5 = {fr:'Onduleur hybride 5 kW', en:'5 kW hybrid inverter', ar:'عاكس هجين ⁦5 kW⁩', zh:'5 kW 混合逆变器'};
const STEG_DEV = {fr:'Modèle accepté par la STEG écrit sur votre devis', en:'STEG-accepted model written on your quote', ar:'الطراز الذي قبلته الستاغ مكتوب في عرض السعر الخاص بك', zh:'经 STEG 认可的型号写在您的报价单上'};
const PLUS_SEP = {fr:['Bascule automatique en coupure', 'Vos panneaux existants : raccordables', 'Suivi sur l’application du fabricant'],en:['Automatic switch-over in an outage', 'Connects to your existing panels', 'Monitoring in the maker’s app'],ar:['تحويل تلقائي عند الانقطاع', 'يُربط بألواحكم الموجودة', 'متابعة عبر تطبيق المصنّع'],zh:['停电时自动切换', '可接入您现有的光伏板', '通过厂家应用监控']};
const PLUS_SIG = {fr:['Onduleur et batterie dans un seul meuble', 'Empilable : un module s’ajoute plus tard', 'Onduleur donné jusqu’à 60 °C par le fabricant'],en:['Inverter and battery in one cabinet', 'Stackable: add a module later', 'Inverter rated up to 60 °C by the maker'],ar:['العاكس والبطارية في خزانة واحدة', 'قابلة للتكديس: تُضاف وحدة لاحقًا', 'العاكس مصنَّف حتى ⁦60 °C⁩ حسب المصنّع'],zh:['逆变器与电池集于一个机柜', '可堆叠：日后可加装模块', '厂家标称逆变器可在 60 °C 下运行']};
const R26 = {fr:'de 2,6 kW à 480 W', en:'from 2.6 kW to 480 W', ar:'من ⁦2,6 kW⁩ إلى ⁦480 W⁩', zh:'负载 2.6 kW 至 480 W'};
const R4 = {fr:'de 4 kW à 480 W', en:'from 4 kW to 480 W', ar:'من ⁦4 kW⁩ إلى ⁦480 W⁩', zh:'负载 4 kW 至 480 W'};

const PRODUITS = [
 {id:'sm5', kwh:5.12, vente:true, fmt:'sep', cyc:'6 000', plus:PLUS_SEP,
  name:{fr:'Essentiel 5 kWh', en:'Essential 5 kWh', ar:'الأساسي ⁦5 kWh⁩', zh:'基础 5 kWh'},
  hours:{fr:'1 h 30 → 8 h 30', en:'1.5 h → 8.5 h', ar:'من 1h30 إلى 8h30', zh:'1 小时 30 分 → 8 小时 30 分'},
  range:R26, climH:{fr:'≈ 3 h', en:'≈ 3 h', ar:'≈ 3h', zh:'约 3 小时'},
  usage:{fr:'Frigo, lumières, box, télé et ventilateur : environ 8 h 30.', en:'Fridge, lights, router, TV and fan: about 8.5 h.', ar:'الثلاجة والإنارة والمودم والتلفاز والمروحة: نحو 8 ساعات ونصف.', zh:'冰箱、照明、路由器、电视和风扇：约 8 小时 30 分。'},
  compo:{fr:[INV5.fr,'Batterie LFP 5 kWh',STEG_DEV.fr], en:[INV5.en,'5 kWh LFP battery',STEG_DEV.en], ar:[INV5.ar,'بطارية LFP ⁦5 kWh⁩',STEG_DEV.ar], zh:[INV5.zh,'5 kWh 磷酸铁锂电池',STEG_DEV.zh]}},

 {id:'sig5', kwh:5.12, vente:true, aio:true, mod:1, fmt:'aio', cyc:'6 000', plus:PLUS_SIG,
  name:{fr:'Signature 5 kWh', en:'Signature 5 kWh', ar:'⁦Signature 5 kWh⁩', zh:'Signature 5 kWh'},
  hours:{fr:'1 h 30 → 8 h 30', en:'1.5 h → 8 h 30 min', ar:'من 1h30 إلى 8h30', zh:'1 小时 30 分 → 8 小时 30 分'},
  range:R26, climH:{fr:'≈ 3 h', en:'≈ 3 h', ar:'≈ 3h', zh:'约 3 小时'},
  usage:{fr:'Un seul meuble, discret : frigo, lumières, box, télé et ventilateur, environ 8 h 30.', en:'One discreet cabinet: fridge, lights, router, TV and fan, about 8 h 30 min.', ar:'خزانة واحدة متناسقة: الثلاجة والإنارة والمودم والتلفاز والمروحة، نحو 8 ساعات ونصف.', zh:'一个机柜，整洁低调：冰箱、照明、路由器、电视和风扇，约 8 小时 30 分。'},
  compo:{fr:['Colonne tout-en-un : onduleur hybride 5 kW et batterie LFP 5 kWh','Modules de batterie empilables : on en ajoute plus tard',STEG_DEV.fr],
         en:['All-in-one column: 5 kW hybrid inverter and 5 kWh LFP battery','Stackable battery modules: add more later',STEG_DEV.en],
         ar:['عمود الكلّ في واحد: عاكس هجين ⁦5 kW⁩ وبطارية LFP ⁦5 kWh⁩','وحدات بطارية قابلة للتكديس: تُضاف لاحقًا',STEG_DEV.ar],
         zh:['一体机柜：5 kW 混合逆变器与 5 kWh 磷酸铁锂电池','电池模块可堆叠：日后可加装',STEG_DEV.zh]}},

 {id:'sig10', kwh:10.24, vente:true, aio:true, mod:2, fmt:'aio', cyc:'6 000', plus:PLUS_SIG,
  name:{fr:'Signature 10 kWh', en:'Signature 10 kWh', ar:'⁦Signature 10 kWh⁩', zh:'Signature 10 kWh'},
  hours:{fr:'2 h → 17 h 15', en:'2 h → 17 h 15 min', ar:'من 2h إلى 17h15', zh:'2 小时 → 17 小时 15 分'},
  range:R4, climH:{fr:'≈ 6 h', en:'≈ 6 h', ar:'≈ 6h', zh:'约 6 小时'},
  usage:{fr:'Un seul meuble : toute la soirée, et la clim environ 6 h.', en:'One cabinet: the whole evening, and the A/C for about 6 h.', ar:'خزانة واحدة: السهرة كلها، والمكيّف نحو 6 ساعات.', zh:'一个机柜：可用整个晚间，空调约 6 小时。'},
  compo:{fr:['Colonne tout-en-un : onduleur hybride 5 kW et batterie LFP 10 kWh (2 modules)','Modules de batterie empilables : on en ajoute plus tard',STEG_DEV.fr],
         en:['All-in-one column: 5 kW hybrid inverter and 10 kWh LFP battery (2 modules)','Stackable battery modules: add more later',STEG_DEV.en],
         ar:['عمود الكلّ في واحد: عاكس هجين ⁦5 kW⁩ وبطارية LFP ⁦10 kWh⁩ (وحدتان)','وحدات بطارية قابلة للتكديس: تُضاف لاحقًا',STEG_DEV.ar],
         zh:['一体机柜：5 kW 混合逆变器与 10 kWh 磷酸铁锂电池（2 个模块）','电池模块可堆叠：日后可加装',STEG_DEV.zh]}},

 {id:'sm16', kwh:16, vente:true, fmt:'sep', cyc:'8 000',
  plus:{fr:['Bascule automatique en coupure', 'Vos panneaux existants : raccordables', 'Silencieux : ni bruit ni carburant'],en:['Automatic switch-over in an outage', 'Connects to your existing panels', 'Silent: no noise, no fuel'],ar:['تحويل تلقائي عند الانقطاع', 'يُربط بألواحكم الموجودة', 'صامت: بلا ضجيج ولا وقود'],zh:['停电时自动切换', '可接入您现有的光伏板', '静音：无噪音、无燃料']},
  name:{fr:'Confort 16 kWh', en:'Comfort 16 kWh', ar:'الراحة ⁦16 kWh⁩', zh:'舒适 16 kWh'},
  hours:{fr:'3 h → 27 h', en:'3 h → 27 h', ar:'من 3h إلى 27h', zh:'3 小时 → 27 小时'},
  range:R4, climH:{fr:'≈ 9 h 30', en:'≈ 9 h 30 min', ar:'≈ 9h30', zh:'约 9 小时 30 分'},
  usage:{fr:'Toute la coupure du soir, la clim comprise : environ 9 h 30 avec une clim inverter.', en:'The whole evening outage, A/C included: about 9 h 30 min with one inverter A/C.', ar:'طوال انقطاع المساء، بما في ذلك المكيّف: نحو 9 ساعات ونصف مع مكيّف إنفرتر واحد.', zh:'整个晚间停电期间都有电，包括空调：一台变频空调约 9 小时 30 分。'},
  compo:{fr:[INV5.fr,'Batterie LFP 16 kWh, un seul bloc','Bloc de plus de 15 kWh : posé dans un local adapté'],
         en:[INV5.en,'16 kWh LFP battery, single block','Block above 15 kWh: installed in a suitable room'],
         ar:[INV5.ar,'بطارية LFP ⁦16 kWh⁩، كتلة واحدة','كتلة تفوق ⁦15 kWh⁩: تُركَّب في غرفة مناسبة'],
         zh:[INV5.zh,'16 kWh 磷酸铁锂电池，单台整机','超过 15 kWh 的电池需安装在合适的房间']}},

 {id:'au32', kwh:32, vente:true, fmt:'sep', cyc:'8 000',
  plus:{fr:['Bascule automatique en coupure', 'Deux batteries de 16 kWh en parallèle', 'Silencieux : ni bruit ni carburant'],en:['Automatic switch-over in an outage', 'Two 16 kWh batteries in parallel', 'Silent: no noise, no fuel'],ar:['تحويل تلقائي عند الانقطاع', 'بطاريتان من ⁦16 kWh⁩ على التوازي', 'صامت: بلا ضجيج ولا وقود'],zh:['停电时自动切换', '两台 16 kWh 电池并联', '静音：无噪音、无燃料']},
  name:{fr:'Autonomie 32 kWh', en:'Autonomy 32 kWh', ar:'الاستقلالية ⁦32 kWh⁩', zh:'自主 32 kWh'},
  hours:{fr:'6 h 15 → 54 h', en:'6 h 15 min → 54 h', ar:'من 6h15 إلى 54h', zh:'6 小时 15 分 → 54 小时'},
  range:R4, climH:{fr:'≈ 19 h', en:'≈ 19 h', ar:'≈ 19h', zh:'约 19 小时'},
  usage:{fr:'Les longues coupures, la clim comprise : environ 19 h avec une clim inverter.', en:'Long outages, A/C included: about 19 h with one inverter A/C.', ar:'الانقطاعات الطويلة، بما في ذلك المكيّف: نحو 19 ساعة مع مكيّف إنفرتر واحد.', zh:'长时间停电，包括空调：一台变频空调约 19 小时。'},
  compo:{fr:[INV5.fr,'2 batteries LFP de 16 kWh, en parallèle','Plus de 15 kWh : posé dans un local adapté, vérifié à la visite'],
         en:[INV5.en,'2 × 16 kWh LFP batteries, in parallel','Above 15 kWh: installed in a suitable room, checked at the visit'],
         ar:[INV5.ar,'بطاريتان LFP من ⁦16 kWh⁩، على التوازي','أكثر من ⁦15 kWh⁩: تُركَّب في غرفة مناسبة، يُتحقَّق منها عند الزيارة'],
         zh:[INV5.zh,'2 台 16 kWh 磷酸铁锂电池，并联','超过 15 kWh：安装在合适的房间，上门时核实']}}
];

let CATLANG = 'fr';
const SEP = {fr:', ', en:', ', ar:'، ', zh:'，'};
const COL = {fr:'\u00a0: ', en:': ', ar:': ', zh:'：'};

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

/* Batterie en perspective : un bloc par 5 kWh (16 kWh : un grand bloc), jauge ciel. */
const SM_FMT = {sep:{fr:'Mural', en:'Wall-mounted', ar:'جداري', zh:'壁挂式'}, aio:{fr:'Tout-en-un', en:'All-in-one', ar:'الكلّ في واحد', zh:'一体机'}};
function smBrand(p, L){ return (SM_FMT[p.fmt] || SM_FMT.sep)[L] || SM_FMT[p.fmt].fr; }
const SM_CYC = {fr:['Durée de vie de la batterie','Durée de vie annoncée par le fabricant : {n} cycles, dans ses conditions d\u2019essai. Un cycle, c\u2019est une charge complète puis une décharge complète. Une batterie utilisée chaque jour fait environ un cycle par jour ; sa capacité baisse peu à peu avec les cycles. Garantie écrite sur votre devis.'],
 en:['Battery lifetime','Lifetime stated by the manufacturer: {n} cycles, under its test conditions. One cycle is one full charge then one full discharge. A battery used every day does about one cycle a day; its capacity falls slowly with the cycles. Warranty written on your quote.'],
 ar:['عمر البطارية','العمر الذي يعلنه المصنّع: ⁦{n}⁩ دورة، وفق شروط اختباره. الدورة هي شحن كامل ثم تفريغ كامل. البطارية المستعملة يوميًا تقوم بنحو دورة واحدة في اليوم، وتنخفض سعتها تدريجيًا مع الدورات. الضمان مكتوب في عرض السعر.'],
 zh:['电池寿命','制造商标称寿命：{n} 次循环（按其测试条件）。一次循环即一次完整充电再一次完整放电。每天使用的电池大约每天一次循环，容量会随循环逐渐下降。质保写在您的报价单上。']};
const SM_DRAW_T = {fr:'Dessin', en:'Drawing', ar:'رسم', zh:'示意图'};
/* Colonne tout-en-un : onduleur en haut, un module de batterie par 5 kWh. Dessin, pas une photo. */
function smColonne(n){
  const h = 34 + n * 30, y0 = 150 - h;
  let m = '';
  for(let i = 0; i < n; i++){ const y = y0 + 34 + i * 30; m += '<rect x="38" y="' + y + '" width="44" height="28" rx="4" fill="#E3F1F0" stroke="currentColor" stroke-width="2"/><path d="M46 ' + (y + 14) + 'h28" stroke="currentColor" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>'; }
  return '<svg viewBox="26 ' + (y0 - 4) + ' 68 ' + (h + 14) + '" aria-hidden="true"><ellipse cx="60" cy="152" rx="30" ry="4" fill="currentColor" opacity=".12"/>' +
    '<rect x="38" y="' + y0 + '" width="44" height="32" rx="5" fill="#fff" stroke="currentColor" stroke-width="2"/><rect x="46" y="' + (y0 + 8) + '" width="16" height="9" rx="2" fill="#2F8784"/><circle cx="72" cy="' + (y0 + 12.5) + '" r="3" fill="#FF883F"/>' + m + '</svg>';
}
const SM_PHOTO_T = {fr:'Photo fabricant', en:'Manufacturer photo', ar:'صورة المصنّع', zh:'制造商图片'};
/* Appareils muraux : onduleur à gauche, batterie(s) à droite, reliés par un câble. Dessin, pas une photo. */
function smMural(n, big){
  const bh = big ? 92 : 58, by = 138 - bh;
  let b = '';
  for(let i = 0; i < n; i++){ const x = 66 + i * 30; b += '<rect x="' + x + '" y="' + by + '" width="26" height="' + bh + '" rx="4" fill="#E3F1F0" stroke="currentColor" stroke-width="2"/><path d="M' + (x + 7) + ' ' + (by + 12) + 'h12" stroke="currentColor" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>'; }
  const w = 66 + n * 30;
  return '<svg viewBox="8 22 ' + (w + 4) + ' 124" aria-hidden="true"><ellipse cx="' + ((w + 18) / 2) + '" cy="140" rx="' + (w / 2) + '" ry="4" fill="currentColor" opacity=".12"/>' +
    '<rect x="16" y="34" width="40" height="56" rx="5" fill="#fff" stroke="currentColor" stroke-width="2"/><rect x="23" y="42" width="16" height="9" rx="2" fill="#2F8784"/><circle cx="48" cy="46.5" r="3" fill="#FF883F"/>' +
    '<path d="M36 90v14q0 6 6 6h24" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>' + b + '</svg>';
}
const SM_MURAL = {sm5:[1,false], sm16:[1,true], au32:[2,true]};
const SM_DRAW_SEP = {fr:'appareils muraux', en:'wall-mounted units', ar:'أجهزة جدارية', zh:'壁挂设备'};
const SM_DRAW_LIV = {fr:'un seul meuble', en:'one cabinet', ar:'خزانة واحدة', zh:'一体机柜'};
/* Même règle pour les cinq cartes : un dessin. Les photos fabricant sont dans « Détails » et « Le matériel ». */
function smVisuel(p){
  const d = esc(SM_DRAW_T[CATLANG] || SM_DRAW_T.fr), m = SM_MURAL[p.id];
  if(p.aio) return '<span class="vis-plug vis-col">' + smColonne(p.mod) + '</span><span class="vis-cap">' + d + ' · ' + esc(SM_DRAW_LIV[CATLANG]) + '</span>';
  if(m) return '<span class="vis-plug vis-col">' + smMural(m[0], m[1]) + '</span><span class="vis-cap">' + d + ' · ' + esc(SM_DRAW_SEP[CATLANG]) + '</span>';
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
    '</ol><a class="aio-p" href="#catGrid" onclick="smOpenProd(\'sig10\');return false"><span class="aio-ic aio-ic--s" aria-hidden="true">' + SM_IC.kit + '</span>' + esc(t.aioP) + '</a>';

  q('catGrid').innerHTML = PRODUITS.map(p => {
    const action = '<a href="#cta" class="btn ' + 'btn--teal' + ' btn--sm" onclick="event.stopPropagation();smPickKit(\'' + p.id + '\')">' + esc(t.callKit) + '</a>';
    const share = '<a class="share-kit" data-kit="' + p.id + '" target="_blank" rel="noopener" onclick="event.stopPropagation()" href="https://wa.me/?text=' + encodeURIComponent(T('share.msg') + ' ' + p.name[L] + ' (' + smBrand(p, L) + ') · ' + p.hours[L] + ' — https://solarmei.com/#catalogue') + '" aria-label="' + esc(T('share') + ' · ' + p.name[L]) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="18" cy="5" r="2.6" fill="currentColor"/><circle cx="6" cy="12" r="2.6" fill="currentColor"/><circle cx="18" cy="19" r="2.6" fill="currentColor"/></svg>' + esc(T('share')) + '</a>';
    const body = p.steps
      ? '<p class="pcard-ex">' + esc(p.note[L]) + '</p><p class="pcard-status">' + esc(p.status[L]) + '</p>'
      : '<p class="pcard-use">' + esc(p.usage[L]) + '</p>';
    const head = '<div class="pcard-vis">' + smVisuel(p) + '</div>' +
      '<span class="pcard-badge">' + esc(smBrand(p, L)) + '</span>' +
      '<span class="pcard-aio">' + SM_IC.kit + esc(p.aio ? t.aioTagP : t.aioTag) + '</span>' +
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
  document.getElementById('pmBadge').textContent = smBrand(p, L);
  document.getElementById('pmName').textContent = p.name[L];
  const blk = (h, inner) => '<div class="pm-block"><h4>' + esc(h) + '</h4>' + inner + '</div>';
  document.getElementById('pmBody').innerHTML =
    '<div class="pm-power"><b><span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.hours[L]) + '</span></b><em>' + esc(t.hoursLbl) + SEP[L] + '<span' + (L === 'ar' ? '' : ' class="num"') + '>' + esc(p.range[L]) + '</span></em></div>' +
    (p.status ? '<p class="pcard-status">' + esc(p.status[L]) + '</p>' : '') +
    (p.steps ? blk(t.how, '<p>' + esc(p.note[L]) + '</p>')
             : blk(t.usage, '<p>' + esc(p.usage[L]) + '</p>')) +
    blk(t.autonomy, '<p>' + esc(p.vente ? t.clim : t.climP) + COL[L] + '<b class="num">' + esc(p.climH[L]) + '</b>. ' + esc(t.heat) + '</p>') +
    blk(t.compo, '<ul>' + p.compo[L].map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>') +
    (p.cyc ? blk(SM_CYC[L][0], '<p>' + esc(SM_CYC[L][1].replace('{n}', L === 'en' || L === 'zh' ? p.cyc.replace(' ', ',') : p.cyc)) + '</p>') : '') +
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
  inp.value = p ? p.name.fr + ' (' + smBrand(p, 'fr') + ')' : '';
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
const QK_KW = {sm5:2.6, sig5:2.6, sig10:4, sm16:4, au32:4};
const QK_STUDY = '<svg viewBox="0 0 72 72" width="88" height="88" fill="none" aria-hidden="true"><rect x="14" y="10" width="38" height="50" rx="4" fill="#fff" stroke="#226C69" stroke-width="2.5"/><path d="M22 22h22M22 30h22M22 38h14" stroke="#226C69" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="48" r="10" fill="#fff" stroke="#FF883F" stroke-width="2.5"/><path d="M55 55l7 7" stroke="#FF883F" stroke-width="3" stroke-linecap="round"/></svg>';
let SM_AUD = 'part';
function smRenderQuick(){
  const box = document.getElementById('qkSols'); if(!box) return;
  const L = CATLANG, n = v => (L === 'en' || L === 'zh' ? String(v) : String(v).replace('.', ',')) + ' kW';
  const iso = v => L === 'ar' ? '⁦' + v + '⁩' : v;
  const nb = x => String(x).replace(/(\d) (k?Wh?)/g, '$1 $2');
  const card = (vis, brand, tag, name, kw, h, go, href, id) =>
    '<a class="sol"' + (id ? ' data-id="' + id + '"' : '') + ' href="' + (href || '#catGrid') + '"' + (go ? ' onclick="' + go + ';return false"' : '') + '><span class="sol-vis">' + vis + '</span><span class="sol-txt">' +
    '<span class="sol-tags"><span class="sol-brand" dir="ltr">' + esc(brand) + '</span>' + (tag ? '<span class="sol-tag">' + esc(tag) + '</span>' : '') + '</span>' +
    '<b class="sol-name">' + esc(nb(name)) + '</b><span class="sol-kw">' + esc(nb(kw)) + '</span><span class="sol-h">' + esc(nb(h)) + '</span></span></a>';
  /* Chaque gamme : la carte ouvre la fiche, le bouton pré-remplit la demande. */
  const cardI = (vis, brand, tag, name, kw, h, go, href, id) => '<div class="sol-w">' + card(vis, brand, tag, name, kw, h, go, href, id) +
    '<a class="btn btn--ghost btn--sm sol-int" href="#cta" data-int="' + id + '" onclick="smPickKit(\'' + id + '\');return false">' + esc(T('qk.int')) + '</a></div>';
  const P = id => PRODUITS.find(x => x.id === id);
  const kit = (id, name, use) => { const p = P(id); if(!p) return '';
    const brand = smBrand(p, L);
    /* Ligne orange : à quoi sert le kit. Ligne grise : la puissance de secours, ou l'usage pro. */
    return cardI(smVisuel(p), brand, '', name || p.name[L], T('qk.u.' + id),
      use || T('qk.hrs').replace('{h}', T('g2.c.v' + FD_ROW[id] + 'a')), "smOpenProd('" + id + "')", '', id); };
  let html;
  if(SM_AUD === 'pro'){
    html = kit('sig10', '', T('qk.n4s')) + kit('sm16', '', T('qk.proU2')) + kit('au32') +
      card(QK_STUDY, 'SolarMei', '', T('qk.stN'), T('qk.stK'), T('qk.stH'), '', '#cta');
  } else if(SM_AUD === 'inst'){
    /* Installateurs : les mêmes produits, puis une seule carte partenaire. Aucune promesse de service. */
    html = ['sm5', 'sig10', 'sm16', 'au32'].map(id => kit(id)).join('') +
      card(QK_STUDY, 'SolarMei', '', T('qk.iGoN'), T('qk.iGoK'), T('qk.stH'), '', '#installateurs');
  } else {
    html = ['sm5', 'sig5', 'sig10', 'sm16', 'au32'].map(id => kit(id)).join('');
  }
  box.innerHTML = html;
  const h = document.getElementById('qkHead'); if(h) h.textContent = T({part:'qk.hPart', pro:'qk.hPro', inst:'qk.hInst'}[SM_AUD]);
  const fd = document.getElementById('finder'); if(fd) fd.hidden = SM_AUD !== 'part';
  smFinder();
}

/* Laquelle choisir ? Trois questions ; la plus petite solution qui couvre le besoin est mise en avant.
   Heures : tableau g2 (batterie pleine, sans soleil, estimation). Besoin : quelques heures 4 h, une nuit 10 h, plus d'un jour 24 h. */
const FD_ROW = {sm5:1, sig5:1, sig10:2, sm16:3, au32:4};
const FD_H = {sm5:[8.5,3], sig5:[8.5,3], sig10:[17.25,6], sm16:[27,9.5], au32:[54,19]};
const FD_FMT = {m:['sig5','sig10'], w:['sm5','sm16','au32'], x:['sm5','sig5','sig10','sm16','au32']};
const FD = {clim:null, dur:null, fmt:'x'};
function smFinder(){
  const fd = document.getElementById('finder'); if(!fd) return;
  fd.querySelectorAll('.fd-o').forEach(g => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(FD[g.dataset.q] === b.dataset.v))));
  const res = fd.querySelector('.fd-res'), box = document.getElementById('qkSols');
  const cards = box ? [...box.querySelectorAll('.sol[data-id]')] : [];
  if(FD.clim === null || FD.dur === null || SM_AUD !== 'part'){ res.innerHTML = ''; cards.forEach(c => c.classList.remove('is-match', 'is-dim')); return; }
  const need = {s:4, n:10, l:24}[FD.dur], k = FD.clim === '1' ? 1 : 0;
  const ids = FD_FMT[FD.fmt];
  let id = ids.find(x => FD_H[x][k] >= need), near = false;
  if(!id){ id = ids[ids.length - 1]; near = true; }
  const p = PRODUITS.find(x => x.id === id);
  const hrs = T('g2.c.v' + FD_ROW[id] + (k ? 'b' : 'a'));
  res.innerHTML = '<span class="fd-k">' + esc(T(near ? 'fd.near' : 'fd.r')) + '</span> <b>' + esc(p.name[CATLANG]) + '</b> <span class="fd-h">' + esc(T('fd.h').replace('{h}', hrs)) + '</span>' +
    ' <span class="fd-act"><a href="#cta" class="btn btn--primary btn--sm" onclick="smPickKit(\'' + id + '\');">' + esc(T('fd.go')) + '</a> <button type="button" class="btn btn--ghost btn--sm" onclick="smOpenProd(\'' + id + '\')">' + esc(T('fd.see')) + '</button></span>';
  cards.forEach(c => { c.classList.toggle('is-match', c.dataset.id === id); c.classList.toggle('is-dim', c.dataset.id !== id); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('#finder .fd-o button'); if(!b) return;
  FD[b.closest('.fd-o').dataset.q] = b.dataset.v; smFinder();
});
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
