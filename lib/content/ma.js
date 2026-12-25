// Darija version: Arabic letters, French words kept in Latin letters. Same keys and same verified
// facts as the French files. The WhatsApp messages are the real Sellio messages.
import { fr } from './fr';

const chat = { ...fr.chat,
  aria: 'مثال ديال محادثة WhatsApp اللي كيصيفط Sellio',
  header: 'Confirmation de commande',
  headerSub: 'Compte professionnel',
  status: 'La commande تأكدات',
  statusSub: 'Lien de suivi وصل للكليان',
};

const home = {
  nav: { features: 'Fonctionnalités', store: 'Boutique Sellio', pricing: 'Tarifs', faq: 'FAQ', login: 'دخول', signup: 'Créer mon compte' },

  hero: {
    eyebrow: 'Confirmation COD أوتوماتيكية على WhatsApp',
    titleA: 'كل commande ديالك كتتأكد، كتتبع وكتوصل.',
    titleB: 'بلا حتى appel.',
    sub: 'كل commande جديدة كتوصلها رسالة WhatsApp: الكليان كيأكد، كيبدل ولا كيلغي، بالدارجة، بالفرنسية ولا بالعربية. من بعد Sellio كيصيفطها للـ transporteur ديالك وكيتبع الكولي حتى كيتسلم.',
    ctaMain: 'Créer mon compte',
    ctaDemo: 'شوف la démo',
    chips: ['الميساجات الصوتية مفهومة', 'كتمشي غير توصل la commande', 'Suivi أوتوماتيكي ديال الكوليات'],
  },

  chat,

  marquee: { title: 'Les boutiques ديالك و les transporteurs ديالك، مربوطين' },

  problems: {
    eyebrow: 'علاش Sellio',
    title: 'المشاكل ديال e-commerce COD، كنحلوها وحدة بوحدة',
    sub: 'كيفاش Sellio كيتكلف بـ les commandes ديالك، من الكليك حتى كتخلص.',
    before: 'قبل',
    after: 'مع Sellio',
    items: [
      { icon: 'phoneOff', title: 'La confirmation بالتيليفون', problem: 'Appels ما كيتجاوبوش، مصروف ثابت كل شهر، وكليان تحت الضغط كيقول إيه ومن بعد كيرفض الكولي.', solution: 'رسالة WhatsApp كتمشي غير توصل la commande، بالدارجة، بالفرنسية ولا بالعربية. الكليان كيجاوب بالبوطونات، بالكتابة ولا بـ vocal. غير الكليان اللي باغي بصح هو اللي كيأكد.' },
      { icon: 'refresh', title: 'Les retours اللي كياكلو la marge', problem: 'Adresse ناقصة، مدينة ما كيوصلهاش الـ transporteur، كليان ما كيجاوبش الليفرور.', solution: 'المدينة و l’adresse كيتفيريفياو قبل l’envoi. مدينة ما كيوصلهاش: transporteur de secours ولا أقرب مدينة. نهار الليفريزون، الكليان كيوصلو نمرة الليفرور و lien de suivi.' },
      { icon: 'wallet', title: 'Marge كنخمنو فيها', problem: 'Chiffre d’affaires من جهة، la pub و la livraison من جهة، وما عارفش شحال ربحتي بصح فكل produit.', solution: 'Bénéfice net لكل produit: l’achat، la livraison، les retours، la pub و les frais Sellio محسوبين ليك، مع أكثر pub تقدر تخلص فكل commande.' },
    ],
    video: 'Sellio فـ 2 دقايق',
  },

  how: {
    eyebrow: 'كيفاش خدام',
    title: '4 étapes، و zéro appel',
    steps: [
      { title: 'ربط la boutique ديالك', text: 'YouCan، Shopify ولا WooCommerce فشي كليكات، ولا la boutique Sellio ديالك. Les nouvelles commandes كيدخلو بوحدهم.' },
      { title: 'Sellio كيأكد', text: 'كل commande جديدة كتوصلها رسالة WhatsApp. الكليان كيأكد، كيبدل ولا كيلغي. إلا ما جاوبش، rappel كيمشي من بعد 2 سوايع.' },
      { title: 'الكولي كيخرج', text: 'La commande المأكدة كتمشي للـ transporteur ديالك: automatique، فساعة محددة، ولا فاش بغيتي.' },
      { title: 'Suivi حتى للكليان', text: 'Le statut كيجي نيشان من عند الـ transporteur. الكليان كيوصلو نمرة الليفرور و lien de suivi.' },
    ],
    connectTitle: 'ربط boutique',
    sellioStore: 'Boutique Sellio',
    connected: 'مربوطة',
    modes: [
      { name: 'Automatique', text: 'غير تتأكد' },
      { name: 'Programmé', text: 'مرة فالنهار، فالساعة اللي بغيتي' },
      { name: 'Manuel', text: 'فاش بغيتي' },
    ],
    shipTitle: 'L’envoi للـ transporteur',
  },

  profit: {
    eyebrow: 'Rentabilité',
    title: 'Le bénéfice ديالك بصح، produit بـ produit',
    text: 'دخل le prix d’achat، les frais de livraison و budget la pub: Sellio كيحسب le bénéfice net، la marge وأكثر pub تقدر تخلص فكل commande.',
    points: ['Bénéfice حقيقي على الكوليات اللي تسلمو', 'Les retours و la pub محسوبين', 'Pub max par commande'],
    product: 'Montre Classic Homme',
    demo: 'Données de démonstration',
    rows: [
      { label: "Chiffre d'affaires", value: 40031, kind: 'total' },
      { label: 'شرا السلعة', value: -13205 },
      { label: 'Livraison', value: -4270 },
      { label: 'Retours', value: -180 },
      { label: 'Frais Sellio', value: -610 },
      { label: 'Publicité', value: -4167 },
      { label: 'Bénéfice net', value: 17599, kind: 'result' },
    ],
  },

  tracking: {
    eyebrow: 'Suivi أوتوماتيكي',
    title: 'كل كولي متبوع، بلا ما تعيط لحتى واحد',
    text: 'Le statut كيجي نيشان من عند الـ transporteur. قارن الآجال و les retours حسب الـ transporteur وحسب المدينة، وشوف الفلوس اللي باقة فالطريق.',
    statuses: ['Nouvelle', 'Confirmée', 'En livraison', 'Livrée'],
    orderLabel: 'Commande #DEMO-2493',
    tableTitle: 'Transporteurs',
    demo: 'Données de démonstration',
    head: ['Transporteur', 'تصيفطو', 'تسلمو', 'Retours', 'المدة'],
    rows: [
      ['Transporteur A', 205, 154, 11.5, '2,4 أيام'],
      ['Transporteur B', 133, 92, 16.4, '2,4 أيام'],
      ['Transporteur C', 131, 98, 7.5, '2,7 أيام'],
    ],
  },

  paths: {
    eyebrow: 'بـ site ولا بلا',
    title: 'Sellio كيبدا معاك من فين نتا',
    tabs: ['عندي site', 'ما عنديش site'],
    ctaSite: 'ربط le site ديالي',
    ctaStore: 'Créer ma boutique',
    niches: ['Parfums', 'Mode', 'Montres و bijoux', 'Beauté', 'Maison', 'Pièces auto'],
    withSite: {
      title: 'ربط le site ديالك',
      text: 'YouCan، Shopify و WooCommerce كيتربطو فشي كليكات. كل commande جديدة كتمشي للـ confirmation، بلا ما تبدل والو فـ le site ديالك.',
      points: ['Les commandes كيدخلو أوتوماتيكيا', 'Confirmation، envoi و suivi فبلاصة وحدة', 'بزاف ديال transporteurs متوفرين'],
    },
    noSite: {
      title: 'دير la boutique Sellio ديالك',
      text: 'Landing page، boutique كاملة ولا بجوج. ختار la niche ديالك، دير les catégories من بعد les produits: les commandes كيدخلو نيشان لـ Sellio.',
      points: ['13 niches، كل وحدة بـ les sections ديالها', 'Catégories و variantes', 'Description ديال le produit كيكتبها l’IA من التصويرة'],
    },
  },

  features: {
    eyebrow: 'Fonctionnalités',
    title: 'كلشي اللي خاصك باش تبيع بـ COD',
    items: [
      { icon: 'tag', title: 'Offres وقت la confirmation', text: 'Les offres ديالك (quantité، réduction) كتتقترح على الكليان فالوقت المناسب.' },
      { icon: 'sparkles', title: 'Rapport IA كل سيمانة وكل شهر', text: 'شنو خدام، شنو كيكلف، وشنو خاصو يتحسن: décisions لكل produit، المدن، نصائح la pub.' },
      { icon: 'ban', title: 'Clients bloqués', text: 'النمر اللي كتبلوكي ما كيوصلها حتى ميساج وما كتصيفطش ليها والو.' },
      { icon: 'star', title: 'Avis و علاش كيلغيو', text: 'شنو كيقولو الكليان ديالك، produit بـ produit، بالهضرة ديالهم.' },
      { icon: 'mapPin', title: 'Analyse حسب المدينة و le produit', text: 'المدن و les produits اللي كيخسروك الفلوس، كيبانو ليك دغيا.' },
      { icon: 'clock', title: 'Rappel أوتوماتيكي', text: 'الكليان ما جاوبش؟ Rappel من بعد 2 سوايع. إلا باقي ما جاوبش 24 ساعة من بعد الميساج، la commande كتدوز لـ « Injoignable »: كتعيط ليه، ومن بعد كتأكد ولا كتلغي.' },
      { icon: 'layout', title: 'Formulaire COD l Shopify', text: 'Formulaire COD fabor، كتزيدو للthème Shopify ديالك ف bloc واحد: كل commande كتمشي ديريكت للconfirmation.' },
      { icon: 'bell', title: 'Alertes ف التيليفون ديالك', text: 'Commande جديدة، confirmée، livrée مع المبلغ بالدرهم: نتا اللي كتختار شنو توصلك.' },
      { icon: 'package', title: 'حتى commande ما كتضيع', text: 'Solde commission سالا؟ La boutique Sellio ديالك كتبقى تاخد les commandes: من بعد la recharge كيمشيو للconfirmation، القدام هوما الأولين.' },
    ],
  },

  security: {
    eyebrow: 'Sécurité و fiabilité',
    title: 'Les commandes و les données ديالك فيد أمينة',
    more: 'كلشي على la sécurité (بالفرنسية)',
    flow: ['الكليان', 'WhatsApp (Meta)', 'Sellio', 'Transporteur'],
    items: [
      { icon: 'message', title: 'API officielle ديال WhatsApp من Meta', text: 'الميساجات كيدوزو من l’API officielle WhatsApp Cloud، اللي hébergée عند Meta و chiffrée فالطريق وفاش كتتخزن.' },
      { icon: 'shield', title: 'Les commandes كيتفيريفياو فاش كيوصلو', text: 'كل commande جاية من le site ديالك كتتفيريفيا قبل ما تتعالج. Commande ما جاياش من la boutique ديالك كتترفض.' },
      { icon: 'card', title: 'حتى carte bancaire', text: 'Les recharges كيكونو بـ virement bancaire: Sellio ما كيطلب وما كيخبي حتى carte.' },
      { icon: 'refresh', title: 'والو ما كيضيع', text: 'نفس la commande كتتسجل مرة وحدة. إلا l’envoi للـ transporteur ما مشاش، Sellio كيعاود بوحدو.' },
    ],
  },

  cta: {
    title: 'خلي Sellio يأكد les commandes الجايين ديالك',
    sub: 'L’inscription فشي دقايق. عندك سؤال؟ le support كيجاوب على WhatsApp.',
    main: 'Créer mon compte',
    support: 'هضر مع le support',
  },

  footer: {
    tagline: 'Confirmation و suivi ديال les commandes COD على WhatsApp، للـ e-commerçants فالمغرب.',
    product: 'Produit', help: 'Aide', contact: 'Contact', rights: 'Sellio',
    legal: 'Légal', security: 'Sécurité des données', terms: 'CGU', privacy: 'Confidentialité',
  },

  floating: 'Support WhatsApp',
};

