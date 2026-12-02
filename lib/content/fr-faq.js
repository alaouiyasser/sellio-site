// FAQ, in French. Answers are per plan (« dans le plan Démarrage »), name no carrier, mention nothing
// manual and no refund of credits. Checked against apps/api/src/modules/agents/sellio-knowledge.ts.

export const faq = {
  meta: { title: 'FAQ | Sellio', description: 'Les réponses à vos questions sur Sellio : plan Démarrage, confirmation WhatsApp, livraison et données.' },
  eyebrow: 'FAQ',
  title: 'Vos questions, nos réponses',
  sub: 'Vous ne trouvez pas ? Notre support répond sur WhatsApp.',
  groups: [
    {
      name: 'Général',
      items: [
        { q: 'Qu’est-ce que Sellio ?', a: 'Sellio confirme vos commandes COD sur WhatsApp, les envoie à votre transporteur, suit chaque colis jusqu’à la livraison et calcule votre vrai bénéfice par produit.' },
        { q: 'Faut-il déjà avoir un site ?', a: 'Non. Vous pouvez connecter votre site YouCan, Shopify ou WooCommerce, ou créer votre boutique Sellio (landing page, boutique complète ou les deux). Dans le plan Démarrage, la boutique Sellio est incluse.' },
        { q: 'Faut-il installer quelque chose ?', a: 'Non. Vous utilisez Sellio depuis votre navigateur, sur téléphone ou sur ordinateur, et vous connectez votre boutique en quelques clics.' },
        { q: 'Quel plan choisir ?', a: 'Aujourd’hui, le plan Démarrage est ouvert à tous, avec ou sans site. Les plans Croissance, Business et Sur devis arrivent bientôt.' },
        { q: 'Dans quelles langues ?', a: 'Vos clients reçoivent les messages en Darija et peuvent répondre en Darija, en français ou en arabe, par texte ou par vocal. Votre tableau de bord existe en français, arabe, anglais et espagnol.' },
      ],
    },
    {
      name: 'Plan Démarrage',
      items: [
        { q: 'Combien coûte le plan Démarrage ?', a: 'Dans le plan Démarrage, l’inscription est gratuite et vos 20 premières commandes livrées sont offertes. Ensuite, vous payez 5 DH par commande livrée. Une commande annulée ou retournée ne vous coûte rien.' },
        { q: 'Les messages WhatsApp sont-ils payés en plus ?', a: 'Non. Dans le plan Démarrage, les messages WhatsApp sont compris dans les 5 DH par commande livrée.' },
        { q: 'Comment activer mon compte ?', a: 'Après l’inscription, suivez Sellio sur Instagram et envoyez la capture à notre support WhatsApp. Notre équipe active votre compte et vos 20 commandes livrées offertes commencent.' },
        { q: 'Comment recharger mes crédits ?', a: 'Dans le plan Démarrage, la recharge se fait par virement bancaire, à partir de 100 DH. Notre support WhatsApp vous donne les coordonnées bancaires ; envoyez-y le reçu et vos crédits sont ajoutés après vérification.' },
        { q: 'Que se passe-t-il quand je n’ai plus de livraisons ?', a: 'Vous êtes prévenu quand il vous reste 10 livraisons. À zéro, les automatisations se mettent en pause, mais vos commandes continuent d’arriver : elles sont gardées et confirmées dès votre recharge. Si des commandes attendent, le minimum de recharge affiché peut être plus élevé, pour toutes les traiter.' },
      ],
    },
    {
      name: 'Confirmation',
      items: [
        { q: 'Quand le client reçoit-il le message ?', a: 'Dès que la commande arrive, à toute heure, même la nuit et le week-end.' },
        { q: 'Que contient le message ?', a: 'Le nom de votre boutique, le produit, l’adresse et le prix, avec trois boutons : تأكيد الطلبية (confirmer), تعديل (modifier) et إلغاء (annuler).' },
        { q: 'Et si le client ne répond pas ?', a: 'Un rappel part 2 heures après. Si la commande est toujours en attente 24 heures après le message, elle est annulée automatiquement.' },
        { q: 'Le client peut-il modifier sa commande ?', a: 'Oui, avec le bouton تعديل : il peut changer son adresse ou son numéro de téléphone. Dans une boutique Sellio, il peut aussi changer la variante ou la quantité, et le nouveau total lui est annoncé avant qu’il confirme.' },
        { q: 'Puis-je proposer des offres ?', a: 'Oui. Vos propres offres (quantité, réduction) sont proposées au client pendant la confirmation.' },
        { q: 'Puis-je bloquer un client ?', a: 'Oui. Une commande d’un numéro bloqué ne reçoit aucun message et n’est pas expédiée. Sellio vous suggère les numéros qui ont 2 retours ou annulations ou plus, mais ne bloque jamais personne tout seul.' },
      ],
    },
    {
      name: 'Livraison',
      items: [
        { q: 'Quels transporteurs sont disponibles ?', a: 'Plusieurs transporteurs sont disponibles. Si le vôtre n’est pas disponible, nous ajoutons l’intégration. Dans le plan Démarrage, un transporteur connecté à Sellio est nécessaire.' },
        { q: 'Comment la commande part chez le transporteur ?', a: 'Comme vous le choisissez : automatiquement dès la confirmation, une fois par jour à l’heure que vous fixez, ou quand vous voulez.' },
        { q: 'Et si la ville du client n’est pas desservie ?', a: 'Après la confirmation, Sellio vérifie la ville et l’adresse avec votre transporteur connecté. Si la ville n’est pas desservie, Sellio passe par votre transporteur de secours, sinon propose la ville la plus proche, sinon pose la question au client.' },
        { q: 'Le client est-il informé du suivi ?', a: 'Oui. Après la confirmation, il reçoit un lien de suivi. Quand le colis part en livraison, il reçoit le numéro du livreur et le lien de suivi. Il peut donner son avis sur le même lien.' },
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
