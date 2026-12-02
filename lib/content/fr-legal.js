// Security, terms and privacy pages, in French. Signed « Sellio » only.
// Security facts checked in the Sellio API (routes/webhook.routes.ts signatures, lib/creds-crypto.ts
// AES-256-GCM, modules/auth/otp.service.ts, delivery retries) and in Meta's Cloud API documentation.

export const UPDATED = '2 décembre 2026';

export const securite = {
  meta: { title: 'Sécurité des données | Sellio', description: 'Comment Sellio protège vos commandes et les données de vos clients.' },
  eyebrow: 'Sécurité des données',
  title: 'Comment Sellio protège vos données',
  sub: 'Vos commandes, vos clients et votre compte : ce que nous faisons pour les garder en sécurité.',
  blocks: [
    {
      icon: 'message', title: 'WhatsApp officiel, par Meta',
      points: [
        'Les messages passent par l’API officielle WhatsApp Cloud, hébergée par Meta, et non par un outil non officiel.',
        'Meta chiffre ces messages en transit et au repos.',
        'Selon Meta, le contenu des messages n’est pas accessible au reste de Meta et n’est pas utilisé pour la publicité.',
        'L’API WhatsApp Cloud de Meta dispose de rapports SOC 2 Type II et ISO 27001.',
      ],
    },
    {
      icon: 'database', title: 'Vos données, séparées',
      points: [
        'Chaque compte marchand ne voit que ses propres commandes et ses propres clients.',
        'Les accès à votre boutique et à votre transporteur sont enregistrés chiffrés.',
        'Vos numéros bloqués restent propres à votre compte : ils ne sont jamais partagés avec un autre marchand.',
      ],
    },
    {
      icon: 'shield', title: 'Commandes vérifiées à l’arrivée',
      points: [
        'Chaque commande envoyée par votre site YouCan, Shopify ou WooCommerce est vérifiée avant d’être traitée : une commande qui ne vient pas de votre boutique est rejetée.',
        'Les messages reçus de WhatsApp sont vérifiés de la même façon.',
        'Une même commande n’est enregistrée qu’une fois.',
      ],
    },
    {
      icon: 'key', title: 'Connexion protégée',
      points: [
        'Connexion avec Google, ou avec un code reçu sur WhatsApp, valable 5 minutes, avec 5 essais au maximum.',
        'Le nombre de codes demandés est limité, par numéro et par adresse.',
        'Vous voyez les appareils connectés à votre compte et pouvez les déconnecter.',
      ],
    },
    {
      icon: 'card', title: 'Aucune carte bancaire',
      points: [
        'Les recharges se font par virement bancaire : Sellio ne demande et ne garde aucune carte.',
      ],
    },
    {
      icon: 'refresh', title: 'Rien ne se perd',
      points: [
        'Si l’envoi d’une commande au transporteur échoue, Sellio réessaie tout seul.',
        'Livraisons épuisées dans le plan Démarrage : les commandes sont gardées, puis confirmées dès votre recharge.',
      ],
    },
  ],
};

