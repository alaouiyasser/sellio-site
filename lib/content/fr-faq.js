// FAQ, in French. Name no carrier. Billing answers follow the modular billing (prices as {tokens}, filled from
// lib/prices.js). Checked against apps/api/src/modules/agents/sellio-knowledge.ts and modules/billing/*.

export const faq = {
  meta: { title: 'FAQ | Sellio', description: 'Les réponses à vos questions sur Sellio : formules et paiement, confirmation, livraison et données.' },
  eyebrow: 'FAQ',
  title: 'Vos questions, nos réponses',
  sub: 'Vous ne trouvez pas ? Notre support répond sur WhatsApp.',
  groups: [
    {
      name: 'Général',
      items: [
        { q: 'Qu’est-ce que Sellio ?', a: 'Sellio confirme vos commandes COD sur WhatsApp, les envoie à votre transporteur, suit chaque colis jusqu’à la livraison et calcule votre vrai bénéfice par produit.' },
        { q: 'Faut-il déjà avoir un site ?', a: 'Non. Vous pouvez connecter votre site YouCan, Shopify ou WooCommerce, ou créer votre boutique Sellio (landing page, boutique complète ou les deux). La boutique Sellio se publie avec une formule Site.' },
        { q: 'Faut-il installer quelque chose ?', a: 'Non. Vous utilisez Sellio depuis votre navigateur, sur téléphone ou sur ordinateur, et vous connectez votre boutique en quelques clics.' },
        { q: 'Quelle formule choisir ?', a: 'Essentiel ({essentiel} par mois) si vous gardez votre site Shopify, YouCan ou WooCommerce. Pour vendre avec la boutique Sellio : Site au pourcentage ({rate} par commande de la boutique) ou Site forfait ({siteFlat} par mois) ; le forfait devient plus avantageux au-delà de {breakEven} de produits vendus par mois.' },
        { q: 'Dans quelles langues ?', a: 'Vos clients reçoivent les messages en Darija et peuvent répondre en Darija, en français ou en arabe, par texte ou par vocal. Votre tableau de bord existe en français, arabe, anglais et espagnol.' },
      ],
    },
    {
      name: 'Formules et paiement',
      items: [
        { q: 'Que dois-je payer, et quand ?', a: 'Votre formule, chaque mois (Essentiel ou Site forfait), ou la commission de la boutique à chaque commande reçue (Site au pourcentage). Puis seulement ce que vous utilisez : {ai} par commande confirmée par l’IA, et {action} par action, un envoi au transporteur coûtant {pushCost} action.' },
        { q: 'Sur quoi est calculée la commission de la boutique ?', a: 'Sur les produits de chaque commande reçue sur votre boutique Sellio, après coupon et hors frais de livraison. Vos {welcome} premières commandes de la boutique sont sans commission. Les commandes venant de Shopify, YouCan ou WooCommerce ne paient pas de commission.' },
        { q: 'La confirmation par l’IA est-elle obligatoire ?', a: 'Non. Sans elle, vos commandes arrivent dans « À confirmer » : vous appelez le client et vous indiquez sa réponse. Sellio ne lui écrit pas ; vous lui envoyez vous-même le lien de suivi avec « Copier » ou « Envoyer sur WhatsApp ».' },
        { q: 'Comment recharger mes soldes ?', a: 'Par virement bancaire. Notre support WhatsApp vous donne les coordonnées bancaires ; dans « Facturation », vous choisissez le solde, le montant et la référence du virement, puis l’équipe Sellio le valide. Recharge à partir de {minActions} pour les actions ({minActionsCount} actions), {minAi} pour l’IA et {minCommission} pour la commission.' },
        { q: 'Que se passe-t-il quand un solde arrive à zéro ?', a: 'Vous êtes prévenu avant. Commission à zéro : la boutique continue de prendre les commandes, elles partent en confirmation dès la recharge. IA à zéro : les commandes restent visibles et attendent la recharge, et vous pouvez les confirmer par téléphone. Actions à zéro : le bouton d’envoi au transporteur propose de recharger.' },
        { q: 'Les actions expirent-elles ? Les soldes sont-ils remboursables ?', a: 'Les actions n’expirent pas. Les soldes (commission, IA, actions) ne sont pas remboursables.' },
        { q: 'Et si je ne renouvelle pas mon abonnement ?', a: 'Après la date de fin, vous avez {grace} jours pour renouveler. Ensuite, le tableau de bord et les automatisations sont bloqués jusqu’au paiement ; votre boutique continue de prendre les commandes.' },
        { q: 'Puis-je changer de formule ?', a: 'Oui. Entre Site au pourcentage et Site forfait, le changement se fait le 1er du mois suivant. Pour passer d’Essentiel à une formule Site, demandez-le dans « Facturation » : l’équipe Sellio vous appelle et l’active.' },
      ],
    },
    {
      name: 'Confirmation',
      items: [
        { q: 'Quand le client reçoit-il le message ?', a: 'Avec la confirmation par l’IA, dès que la commande arrive, à toute heure, même la nuit et le week-end. Sans elle, vous appelez le client depuis « À confirmer ».' },
        { q: 'Que contient le message ?', a: 'Le nom de votre boutique, le produit, l’adresse et le prix, avec trois boutons : تأكيد الطلبية (confirmer), تعديل (modifier) et إلغاء (annuler).' },
        { q: 'Et si le client ne répond pas ?', a: 'Avec la confirmation par l’IA, un rappel part 2 heures après. Si la commande est toujours en attente 24 heures après le message, elle passe dans « Injoignable » : vous appelez le client, puis vous la confirmez ou l’annulez. Sellio n’annule jamais une commande tout seul.' },
        { q: 'Le client peut-il modifier sa commande ?', a: 'Oui, avec le bouton تعديل : il peut changer son adresse ou son numéro de téléphone. Dans une boutique Sellio, il peut aussi changer la variante ou la quantité, et le nouveau total lui est annoncé avant qu’il confirme.' },
        { q: 'Puis-je proposer des offres ?', a: 'Oui. Vos propres offres (quantité, réduction) sont proposées au client pendant la confirmation.' },
        { q: 'Puis-je bloquer un client ?', a: 'Oui. Une commande d’un numéro bloqué ne reçoit aucun message et n’est pas expédiée. Sellio vous suggère les numéros qui ont 2 retours ou annulations ou plus, mais ne bloque jamais personne tout seul.' },
      ],
    },
    {
      name: 'Livraison',
      items: [
        { q: 'Quels transporteurs sont disponibles ?', a: 'Plusieurs transporteurs sont disponibles. Si le vôtre n’est pas disponible, nous ajoutons l’intégration. Un transporteur connecté à Sellio est nécessaire.' },
        { q: 'Comment la commande part chez le transporteur ?', a: 'Comme vous le choisissez : automatiquement dès la confirmation, une fois par jour à l’heure que vous fixez, ou quand vous voulez.' },
        { q: 'Et si la ville du client n’est pas desservie ?', a: 'Après la confirmation, Sellio vérifie la ville et l’adresse avec votre transporteur connecté. Si la ville n’est pas desservie, Sellio passe par votre transporteur de secours, sinon propose la ville la plus proche, sinon pose la question au client.' },
        { q: 'Le client est-il informé du suivi ?', a: 'Oui. Avec la confirmation par l’IA, il reçoit le lien de suivi après la confirmation, puis le numéro du livreur quand le colis part en livraison. Sans elle, vous lui envoyez le lien de suivi depuis votre WhatsApp. Il peut donner son avis sur le même lien.' },
      ],
    },
    {
      name: 'Données',
      items: [
        { q: 'Mes données sont-elles protégées ?', a: 'Oui. Les messages passent par l’API officielle WhatsApp de Meta, chaque compte ne voit que ses propres commandes, et Sellio ne demande aucune carte bancaire. Tout est détaillé sur notre page Sécurité.' },
        { q: 'Qu’est-ce que je peux suivre dans le tableau de bord ?', a: 'Vos commandes du clic à l’encaissement, vos villes, produits et transporteurs, les raisons d’annulation, les avis clients, l’argent encore en route et votre bénéfice par produit, avec un rapport IA chaque semaine et chaque mois.' },
      ],
    },
  ],
  more: { title: 'Encore une question ?', text: 'Écrivez-nous, on vous répond sur WhatsApp.', cta: 'Contacter le support' },
};
