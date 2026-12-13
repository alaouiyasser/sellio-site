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
      { icon: 'clock', title: 'Rappel أوتوماتيكي', text: 'الكليان ما جاوبش؟ Rappel من بعد 2 سوايع، ومن بعد annulation 24 ساعة من بعد الميساج إلا باقي ما جاوبش.' },
      { icon: 'layout', title: 'Formulaire COD l Shopify', text: 'Formulaire COD fabor، كتزيدو للthème Shopify ديالك ف bloc واحد: كل commande كتمشي ديريكت للconfirmation.' },
      { icon: 'bell', title: 'Alertes ف التيليفون ديالك', text: 'Commande جديدة، confirmée، livrée مع المبلغ بالدرهم: نتا اللي كتختار شنو توصلك.' },
      { icon: 'package', title: 'حتى commande ما كتضيع', text: 'سالاو les crédits؟ Les commandes الجداد كيتسناو، ومن بعد la recharge كيمشيو للconfirmation، القدام هوما الأولين.' },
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
  meta: { title: 'Tarifs | Sellio', description: 'Plan Démarrage: 20 commandes livrées فابور، ومن بعد 5 DH على كل commande livrée. Commande annulée ولا retournée ما كتخلصش عليها.' },
  hero: { eyebrow: 'Tarifs', title: 'كتخلص غير على اللي تسلم', sub: 'بلا abonnement باش تبدا. Commande annulée ولا retournée، حتى اللي ترفضات فالباب، ما كتكلفك والو.' },
  demarrage: {
    badge: 'Disponible', name: 'Démarrage', who: 'باش تطلق l’e-commerce ديالك، بـ site ولا بلا.',
    price: '0 DH', priceNote: 'باش تبدا',
    offer: ['20 commandes livrées فابور', 'ومن بعد 5 DH على كل commande livrée'],
    included: 'ميساجات WhatsApp داخلين فـ 5 DH.',
    features: ['Confirmation WhatsApp أوتوماتيكية', 'الدارجة، الفرنسية، العربية، والميساجات الصوتية', 'Envoi للـ transporteur و suivi أوتوماتيكي ديال الكوليات', 'Boutique Sellio داخلة، إلا ما عندكش site', 'Offres، clients bloqués، rentabilité لكل produit', 'Analytiques و rapport IA كل سيمانة وكل شهر'],
    conditions: ['La recharge بـ virement bancaire، من 100 DH.', 'خاص transporteur مربوط مع Sellio.'],
    cta: 'Créer mon compte',
  },
  soon: { label: 'Bientôt', plans: ['Croissance', 'Business', 'Sur devis'] },
  video: { title: 'Le plan Démarrage مشروح بالدارجة', label: 'شوف la vidéo (1:24)' },
  calc: {
    eyebrow: 'Simulateur', title: 'شحال غادي يكلفوك les premières commandes ديالك؟',
    sub: 'فـ le plan Démarrage، غير les commandes livrées اللي كيتحسبو. أول 20 فابور، مرة وحدة، فاش كيتفعل le compte ديالك.',
    received: 'Commandes اللي وصلو', delivered: 'منهم تسلمو',
    rows: { notDelivered: 'Annulées ولا retournées', free: 'Livrées فابور', paid: 'Livrées من بعد × 5 DH', total: 'المجموع اللي كيتنقص من les crédits ديالك' },
    example: 'مثال ديال الحساب', plan: 'Démarrage',
  },
  steps: {
    eyebrow: 'كيفاش تبدا', title: 'بدا فـ 4 étapes',
    items: [
      { title: 'Inscription', text: 'دير le compte ديالك وختار le plan Démarrage.' },
      { title: 'La boutique ديالك', text: 'ربط le site ديالك YouCan، Shopify ولا WooCommerce، ولا دير la boutique Sellio ديالك.' },
      { title: 'Activation', text: 'دير follow لـ Sellio فـ Instagram وصيفط la capture للـ support فـ WhatsApp. Notre équipe كتفعل le compte ديالك.' },
      { title: 'يالاه', text: 'Les 20 commandes livrées فابور ديالك كيبداو. Recharge فاش بغيتي.' },
    ],
  },
  notes: {
    title: 'مزيان تعرف',
    items: [
      { icon: 'card', title: 'الخلاص بـ virement', text: 'كتب للـ support فـ WhatsApp باش توصلك les coordonnées bancaires، ومن بعد صيفط تما le reçu ديال le virement. Les crédits كيتزادو من بعد la vérification.' },
      { icon: 'bell', title: 'Alerte قبل ما يساليو', text: 'كيوصلك تنبيه فـ WhatsApp وفـ le dashboard فاش كيبقاو ليك 10 livraisons.' },
      { icon: 'package', title: 'حتى commande ما كتضيع', text: 'Livraisons سالاو: les automatisations كيوقفو، ولكن les commandes كيبقاو يدخلو. كيتخباو وكيتأكدو غير دير la recharge.' },
      { icon: 'wallet', title: 'Recharge minimum', text: 'من 100 DH. إلا كانو commandes كيتسناو، le minimum اللي كيبان ليك يقدر يكون كثر، باش يتعالجو كاملين.' },
    ],
  },
  cta: { title: 'جرب Sellio على 20 commande livrée الجايين ديالك', sub: 'L’inscription فابور. عندك سؤال؟ le support كيجاوب على WhatsApp.', main: 'Créer mon compte', support: 'هضر مع le support' },
};

