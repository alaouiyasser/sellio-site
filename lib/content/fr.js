// Every text of the home page, in French. Each sentence was checked against the Sellio code
// (API + dashboard) before being written here. AR and Darija versions follow the same keys.

export const fr = {
  nav: {
    features: 'Fonctionnalités',
    store: 'Boutique Sellio',
    pricing: 'Tarifs',
    faq: 'FAQ',
    login: 'Se connecter',
    signup: 'Créer mon compte',
  },

  hero: {
    eyebrow: 'Confirmation COD automatique sur WhatsApp',
    titleA: 'Vos commandes confirmées, suivies et livrées.',
    titleB: 'Sans un seul appel.',
    sub: "Chaque nouvelle commande reçoit un message WhatsApp : le client confirme, modifie ou annule, en Darija, en français ou en arabe. Sellio l'envoie ensuite à votre transporteur et suit le colis jusqu'à la livraison.",
    ctaMain: 'Créer mon compte',
    ctaDemo: 'Voir la démo',
    chips: ['Messages vocaux compris', 'Envoyé dès que la commande arrive', 'Suivi automatique des colis'],
  },

  // Real WhatsApp texts sent by Sellio (docs/whatsapp-templates-v2 + apps/api/src/utils/messages.ts),
  // filled with example values. Emojis are part of the real messages.
  chat: {
    aria: 'Exemple de conversation WhatsApp envoyée par Sellio',
    header: 'Confirmation de commande',
    headerSub: 'Compte professionnel',
    confirmation:
      'مرحبا Sara 👋\nتوصلنا بالطلبية ديالك من Votre boutique.\n\n📦 المنتوج: Lampe LED Coucher de Soleil × 1\n📍 العنوان: حي الداوديات، مراكش\n💰 الثمن: 199 درهم\n\nواش نأكدو ليك الطلبية باش نصيفطوها؟',
    buttons: ['تأكيد الطلبية', 'تعديل', 'إلغاء'],
    confirmed:
      'شكرا Sara، تأكدات الطلبية ديالك ✅\nغادي نجهزوها ونصيفطوها ليك فأقرب وقت.\n\n📦 تتبع الطلبية: suivi.sellioagency.com/Ab3dE9xQ\n⭐ من بعد ما توصلك، عطينا رأيك فنفس الرابط.',
    shipped:
      'الطلبية ديالك من Votre boutique خرجات مع الموزع وغادي توصلك قريبا 🚚\n\n📞 رقم الموزع: 0612345678\n📦 تتبع الطلبية: suivi.sellioagency.com/Ab3dE9xQ\n\nشكرا على الثقة ديالك 🙏',
    status: 'Commande confirmée',
    statusSub: 'Lien de suivi envoyé au client',
  },

  marquee: { title: 'Vos boutiques et vos transporteurs, connectés' },

  problems: {
    eyebrow: 'Pourquoi Sellio',
    title: "Les problèmes de l'e-commerce COD, réglés un par un",
    sub: "Comment Sellio s'occupe de vos commandes, du clic jusqu'à l'encaissement.",
    before: 'Avant',
    after: 'Avec Sellio',
    items: [
      {
        icon: 'phoneOff',
        title: 'La confirmation par téléphone',
        problem: 'Appels manqués, coût fixe chaque mois, client sous pression qui dit oui puis refuse le colis.',
        solution: 'Un message WhatsApp part dès que la commande arrive, en Darija, français ou arabe. Le client répond par bouton, par texte ou par vocal. Seul le client vraiment intéressé confirme.',
      },
      {
        icon: 'refresh',
        title: 'Les retours qui mangent la marge',
        problem: 'Adresse incomplète, ville non desservie, client qui ne répond pas au livreur.',
        solution: "Ville et adresse vérifiées avant l'envoi. Ville non desservie : un transporteur de secours ou la ville la plus proche est proposé. Le jour de la livraison, le client reçoit le numéro du livreur et un lien de suivi.",
      },
      {
        icon: 'wallet',
        title: 'Une marge qu’on devine',
        problem: "Chiffre d'affaires d'un côté, pub et livraison de l'autre, et aucune idée du vrai bénéfice par produit.",
        solution: 'Bénéfice net par produit : achat, livraison, retours, publicité et frais Sellio calculés pour vous, avec la pub maximale que vous pouvez payer par commande.',
      },
    ],
    video: 'Sellio expliqué en 2 minutes',
  },

  how: {
    eyebrow: 'Comment ça marche',
    title: 'Quatre étapes, zéro appel',
    steps: [
      { title: 'Connectez votre boutique', text: 'YouCan, Shopify ou WooCommerce en quelques clics, ou votre boutique Sellio. Les nouvelles commandes arrivent toutes seules.' },
      { title: 'Sellio confirme', text: 'Chaque nouvelle commande reçoit un message WhatsApp. Le client confirme, modifie ou annule. Sans réponse, un rappel part après 2 heures.' },
      { title: 'Le colis part', text: 'La commande confirmée est remise à votre transporteur : automatiquement, à heure fixe ou quand vous voulez.' },
      { title: "Suivi jusqu'au client", text: 'Le statut arrive directement de votre transporteur. Le client reçoit le numéro du livreur et un lien de suivi.' },
    ],
    connectTitle: 'Connecter une boutique',
    sellioStore: 'Boutique Sellio',
    connected: 'Connectée',
    modes: [
      { name: 'Automatique', text: 'dès la confirmation' },
      { name: 'Programmé', text: 'une fois par jour, à votre heure' },
      { name: 'Manuel', text: 'quand vous voulez' },
    ],
    shipTitle: 'Envoi au transporteur',
  },

  profit: {
    eyebrow: 'Rentabilité',
    title: 'Votre vrai bénéfice, produit par produit',
    text: "Entrez votre prix d'achat, vos frais de livraison et votre budget pub : Sellio calcule le bénéfice net, la marge et la pub maximale que vous pouvez payer par commande.",
    points: ['Bénéfice réel sur les colis livrés', 'Retours et publicité déduits', 'Pub max par commande'],
    product: 'Montre Classic Homme',
    demo: 'Données de démonstration',
    rows: [
      { label: "Chiffre d'affaires", value: 40031, kind: 'total' },
      { label: 'Achat de la marchandise', value: -13205 },
      { label: 'Livraison', value: -4270 },
      { label: 'Retours', value: -180 },
      { label: 'Frais Sellio', value: -610 },
      { label: 'Publicité', value: -4167 },
      { label: 'Bénéfice net', value: 17599, kind: 'result' },
    ],
  },

  tracking: {
    eyebrow: 'Suivi automatique',
    title: 'Chaque colis suivi, sans relancer personne',
    text: "Le statut arrive directement de votre transporteur. Comparez délais et retours par transporteur et par ville, et voyez l'argent encore en route.",
    statuses: ['Nouvelle', 'Confirmée', 'En livraison', 'Livrée'],
    orderLabel: 'Commande #DEMO-2493',
    tableTitle: 'Transporteurs',
    demo: 'Données de démonstration',
    head: ['Transporteur', 'Expédiés', 'Livrés', 'Retours', 'Délai'],
    rows: [
      ['Transporteur A', 205, 154, 11.5, '2,4 j'],
      ['Transporteur B', 133, 92, 16.4, '2,4 j'],
      ['Transporteur C', 131, 98, 7.5, '2,7 j'],
    ],
  },

  paths: {
    eyebrow: 'Avec ou sans site',
    title: 'Sellio part de là où vous en êtes',
    tabs: ["J'ai déjà un site", "Je n'ai pas de site"],
    ctaSite: 'Connecter mon site',
    ctaStore: 'Créer ma boutique',
    niches: ['Parfums', 'Mode', 'Montres et bijoux', 'Beauté', 'Maison', 'Pièces auto'],
    withSite: {
      title: 'Connectez votre site',
      text: 'YouCan, Shopify et WooCommerce se connectent en quelques clics. Chaque nouvelle commande part en confirmation, sans rien changer à votre site.',
      points: ['Commandes reçues automatiquement', 'Confirmation, envoi et suivi au même endroit', 'Plusieurs transporteurs disponibles'],
    },
    noSite: {
      title: 'Créez votre boutique Sellio',
      text: 'Landing page, boutique complète ou les deux. Choisissez votre niche, créez vos catégories puis vos produits : les commandes arrivent directement dans Sellio.',
      points: ['13 niches avec leurs propres sections', 'Catégories et variantes', 'Description du produit rédigée par l’IA à partir de la photo'],
    },
  },

  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Tout ce qu’il faut pour vendre en COD',
    items: [
      { icon: 'tag', title: 'Offres pendant la confirmation', text: 'Vos propres offres (quantité, réduction) proposées au client au bon moment.' },
      { icon: 'sparkles', title: 'Rapport IA hebdo et mensuel', text: 'Ce qui marche, ce qui coûte, et quoi améliorer : décisions par produit, villes, conseils pub.' },
      { icon: 'ban', title: 'Clients bloqués', text: 'Les numéros que vous bloquez ne reçoivent plus de message et ne sont pas expédiés.' },
      { icon: 'star', title: 'Avis et raisons d’annulation', text: 'Ce que vos clients disent, produit par produit, dans leurs propres mots.' },
      { icon: 'mapPin', title: 'Analyse par ville et produit', text: 'Les villes et produits qui vous font perdre de l’argent, repérés tout de suite.' },
      { icon: 'clock', title: 'Rappel automatique', text: "Le client n'a pas répondu ? Rappel après 2 heures. S'il ne répond toujours pas 24 heures après le message, la commande passe dans « Injoignable » : vous l'appelez, puis vous confirmez ou annulez." },
      { icon: 'layout', title: 'Formulaire COD pour Shopify', text: 'Un formulaire de commande COD gratuit, ajouté à votre thème Shopify en un bloc : chaque commande part tout de suite en confirmation.' },
      { icon: 'bell', title: 'Alertes sur votre téléphone', text: 'Nouvelle commande, confirmée, livrée avec le montant en DH : vous choisissez les alertes que vous recevez.' },
      { icon: 'package', title: 'Aucune commande perdue', text: 'Solde commission épuisé ? Votre boutique Sellio continue de prendre les commandes : elles partent en confirmation après la recharge, les plus anciennes d’abord.' },
    ],
  },

  security: {
    eyebrow: 'Sécurité et fiabilité',
    title: 'Vos commandes et vos données entre de bonnes mains',
    more: 'Tout sur la sécurité',
    flow: ['Client', 'WhatsApp (Meta)', 'Sellio', 'Transporteur'],
    items: [
      { icon: 'message', title: 'API officielle WhatsApp de Meta', text: 'Les messages passent par l’API officielle WhatsApp Cloud, hébergée par Meta et chiffrée en transit et au repos.' },
      { icon: 'shield', title: 'Commandes vérifiées à l’arrivée', text: 'Chaque commande venant de votre site est vérifiée avant d’être traitée. Une commande qui ne vient pas de votre boutique est rejetée.' },
      { icon: 'card', title: 'Aucune carte bancaire', text: 'Les recharges se font par virement bancaire : Sellio ne demande et ne garde aucune carte.' },
      { icon: 'refresh', title: 'Rien ne se perd', text: 'Une même commande n’est enregistrée qu’une fois. Si l’envoi au transporteur échoue, Sellio réessaie tout seul.' },
    ],
  },

  cta: {
    title: 'Laissez Sellio confirmer vos prochaines commandes',
    sub: 'Inscription en quelques minutes. Une question ? Notre support répond sur WhatsApp.',
    main: 'Créer mon compte',
    support: 'Parler au support',
  },

  footer: {
    tagline: 'Confirmation et suivi des commandes COD sur WhatsApp, pour les e-commerçants au Maroc.',
    product: 'Produit',
    help: 'Aide',
    contact: 'Contact',
    legal: 'Légal',
    security: 'Sécurité des données',
    terms: 'CGU',
    privacy: 'Confidentialité',
    rights: 'Sellio',
    legalNote: '',
  },

  floating: 'Support WhatsApp',
};