const tarifs = {
  meta: { title: 'Tarifs | Sellio', description: 'Essentiel {essentiel} فالشهر مع le site ديالك، ولا la boutique Sellio بـ {rate} على كل commande ولا {siteFlat} فالشهر. Confirmation IA بـ {ai} على كل commande متأكدة، l’envoi للـ transporteur بـ {action}.' },
  hero: { eyebrow: 'Tarifs', title: 'Formule وحدة، ومن بعد غير اللي خدمتي بيه', sub: 'ختار Essentiel إلا بغيتي تبقى بـ le site ديالك، ولا formule Site باش تبيع بـ la boutique Sellio. La confirmation بالـ IA و l’envoi للـ transporteur كتخلصهم على قد ما خدمتي، من soldes اللي كتشارجي.' },
  plans: {
    month: 'فالشهر',
    items: [
      { key: 'essentiel', name: 'Essentiel', who: 'كتبقى بـ le site ديالك Shopify، YouCan ولا WooCommerce.', price: '{essentiel}', per: 'فالشهر',
        points: ['Les commandes ديالك كاملين فـ dashboard واحد', 'Confirmation بالتيليفون مع « À appeler »، les rappels و suivi ديال les appels', 'Retours، clients bloqués، rentabilité لكل produit', 'Suivi ديال الفلوس اللي خلصو les transporteurs ديالك'],
        cta: 'Créer mon compte' },
      { key: 'site_pct', name: 'Site au pourcentage', who: 'كتبيع بـ la boutique Sellio، بلا abonnement.', price: '{rate}', per: 'على كل commande ديال la boutique',
        offer: 'أول {welcome} commandes ديال la boutique بلا commission.',
        points: ['Essentiel كامل داخل', 'La boutique Sellio ديالك en ligne (landing page، boutique كاملة ولا بجوج)', 'La commission على les produits، من بعد le coupon، بلا frais de livraison', 'كتتخصم من solde commission مشارجي قبل، la recharge من {minCommission}'],
        cta: 'Créer mon compte' },
      { key: 'site_flat', name: 'Site forfait', who: 'كتبيع بزاف بـ la boutique Sellio.', price: '{siteFlat}', per: 'فالشهر',
        points: ['Essentiel كامل داخل', 'La boutique Sellio ديالك en ligne، بلا commission', 'كتربح فيه كثر إلا فاتو les produits اللي كتبيع {breakEven} فالشهر', 'التبديل بين جوج formules Site كيبدا نهار 1 فالشهر الجاي'],
        cta: 'Créer mon compte' },
    ],
  },
  options: {
    eyebrow: 'Options', title: 'كتخلصهم غير فاش كتخدم بيهم',
    items: [
      { icon: 'message', name: 'Confirmation بالـ IA', price: '{ai}', per: 'على كل commande متأكدة',
        text: 'L’IA كتأكد la commande مع الكليان ديالك فـ WhatsApp، ومن بعد كتصيفط ليه le lien de suivi ونمرة الليفرور. Commande ملغية، بلا جواب ولا مرفوضة ما كتكلفك والو. نتا اللي كتختار إمتى تخدم l’IA: كاع les commandes، فالليل، pourcentage ولا على حساب منين جات la commande.',
        note: 'Solde IA مشارجي قبل، la recharge من {minAi}.' },
      { icon: 'truck', name: 'Actions', price: '{action}', per: 'على كل action',
        text: 'L’envoi ديال commande للـ transporteur ديالك كيكلف {pushCost} action. الثمن كيبان على البوطونة قبل ما تصيفط. Les actions ما كيساليوش.',
        note: 'La recharge من {minActions}، يعني {minActionsCount} action.' },
      { key: 'team', icon: 'users', name: 'L’équipe (utilisateurs)', price: '{seatPrice}', per: 'فالشهر على كل utilisateur زايد',
        text: 'L’équipe ديالك كتخدم من التليفون بـ l’app Sellio Team. كل utilisateur عندو rôle و les permissions اللي كتختار: confirmation ديال les commandes، l’emballage بـ scan ديال l’étiquette ديال الشركة ديال التوصيل، suivi ديال الكوليات فالتوصيل، scan ديال les retours. نتا كتحدد شحال من commande لكل واحد وكتبع la performance ديالو: taux de confirmation و d’annulation، الوقت فالapp، مدة المكالمات.',
        note: '{teamFree} utilisateur فابور داخل، كيفما كان الrôle ديالو. من بعد {seatPrice} فالشهر على كل بلاصة، كتخلصها ف Facturation مع les options لخرين. والو ما كيتنقص من les soldes لخرين.' },
    ],
    manual: 'بلا la confirmation بالـ IA، les commandes ديالك كيدخلو لـ « À confirmer » ونتا اللي كتعيط للكليان. Sellio ما كيكتب ليه والو: نتا اللي كتصيفط ليه le lien de suivi من WhatsApp ديالك، بـ « Copier » ولا « Envoyer sur WhatsApp ».',
  },
  calc: {
    eyebrow: 'Simulateur', title: 'شحال غادي يكلفك Sellio فالشهر؟',
    sub: 'دخل l’activité ديالك ديال شهر. مع la boutique Sellio، le simulateur كيختار ليك formule Site اللي رخص.',
    ownSite: 'عندي site', store: 'Boutique Sellio',
    storeOrders: 'Commandes ديال la boutique فالشهر', basket: 'Panier moyen (produits)',
    aiConfirmed: 'Commandes متأكدة بالـ IA فالشهر', pushes: 'Envois للـ transporteur فالشهر',
    rows: { essentiel: 'Essentiel', sitePct: 'Commission {rate}', siteFlat: 'Site forfait', ai: 'Confirmation IA', actions: 'Actions', total: 'المجموع فالشهر' },
    best: 'La formule اللي ننصحوك بيها', other: 'بـ la formule Site الأخرى: {0}',
    welcomeNote: 'بلا ما نحسبو أول {welcome} commandes ديال la boutique اللي بلا commission.',
    example: 'الحساب ديالك',
  },
  steps: {
    eyebrow: 'كيفاش تبدا', title: 'بدا فـ 4 étapes',
    items: [
      { title: 'Inscription', text: 'جاوب على شي أسئلة على l’activité ديالك ودير le compte ديالك.' },
      { title: 'L’équipe كتعيط ليك', text: 'Notre équipe كتعيط ليك، كتفعل le compte ديالك وكتربط معاك le transporteur ديالك.' },
      { title: 'La formule ديالك', text: 'ختار Essentiel ولا formule Site فـ « Facturation ». L’équipe Sellio كتفعلها.' },
      { title: 'يالاه', text: 'شارجي les options اللي بغيتي تخدم بيهم، فاش بغيتي.' },
    ],
  },
  notes: {
    title: 'مزيان تعرف',
    items: [
      { icon: 'card', title: 'الخلاص بـ virement', text: 'L’abonnement و les recharges كيتخلصو بـ virement bancaire. Le support فـ WhatsApp كيعطيك les coordonnées bancaires؛ كتصرح بـ le virement فـ « Facturation » مع la référence ديالو، و l’équipe Sellio كتأكدو. حتى carte bancaire.' },
      { icon: 'bell', title: 'Alerte قبل ما يسالي', text: 'كيوصلك تنبيه فاش كيقرب شي solde يسالي، وقبل ما يسالي l’abonnement ديالك.' },
      { icon: 'package', title: 'حتى commande ما كتضيع', text: 'Solde commission سالا: la boutique كتبقى تاخد les commandes، وكيمشيو غير تشارجي. Solde IA سالا: les commandes كيبقاو باينين، كيتسناو la recharge، وتقدر تأكدهم بالتيليفون. Les actions سالاو: البوطونة ديال l’envoi كتقترح عليك تشارجي.' },
      { icon: 'wallet', title: 'L’abonnement', text: 'كيتخلص كل شهر. من بعد la date de fin، عندك {grace} أيام باش تجدد، ومن بعد le compte كيتبلوكا حتى تخلص. La boutique ديالك كتبقى تاخد les commandes.' },
    ],
    refund: 'Les soldes (commission، IA، actions) ما كيترجعوش.',
  },
  cta: { title: 'جرب Sellio على les commandes الجايين ديالك', sub: 'L’inscription فابور. عندك سؤال؟ le support كيجاوب على WhatsApp.', main: 'Créer mon compte', support: 'هضر مع le support' },
};

