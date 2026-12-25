// Security, terms and privacy pages, in French. Signed « Sellio » only.
// Security facts checked in the Sellio API (routes/webhook.routes.ts signatures, lib/creds-crypto.ts
// AES-256-GCM, modules/auth/otp.service.ts, delivery retries) and in Meta's Cloud API documentation.

export const UPDATED = '12 décembre 2026';
// The privacy page was rewritten for Sellio's own Meta pixel (24 Dec 2026): its own date, the other pages keep theirs.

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
        'Solde commission épuisé : les commandes de votre boutique Sellio sont gardées, puis confirmées dès votre recharge.',
      ],
    },
  ],
};

// Tokens {name}, {address}… are filled from lib/legal-identity.js. A paragraph whose token is still
// empty is left out of the page, so each token sits in a paragraph that can be dropped on its own.

export const cgu = {
  meta: { title: 'Conditions générales d’utilisation | Sellio', description: 'Conditions générales d’utilisation et mentions légales du service Sellio.' },
  title: 'Conditions générales d’utilisation',
  sections: [
    { h: '1. Éditeur du site et du service', p: ['Le site sellioagency.com et le service Sellio sont édités par {name}, {form}, dont le siège est situé {address}, immatriculé sous le n° {rc}, ICE {ice}.', 'Contact : le support WhatsApp de Sellio au {phone}.', 'E-mail : {email}.', 'Le site est hébergé par Vercel Inc. (États-Unis).'] },
    { h: '2. Objet et acceptation', p: ['Les présentes conditions encadrent l’utilisation de Sellio, un service en ligne destiné aux professionnels du e-commerce, qui confirme les commandes en paiement à la livraison (COD) sur WhatsApp, les transmet au transporteur du marchand, suit les colis et fournit des outils d’analyse. En créant un compte, le marchand déclare agir pour les besoins de son activité professionnelle et accepte ces conditions.'] },
    { h: '3. Compte', p: ['Le marchand fournit des informations exactes lors de l’inscription et garde ses accès confidentiels. Il est responsable de l’usage fait de son compte et prévient le support sans délai s’il pense que son compte est utilisé par quelqu’un d’autre.', 'Le compte est activé par l’équipe Sellio après les étapes indiquées lors de l’inscription. Avant l’activation, les commandes reçues sont gardées et aucun message n’est envoyé. Le marchand choisit ensuite une formule ; aucun compte ne fonctionne sans formule.'] },
    { h: '4. Le service', p: ['Sellio envoie au client du marchand le message de confirmation de sa commande, traite sa réponse, transmet la commande confirmée au transporteur choisi par le marchand et affiche son suivi. Le marchand reste le vendeur des produits : il est seul responsable de ses produits, de ses prix, de ses offres, de la livraison et de sa relation avec ses clients.', 'Le service dépend de prestataires tiers, notamment WhatsApp (Meta) et les transporteurs. Les limites qu’ils fixent, par exemple le nombre de conversations WhatsApp par jour, s’appliquent. Sellio peut faire évoluer le service pour l’améliorer.'] },
    { h: '5. Tarifs et paiement', p: [
      'Les tarifs en vigueur sont ceux de la page Tarifs au moment de l’utilisation. Le marchand choisit une formule : Essentiel ou Site forfait, payés au mois, ou Site au pourcentage, sans abonnement. Les options (confirmation par l’intelligence artificielle, actions) se paient à l’usage.',
      'Abonnement : il couvre les mois payés. Après la date de fin, le marchand dispose du délai de grâce indiqué sur la page Tarifs pour renouveler ; passé ce délai, l’accès au tableau de bord et les automatisations sont suspendus jusqu’au paiement. La boutique Sellio continue de recevoir les commandes. Le passage entre les deux formules Site prend effet le 1er du mois suivant. Le passage d’une formule Site à la formule Essentiel prend effet immédiatement, une fois la boutique Sellio mise hors ligne : l’abonnement Essentiel commence ce jour-là et doit être payé, et les jours déjà payés de la formule Site ne sont pas remboursés.',
      'Commission de la formule Site au pourcentage : elle porte sur le montant des produits de chaque commande reçue sur la boutique Sellio, après coupon et hors frais de livraison, et elle est prélevée à la réception de la commande sur le solde commission. Les commandes venant d’un autre site (Shopify, YouCan, WooCommerce) n’y sont pas soumises.',
      'Soldes prépayés : la commission, la confirmation par l’intelligence artificielle et les actions sont prélevées sur des soldes que le marchand recharge à l’avance. Le prix de chaque prélèvement est celui en vigueur au moment où il est fait. Une confirmation par l’intelligence artificielle n’est prélevée que si la commande est confirmée. Les soldes, même non utilisés, ne sont pas remboursables.',
      'Les abonnements et les recharges sont payés par virement bancaire. Le marchand déclare le virement dans son tableau de bord ; le montant est ajouté après vérification du virement par l’équipe Sellio.',
      'Quand un solde est épuisé, le service correspondant s’arrête jusqu’à la recharge : les commandes de la boutique Sellio sont gardées puis traitées après la recharge du solde commission, les commandes attendant la confirmation par l’intelligence artificielle restent visibles, et l’envoi au transporteur n’est plus possible sans actions.',
    ] },
    { h: '6. Obligations du marchand', p: ['Le marchand s’engage à utiliser Sellio uniquement pour de vraies commandes passées par ses clients, à vendre des produits autorisés et à respecter la loi, ainsi que les règles de WhatsApp et de ses transporteurs.', 'Il est interdit d’utiliser Sellio pour envoyer de la publicité non sollicitée, pour contacter des personnes qui n’ont pas passé commande, ou pour tenter d’accéder aux données d’un autre compte. Sellio peut suspendre un compte qui ne respecte pas ces règles, après avoir prévenu le marchand sauf urgence.'] },
    { h: '7. Données personnelles des clients du marchand', p: ['Pour les données des clients du marchand (nom, téléphone, adresse, commande, réponses), le marchand est responsable du traitement et Sellio agit comme sous-traitant, uniquement sur ses instructions et pour fournir le service.', 'Le marchand garantit qu’il collecte ces données de façon licite, qu’il informe ses clients que leurs commandes sont confirmées et suivies par un prestataire sur WhatsApp, et qu’il accomplit les formalités qui lui incombent auprès de la CNDP au titre de la loi n° 09-08.', 'Sellio s’engage à garder ces données confidentielles, à les protéger, à ne les utiliser que pour le service et à aider le marchand à répondre aux demandes de ses clients. Le reste est décrit dans la Politique de confidentialité.'] },
    { h: '8. Propriété intellectuelle', p: ['Le site, la marque Sellio, le logiciel et les contenus de Sellio restent la propriété de leur éditeur. Le marchand garde la propriété de ses contenus (produits, photos, textes) et autorise Sellio à les utiliser uniquement pour fournir le service, par exemple pour afficher sa boutique Sellio.'] },
    { h: '9. Responsabilité', p: ['Sellio fait ses meilleurs efforts pour que le service fonctionne sans interruption, sans pouvoir le garantir, notamment en cas de panne d’un prestataire tiers. Sellio n’est pas responsable des décisions du client final, ni de la livraison, qui relève du transporteur, ni des produits vendus par le marchand.', 'Dans la limite permise par la loi, la responsabilité de Sellio envers un marchand est limitée aux sommes que ce marchand a payées à Sellio au cours des trois derniers mois.'] },
    { h: '10. Durée et fin du compte', p: ['Le marchand peut arrêter d’utiliser Sellio à tout moment et demander la suppression de son compte au support. Sellio peut fermer un compte en cas de manquement grave à ces conditions.'] },
    { h: '11. Modifications', p: ['Sellio peut modifier ces conditions et ses tarifs. Le marchand est prévenu avant qu’une modification ne s’applique à lui ; s’il continue d’utiliser le service, il l’accepte.'] },
    { h: '12. Droit applicable et litiges', p: ['Ces conditions sont soumises au droit marocain. En cas de désaccord, les parties cherchent d’abord une solution amiable.', 'À défaut, le litige est porté devant les {court}.'] },
  ],
};

