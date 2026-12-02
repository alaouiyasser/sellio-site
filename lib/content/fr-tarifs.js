// Pricing page, in French. Prices appear ONLY here, and only for plan Démarrage.
// Checked against Sellio: apps/api/src/modules/agents/sellio-knowledge.ts (plan Démarrage, credits,
// held orders, alerts) and the founder's rules (bank transfer only, no refund mention).

export const tarifs = {
  meta: {
    title: 'Tarifs | Sellio',
    description: 'Plan Démarrage : 20 commandes livrées offertes, puis 5 DH par commande livrée. Une commande annulée ou retournée ne vous coûte rien.',
  },

  hero: {
    eyebrow: 'Tarifs',
    title: 'Vous payez seulement ce qui est livré',
    sub: 'Pas d’abonnement pour démarrer. Une commande annulée ou retournée, même refusée à la porte, ne vous coûte rien.',
  },

  demarrage: {
    badge: 'Disponible',
    name: 'Démarrage',
    who: 'Pour lancer votre e-commerce, avec ou sans site.',
    price: '0 DH',
    priceNote: 'pour démarrer',
    offer: ['20 commandes livrées offertes', 'puis 5 DH par commande livrée'],
    included: 'Messages WhatsApp compris dans les 5 DH.',
    features: [
      'Confirmation WhatsApp automatique',
      'Darija, français, arabe, et messages vocaux',
      'Envoi au transporteur et suivi automatique des colis',
      'Boutique Sellio incluse, si vous n’avez pas de site',
      'Offres, clients bloqués, rentabilité par produit',
      'Analytiques et rapport IA hebdomadaire et mensuel',
    ],
    conditions: [
      'Recharge par virement bancaire, à partir de 100 DH.',
      'Un transporteur connecté à Sellio est nécessaire.',
    ],
    cta: 'Créer mon compte',
  },

  soon: { label: 'Bientôt', plans: ['Croissance', 'Business', 'Sur devis'] },

  video: { title: 'Le plan Démarrage expliqué en Darija', label: 'Voir la vidéo (1 min 24)' },

  calc: {
    eyebrow: 'Simulateur',
    title: 'Combien vous coûtent vos premières commandes ?',
    sub: 'Dans le plan Démarrage, seules les commandes livrées comptent. Les 20 premières sont offertes, une seule fois, à l’activation de votre compte.',
    received: 'Commandes reçues',
    delivered: 'Dont livrées',
    rows: {
      notDelivered: 'Annulées ou retournées',
      free: 'Livrées offertes',
      paid: 'Livrées suivantes × 5 DH',
      total: 'Total déduit de vos crédits',
    },
    example: 'Exemple de calcul',
    plan: 'Démarrage',
  },

  steps: {
    eyebrow: 'Comment démarrer',
    title: 'Démarrer en 4 étapes',
    items: [
      { title: 'Inscription', text: 'Créez votre compte et choisissez le plan Démarrage.' },
      { title: 'Votre boutique', text: 'Connectez votre site YouCan, Shopify ou WooCommerce, ou construisez votre boutique Sellio.' },
      { title: 'Activation', text: 'Suivez Sellio sur Instagram et envoyez la capture à notre support WhatsApp. Notre équipe active votre compte.' },
      { title: 'C’est parti', text: 'Vos 20 commandes livrées offertes commencent. Rechargez quand vous voulez.' },
    ],
  },

  notes: {
    title: 'Bon à savoir',
    items: [
      { icon: 'card', title: 'Paiement par virement', text: 'Écrivez à notre support WhatsApp pour recevoir les coordonnées bancaires, puis envoyez-y le reçu du virement. Vos crédits sont ajoutés après vérification.' },
      { icon: 'bell', title: 'Alerte avant la fin', text: 'Vous êtes prévenu sur WhatsApp et dans votre tableau de bord quand il vous reste 10 livraisons.' },
      { icon: 'package', title: 'Aucune commande perdue', text: 'Livraisons épuisées : les automatisations se mettent en pause, mais vos commandes continuent d’arriver. Elles sont gardées et confirmées dès votre recharge.' },
      { icon: 'wallet', title: 'Recharge minimum', text: 'À partir de 100 DH. Si des commandes vous attendent, le minimum affiché peut être plus élevé, pour toutes les traiter.' },
    ],
  },

  cta: {
    title: 'Testez Sellio sur vos 20 prochaines commandes livrées',
    sub: 'Inscription gratuite. Une question ? Notre support répond sur WhatsApp.',
    main: 'Créer mon compte',
    support: 'Parler au support',
  },
};
