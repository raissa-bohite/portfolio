// Le français est la langue de référence : sa forme définit la structure que l'anglais et l'allemand doivent respecter
type Widen<Value> = Value extends string
  ? string
  : Value extends readonly (infer Item)[]
    ? readonly Widen<Item>[]
    : { readonly [Key in keyof Value]: Widen<Value[Key]> };

const dictionary = {
  meta: {
    homeTitle: "Raissa Bohite · Développeuse front-end, orientée full-stack",
    homeDescription:
      "Interfaces et tableaux de bord clairs, accessibles et sécurisés. Projets : Fassbar, Yofeii Délices, Ateliya, Moomen Pro.",
    portraitAlt: "Portrait de Raissa Bohite",
    socialImageAlt:
      "Logo RB de Raissa Bohite et sa devise : comprendre avant de construire",
  },
  nav: {
    label: "Navigation principale",
    home: "Accueil",
    projects: "Projets",
    about: "À propos",
    contact: "Contact",
    cta: "Discutons",
    language: "Changer de langue",
    currentLanguage: "langue actuelle : {language}",
    themeDark: "Activer le mode sombre",
    themeLight: "Activer le mode clair",
    skip: "Aller au contenu",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
  },
  common: {
    cv: "Télécharger le CV",
    caseStudy: "Lire l'étude de cas",
    allProjects: "Voir tous les projets",
    viewProject: "Voir le projet",
    newTab: "(s'ouvre dans un nouvel onglet)",
  },
  loader: {
    label: "Chargement du portfolio",
    progress: "Progression du chargement",
    kicker: "Portfolio",
    tagline: "Développeuse front-end, orientée full-stack",
  },
  notFound: {
    seoTitle: "Page introuvable · Raissa Bohite",
    seoDescription: "Cette page n'existe pas ou a été déplacée.",
    title: "Cette page est introuvable",
    text: "Le lien est peut-être ancien, ou l'adresse contient une faute de frappe.",
    cta: "Revenir à l'accueil",
  },
  home: {
    availability: "Disponible pour un poste ou une mission",
    // Bloc de code animé du haut de page : nom de la variable et texte affiché par console.log
    titleWords: ["Comprendre", "avant", "de", "construire."],
    intro:
      "Du front-end au back-end, je transforme les besoins en solutions concrètes.",
    ctaProjects: "Voir mes projets",
    heroBadges: ["Développeuse front-end", "Tableaux de bord", "Sécurité web"],
    // Récit en 3D de l'accueil : un chapitre par étape du défilement
    voyage: {
      pause: "Mettre l'animation en pause",
      navigation: "Les îles de mon parcours",
      skip: "Passer le récit",
      stops: { bouake: "Bouaké", digifemmes: "DigiFemmes", wecode: "WeCode", freewan: "Freewan", horizon: "Horizon" },
      // Mot formé par les blocs de la dernière île : lettres majuscules sans accent, sauf Ä, Ö et Ü
      greeting: "BONJOUR",
      awardsLink: "Voir les distinctions",
      projectsLink: "Voir tous les projets",
      aboutLink: "Lire mon parcours",
      contactLink: "Me contacter",
      // Les chapitres Distinctions et Horizon reprennent les textes de la page À propos
      chapters: {
        language: {
          eyebrow: "Bouaké, 2020 – 2023",
          title: "D'abord, une langue",
          text: "J'ai commencé par une licence d'allemand à l'Université Alassane Ouattara de Bouaké. Premier mot de l'île : « verstehen », comprendre.",
        },
        method: {
          eyebrow: "La méthode",
          title: "Comprendre la structure",
          text: "Étudier une langue, c'est apprendre à comprendre une structure avant de produire quoi que ce soit.",
        },
        code: {
          eyebrow: "DigiFemmes, 2023 – 2025",
          title: "Puis, le code",
          text: "Je me suis ensuite formée au développement full-stack chez DigiFemmes, par projets concrets.",
        },
        security: {
          eyebrow: "WeCode, 2025",
          title: "Protéger ce que je construis",
          text: "Après le full-stack, je me suis formée à la cybersécurité chez WeCode, avec une certification Cisco.",
        },
        products: {
          eyebrow: "Freewan et Fassbar, aujourd'hui",
          title: "Des mots aux interfaces",
          text: "Je développe le front-end de LEBEDOO, le produit fintech de Freewan, et je construis mes propres produits, comme Fassbar.",
        },
      },
    },
    stack: {
      label: "Technologies utilisées",
      previous: "Faire défiler les technologies vers la gauche",
      next: "Faire défiler les technologies vers la droite",
    },
    projects: {
      eyebrow: "Projets",
      title: "Mes projets",
      intro:
        "Des solutions web modernes, utiles et sur mesure. Voici une sélection de projets sur lesquels j'ai travaillé.",
      closingLead: "Des idées aux interfaces",
      closingText:
        " : je conçois, développe et optimise des solutions web modernes.",
      featuredNote: "Une expérience fluide sur tous les écrans",
    },
    domains: {
      eyebrow: "Ce que je fais",
      title: "Trois domaines, un même soin",
      items: [
        {
          icon: "dashboard",
          title: "Interfaces et tableaux de bord",
          text: "Des écrans lisibles qui rendent les données utiles, du site vitrine au back-office.",
          skills: ["React", "Next.js", "Astro", "SvelteKit", "Tailwind CSS"],
        },
        {
          icon: "security",
          title: "Sécurité web",
          text: "Les bonnes pratiques OWASP appliquées dès la conception, pas ajoutées à la fin.",
          skills: ["OWASP", "CSP", "Validation Zod", "Certification Cisco"],
        },
        {
          icon: "ai",
          title: "IA et développement agentique",
          text: "J'intègre les API d'IA dans mes produits et je développe avec des agents de code. Je sais où ils aident, où ils échouent, et je vérifie ce qu'ils produisent.",
          skills: ["Claude API", "Agents de code"],
        },
      ],
      proofLabel: "Mis en pratique dans",
      proofCertification: "Certification Cisco",
      proofContactForm: "Le formulaire de contact de ce site",
      closing: {
        title: "Une approche globale, pour des solutions durables.",
        text: "Ces trois domaines se complètent pour créer des applications robustes, accessibles et évolutives, adaptées aux besoins réels des utilisateurs et des entreprises.",
      },
    },
    method: {
      eyebrow: "Ma démarche",
      title: "Chaque projet suit le même ordre",
      listLabel: "Les quatre étapes de ma démarche, dans l'ordre",
      step: "Étape {n} sur 4",
      deliverableLabel: "Livrable",
      steps: [
        {
          code: "comprendre()",
          text: "Le besoin, les utilisateurs et les contraintes, avant la première ligne de code.",
          deliverable: "Cahier des charges",
        },
        {
          code: "concevoir()",
          text: "Les parcours et les écrans, validés avant le développement.",
          deliverable: "Maquettes validées",
        },
        {
          code: "construire()",
          text: "Un code typé, testé et structuré, facile à faire évoluer.",
          deliverable: "Code typé et testé",
        },
        {
          code: "vérifier()",
          text: "Accessibilité, performance et sécurité contrôlées avant la mise en ligne.",
          deliverable: "Rapport d'audit",
        },
      ],
      closing: {
        title: "Une approche itérative, pour un résultat optimal.",
        text: "Chaque projet est une nouvelle occasion d'apprendre, d'ajuster et de construire des solutions qui ont du sens.",
      },
    },
    about: {
      eyebrow: "Parcours",
      title: "De la linguistique au code",
      text: "Mes études d'allemand m'ont appris à décortiquer une langue avant de la parler. J'applique la même méthode à chaque interface.",
      link: "Lire mon parcours",
      timeline: [
        {
          period: "2020 – 2023",
          text: "Licence d'allemand, Université Alassane Ouattara de Bouaké",
          current: false,
        },
        {
          period: "2023 – 2025",
          text: "Full-stack chez DigiFemmes, cybersécurité chez WeCode",
          current: false,
        },
        {
          period: "Aujourd'hui",
          text: "Développeuse front-end chez Freewan, créatrice de Fassbar",
          current: true,
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Échangeons sur votre projet",
      text: "Vous pouvez m’écrire en français, en allemand ou en anglais.",
      highlights: [
        {
          icon: "zap",
          title: "Réponse rapide",
          text: "Je réponds sous 24 à 48h.",
        },
        {
          icon: "message",
          title: "Échange personnalisé",
          text: "Un premier échange pour bien cerner vos besoins.",
        },
        {
          icon: "heart",
          title: "Ouverte aux opportunités",
          text: "Freelance, poste ou projet long terme : toutes les pistes m'intéressent.",
        },
      ],
      note: "Parlons de vos idées, de vos projets, et de la meilleure façon de les concrétiser !",
    },
  },
  contactForm: {
    label: "Formulaire de contact",
    name: "Votre nom",
    nameError: "Indiquez votre nom pour que je sache à qui je réponds.",
    email: "Votre email",
    emailPlaceholder: "nom@domaine.com",
    emailError: "Saisissez une adresse complète, par exemple nom@domaine.com.",
    typeLegend: "Votre demande concerne",
    typeHints: {
      job: "CDI, CDD ou alternance",
      project: "Projet en freelance",
      other: "Question, collaboration",
    },
    type: "Votre demande",
    types: {
      job: "Une offre d'emploi",
      project: "Une mission freelance",
      other: "Autre chose",
    },
    message: "Votre message",
    messageHelp:
      "Le contexte, ce que vous attendez, et une échéance si vous en avez une.",
    messageError: "Écrivez au moins 20 caractères pour décrire votre besoin.",
    privacy:
      "Vos informations servent uniquement à vous répondre. Elles ne sont ni partagées ni réutilisées.",
    submit: "Envoyer le message",
    sending: "Envoi en cours…",
    successTitle: "Message envoyé",
    successText:
      "Merci {name}. Je vous réponds à l’adresse {email} dès que possible.",
    again: "Envoyer un autre message",
    failure:
      "Le message n'est pas parti. Réessayez, ou écrivez directement à raissabohite@gmail.com.",
    verificationError:
      "La vérification anti-robot a échoué. Rechargez la page et réessayez.",
  },
  projectsPage: {
    eyebrow: "Projets",
    title: "Des projets conçus avec soin",
    intro:
      "Produits personnels et missions client, du design au code. Ouvrez un projet pour découvrir mon rôle et mes choix.",
    filterLabel: "Filtrer par type de projet",
    filterAll: "Tous",
    resultsCount: "{count} projets affichés",
    caseStudySoon: "Étude de cas en préparation",
    seoTitle: "Projets · Raissa Bohite",
    seoDescription:
      "Du tuteur IA à l’e-commerce, des projets conçus et développés avec soin.",
  },
  projectPage: {
    breadcrumb: "Fil d'Ariane",
    factsLabel: "Fiche du projet",
    role: "Rôle",
    team: "Équipe",
    period: "Période",
    status: "Statut",
    stack: "Technologies",
    kind: "Type de projet",
    visit: "Voir le projet en ligne",
    previewLabel: "Aperçu principal",
    galleryLabel: "Autres captures",
    enlarge: "Agrandir la capture : {caption}",
    socialImageAlt: "{project} ({kind}), un projet de Raissa Bohite présenté sur plusieurs écrans",
    closePreview: "Fermer l'aperçu",
    tourLabel: "Visite du site, page par page",
    tourPagesLabel: "Pages du site",
    pauseTour: "Mettre la visite en pause",
    playTour: "Reprendre la visite",
    tourHint: "Cliquez dans le menu du site pour l'explorer vous-même, ou laissez la visite défiler.",
    caseStudyPending:
      "L’étude de cas détaillée de ce projet est en préparation.",
    next: "Projet suivant",
    tocTitle: "Sommaire",
    tocLabel: "Sommaire de l'étude de cas",
    sections: {
      context: "Contexte et problème",
      role: "Mon rôle",
      approach: "Démarche",
      technical: "Choix techniques",
      results: "Résultats",
      learnings: "Ce que j'ai appris",
    },
  },
  aboutPage: {
    seoTitle: "À propos · Raissa Bohite",
    seoDescription:
      "De la linguistique au code : mon parcours, mes langues de travail et la direction que je prends.",
    eyebrow: "À propos",
    title: "De la linguistique au code",
    intro:
      "Je suis Raissa Bohite, développeuse front-end orientée full-stack. Avant d'écrire du code, j'ai appris à décortiquer une langue étrangère. C'est la même méthode que j'applique aujourd'hui à chaque interface.",
    contactCta: "Me contacter",
    location: "Abidjan, Côte d'Ivoire",
    story: {
      eyebrow: "Mon histoire",
      title: "Un parcours atypique, assumé",
      paragraphs: [
        "J'ai commencé par une licence d'allemand à l'Université Alassane Ouattara de Bouaké. Étudier une langue, c'est apprendre à comprendre une structure avant de produire quoi que ce soit.",
        "Je me suis ensuite formée au développement full-stack chez DigiFemmes, par projets concrets, puis à la cybersécurité chez WeCode. Aujourd'hui, je développe le front-end de LEBEDOO, le produit fintech de Freewan, et je construis mes propres produits.",
        "Ce chemin m'a donné une habitude que je garde : comprendre le besoin, le contexte et les utilisateurs avant de construire.",
      ],
    },
    timeline: {
      eyebrow: "Parcours",
      title: "Les étapes clés",
      codeLabel: "Mon parcours résumé en code",
      codeCaption: "Chaque étape s'allume au fil de la frise.",
      steps: [
        {
          period: "2020 – 2023",
          title: "Licence de langue et littérature allemandes",
          place: "Université Alassane Ouattara de Bouaké",
          code: "allemand",
        },
        {
          period: "Oct. 2023 – 2025",
          title: "Formation au développement full-stack",
          place: "DigiFemmes, un apprentissage par projets",
          code: "full-stack",
        },
        {
          period: "2025",
          title: "Analyste junior en cybersécurité",
          place: "WeCode, avec une certification Cisco en cybersécurité",
          code: "cybersécurité",
        },
        {
          period: "Aujourd'hui",
          title: "Développeuse front-end chez Freewan",
          place:
            "Sur LEBEDOO, produit fintech de Freewan, et créatrice de Fassbar",
          code: "front-end",
        },
      ],
    },
    skills: {
      eyebrow: "Compétences",
      title: "Mes outils au quotidien",
      groups: [
        {
          title: "Langages",
          items: [
            { logo: "html5", name: "HTML" },
            { logo: "css3", name: "CSS" },
            { logo: "javascript", name: "JavaScript" },
            { logo: "typescript", name: "TypeScript" },
            { logo: "go", name: "Go" },
          ],
        },
        {
          title: "Frameworks",
          items: [
            { logo: "react", name: "React" },
            { logo: "nextdotjs", name: "Next.js" },
            { logo: "astro", name: "Astro" },
            { logo: "svelte", name: "SvelteKit" },
            { logo: "tailwindcss", name: "Tailwind CSS" },
          ],
        },
        {
          title: "Données et services",
          items: [
            { logo: "drizzle", name: "Drizzle ORM" },
            { logo: "cloudflare", name: "Cloudflare" },
            { logo: "stripe", name: "Stripe" },
            { logo: "anthropic", name: "Claude API" },
          ],
        },
        {
          title: "Outils",
          items: [
            { logo: "git", name: "Git" },
            { logo: "github", name: "GitHub" },
            { logo: "figma", name: "Figma" },
            { logo: "vitest", name: "Vitest" },
          ],
        },
      ],
    },
    awards: {
      eyebrow: "Distinctions",
      title: "Trois premiers prix en hackathon",
      enlarge: "Agrandir la photo : {title}",
      items: [
        {
          rank: "first",
          badge: "1er prix",
          title: "DiplomaChain",
          text: "Authentification de diplômes par blockchain",
          event: "Hackathon WeCode, 2025",
          photo: "diplomachain",
          photoAlt: "L'équipe DiplomaChain sur scène lors de la remise des prix du hackathon WeCode",
        },
        {
          rank: "first",
          badge: "1er prix",
          title: "Scoring de solvabilité par IA",
          text: "Évaluer le risque de crédit avec des données alternatives",
          event: "Fémininement Digital, DigiFemmes, 2025",
          photo: "scoring",
          photoAlt: "L'équipe lauréate tient le chèque du 1er prix de Fémininement Digital, DigiFemmes",
        },
        {
          rank: "prize",
          badge: "4e prix",
          title: "AkwaBuy",
          text: "Application e-commerce pour les vendeuses de produits locaux",
          event: "Hackathon DigiFemmes, Fémininement Digital, mars 2024",
          photo: "akwabuy",
          photoAlt: "L'équipe AkwaBuy tient le chèque du 4e prix du hackathon, aux côtés des organisateurs",
        },
        {
          rank: "first",
          badge: "1er prix",
          title: "Forum d'échange académique",
          text: "Interface et intégration back-end en Go",
          event: "Hackathon DigiFemmes, 2024",
          photo: "forum",
          photoAlt: "Trois lauréates du hackathon DigiFemmes montrent leur médaille de meilleure équipe",
        },
      ],
    },
    languages: {
      eyebrow: "Langues",
      title: "Mes langues",
      items: [
        { code: "fr", name: "Français", level: "Langue maternelle" },
        {
          code: "de",
          name: "Allemand",
          level: "Intermédiaire · licence d'études allemandes",
        },
        {
          code: "en",
          name: "Anglais",
          level: "Notions · lecture de documentation technique",
        },
      ],
    },
    beyond: {
      eyebrow: "Au-delà du code",
      title: "Ce qui nourrit mon travail",
      items: [
        {
          icon: "design",
          title: "Le graphisme",
          text: "Mon travail de graphiste affine mon regard sur la hiérarchie, la couleur et la typographie.",
        },
        {
          icon: "motion",
          title: "Le vibe motion design",
          text: "Des vidéos de présentation que je génère avec des outils d'IA.",
        },
        {
          icon: "languages",
          title: "Les langues",
          text: "Elles m'ont appris la rigueur, et elles m'ont inspiré Fassbar.",
        },
      ],
    },
    roadmap: {
      eyebrow: "Et ensuite",
      title: "Là où je veux aller",
      intro:
        "Le front-end est ma base, et je construis déjà le back-end de mes propres produits. J'élargis progressivement vers l'infrastructure, la sécurité et l'IA responsable.",
      steps: [
        {
          stage: "Aujourd'hui",
          title: "Front-end, orientée full-stack",
          text: "Interfaces et tableaux de bord en production, back-end sur mes propres produits.",
        },
        {
          stage: "Prochaine étape",
          title: "Cloud et DevSecOps",
          text: "Déployer et sécuriser des applications de bout en bout.",
        },
        {
          stage: "Ensuite",
          title: "IA et cybersécurité",
          text: "Comprendre les modèles de langage et leurs risques.",
        },
        {
          stage: "Objectif",
          title: "Gouvernance de l'IA",
          text: "Aider les organisations à utiliser l'IA de façon sûre et conforme.",
        },
      ],
    },
    contactBand: {
      eyebrow: "Contact",
      title: "Travaillons ensemble",
      cta: "Écrire un message",
    },
  },
  contactPage: {
    seoTitle: "Contact · Raissa Bohite",
    seoDescription:
      "Un poste, une mission ou une question ? Écrivez-moi en français, en allemand ou en anglais.",
    eyebrow: "Contact",
    title: "Un poste, une mission, une question ?",
    intro:
      "Décrivez votre besoin en quelques lignes, en français, en allemand ou en anglais.",
    directEmail: "Email direct",
    copy: "Copier l'email",
    copied: "L'adresse est dans votre presse-papiers.",
    copyFailed:
      "La copie n'a pas fonctionné : sélectionnez l'adresse à la main.",
    elsewhere: "Ailleurs",
    whereWhen: "Où et quand",
    location: "Abidjan, Côte d'Ivoire",
    timezone: "Heure de Greenwich (GMT), ouverte au travail à distance.",
  },
  legalPage: {
    tocLabel: "Sommaire des mentions légales",
  },
  footer: {
    copyright: "© 2026 Raissa Bohite, Abidjan",
    secondaryLabel: "Liens secondaires",
    cv: "CV",
    legal: "Mentions légales",
  },
} as const;

export type Dictionary = Widen<typeof dictionary>;

export const fr: Dictionary = dictionary;