const faq = {
  meta: { title: 'FAQ | Sellio', description: 'الأجوبة على الأسئلة ديالك على Sellio: plan Démarrage، confirmation WhatsApp، livraison و données.' },
  eyebrow: 'FAQ', title: 'الأسئلة ديالكم، والأجوبة ديالنا', sub: 'ما لقيتيش؟ le support كيجاوب على WhatsApp.',
  groups: [
    { name: 'عام', items: [
      { q: 'شنو هو Sellio؟', a: 'Sellio كيأكد les commandes COD ديالك على WhatsApp، كيصيفطهم للـ transporteur ديالك، كيتبع كل كولي حتى كيتسلم، وكيحسب ليك le bénéfice الحقيقي لكل produit.' },
      { q: 'واش خاصني يكون عندي site؟', a: 'لا. تقدر تربط le site ديالك YouCan، Shopify ولا WooCommerce، ولا دير la boutique Sellio ديالك (landing page، boutique كاملة ولا بجوج). فـ le plan Démarrage، la boutique Sellio داخلة.' },
      { q: 'واش خاصني نثبت شي حاجة؟', a: 'لا. كتخدم بـ Sellio من le navigateur، فالتيليفون ولا فـ l’ordinateur، وكتربط la boutique ديالك فشي كليكات.' },
      { q: 'أشمن plan نختار؟', a: 'دابا، le plan Démarrage مفتوح للجميع، بـ site ولا بلا. Croissance، Business و Sur devis جايين قريب.' },
      { q: 'بأشمن لغات؟', a: 'الكليان ديالك كيوصلوهم الميساجات بالدارجة ويقدرو يجاوبو بالدارجة، بالفرنسية ولا بالعربية، بالكتابة ولا بـ vocal. Le dashboard كاين بالفرنسية، العربية، الإنجليزية والإسبانية.' },
    ] },
    { name: 'Plan Démarrage', items: [
      { q: 'شحال كيكلف le plan Démarrage؟', a: 'فـ le plan Démarrage، l’inscription فابور وأول 20 commande livrée فابور. من بعد، كتخلص 5 DH على كل commande livrée. Commande annulée ولا retournée ما كتكلفك والو.' },
      { q: 'واش ميساجات WhatsApp كتخلص عليهم زايد؟', a: 'لا. فـ le plan Démarrage، ميساجات WhatsApp داخلين فـ 5 DH ديال كل commande livrée.' },
      { q: 'كيفاش نفعل le compte ديالي؟', a: 'من بعد l’inscription، دير follow لـ Sellio فـ Instagram وصيفط la capture للـ support فـ WhatsApp. Notre équipe كتفعل le compte ديالك و les 20 commandes livrées فابور كيبداو.' },
      { q: 'كيفاش نشارجي les crédits ديالي؟', a: 'فـ le plan Démarrage، la recharge كتكون بـ virement bancaire، من 100 DH. Le support فـ WhatsApp كيعطيك les coordonnées bancaires؛ صيفط تما le reçu و les crédits كيتزادو من بعد la vérification.' },
      { q: 'شنو كيوقع فاش كيساليو ليا les livraisons؟', a: 'كيوصلك تنبيه فاش كيبقاو ليك 10 livraisons. فـ zéro، les automatisations كيوقفو ولكن les commandes كيبقاو يدخلو: كيتخباو وكيتأكدو غير دير la recharge. إلا كانو commandes كيتسناو، le minimum اللي كيبان يقدر يكون كثر باش يتعالجو كاملين.' },
    ] },
    { name: 'Confirmation', items: [
      { q: 'إمتى كيوصل الميساج للكليان؟', a: 'غير توصل la commande، فأي ساعة، حتى فالليل ونهار السبت والحد.' },
      { q: 'شنو فيه الميساج؟', a: 'سمية la boutique ديالك، le produit، l’adresse و الثمن، مع 3 بوطونات: تأكيد الطلبية، تعديل و إلغاء.' },
      { q: 'وإلا الكليان ما جاوبش؟', a: 'Rappel كيمشي من بعد 2 سوايع. إلا بقات la commande كتسنى 24 ساعة من بعد الميساج، كتتلغى أوتوماتيكيا.' },
      { q: 'واش الكليان يقدر يبدل la commande ديالو؟', a: 'إيه، بالبوطونة تعديل: يقدر يبدل l’adresse ولا النمرة ديالو. فـ boutique Sellio، يقدر حتى يبدل la variante ولا la quantité، و le nouveau total كيتعلن ليه قبل ما يأكد.' },
      { q: 'واش نقدر نقترح offres؟', a: 'إيه. Les offres ديالك (quantité، réduction) كتتقترح على الكليان وقت la confirmation.' },
      { q: 'واش نقدر نبلوكي كليان؟', a: 'إيه. Commande ديال نمرة مبلوكية ما كيوصلها حتى ميساج وما كتتصيفطش. Sellio كيقترح عليك النمر اللي عندها 2 retours ولا annulations ولا كثر، ولكن عمرو ما كيبلوكي حتى واحد بوحدو.' },
    ] },
    { name: 'Livraison', items: [
      { q: 'أشمن transporteurs متوفرين؟', a: 'بزاف ديال transporteurs متوفرين. إلا الـ transporteur ديالك ما كاينش، كنزيدو l’intégration. فـ le plan Démarrage، خاص transporteur مربوط مع Sellio.' },
      { q: 'كيفاش كتمشي la commande للـ transporteur؟', a: 'كيما بغيتي: automatique غير تتأكد، مرة فالنهار فالساعة اللي حددتي، ولا فاش بغيتي.' },
      { q: 'وإلا المدينة ديال الكليان ما كيوصلهاش الـ transporteur؟', a: 'من بعد la confirmation، Sellio كيفيريفيي المدينة و l’adresse مع الـ transporteur المربوط. إلا المدينة ما كيوصلهاش، Sellio كيدوز من الـ transporteur de secours ديالك، وإلا لا كيقترح أقرب مدينة، وإلا لا كيسول الكليان.' },
      { q: 'واش الكليان كيتعلم بـ le suivi؟', a: 'إيه. من بعد la confirmation، كيوصلو lien de suivi. وفاش كيخرج الكولي للليفريزون، كيوصلو نمرة الليفرور و lien de suivi. ويقدر يعطي l’avis ديالو فنفس الرابط.' },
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