const faq = {
  meta: { title: 'FAQ | Sellio', description: 'الأجوبة على الأسئلة ديالك على Sellio: les formules و الخلاص، la confirmation، livraison و données.' },
  eyebrow: 'FAQ', title: 'الأسئلة ديالكم، والأجوبة ديالنا', sub: 'ما لقيتيش؟ le support كيجاوب على WhatsApp.',
  groups: [
    { name: 'عام', items: [
      { q: 'شنو هو Sellio؟', a: 'Sellio كيأكد les commandes COD ديالك على WhatsApp، كيصيفطهم للـ transporteur ديالك، كيتبع كل كولي حتى كيتسلم، وكيحسب ليك le bénéfice الحقيقي لكل produit.' },
      { q: 'واش خاصني يكون عندي site؟', a: 'لا. تقدر تربط le site ديالك YouCan، Shopify ولا WooCommerce، ولا دير la boutique Sellio ديالك (landing page، boutique كاملة ولا بجوج). La boutique Sellio كتنشر مع formule Site.' },
      { q: 'واش خاصني نثبت شي حاجة؟', a: 'لا. كتخدم بـ Sellio من le navigateur، فالتيليفون ولا فـ l’ordinateur، وكتربط la boutique ديالك فشي كليكات.' },
      { q: 'أشمن formule نختار؟', a: 'Essentiel ({essentiel} فالشهر) إلا بغيتي تبقى بـ le site ديالك Shopify، YouCan ولا WooCommerce. باش تبيع بـ la boutique Sellio: Site au pourcentage ({rate} على كل commande ديال la boutique) ولا Site forfait ({siteFlat} فالشهر)؛ le forfait كيولي أحسن إلا فاتو les produits اللي كتبيع {breakEven} فالشهر.' },
      { q: 'بأشمن لغات؟', a: 'الكليان ديالك كيوصلوهم الميساجات بالدارجة ويقدرو يجاوبو بالدارجة، بالفرنسية ولا بالعربية، بالكتابة ولا بـ vocal. Le dashboard كاين بالفرنسية، العربية، الإنجليزية والإسبانية.' },
    ] },
    { name: 'Les formules و الخلاص', items: [
      { q: 'شنو خاصني نخلص، وإمتى؟', a: 'La formule ديالك كل شهر (Essentiel ولا Site forfait)، ولا la commission ديال la boutique على كل commande كتوصل (Site au pourcentage). ومن بعد غير اللي خدمتي بيه: {ai} على كل commande أكداتها l’IA، و {action} على كل action، و l’envoi للـ transporteur كيكلف {pushCost} action.' },
      { q: 'على شنو كتتحسب la commission ديال la boutique؟', a: 'على les produits ديال كل commande كتوصل لـ la boutique Sellio ديالك، من بعد le coupon وبلا frais de livraison. أول {welcome} commandes ديال la boutique بلا commission. Les commandes اللي جايين من Shopify، YouCan ولا WooCommerce ما فيهومش commission.' },
      { q: 'واش la confirmation بالـ IA ضرورية؟', a: 'لا. بلا بيها، les commandes ديالك كيدخلو لـ « À confirmer »: كتعيط للكليان وكتسجل الجواب ديالو. Sellio ما كيكتب ليه والو؛ نتا اللي كتصيفط ليه le lien de suivi بـ « Copier » ولا « Envoyer sur WhatsApp ».' },
      { q: 'كيفاش نشارجي les soldes ديالي؟', a: 'بـ virement bancaire. Le support فـ WhatsApp كيعطيك les coordonnées bancaires؛ فـ « Facturation » كتختار le solde، le montant و la référence ديال le virement، ومن بعد l’équipe Sellio كتأكدو. La recharge من {minActions} للـ actions ({minActionsCount} action)، {minAi} للـ IA و {minCommission} للـ commission.' },
      { q: 'شنو كيوقع فاش كيسالي شي solde؟', a: 'كيوصلك تنبيه قبل. La commission سالات: la boutique كتبقى تاخد les commandes، وكيمشيو للـ confirmation غير تشارجي. L’IA سالات: les commandes كيبقاو باينين وكيتسناو la recharge، وتقدر تأكدهم بالتيليفون. Les actions سالاو: البوطونة ديال l’envoi للـ transporteur كتقترح عليك تشارجي.' },
      { q: 'واش les actions كيساليو؟ واش les soldes كيترجعو؟', a: 'Les actions ما كيساليوش. Les soldes (commission، IA، actions) ما كيترجعوش.' },
      { q: 'وإلا ما جددتش l’abonnement؟', a: 'من بعد la date de fin، عندك {grace} أيام باش تجدد. من بعد، le dashboard و les automatisations كيتبلوكاو حتى تخلص؛ la boutique ديالك كتبقى تاخد les commandes.' },
      { q: 'واش نقدر نبدل la formule؟', a: 'إيه. بين Site au pourcentage و Site forfait، التبديل كيكون نهار 1 فالشهر الجاي. باش تدوز من Essentiel لـ formule Site، طلبها فـ « Facturation »: l’équipe Sellio كتعيط ليك وكتفعلها.' },
    ] },
    { name: 'Confirmation', items: [
      { q: 'إمتى كيوصل الميساج للكليان؟', a: 'مع la confirmation بالـ IA، غير توصل la commande، فأي ساعة، حتى فالليل ونهار السبت والحد. بلا بيها، كتعيط نتا للكليان من « À confirmer ».' },
      { q: 'شنو فيه الميساج؟', a: 'سمية la boutique ديالك، le produit، l’adresse و الثمن، مع 3 بوطونات: تأكيد الطلبية، تعديل و إلغاء.' },
      { q: 'وإلا الكليان ما جاوبش؟', a: 'مع la confirmation بالـ IA، rappel كيمشي من بعد 2 سوايع. إلا بقات la commande كتسنى 24 ساعة من بعد الميساج، كتدوز لـ « Injoignable »: كتعيط للكليان، ومن بعد كتأكدها ولا كتلغيها. Sellio عمرو ما كيلغي commande بوحدو.' },
      { q: 'واش الكليان يقدر يبدل la commande ديالو؟', a: 'إيه، بالبوطونة تعديل: يقدر يبدل l’adresse ولا النمرة ديالو. فـ boutique Sellio، يقدر حتى يبدل la variante ولا la quantité، و le nouveau total كيتعلن ليه قبل ما يأكد.' },
      { q: 'واش نقدر نقترح offres؟', a: 'إيه. Les offres ديالك (quantité، réduction) كتتقترح على الكليان وقت la confirmation.' },
      { q: 'واش نقدر نبلوكي كليان؟', a: 'إيه. Commande ديال نمرة مبلوكية ما كيوصلها حتى ميساج وما كتتصيفطش. Sellio كيقترح عليك النمر اللي عندها 2 retours ولا annulations ولا كثر، ولكن عمرو ما كيبلوكي حتى واحد بوحدو.' },
    ] },
    { name: 'Livraison', items: [
      { q: 'أشمن transporteurs متوفرين؟', a: 'بزاف ديال transporteurs متوفرين. إلا الـ transporteur ديالك ما كاينش، كنزيدو l’intégration. خاص transporteur مربوط مع Sellio.' },
      { q: 'كيفاش كتمشي la commande للـ transporteur؟', a: 'كيما بغيتي: automatique غير تتأكد، مرة فالنهار فالساعة اللي حددتي، ولا فاش بغيتي.' },
      { q: 'وإلا المدينة ديال الكليان ما كيوصلهاش الـ transporteur؟', a: 'من بعد la confirmation، Sellio كيفيريفيي المدينة و l’adresse مع الـ transporteur المربوط. إلا المدينة ما كيوصلهاش، Sellio كيدوز من الـ transporteur de secours ديالك، وإلا لا كيقترح أقرب مدينة، وإلا لا كيسول الكليان.' },
      { q: 'واش الكليان كيتعلم بـ le suivi؟', a: 'إيه. مع la confirmation بالـ IA، كيوصلو le lien de suivi من بعد la confirmation، ومن بعد نمرة الليفرور فاش كيخرج الكولي للليفريزون. بلا بيها، نتا اللي كتصيفط ليه le lien de suivi من WhatsApp ديالك. ويقدر يعطي l’avis ديالو فنفس الرابط.' },
    ] },
    { name: 'Données', items: [
      { q: 'واش les données ديالي محميين؟', a: 'إيه. الميساجات كيدوزو من l’API officielle ديال WhatsApp من Meta، كل compte ما كيشوف غير les commandes ديالو، و Sellio ما كيطلب حتى carte bancaire. كلشي مفصل فـ la page Sécurité.' },
      { q: 'شنو نقدر نتبع فـ le dashboard؟', a: 'Les commandes ديالك من الكليك حتى الخلاص، المدن، les produits و les transporteurs، علاش كيلغيو، les avis ديال الكليان، الفلوس اللي باقة فالطريق و le bénéfice ديالك لكل produit، مع rapport IA كل سيمانة وكل شهر.' },
    ] },
  ],
  more: { title: 'باقي عندك سؤال؟', text: 'كتب لينا، كنجاوبوك على WhatsApp.', cta: 'Contacter le support' },
};

export const ma = {
  meta: { title: 'Sellio | Confirmation COD أوتوماتيكية على WhatsApp', description: 'Sellio كيأكد كل commande على WhatsApp بالدارجة، الفرنسية ولا العربية، كيصيفطها للـ transporteur وكيتبع الكولي حتى كيتسلم.' },
  home, tarifs, faq,
};
