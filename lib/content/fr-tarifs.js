// Pricing page, in French (modular billing). Every price is a {token} filled from lib/prices.js (the API's
// billing_settings at build time, else lib/content/prices.json): no price is written here.
// Checked against the API: commission.ts (store commission on products after coupon, delivery excluded, taken
// when the order comes in), ai-billing.ts (2,10 DH per order confirmed by the AI, nothing otherwise),
// actions.ts (only the carrier send spends actions), subscriptions.ts (grace then block), recharges.ts.

export const tarifs = {
  meta: {
    title: 'Tarifs | Sellio',
    description: 'Essentiel {essentiel}/mois avec votre site, ou la boutique Sellio à {rate} par commande ou {siteFlat}/mois. Confirmation IA {ai} par commande confirmée, envoi au transporteur {action}.',
  },

  hero: {
    eyebrow: 'Tarifs',
    title: 'Une formule, puis seulement ce que vous utilisez',
    sub: 'Choisissez Essentiel si vous gardez votre site, ou une formule Site pour vendre avec la boutique Sellio. La confirmation par l’IA et l’envoi au transporteur se paient à l’usage, sur des soldes que vous rechargez.',
  },

  plans: {
    month: '/ mois',
    items: [
      {
        key: 'essentiel', name: 'Essentiel', who: 'Vous gardez votre site Shopify, YouCan ou WooCommerce.',
        price: '{essentiel}', per: '/ mois',
        points: [
          'Toutes vos commandes dans un seul tableau de bord',
          'Confirmation par téléphone avec « À appeler », rappels et suivi des appels',
          'Retours, clients bloqués, rentabilité par produit',
          'Suivi de l’argent encaissé par vos transporteurs',
        ],
        cta: 'Créer mon compte',
      },
      {
        key: 'site_pct', name: 'Site au pourcentage', who: 'Vous vendez avec la boutique Sellio, sans abonnement.',
        price: '{rate}', per: 'par commande de la boutique',
        offer: 'Vos {welcome} premières commandes de la boutique sont sans commission.',
        points: [
          'Tout Essentiel inclus',
          'Votre boutique Sellio en ligne (landing page, boutique complète ou les deux)',
          'Commission sur les produits, après coupon, frais de livraison exclus',
          'Prise sur un solde commission prépayé, recharge à partir de {minCommission}',
        ],
        cta: 'Créer mon compte',
      },
      {
        key: 'site_flat', name: 'Site forfait', who: 'Vous vendez beaucoup avec la boutique Sellio.',
        price: '{siteFlat}', per: '/ mois',
        points: [
          'Tout Essentiel inclus',
          'Votre boutique Sellio en ligne, sans commission',
          'Plus avantageux au-delà de {breakEven} de produits vendus par mois',
          'Passage entre les deux formules Site le 1er du mois suivant',
        ],
        cta: 'Créer mon compte',
      },
    ],
  },

  options: {
    eyebrow: 'Options',
    title: 'Payées seulement quand vous les utilisez',
    items: [
      {
        icon: 'message', name: 'Confirmation par l’IA', price: '{ai}', per: 'par commande confirmée',
        text: 'L’IA confirme la commande avec votre client sur WhatsApp, puis lui envoie le lien de suivi et le numéro du livreur. Une commande annulée, sans réponse ou refusée ne coûte rien. Vous choisissez quand l’IA travaille : toutes les commandes, la nuit, un pourcentage ou selon la provenance.',
        note: 'Solde IA prépayé, recharge à partir de {minAi}.',
      },
      {
        icon: 'truck', name: 'Actions', price: '{action}', per: 'par action',
        text: 'Un envoi d’une commande à votre transporteur coûte {pushCost} action. Le coût s’affiche sur le bouton avant l’envoi. Les actions n’expirent pas.',
        note: 'Recharge à partir de {minActions}, soit {minActionsCount} actions.',
      },
      {
        key: 'team', icon: 'users', name: 'Équipe (utilisateurs)', price: '{seatPrice}', per: 'par mois et par utilisateur en plus',
        text: 'Votre équipe travaille depuis son téléphone avec l’app Sellio Team. Chaque utilisateur a un rôle et les permissions que vous choisissez : confirmation des commandes, emballage avec le scan de l’étiquette du transporteur, suivi des colis en livraison, scan des retours. Vous fixez la part des commandes de chacun et suivez sa performance : taux de confirmation et d’annulation, temps dans l’app, durée des appels.',
        note: '{teamFree} utilisateur gratuit inclus, quel que soit son rôle. Ensuite {seatPrice} par mois et par place, payée dans Facturation avec vos autres options. Rien n’est pris sur vos autres soldes.',
      },
    ],
    manual: 'Sans la confirmation par l’IA, vos commandes arrivent dans « À confirmer » et vous appelez le client. Sellio ne lui écrit pas : vous lui envoyez vous-même le lien de suivi depuis votre WhatsApp, avec « Copier » ou « Envoyer sur WhatsApp ».',
  },

  calc: {
    eyebrow: 'Simulateur',
    title: 'Combien vous coûte Sellio par mois ?',
    sub: 'Indiquez votre activité d’un mois. Avec la boutique Sellio, le simulateur choisit la formule Site la moins chère pour vous.',
    ownSite: 'J’ai mon site',
    store: 'Boutique Sellio',
    storeOrders: 'Commandes de la boutique / mois',
    basket: 'Panier moyen (produits)',
    aiConfirmed: 'Commandes confirmées par l’IA / mois',
    pushes: 'Envois au transporteur / mois',
    rows: {
      essentiel: 'Essentiel',
      sitePct: 'Commission {rate}',
      siteFlat: 'Site forfait',
      ai: 'Confirmation IA',
      actions: 'Actions',
      total: 'Total par mois',
    },
    best: 'Formule conseillée',
    other: 'Avec l’autre formule Site : {0}',
    welcomeNote: 'Sans compter vos {welcome} premières commandes de la boutique sans commission.',
    example: 'Votre estimation',
  },

  steps: {
    eyebrow: 'Comment démarrer',
    title: 'Démarrer en 4 étapes',
    items: [
      { title: 'Inscription', text: 'Répondez à quelques questions sur votre activité et créez votre compte.' },
      { title: 'Appel de l’équipe', text: 'Notre équipe vous appelle, active votre compte et connecte votre transporteur avec vous.' },
      { title: 'Votre formule', text: 'Choisissez Essentiel ou une formule Site dans « Facturation ». L’équipe Sellio l’active.' },
      { title: 'C’est parti', text: 'Rechargez les options que vous voulez utiliser, quand vous voulez.' },
    ],
  },

  notes: {
    title: 'Bon à savoir',
    items: [
      { icon: 'card', title: 'Paiement par virement', text: 'Abonnement et recharges se paient par virement bancaire. Notre support WhatsApp vous donne les coordonnées bancaires ; vous déclarez le virement dans « Facturation » avec sa référence, et l’équipe Sellio le valide. Aucune carte bancaire.' },
      { icon: 'bell', title: 'Alerte avant la fin', text: 'Vous êtes prévenu quand un solde devient bas, et avant la fin de votre abonnement.' },
      { icon: 'package', title: 'Aucune commande perdue', text: 'Solde commission épuisé : la boutique continue de prendre les commandes, elles partent dès la recharge. Solde IA épuisé : les commandes restent visibles, attendent la recharge, et vous pouvez les confirmer par téléphone. Plus d’actions : le bouton d’envoi propose de recharger.' },
      { icon: 'wallet', title: 'Abonnement', text: 'Payé au mois. Après la date de fin, vous avez {grace} jours pour renouveler, puis le compte est bloqué jusqu’au paiement. Votre boutique continue de prendre les commandes.' },
    ],
    refund: 'Les soldes (commission, IA, actions) ne sont pas remboursables.',
  },

  cta: {
    title: 'Testez Sellio sur vos prochaines commandes',
    sub: 'Inscription gratuite. Une question ? Notre support répond sur WhatsApp.',
    main: 'Créer mon compte',
    support: 'Parler au support',
  },
};
