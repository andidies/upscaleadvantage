import type { Dictionary } from "./types";

/**
 * Contenu français du site. Typographie : convention québécoise (OQLF),
 * espace insécable ( ) avant le deux-points seulement.
 * Garder les affirmations, les noms d’offres et les rôles alignés sur en.ts.
 */
const fr: Dictionary = {
  localeName: "Français",
  switchToLabel: "Version française de cette page",
  switchToShort: "FR",
  meta: {
    home: {
      title: "Upscale Advantage | Expansion aux États-Unis pour entreprises B2B",
      description:
        "Upscale Advantage aide les entreprises B2B établies à offrir aux États-Unis un produit ou un service qui a fait ses preuves et à bâtir leur premier pipeline de ventes américain. En français ou en anglais.",
    },
    services: {
      title: "Services | Entrée sur le marché américain et leadership commercial",
      description:
        "Évaluation d’entrée sur le marché américain, Lancement aux États-Unis en 90 jours, CRO à temps partagé et Opérations de vente déléguées pour les entreprises B2B établies.",
    },
    launch: {
      title: "Lancement aux États-Unis en 90 jours | Upscale Advantage",
      description:
        "Préparez votre offre, rencontrez des acheteurs américains et faites progresser les occasions qualifiées en trois phases sur 90 jours, avec une équipe qui mène le travail.",
    },
    about: {
      title: "Stephan Morin et Kim Grégoire | Upscale Advantage",
      description:
        "Découvrez Stephan Morin et Kim Grégoire, les fondateurs qui travaillent directement avec votre équipe sur votre expansion aux États-Unis, du choix du marché jusqu’au suivi.",
    },
    contact: {
      title: "Contact | Planifier un appel sur votre expansion aux États-Unis",
      description:
        "Parlez-nous de ce que vous vendez, de ce qui fonctionne déjà et de vos objectifs aux États-Unis. Appels offerts en français et en anglais.",
    },
    privacy: {
      title: "Confidentialité | Upscale Advantage",
      description:
        "Renseignements sur la confidentialité du site d’Upscale Advantage.",
    },
  },
  common: {
    brand: "Upscale Advantage",
    skipLink: "Passer au contenu principal",
    nav: {
      home: "Accueil",
      services: "Services",
      about: "À propos",
      contact: "Contact",
    },
    navLabel: "Navigation principale",
    menuOpen: "Menu",
    menuClose: "Fermer le menu",
    bookCall: "Planifier un appel sur votre expansion aux États-Unis",
    bookCallShort: "Planifier un appel",
    languageLabel: "Langue",
    footerTagline:
      "Entrée sur le marché américain et leadership commercial pour les entreprises B2B établies.",
    footerLocation: "Basée en Floride · Français et anglais",
    footerNavLabel: "Pied de page",
    privacy: "Confidentialité",
    opensInNewTab: "(s’ouvre dans un nouvel onglet)",
  },
  home: {
    h1: "Bâtissez votre premier pipeline de ventes aux États-Unis",
    intro:
      "Upscale Advantage aide les entreprises B2B établies à offrir aux États-Unis un produit ou un service qui a fait ses preuves. Ensemble, nous choisissons les acheteurs à cibler, nous adaptons votre offre au marché américain et nous menons la prospection et le suivi qui font avancer les conversations.",
    languages:
      "Basés en Floride, nous travaillons avec votre équipe en français ou en anglais.",
    secondaryCta: "Découvrir le Lancement aux États-Unis en 90 jours",
    problem: {
      heading:
        "Vous avez des clients chez vous. Par où commencer aux États-Unis?",
      body: [
        "Une expansion aux États-Unis soulève des questions concrètes. Quels acheteurs sont les plus susceptibles d’avoir besoin de ce que vous vendez? Le message qui fonctionne chez vous les convaincra-t-il? Devriez-vous vendre directement ou passer par un partenaire?",
        "Nous vous aidons à répondre à ces questions grâce à une étude de marché et à des conversations avec des acheteurs américains. Nous nous concentrons sur les entreprises industrielles et manufacturières, les technologies de la construction ainsi que les logiciels B2B et l’IA.",
      ],
    },
    first90: {
      heading: "Ce que nous faisons pendant les 90 premiers jours",
      steps: [
        {
          title: "Définir l’offre.",
          body: "Choisir un segment de clientèle prioritaire, préciser le problème que vous réglez pour ces acheteurs et adapter la présentation de votre offre.",
        },
        {
          title: "La tester auprès d’acheteurs et de partenaires.",
          body: "Dresser une liste de cibles, mener la prospection et les rencontres de découverte, puis utiliser les commentaires des acheteurs pour affiner le message et qualifier les occasions.",
        },
        {
          title: "Bâtir le pipeline.",
          body: "Suivre les conversations, faire les relances et aider à faire progresser les occasions qualifiées jusqu’à la proposition. À la fin du lancement, vous savez où se trouve l’intérêt, ce que demandent les acheteurs et quelles occasions méritent votre temps.",
        },
      ],
      link: "Voir comment fonctionne le Lancement aux États-Unis en 90 jours",
    },
    stages: {
      heading: "Travaillez avec nous selon l’étape où vous en êtes",
      services: [
        {
          key: "assessment",
          name: "Évaluation d’entrée sur le marché américain",
          summary: "Décidez quels clients cibler et comment les approcher.",
        },
        {
          key: "launch",
          name: "Lancement aux États-Unis en 90 jours",
          summary:
            "Présentez votre offre à des acheteurs américains et bâtissez votre premier pipeline.",
        },
        {
          key: "fractional-cro",
          name: "CRO à temps partagé",
          summary:
            "Faites appel à un leader commercial pour diriger vos ventes et vos partenariats aux États-Unis.",
        },
        {
          key: "sales-operations",
          name: "Opérations de vente déléguées",
          summary:
            "Donnez à votre équipe de ventes du soutien pour la prospection, le CRM et les relances.",
        },
      ],
    },
    founders: {
      heading: "Faites connaissance avec Stephan et Kim",
      body: [
        "Stephan Morin dirige la stratégie de marché, les ventes et les partenariats. Kim Grégoire dirige les opérations de lancement et la coordination client. Vous travaillez directement avec les deux fondateurs, de la première décision de marché jusqu’au suivi qui fait avancer les occasions.",
      ],
      link: "Apprenez à nous connaître",
    },
    closing: {
      heading: "Où aimeriez-vous mener votre entreprise aux États-Unis?",
      body: "Parlez-nous de ce que vous vendez, de ce qui fonctionne déjà chez vous et de ce que vous aimeriez accomplir aux États-Unis.",
    },
  },
  services: {
    h1: "Entrée sur le marché américain et leadership commercial",
    intro:
      "Obtenez le soutien dont vous avez besoin pour choisir où entrer, lancer un effort de vente ciblé ou faire croître les activités que vous avez déjà démarrées aux États-Unis.",
    onThisPage: "Services présentés sur cette page",
    receiveLabel: "Ce que vous obtenez",
    details: [
      {
        key: "assessment",
        anchor: "evaluation-entree-marche",
        name: "Évaluation d’entrée sur le marché américain",
        audience:
          "Pour les entreprises qui doivent décider où et comment entrer sur le marché.",
        body: "Nous examinons votre produit, vos clients actuels et votre approche de vente afin de déterminer où vos arguments pour entrer aux États-Unis sont les plus solides. Nous évaluons comment joindre ces acheteurs par la vente directe et par d’éventuels partenaires de distribution.",
        receive:
          "Des segments de clientèle prioritaires et des profils d’acheteurs, des recommandations sur votre positionnement et vos prix aux États-Unis, une première liste de comptes cibles et de partenaires potentiels, ainsi qu’un plan d’action de 90 jours.",
        cta: "Discuter d’une évaluation d’entrée sur le marché",
      },
      {
        key: "launch",
        anchor: "lancement-90-jours",
        name: "Lancement aux États-Unis en 90 jours",
        audience:
          "Pour les entreprises prêtes à présenter une offre éprouvée à des acheteurs américains.",
        body: "Nous agissons comme un prolongement de votre équipe pour choisir où concentrer vos efforts, adapter vos outils de vente, mener la prospection, qualifier les occasions et vous inviter aux conversations avec des acheteurs ou des partenaires lorsque votre expertise peut faire la différence.",
        receive:
          "Une offre prête pour le marché américain, des commentaires directs d’acheteurs et un pipeline partagé avec les prochaines étapes.",
        cta: "Découvrir le Lancement aux États-Unis en 90 jours",
      },
      {
        key: "fractional-cro",
        anchor: "cro-temps-partage",
        name: "CRO à temps partagé",
        audience:
          "Pour les entreprises qui ont besoin d’un leadership continu pour leurs ventes aux États-Unis.",
        body: "Stephan agit comme votre chef des revenus (CRO) à temps partagé. Il travaille aux côtés de votre direction pour fixer les priorités commerciales, mener les conversations clés avec les acheteurs et les partenaires, et faire progresser les occasions qualifiées jusqu’aux propositions et aux négociations.",
        extra:
          "Kim soutient le travail par les opérations de prospection, le CRM et la coordination.",
        cta: "Discuter d’un mandat de CRO à temps partagé",
      },
      {
        key: "sales-operations",
        anchor: "operations-vente-deleguees",
        name: "Opérations de vente déléguées",
        audience:
          "Pour les entreprises dont le responsable des ventes a besoin de plus de soutien pour gérer le pipeline.",
        body: "Nous faisons la recherche sur les comptes cibles, qualifions les pistes, tenons votre CRM à jour et coordonnons les relances.",
        extra:
          "Votre responsable des ventes a une vue à jour de ce qui est actif, de qui est responsable de chaque prochaine étape et des occasions qui stagnent.",
        cta: "Discuter d’un soutien aux opérations de vente",
      },
    ],
    start: {
      heading: "Par où commencer?",
      body: "Si vous cherchez encore quelle partie du marché viser, commencez par l’évaluation. Si vous avez une offre éprouvée et que vous êtes prêts à la tester auprès d’acheteurs américains, parlons du Lancement aux États-Unis en 90 jours.",
    },
  },
  launch: {
    h1: "Vos 90 premiers jours sur le marché américain",
    intro:
      "Présentez votre offre à des acheteurs américains avec une équipe capable de mener le travail. Nous vous aidons à choisir par où commencer, à tester votre positionnement dans de vraies conversations et à bâtir un pipeline sur lequel votre équipe peut agir.",
    phasesHeading: "Le déroulement des 90 jours",
    workLabel: "Travail",
    deliverableLabel: "Livrable",
    phases: [
      {
        days: "Jours 1 à 30",
        title: "Préparer l’offre",
        work: "Examiner ce qui fonctionne dans votre marché d’origine, choisir un segment américain, affiner l’offre et dresser les premières listes d’acheteurs et de partenaires.",
        deliverable:
          "Positionnement américain, liste de cibles et plan de prospection",
      },
      {
        days: "Jours 31 à 60",
        title: "Rencontrer les acheteurs",
        work: "Lancer la prospection, mener des rencontres de découverte et ajuster le message selon les problèmes et les objections entendus.",
        deliverable:
          "Commentaires directs d’acheteurs, message mis à jour et registre des conversations en cours",
      },
      {
        days: "Jours 61 à 90",
        title: "Faire progresser les occasions",
        work: "Faire les relances, qualifier les occasions, développer les conversations avec les partenaires et aider à préparer les propositions lorsque c’est pertinent.",
        deliverable:
          "Pipeline avec responsables et prochaines étapes, et priorités pour le trimestre suivant",
      },
    ],
    team: {
      heading: "Ce dont nous avons besoin de votre équipe",
      body: "Une personne-ressource, l’accès à vos outils de vente existants et du temps avec les gens qui connaissent votre produit et vos clients. Nous convenons dès le départ de qui s’occupe de la prospection, de qui participe aux rencontres avec les acheteurs et de qui approuve les prix et les propositions.",
    },
    cta: "Discuter de votre lancement aux États-Unis",
  },
  about: {
    h1: "L’équipe derrière votre expansion aux États-Unis",
    intro:
      "Nous avons fondé Upscale Advantage pour aider les entreprises à vendre aux États-Unis ce qu’elles font déjà bien. Cela veut dire comprendre votre entreprise assez bien pour l’expliquer à un nouvel acheteur, poser les bonnes questions lors d’une conversation de vente et assurer le suivi de ce qui vient ensuite.",
    founders: [
      {
        name: "Stephan Morin",
        role: "Stratégie de marché, ventes et partenariats",
        bio: [
          "Stephan a commencé sa carrière comme programmeur-analyste, puis a dirigé des entreprises et des opérations commerciales dans les secteurs de la technologie, de l’immobilier et des services financiers. Il a dirigé le développement commercial nord-américain d’une entreprise technologique dont le siège est en Suisse, en travaillant avec les clients, les équipes techniques et la direction internationale, de la première rencontre de découverte jusqu’aux propositions et à la planification des projets.",
          "Chez Upscale Advantage, Stephan travaille avec les fondateurs et les dirigeants pour choisir où entrer sur le marché américain, adapter leurs offres aux acheteurs américains et mener les conversations de vente et de partenariat.",
        ],
      },
      {
        name: "Kim Grégoire",
        role: "Opérations de lancement et coordination client",
        bio: [
          "Kim transforme le plan commercial en travail hebdomadaire. Elle organise la prospection et les relances, gère le CRM, coordonne les ressources de campagne et de livraison, et tient les clients informés de ce qui avance et des décisions à prendre.",
        ],
      },
    ],
    working: {
      heading: "Travailler avec nous",
      body: "Vous travaillez directement avec Stephan et Kim. Ensemble, nous convenons des acheteurs à cibler, de la façon de les approcher et de qui prend les décisions sur les prix et les propositions. À mesure que le travail avance, nous vous faisons part de ce que nous entendons sur le marché et des endroits où votre équipe devrait, selon nous, investir son temps.",
    },
  },
  contact: {
    h1: "Parlons de votre expansion aux États-Unis",
    intro:
      "Parlez-nous de ce que vous vendez, de ce qui fonctionne déjà et de ce que vous voulez accomplir aux États-Unis. Lors du premier appel, nous discuterons de vos objectifs, de ce que vous avez essayé jusqu’ici et du point de départ qui convient à votre entreprise.",
    booking: {
      heading: "Planifier un appel sur votre expansion aux États-Unis",
      languages: "Les appels sont offerts en français et en anglais.",
      emailFallback:
        "La prise de rendez-vous en ligne n’est pas encore offerte. Écrivez-nous pour fixer un appel :",
      formFallback:
        "La prise de rendez-vous en ligne n’est pas encore offerte. Envoyez-nous un message ci-dessous et nous vous répondrons pour fixer un appel.",
      unavailable:
        "La prise de rendez-vous en ligne n’est pas encore offerte. Revenez bientôt.",
    },
    form: {
      heading: "Envoyez-nous un message",
      intro: "Les champs marqués « obligatoire » doivent être remplis.",
      fields: {
        name: "Nom complet",
        email: "Courriel professionnel",
        goal: "Que souhaitez-vous accomplir aux États-Unis?",
        goalHint:
          "Ce que vous vendez, ce qui fonctionne déjà et vos objectifs aux États-Unis.",
        website: "Site Web de l’entreprise",
        websiteHint: "Par exemple, exemple.com",
        service: "Service qui vous intéresse",
        serviceNone: "Je ne sais pas encore",
        language: "Langue préférée",
        languageNone: "Aucune préférence",
        languageEn: "Anglais",
        languageFr: "Français",
      },
      required: "obligatoire",
      optional: "facultatif",
      submit: "Envoyer la demande",
      submitting: "Envoi en cours…",
      privacyNote: "Comment nous traitons vos renseignements :",
      errors: {
        summary: "Veuillez corriger les éléments suivants avant l’envoi :",
        nameRequired: "Entrez votre nom complet.",
        nameTooLong: "Votre nom doit compter 120 caractères ou moins.",
        emailRequired: "Entrez votre courriel professionnel.",
        emailInvalid:
          "Entrez une adresse courriel au format nom@entreprise.com.",
        emailTooLong: "Votre courriel doit compter 254 caractères ou moins.",
        goalRequired: "Dites-nous ce que vous souhaitez accomplir aux États-Unis.",
        goalTooShort:
          "Veuillez ajouter un peu plus de détails (au moins 20 caractères).",
        goalTooLong: "Votre message doit compter 4 000 caractères ou moins.",
        websiteInvalid: "Entrez l’adresse d’un site Web, par exemple exemple.com.",
        serviceInvalid: "Choisissez un service dans la liste.",
        languageInvalid: "Choisissez une langue dans la liste.",
      },
      success: {
        heading: "Message reçu",
        body: "Merci d’avoir communiqué avec Upscale Advantage. Nous avons bien reçu votre message.",
        bookLink:
          "Si vous souhaitez choisir un moment pour nous parler, vous pouvez planifier un appel sur votre expansion aux États-Unis.",
      },
      failure: {
        heading: "Votre message n’a pas été envoyé",
        body: "Un problème de notre côté a empêché l’envoi de votre message. Vos réponses sont toujours dans le formulaire. Veuillez réessayer dans un instant.",
        bookingAlternative:
          "Vous pouvez aussi planifier directement un appel sur votre expansion aux États-Unis.",
        emailAlternative: "Vous pouvez aussi nous écrire à",
      },
      unavailable: {
        heading: "Le formulaire de demande n’est pas encore offert",
        email: "Veuillez plutôt nous écrire :",
        booking:
          "Veuillez plutôt planifier un appel sur votre expansion aux États-Unis.",
        none: "Les demandes en ligne seront bientôt possibles. Revenez sous peu.",
      },
    },
  },
  privacy: {
    h1: "Confidentialité",
    pendingLabel: "En attente d’approbation",
    pendingBody:
      "Notre politique de confidentialité est en cours de finalisation et sera publiée sur cette page une fois approuvée. Elle n’est pas encore en vigueur.",
    pendingContact:
      "Pour toute question sur vos renseignements, écrivez-nous à",
  },
  notFound: {
    h1: "Page introuvable",
    body: "La page que vous cherchez n’existe pas ou a été déplacée.",
    home: "Aller à l’accueil",
  },
  launchTeaser: { label: "Mandat phare" },
};

export default fr;
