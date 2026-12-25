import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    homeTitle: "Raissa Bohite · Front-end developer, full-stack leaning",
    homeDescription:
      "Clear, accessible and secure interfaces and dashboards. Explore my projects: Fassbar, Yofeii Délices, Ateliya, Moomen Pro.",
    portraitAlt: "Portrait of Raissa Bohite",
    socialImageAlt:
      "RB logo of Raissa Bohite and her motto: understand before you build",
  },
  nav: {
    label: "Main navigation",
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    cta: "Let's talk",
    language: "Change language",
    currentLanguage: "current language: {language}",
    themeDark: "Switch to dark mode",
    themeLight: "Switch to light mode",
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  common: {
    cv: "Download my CV",
    caseStudy: "Read the case study",
    allProjects: "See all projects",
    viewProject: "View the project",
    newTab: "(opens in a new tab)",
  },
  loader: {
    label: "Loading the portfolio",
    progress: "Loading progress",
    kicker: "Portfolio",
    tagline: "Front-end developer, full-stack leaning",
  },
  notFound: {
    seoTitle: "Page not found · Raissa Bohite",
    seoDescription: "This page does not exist or has moved.",
    title: "This page cannot be found",
    text: "The link may be outdated, or the address may contain a typo.",
    cta: "Back to the home page",
  },
  home: {
    availability: "Available for a job or a project",
    titleWords: ["Understand", "before", "you", "build."],
    intro:
      "From front end to back end, I turn needs into concrete solutions.",
    ctaProjects: "See my projects",
    heroBadges: ["Front-end developer", "Dashboards", "Web security"],
    // Récit en 3D de l'accueil : un chapitre par étape du défilement
    voyage: {
      pause: "Pause the animation",
      navigation: "The islands of my journey",
      skip: "Skip the story",
      stops: { bouake: "Bouaké", digifemmes: "DigiFemmes", wecode: "WeCode", freewan: "Freewan", horizon: "Horizon" },
      // Mot formé par les blocs de la dernière île : lettres majuscules sans accent, sauf Ä, Ö et Ü
      greeting: "HELLO",
      awardsLink: "See the awards",
      projectsLink: "See all projects",
      aboutLink: "Read my story",
      contactLink: "Contact me",
      // Les chapitres Distinctions et Horizon reprennent les textes de la page À propos
      chapters: {
        language: {
          eyebrow: "Bouaké, 2020 – 2023",
          title: "First, a language",
          text: "I started with a bachelor's degree in German at Alassane Ouattara University in Bouaké. The island's first word is “verstehen”: to understand.",
        },
        method: {
          eyebrow: "The method",
          title: "Understanding the structure",
          text: "Studying a language means learning to understand a structure before producing anything.",
        },
        code: {
          eyebrow: "DigiFemmes, 2023 – 2025",
          title: "Then, code",
          text: "I then trained in full-stack development at DigiFemmes through hands-on projects.",
        },
        security: {
          eyebrow: "WeCode, 2025",
          title: "Protecting what I build",
          text: "After full-stack, I trained in cybersecurity at WeCode and earned a Cisco certification.",
        },
        products: {
          eyebrow: "Freewan and Fassbar, today",
          title: "From words to interfaces",
          text: "I build the front end of LEBEDOO, Freewan's fintech product, and my own products, such as Fassbar.",
        },
      },
    },
    stack: {
      label: "Technologies I use",
      previous: "Scroll the technologies to the left",
      next: "Scroll the technologies to the right",
    },
    projects: {
      eyebrow: "Projects",
      title: "My projects",
      intro:
        "Modern, useful and tailor-made web solutions. Here is a selection of projects I've worked on.",
      closingLead: "From ideas to interfaces",
      closingText: ": I design, build and refine modern web solutions.",
      featuredNote: "A smooth experience on every screen",
    },
    domains: {
      eyebrow: "What I do",
      title: "Three areas, the same care",
      items: [
        {
          icon: "dashboard",
          title: "Interfaces and dashboards",
          text: "Readable screens that make data useful, from showcase sites to back offices.",
          skills: ["React", "Next.js", "Astro", "SvelteKit", "Tailwind CSS"],
        },
        {
          icon: "security",
          title: "Web security",
          text: "OWASP best practices built in from the start, not bolted on at the end.",
          skills: ["OWASP", "CSP", "Zod validation", "Cisco certification"],
        },
        {
          icon: "ai",
          title: "AI and agentic development",
          text: "I integrate AI APIs into my products and develop with coding agents. I know where they help, where they fail, and I always review their output.",
          skills: ["Claude API", "Coding agents"],
        },
      ],
      proofLabel: "Put into practice in",
      proofCertification: "Cisco certification",
      proofContactForm: "This site's contact form",
      closing: {
        title: "A complete approach, for solutions built to last.",
        text: "These three areas work together to build applications that are robust, accessible and able to evolve, shaped around the real needs of users and businesses.",
      },
    },
    method: {
      eyebrow: "My approach",
      title: "Every project follows the same order",
      listLabel: "The four steps of my approach, in order",
      step: "Step {n} of 4",
      deliverableLabel: "Deliverable",
      steps: [
        {
          code: "comprendre()",
          text: "The need, the users and the constraints, before the first line of code.",
          deliverable: "Requirements document",
        },
        {
          code: "concevoir()",
          text: "User flows and screens, approved before development.",
          deliverable: "Approved mockups",
        },
        {
          code: "construire()",
          text: "Typed, tested and well-structured code that is easy to evolve.",
          deliverable: "Typed, tested code",
        },
        {
          code: "vérifier()",
          text: "Accessibility, performance and security checked before launch.",
          deliverable: "Audit report",
        },
      ],
      closing: {
        title: "An iterative approach, for the best result.",
        text: "Every project is a new chance to learn, adjust and build solutions that make sense.",
      },
    },
    about: {
      eyebrow: "Background",
      title: "From linguistics to code",
      text: "Studying German taught me to break a language down before speaking it. I apply the same method to every interface.",
      link: "Read my story",
      timeline: [
        {
          period: "2020 – 2023",
          text: "Bachelor's degree in German, Alassane Ouattara University, Bouaké",
          current: false,
        },
        {
          period: "2023 – 2025",
          text: "Full-stack training at DigiFemmes, cybersecurity at WeCode",
          current: false,
        },
        {
          period: "Today",
          text: "Front-end developer at Freewan, creator of Fassbar",
          current: true,
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your project",
      text: "You can write to me in French, German or English.",
      highlights: [
        {
          icon: "zap",
          title: "Fast reply",
          text: "I reply within 24 to 48 hours.",
        },
        {
          icon: "message",
          title: "A personal exchange",
          text: "A first conversation to really understand your needs.",
        },
        {
          icon: "heart",
          title: "Open to opportunities",
          text: "Freelance, a role or a long-term project: I'm open to it all.",
        },
      ],
      note: "Let's talk about your ideas, your projects, and the best way to bring them to life!",
    },
  },
  contactForm: {
    label: "Contact form",
    name: "Your name",
    nameError: "Enter your name so I know who I'm replying to.",
    email: "Your email",
    emailPlaceholder: "name@domain.com",
    emailError: "Enter a full address, for example name@domain.com.",
    typeLegend: "Your request is about",
    typeHints: {
      job: "Permanent, fixed-term or apprenticeship",
      project: "Freelance work",
      other: "Question, collaboration",
    },
    type: "Your request",
    types: {
      job: "A job offer",
      project: "A freelance project",
      other: "Something else",
    },
    message: "Your message",
    messageHelp:
      "The context, what you expect, and a deadline if you have one.",
    messageError: "Write at least 20 characters to describe what you need.",
    privacy:
      "Your details are used only to reply to you. They are never shared or reused.",
    submit: "Send message",
    sending: "Sending…",
    successTitle: "Message sent",
    successText:
      "Thank you, {name}. I'll reply to {email} as soon as possible.",
    again: "Send another message",
    failure:
      "The message wasn't sent. Try again, or email raissabohite@gmail.com directly.",
    verificationError:
      "The anti-bot check failed. Reload the page and try again.",
  },
  projectsPage: {
    eyebrow: "Projects",
    title: "Projects built with care",
    intro:
      "Personal products and client work, from design to code. Open a project to see my role and my choices.",
    filterLabel: "Filter by project type",
    filterAll: "All",
    resultsCount: "{count} projects shown",
    caseStudySoon: "Case study in progress",
    seoTitle: "Projects · Raissa Bohite",
    seoDescription:
      "From an AI tutor to e-commerce, projects designed and built with care.",
  },
  projectPage: {
    breadcrumb: "Breadcrumb",
    factsLabel: "Project facts",
    role: "Role",
    team: "Team",
    period: "Period",
    status: "Status",
    stack: "Technologies",
    kind: "Project type",
    visit: "Visit the live project",
    previewLabel: "Main preview",
    galleryLabel: "More screenshots",
    enlarge: "Enlarge screenshot: {caption}",
    socialImageAlt: "{project} ({kind}), a project by Raissa Bohite shown on several screens",
    closePreview: "Close preview",
    tourLabel: "Website tour, page by page",
    tourPagesLabel: "Website pages",
    pauseTour: "Pause the tour",
    playTour: "Resume the tour",
    tourHint: "Click the website menu to explore it yourself, or let the tour play.",
    caseStudyPending: "The full case study for this project is in progress.",
    next: "Next project",
    tocTitle: "Contents",
    tocLabel: "Case study contents",
    sections: {
      context: "Context and problem",
      role: "My role",
      approach: "Approach",
      technical: "Technical choices",
      results: "Results",
      learnings: "What I learned",
    },
  },
  aboutPage: {
    seoTitle: "About · Raissa Bohite",
    seoDescription:
      "From linguistics to code: my path, my working languages and where I'm heading.",
    eyebrow: "About",
    title: "From linguistics to code",
    intro:
      "I'm Raissa Bohite, a full-stack-leaning front-end developer in Abidjan. Before writing code, I learned to break down a foreign language. I apply the same method to every interface today.",
    contactCta: "Get in touch",
    location: "Abidjan, Côte d'Ivoire",
    story: {
      eyebrow: "My story",
      title: "An unconventional path, by choice",
      paragraphs: [
        "I started with a bachelor's degree in German at Alassane Ouattara University in Bouaké. Studying a language means learning to understand a structure before producing anything.",
        "I then trained in full-stack development at DigiFemmes through hands-on projects, and in cybersecurity at WeCode. Today I build the front end of LEBEDOO, Freewan's fintech product, and my own products, such as Fassbar.",
        "This path gave me a habit I keep: understanding the need, the context and the users before building.",
      ],
    },
    timeline: {
      eyebrow: "Background",
      title: "Key milestones",
      codeLabel: "My path summarised in code",
      codeCaption: "Each step lights up as you scroll through the timeline.",
      steps: [
        {
          period: "2020 – 2023",
          title: "Bachelor's degree in German language and literature",
          place: "Alassane Ouattara University, Bouaké",
          code: "allemand",
        },
        {
          period: "Oct. 2023 – 2025",
          title: "Full-stack development training",
          place: "DigiFemmes, project-based learning",
          code: "full-stack",
        },
        {
          period: "2025",
          title: "Junior cybersecurity analyst",
          place: "WeCode, with a Cisco cybersecurity certification",
          code: "cybersécurité",
        },
        {
          period: "Today",
          title: "Front-end developer at Freewan",
          place:
            "On LEBEDOO, Freewan's fintech product, and creator of Fassbar",
          code: "front-end",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "My everyday tools",
      groups: [
        {
          title: "Languages",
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
          title: "Data and services",
          items: [
            { logo: "drizzle", name: "Drizzle ORM" },
            { logo: "cloudflare", name: "Cloudflare" },
            { logo: "stripe", name: "Stripe" },
            { logo: "anthropic", name: "Claude API" },
          ],
        },
        {
          title: "Tools",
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
      eyebrow: "Awards",
      title: "Three hackathon first prizes",
      enlarge: "Enlarge the photo: {title}",
      items: [
        {
          rank: "first",
          badge: "1st prize",
          title: "DiplomaChain",
          text: "Blockchain-based diploma authentication",
          event: "WeCode Hackathon, 2025",
          photo: "diplomachain",
          photoAlt: "The DiplomaChain team on stage at the WeCode hackathon award ceremony",
        },
        {
          rank: "first",
          badge: "1st prize",
          title: "AI credit scoring",
          text: "Assessing credit risk with alternative data",
          event: "Fémininement Digital, DigiFemmes, 2025",
          photo: "scoring",
          photoAlt: "The winning team holds the first-prize cheque at Fémininement Digital, DigiFemmes",
        },
        {
          rank: "prize",
          badge: "4th prize",
          title: "AkwaBuy",
          text: "E-commerce app for women selling local products",
          event: "DigiFemmes hackathon, Fémininement Digital, March 2024",
          photo: "akwabuy",
          photoAlt: "The AkwaBuy team holds the hackathon's 4th prize cheque, next to the organisers",
        },
        {
          rank: "first",
          badge: "1st prize",
          title: "Academic exchange forum",
          text: "Interface and back-end integration in Go",
          event: "DigiFemmes Hackathon, 2024",
          photo: "forum",
          photoAlt: "Three DigiFemmes hackathon winners show their best team medals",
        },
      ],
    },
    languages: {
      eyebrow: "Languages",
      title: "My languages",
      items: [
        { code: "fr", name: "French", level: "Native" },
        {
          code: "de",
          name: "German",
          level: "Intermediate · bachelor's degree in German studies",
        },
        {
          code: "en",
          name: "English",
          level: "Basic · reading technical documentation",
        },
      ],
    },
    beyond: {
      eyebrow: "Beyond code",
      title: "What feeds my work",
      items: [
        {
          icon: "design",
          title: "Graphic design",
          text: "My graphic design work sharpens my eye for hierarchy, colour and typography.",
        },
        {
          icon: "motion",
          title: "Vibe motion design",
          text: "Promo videos I generate with AI tools, as for Moomen Pro.",
        },
        {
          icon: "languages",
          title: "Languages",
          text: "They taught me rigour, and they inspired Fassbar.",
        },
      ],
    },
    roadmap: {
      eyebrow: "What's next",
      title: "Where I'm heading",
      intro:
        "Front-end is my foundation, and I already build the back end of my own products. I'm gradually expanding into infrastructure, security and responsible AI.",
      steps: [
        {
          stage: "Today",
          title: "Front-end, full-stack leaning",
          text: "Interfaces and dashboards in production, back end on my own products.",
        },
        {
          stage: "Next step",
          title: "Cloud and DevSecOps",
          text: "Deploying and securing applications end to end.",
        },
        {
          stage: "Then",
          title: "AI and cybersecurity",
          text: "Understanding language models and their risks.",
        },
        {
          stage: "Goal",
          title: "AI governance",
          text: "Helping organisations use AI safely and compliantly.",
        },
      ],
    },
    contactBand: {
      eyebrow: "Contact",
      title: "Let's work together",
      cta: "Write a message",
    },
  },
  contactPage: {
    seoTitle: "Contact · Raissa Bohite",
    seoDescription:
      "A job, a project or a question? Write to me in French, German or English.",
    eyebrow: "Contact",
    title: "A job, a project, a question?",
    intro:
      "Describe what you need in a few lines, in French, German or English.",
    directEmail: "Direct email",
    copy: "Copy email",
    copied: "The address is in your clipboard.",
    copyFailed: "Copying didn't work: please select the address manually.",
    elsewhere: "Elsewhere",
    whereWhen: "Where and when",
    location: "Abidjan, Côte d'Ivoire",
    timezone: "Greenwich Mean Time (GMT), open to remote work.",
  },
  legalPage: {
    tocLabel: "Legal notice contents",
  },
  footer: {
    copyright: "© 2026 Raissa Bohite, Abidjan",
    secondaryLabel: "Secondary links",
    cv: "CV",
    legal: "Legal notice",
  },
};