export const confidentialite = {
  meta: { title: 'Politique de confidentialité | Sellio', description: 'Comment Sellio traite les données des marchands et de leurs clients, conformément à la loi n° 09-08.' },
  title: 'Politique de confidentialité',
  updated: '25 décembre 2026',
  sections: [
    { h: '1. Responsable du traitement', p: ['Le responsable du traitement des données des marchands est {name}, {address}.', 'Contact : le support WhatsApp de Sellio au {phone}.', 'E-mail : {email}.', 'Ce traitement a fait l’objet d’une déclaration auprès de la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP) sous le n° {cndp}.', 'Pour les données des clients des marchands, chaque marchand est responsable du traitement et Sellio agit comme sous-traitant pour son compte (voir point 5).'] },
    { h: '2. Données des marchands', p: ['Nom, adresse e-mail, numéro de téléphone, nom et informations de la boutique, transporteur connecté, formule, historique des soldes, des recharges et des paiements, appareils connectés, et données d’utilisation du tableau de bord.', 'Ces données sont nécessaires pour créer le compte et fournir le service : sans elles, le compte ne peut pas être créé.'] },
    { h: '3. Questionnaire d’inscription', p: ['Avant de créer un compte, le marchand répond à un court questionnaire sur app.sellioagency.com/demarrer : nombre de commandes par jour, difficultés rencontrées, origine des commandes, site, société de livraison, puis nom de la boutique, nom, ville, numéro WhatsApp et lien Instagram ou du site. Ces réponses servent à vérifier que Sellio convient à son activité, à préparer son compte et à le recontacter pour la mise en place.', 'Pour éviter qu’une même personne recommence le questionnaire en boucle après une réponse « pas encore de commandes », nous gardons pendant 10 jours une empreinte chiffrée (hachée) de son navigateur : un cookie technique, un identifiant enregistré dans le navigateur et une empreinte de l’appareil calculée dans le navigateur (FingerprintJS) ; l’adresse IP associée au navigateur n’est gardée, elle aussi chiffrée, que 24 heures. Ces empreintes ne permettent pas de retrouver la personne et sont supprimées à leur expiration.', 'Les réponses d’un questionnaire qui n’aboutit pas à un compte sont rendues anonymes après 30 jours : le nom, la boutique, le numéro, le lien et les empreintes sont effacés ; seules restent les réponses générales (nombre de commandes, difficultés) et la campagne publicitaire d’origine, pour nos statistiques.', 'Pour ne pas compter les robots, les essais et les doublons dans nos statistiques publicitaires, le questionnaire vérifie que le visiteur est une personne : temps passé, nombre d’appuis et de touches (jamais ce qui est saisi), type de navigateur, et passage précédent du même appareil ou du même numéro dans les 30 derniers jours. Ce contrôle peut s’appuyer sur Cloudflare Turnstile, un service de Cloudflare qui analyse le navigateur sans rien demander au visiteur, selon l’avenant de confidentialité Turnstile de Cloudflare (Turnstile Privacy Addendum). Il décide seulement si un événement est transmis à Meta : il ne refuse jamais une inscription.', 'Quand le marchand arrive depuis une de nos publicités, nous enregistrons la campagne d’origine (paramètres utm et identifiant de clic Meta). Le questionnaire et l’inscription transmettent aussi des événements à Meta, décrits au point 11.'] },
    { h: '4. Pourquoi nous les utilisons', p: ['Créer et sécuriser le compte, fournir le service, calculer la facturation (formule, commission, confirmations et actions), répondre au support, et informer le marchand des évolutions du service.', 'Nous mesurons aussi l’efficacité de nos propres publicités sur Facebook et Instagram, et nous les adressons à des marchands comparables à ceux qui utilisent Sellio (voir point 11).', 'Sellio ne vend pas ces données. Les commandes et les données des clients des marchands ne servent jamais à la publicité de Sellio.'] },
    { h: '5. Données des clients des marchands', p: ['Pour chaque commande : nom, numéro de téléphone, adresse, ville, produits et prix, transmis par la boutique du marchand ; les réponses du client sur WhatsApp, y compris ses messages vocaux, transcrits pour être compris ; son avis éventuel sur le lien de suivi.', 'Sellio traite ces données uniquement pour le marchand et sur ses instructions : confirmer la commande, la transmettre au transporteur, informer le client du suivi et produire les analyses du marchand. Sellio ne les utilise jamais pour son propre compte, ni pour contacter le client à d’autres fins.'] },
    { h: '6. Destinataires', p: ['Chaque marchand n’accède qu’à ses propres données. Pour faire fonctionner le service, des données sont traitées par nos prestataires techniques, tenus à la confidentialité : WhatsApp (Meta) pour les messages, nos fournisseurs d’hébergement et de base de données, des services d’intelligence artificielle (OpenAI, Anthropic) pour comprendre les réponses des clients, transcrire les messages vocaux et rédiger les rapports, et le transporteur choisi par le marchand pour la livraison.', 'Meta (Facebook et Instagram) reçoit aussi, par son pixel, les événements décrits au point 11, pour la publicité de Sellio.'] },
    { h: '7. Transfert hors du Maroc', p: ['Ces prestataires sont situés ou hébergent des données hors du Maroc, notamment aux États-Unis et dans l’Union européenne. Ces transferts sont nécessaires à l’exécution du service et sont effectués dans le respect des articles 43 et 44 de la loi n° 09-08.'] },
    { h: '8. Durée de conservation', p: ['Les données sont conservées tant que le compte du marchand est actif. Après une demande de suppression du compte, elles sont supprimées dans un délai de 30 jours, sauf celles que la loi oblige à garder plus longtemps, notamment les données de facturation.', 'Les codes de vérification envoyés par e-mail à l’inscription sont valables 10 minutes et ne sont pas gardés au-delà.'] },
    { h: '9. Sécurité', p: ['Les mesures prises pour protéger les données sont décrites sur notre page Sécurité des données.'] },
    { h: '10. Vos droits', p: ['Conformément à la loi n° 09-08, vous disposez d’un droit d’accès, de rectification et d’opposition, pour des motifs légitimes, au traitement de vos données, et vous pouvez vous opposer sans frais à toute prospection commerciale. Pour les exercer, écrivez au support WhatsApp de Sellio, en précisant votre demande ; nous répondons dans les délais prévus par la loi.', 'Vous pouvez aussi écrire à {email}.', 'Un client d’un marchand peut aussi s’adresser directement au marchand chez qui il a commandé ; Sellio aide le marchand à répondre.', 'Vous pouvez également saisir la CNDP (www.cndp.ma).'] },
    { h: '11. Cookies', p: [
      'Cookies nécessaires : le tableau de bord utilise les cookies de connexion et de sécurité du compte, et ceux du questionnaire d’inscription décrits au point 3.',
      'Cookies publicitaires : sellioagency.com et le questionnaire app.sellioagency.com/demarrer utilisent le pixel de Meta (Facebook et Instagram). Il dépose les cookies _fbp et, après un clic sur une de nos publicités, _fbc, pour une durée de 90 jours. Ils permettent à Meta de reconnaître le navigateur et à Sellio de savoir quelles publicités fonctionnent.',
      'Ce que Meta reçoit : les pages visitées sur le site et l’ouverture du questionnaire ; le fait que le visiteur a répondu aux questions et déclare 6 commandes par jour ou plus et une société de livraison, avec la tranche choisie ; la réussite du questionnaire, avec cette tranche et les difficultés cochées ; la création du compte ; et la connexion d’un transporteur ou la demande de mise en place. L’e-mail et le numéro de téléphone ne sont transmis à Meta que sous forme hachée, illisible en clair, pour rattacher l’inscription à la publicité. Les données des clients des marchands ne sont jamais transmises.',
      'Quand un marchand devient client payant, son navigateur transmet à Meta un seul événement d’achat : le montant payé, un identifiant de compte, et son e-mail et son numéro de téléphone sous forme hachée. Son activité dans le tableau de bord n’est pas suivie par le pixel.',
      'Pour refuser ces cookies, vous pouvez les bloquer ou les supprimer dans les réglages de votre navigateur, ou utiliser un bloqueur de publicité : le site et votre compte fonctionnent normalement sans eux. Vous pouvez aussi régler vos préférences publicitaires dans votre compte Facebook ou Instagram, ou nous écrire (point 10).',
    ] },
    { h: '12. Modifications', p: ['Cette politique peut évoluer. La date de dernière mise à jour figure en haut de cette page.'] },
  ],
};