export const cgu = {
  meta: { title: 'Conditions générales d’utilisation | Sellio', description: 'Conditions générales d’utilisation du service Sellio.' },
  title: 'Conditions générales d’utilisation',
  sections: [
    { h: '1. Objet', p: ['Les présentes conditions encadrent l’utilisation de Sellio, un service en ligne qui confirme les commandes en paiement à la livraison (COD) sur WhatsApp, les transmet au transporteur du marchand, suit les colis et fournit des outils d’analyse. En créant un compte, le marchand accepte ces conditions.'] },
    { h: '2. Compte', p: ['Le marchand fournit des informations exactes lors de l’inscription et garde ses accès confidentiels. Il est responsable de l’usage fait de son compte.', 'Dans le plan Démarrage, le compte est activé par l’équipe Sellio après les étapes indiquées lors de l’inscription. Avant l’activation, les commandes reçues sont gardées et aucun message n’est envoyé.'] },
    { h: '3. Le service', p: ['Sellio envoie à chaque client le message de confirmation de la commande, traite sa réponse, transmet la commande confirmée au transporteur choisi par le marchand et affiche son suivi. Le marchand reste le vendeur des produits : il est seul responsable de ses produits, de ses prix, de ses offres, de sa livraison et de sa relation avec ses clients.', 'Le service dépend de prestataires tiers, notamment WhatsApp (Meta) et les transporteurs. Les limites qu’ils fixent, par exemple le nombre de conversations WhatsApp par jour, s’appliquent.'] },
    { h: '4. Tarifs et paiement', p: ['Les tarifs en vigueur sont ceux de la page Tarifs. Dans le plan Démarrage : les 20 premières commandes livrées sont offertes à l’activation, puis chaque commande livrée est déduite des crédits du marchand ; une commande annulée ou retournée n’est pas facturée.', 'Les crédits sont achetés par virement bancaire. Les coordonnées et le reçu passent par le support WhatsApp de Sellio, et les crédits sont ajoutés après vérification du virement.', 'Quand le marchand n’a plus de livraisons disponibles, les automatisations se mettent en pause ; les commandes reçues sont gardées puis traitées après la recharge.'] },
    { h: '5. Obligations du marchand', p: ['Le marchand s’engage à utiliser Sellio uniquement pour de vraies commandes passées par ses clients, à vendre des produits autorisés et à respecter la loi, ainsi que les règles de WhatsApp et de ses transporteurs. Il garantit que ses clients ont fourni leur numéro pour être contactés au sujet de leur commande.', 'Sellio peut suspendre un compte qui ne respecte pas ces règles.'] },
    { h: '6. Données', p: ['Le traitement des données personnelles est décrit dans la Politique de confidentialité.'] },
    { h: '7. Responsabilité', p: ['Sellio fait ses meilleurs efforts pour que le service fonctionne sans interruption, sans pouvoir le garantir, notamment en cas de panne d’un prestataire tiers. Sellio n’est pas responsable des décisions du client final, ni de la livraison, qui relève du transporteur.'] },
    { h: '8. Modifications', p: ['Sellio peut modifier ces conditions et ses tarifs. Le marchand est prévenu avant qu’une modification ne s’applique à lui.'] },
    { h: '9. Contact', p: ['Pour toute question, le support de Sellio répond sur WhatsApp.'] },
  ],
};

export const confidentialite = {
  meta: { title: 'Politique de confidentialité | Sellio', description: 'Comment Sellio traite les données des marchands et de leurs clients.' },
  title: 'Politique de confidentialité',
  sections: [
    { h: '1. Qui est concerné', p: ['Cette politique s’applique aux marchands qui utilisent Sellio, et aux clients de ces marchands qui reçoivent nos messages au sujet de leur commande.'] },
    { h: '2. Données des marchands', p: ['Nom, adresse e-mail, numéro de téléphone, nom de la boutique, informations de la boutique et du transporteur connectés, historique des crédits, ainsi que les données d’utilisation du tableau de bord.'] },
    { h: '3. Données des clients des marchands', p: ['Pour chaque commande : nom, numéro de téléphone, adresse, ville, produits et prix, transmis par la boutique du marchand ; les réponses du client sur WhatsApp, y compris ses messages vocaux, qui sont transcrits pour être compris ; son avis éventuel sur le lien de suivi.', 'Pour ces données, Sellio agit pour le compte du marchand, qui reste responsable de la relation avec ses clients.'] },
    { h: '4. Pourquoi nous les utilisons', p: ['Confirmer les commandes, les transmettre au transporteur, en suivre la livraison, informer le client, calculer la facturation des commandes livrées, produire les analyses et rapports du marchand, assurer la sécurité du service et répondre au support.', 'Sellio ne vend pas ces données et ne les utilise pas pour faire de la publicité.'] },
    { h: '5. Qui y a accès', p: ['Chaque marchand n’accède qu’à ses propres données. Pour faire fonctionner le service, certaines données sont traitées par nos prestataires techniques : WhatsApp (Meta) pour les messages, nos fournisseurs d’hébergement et de base de données, des services d’intelligence artificielle (OpenAI, Anthropic) pour comprendre les réponses des clients, transcrire les messages vocaux et rédiger les rapports, et le transporteur choisi par le marchand pour la livraison.'] },
    { h: '6. Sécurité', p: ['Les mesures prises pour protéger les données sont décrites sur notre page Sécurité.'] },
    { h: '7. Vos droits', p: ['Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression, ou vous opposer à leur traitement, en écrivant au support WhatsApp de Sellio. Un client d’un marchand peut aussi s’adresser directement au marchand chez qui il a commandé.'] },
    { h: '8. Modifications', p: ['Cette politique peut évoluer. La date de dernière mise à jour figure en haut de cette page.'] },
  ],
};
