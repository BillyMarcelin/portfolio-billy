// Exporte le type minimal d’un lien de navigation.
export type NavItem = {
  label: string;
  id: string;
};

// Exporte le type minimal d’une compétence affichée.
export type Skill = {
  name: string;
  level: number;
};

// Exporte le type d’une capture de projet.
export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

// Exporte le type minimal d’un projet affiché et détaillable.
export type Project = {
  id: string;
  slug: string;
  href: string;
  num: string;
  title: string;
  type: string;
  desc: string;
  pitch: string;
  period: string;
  context: string;
  achievements: string[];
  tags: string[];
  screenshots: ProjectScreenshot[];
  isFeaturedOnHome?: boolean;
};

// Exporte le type minimal d’une expérience affichée et détaillable.
export type Experience = {
  id: string;
  slug: string;
  href: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  context: string;
  points: string[];
};

// Exporte le type minimal d’un service affiché.
export type Service = {
  icon: string;
  title: string;
  desc: string;
  items: string[];
};

// Exporte le type minimal d’une entrée de formation.
export type EducationEntry = {
  year: string;
  degree: string;
  school: string;
};

// Exporte le type minimal d’une langue affichée.
export type LanguageEntry = {
  lang: string;
  level: string;
};

// Exporte le type tuple minimal d’une statistique hero.
export type HeroStat = readonly [string, string];

// Exporte les locales de portfolio prises en charge.
export const PORTFOLIO_LOCALES = ["fr", "en"] as const;

// Exporte le type des locales prises en charge.
export type PortfolioLocale = (typeof PORTFOLIO_LOCALES)[number];

type LocalizedText = Readonly<Record<PortfolioLocale, string>>;
type LocalizedTextList = Readonly<Record<PortfolioLocale, readonly string[]>>;

type LocalizedNavItem = { label: LocalizedText; id: string };
type LocalizedHeroStat = { value: string; label: LocalizedText };
type LocalizedSkill = { name: LocalizedText; level: number };
type LocalizedProjectScreenshot = { src: string; alt: LocalizedText; caption: LocalizedText };
type LocalizedProject = {
  id: string;
  slug: string;
  href: string;
  num: string;
  title: LocalizedText;
  type: LocalizedText;
  desc: LocalizedText;
  pitch: LocalizedText;
  period: LocalizedText;
  context: LocalizedText;
  achievements: LocalizedTextList;
  tags: LocalizedTextList;
  screenshots: LocalizedProjectScreenshot[];
  isFeaturedOnHome?: boolean;
};
type LocalizedExperience = {
  id: string;
  slug: string;
  href: string;
  company: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  points: LocalizedTextList;
};
type LocalizedService = { icon: string; title: LocalizedText; desc: LocalizedText; items: LocalizedTextList };
type LocalizedEducationEntry = { year: string; degree: LocalizedText; school: LocalizedText };
type LocalizedLanguageEntry = { lang: LocalizedText; level: LocalizedText };

export type HomePageCopy = {
  heroEyebrow: string;
  heroIdentity: string;
  heroPromise: string;
  heroRole: string;
  heroSupportText: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutSectionLabel: string;
  aboutTitleLine1: string;
  aboutTitleLine2: string;
  experienceSectionLabel: string;
  experienceTitleLine1: string;
  experienceTitleLine2: string;
  projectsSectionLabel: string;
  projectsTitleLine1: string;
  projectsTitleLine2: string;
  skillsSectionLabel: string;
  skillsTitleLine1: string;
  skillsTitleLine2: string;
  servicesSectionLabel: string;
  servicesTitleLine1: string;
  servicesTitleLine2: string;
  educationLabel: string;
  languagesLabel: string;
  toolsLabel: string;
  contactTitleLine1: string;
  contactTitleLine2: string;
  contactIntro: string;
  contactNamePlaceholder: string;
  contactEmailPlaceholder: string;
  contactMessagePlaceholder: string;
  contactSubmitLabel: string;
  footerRights: string;
};

export type ProjectsPageCopy = {
  backToHomeLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cardCtaLabel: string;
  emptyStateTitle: string;
  emptyStateDescription: string;
};

export type ProjectDetailPageCopy = {
  backToHomeLabel: string;
  backToProjectsLabel: string;
  projectNumberLabel: string;
  projectTypeLabel: string;
  projectPeriodLabel: string;
  projectContextLabel: string;
  projectAchievementsLabel: string;
  projectTechnologiesLabel: string;
  projectGalleryLabel: string;
  projectCoverLabel: string;
  projectScreenshotsLabel: string;
  notFoundTitle: string;
  notFoundDescription: string;
};

export type PortfolioCopy = {
  home: HomePageCopy;
  projectsPage: ProjectsPageCopy;
  projectDetailPage: ProjectDetailPageCopy;
};

function createLocalizedText(fr: string, en: string): LocalizedText {
  return { fr, en };
}

function createLocalizedTextList(fr: readonly string[], en: readonly string[]): LocalizedTextList {
  return { fr, en };
}

const LOCALIZED_NAV_ITEMS: LocalizedNavItem[] = [
  { label: createLocalizedText("À propos", "About"), id: "apropos" },
  { label: createLocalizedText("Expérience", "Experience"), id: "experience" },
  { label: createLocalizedText("Projets", "Projects"), id: "projets" },
  { label: createLocalizedText("Compétences", "Skills"), id: "competences" },
  { label: createLocalizedText("Services", "Services"), id: "services" },
  { label: createLocalizedText("Contact", "Contact"), id: "contact" },
];

const LOCALIZED_HERO_DESCRIPTION = createLocalizedText("Développeur front-end avec plus de 16 ans d'expérience — interfaces cohérentes, accessibles et mémorables grâce à ma double compétence développement & design.", "Front-end developer with more than 16 years of experience — coherent, accessible, and memorable interfaces shaped by my dual expertise in development and design.");

const LOCALIZED_HERO_STATS: LocalizedHeroStat[] = [
  { value: "16+", label: createLocalizedText("Ans d'expérience", "Years of experience") },
  { value: "11+", label: createLocalizedText("Sites réalisés", "Websites delivered") },
  { value: "17+", label: createLocalizedText("Employés formés", "Employees trained") },
];

const LOCALIZED_ABOUT_PARAGRAPHS = createLocalizedTextList(["Je suis Billy Marcelin, développeur front-end et graphiste UI/UX basé à Montréal. Fort d'une double expertise en programmation et en design, je crée des expériences numériques qui allient rigueur technique et sensibilité esthétique.", "Diplômé en Techniques de l'informatique (DEC) du Collège de Rosemont, je maîtrise React, JavaScript, HTML/CSS et de nombreux autres langages.", "Au fil de ma carrière, j'ai travaillé en agence et en consultation — mettant la technologie au service de projets qui ont du sens."], ["I am Billy Marcelin, a front-end developer and UI/UX designer based in Montreal. With a dual background in programming and design, I build digital experiences that combine technical rigor with aesthetic sensitivity.", "Graduated in Computer Technology (DCS) from Collège de Rosemont, I work confidently with React, JavaScript, HTML/CSS, and many other languages.", "Throughout my career, I have worked in agencies and consulting — putting technology at the service of meaningful projects."]);

const LOCALIZED_SKILLS: LocalizedSkill[] = [
  { name: createLocalizedText("React.js / JavaScript", "React.js / JavaScript"), level: 92 },
  { name: createLocalizedText("HTML / CSS", "HTML / CSS"), level: 95 },
  { name: createLocalizedText("Angular", "Angular"), level: 78 },
  { name: createLocalizedText("PHP / SQL", "PHP / SQL"), level: 72 },
  { name: createLocalizedText("Kotlin / Android", "Kotlin / Android"), level: 68 },
  { name: createLocalizedText("Flutter / Dart", "Flutter / Dart"), level: 65 },
  { name: createLocalizedText("Adobe Photoshop", "Adobe Photoshop"), level: 88 },
  { name: createLocalizedText("Adobe Illustrator", "Adobe Illustrator"), level: 84 },
  { name: createLocalizedText("UI/UX Design", "UI/UX Design"), level: 90 },
];

const LOCALIZED_TOOLS = createLocalizedTextList(["GitLab", "VS Code", "Android Studio", "Unity", "Eclipse", "IntelliJ IDEA", "Bootstrap", "MS Project", "Adobe InDesign", "Figma"], ["GitLab", "VS Code", "Android Studio", "Unity", "Eclipse", "IntelliJ IDEA", "Bootstrap", "MS Project", "Adobe InDesign", "Figma"]);

const LOCALIZED_PROJECTS: LocalizedProject[] = [
  {
    id: "project-alotoya",
    slug: "fondation-alotoya",
    href: "/projets/fondation-alotoya",
    num: "01",
    title: createLocalizedText("Fondation AloTOYA", "AloTOYA Foundation"),
    type: createLocalizedText("App mobile · Bénévolat 2024–2025", "Mobile app · Volunteer work 2024–2025"),
    desc: createLocalizedText("Application mobile d'aide et d'orientation : ressources, contacts, modules d'information. Module de suivi du cycle menstruel avec calendrier, journal et rappels.", "Mobile guidance and support application: resources, contacts, and information modules. Includes a menstrual cycle tracking module with calendar, journal, and reminders."),
    pitch: createLocalizedText("Application mobile d'utilité sociale pensée pour guider, informer et accompagner les utilisatrices.", "A socially useful mobile application designed to guide, inform, and support its users."),
    period: createLocalizedText("2024–2025", "2024–2025"),
    context: createLocalizedText("Projet bénévole orienté impact social, avec un travail centré sur l'expérience mobile, l'accès à l'information et la clarté fonctionnelle.", "Volunteer project focused on social impact, with work centered on mobile experience, access to information, and functional clarity."),
    achievements: createLocalizedTextList(["Conception UX d'une application orientée aide et orientation.", "Structuration de ressources, contacts et modules d'information.", "Ajout d'un module de suivi du cycle menstruel avec calendrier, journal et rappels.", "Travail d'interface et de cohérence fonctionnelle sur mobile."], ["Designed the UX of an application focused on support and guidance.", "Structured resources, contacts, and information modules.", "Added a menstrual cycle tracking module with calendar, journal, and reminders.", "Worked on interface quality and functional consistency on mobile."]),
    tags: createLocalizedTextList(["UI/UX", "Mobile", "Flutter", "Figma"], ["UI/UX", "Mobile", "Flutter", "Figma"]),
    screenshots: [
      {
        src: "/images/projects/fondation-alotoya/couverture-toya.webp",
        alt: createLocalizedText("Capture logo de la Fondation AloTOYA", "AloTOYA Foundation logo screenshot"),
        caption: createLocalizedText("Module Couverture AloTOYA", "AloTOYA cover module"),
      },
      {
        src: "/images/projects/fondation-alotoya/cycle-menstruel.webp",
        alt: createLocalizedText("Capture du module cycle menstruel de la Fondation AloTOYA", "Screenshot of the AloTOYA Foundation menstrual cycle module"),
        caption: createLocalizedText("Module Cycle Menstruel", "Menstrual cycle module"),
      },
      {
        src: "/images/projects/fondation-alotoya/support-psy.webp",
        alt: createLocalizedText("Capture du module support psychologique de la Fondation AloTOYA", "Screenshot of the psychological support module of the AloTOYA Foundation"),
        caption: createLocalizedText("Module Support Psychologique", "Psychological Support module"),
      },
    ],
  },
  {
    id: "project-louemonchar",
    slug: "louemonchar",
    href: "/projets/louemonchar",
    num: "02",
    title: createLocalizedText("LoueMonChar", "LoueMonChar"),
    type: createLocalizedText("Android (Kotlin) · 2025", "Android (Kotlin) · 2025"),
    desc: createLocalizedText("Application Android de location de véhicules. Authentification, catalogue avec réservation, gestion de compte. Architecture MVVM et intégration Retrofit.", "Android vehicle rental application. Authentication, catalog with booking flow, and account management. Built with MVVM architecture and Retrofit integration."),
    pitch: createLocalizedText("Application Android de location de véhicules avec parcours de réservation structuré et architecture MVVM.", "Android vehicle rental application with a structured booking flow and MVVM architecture."),
    period: createLocalizedText("2025", "2025"),
    context: createLocalizedText("Projet Android natif focalisé sur la réservation de véhicules, la lisibilité du catalogue et la stabilité technique.", "Native Android project focused on vehicle booking, catalog readability, and technical stability."),
    achievements: createLocalizedTextList(["Mise en place d'une authentification utilisateur.", "Conception d'un catalogue avec consultation et réservation.", "Gestion de compte et structuration du parcours utilisateur.", "Intégration d'une architecture MVVM et de Retrofit."], ["Implemented user authentication.", "Designed a catalog with browsing and booking capabilities.", "Built account management and a structured user flow.", "Integrated MVVM architecture and Retrofit."]),
    tags: createLocalizedTextList(["Kotlin", "Android", "MVVM", "Retrofit"], ["Kotlin", "Android", "MVVM", "Retrofit"]),
    screenshots: [
      {
        src: "/images/projects/louemonchar/cover.webp",
        alt: createLocalizedText("Capture du logo de l’application LoueMonChar", "Screenshot of the LoueMonChar logo"),
        caption: createLocalizedText("Logo", "Logo"),
      },
      {
        src: "/images/projects/louemonchar/marques.webp",
        alt: createLocalizedText("Capture du catalogue des logos des véhicules de l’application LoueMonChar", "Screenshot of the LoueMonChar vehicle catalog"),
        caption: createLocalizedText("Catalogue des logos des véhicules", "Vehicle catalog logos"),
      },
      {
        src: "/images/projects/louemonchar/cars.webp",
        alt: createLocalizedText("Capture du design de la page des véhicules de l’application LoueMonChar", "Screenshot of the vehicle page design in the LoueMonChar app"),
        caption: createLocalizedText("Véhicules", "Vehicle"),
      },
    ],
  },
  {
    id: "project-afpec",
    slug: "afpec",
    href: "/projets/afpec",
    num: "03",
    title: createLocalizedText("AFPEC", "AFPEC"),
    type: createLocalizedText("Identité visuelle & site web · Mandat client", "Visual identity & website · Client mandate"),
    desc: createLocalizedText("Refonte de logo, supports imprimés et site vitrine pour une institution de formation professionnelle.", "Logo redesign, printed materials and a showcase website for a professional training institution."),
    pitch: createLocalizedText("Unifier l’identité, les supports de communication et la présence web d’un établissement de formation.", "Unify the identity, communication materials and web presence of an educational institution."),
    period: createLocalizedText("Mandat client", "Client mandate"),
    context: createLocalizedText("Projet réalisé pour l’AFPEC, avec un fort besoin de cohérence entre l’image institutionnelle, les supports de communication et le site web.", "A project completed for the Academy for Executive Training and Development, with a strong need for consistency across institutional image, communication materials and website."),
    achievements: createLocalizedTextList(["Refonte du logo et consolidation d’une base visuelle plus cohérente.", "Conception de flyers, brochures et supports imprimés prêts pour l’institution.", "Conception, développement et mise en ligne d’un site vitrine responsive.", "Corrections, optimisation et livraison d’une base éditoriale réutilisable."], ["Logo redesign and consolidation of a more coherent visual foundation.", "Design of flyers, brochures and institution-ready printed materials.", "Design, development and launch of a responsive showcase website.", "Corrections, optimization and delivery of a reusable editorial base."]),
    tags: createLocalizedTextList(["React.js", "Illustrator", "Photoshop", "InDesign"], ["React.js", "Illustrator", "Photoshop", "InDesign"]),
    screenshots: [
      {
        src: "/images/projects/afpec/cover.webp",
        alt: createLocalizedText("Couverture du projet AFPEC", "AFPEC project cover"),
        caption: createLocalizedText("Couverture", "Cover"),
      },
      {
        src: "/images/projects/afpec/website.webp",
        alt: createLocalizedText("Capture du site web AFPEC", "AFPEC website screenshot"),
        caption: createLocalizedText("Site web", "Website"),
      },
      {
        src: "/images/projects/afpec/documents.webp",
        alt: createLocalizedText("Capture des documents AFPEC", "AFPEC document screenshot"),
        caption: createLocalizedText("Documents", "Documents"),
      },
      {
        src: "/images/projects/afpec/banner.webp",
        alt: createLocalizedText("Bannière du projet AFPEC", "AFPEC project banner"),
        caption: createLocalizedText("Bannière", "Banner"),
      },
    ],
  },
  {
    id: "project-anne-marie-desvarieux",
    slug: "maison-menagere-anne-marie-desvarieux",
    href: "/projets/maison-menagere-anne-marie-desvarieux",
    num: "04",
    title: createLocalizedText("Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux"),
    type: createLocalizedText("Identité visuelle & site web · Mandat client", "Visual identity & website · Client mandate"),
    desc: createLocalizedText("Refonte d’identité, supports de communication et site web pour une école de mode et d’arts culinaires.", "Identity redesign, communication materials and website for a fashion and culinary arts school."),
    pitch: createLocalizedText("Moderniser l’image d’un établissement historique tout en préservant ses racines éducatives.", "Modernize the image of a historic institution while preserving its educational roots."),
    period: createLocalizedText("Mandat client", "Client mandate"),
    context: createLocalizedText("Projet d’image de marque et de présence numérique pour une école privée reconnue à Port-au-Prince, avec un fort besoin de cohérence entre imprimés, signalétique et web.", "A branding and digital presence project for a well-known private school in Port-au-Prince, with a strong need for consistency across print, signage and web."),
    achievements: createLocalizedTextList(["Refonte du logo et rafraîchissement de l’univers visuel de l’institution.", "Conception de flyers, brochures, affiches et supports de communication.", "Conception et intégration d’un site vitrine en HTML, Bootstrap et JavaScript.", "Préparation de livrables imprimés et numériques cohérents."], ["Logo redesign and refresh of the institution visual universe.", "Design of flyers, brochures, posters and communication materials.", "Design and integration of a showcase website in HTML, Bootstrap and JavaScript.", "Preparation of coherent print and digital deliverables."]),
    tags: createLocalizedTextList(["HTML", "Bootstrap", "JavaScript", "Illustrator"], ["HTML", "Bootstrap", "JavaScript", "Illustrator"]),
    screenshots: [
      {
        src: "/images/projects/maison-menagere-anne-marie-desvarieux/cover.webp",
        alt: createLocalizedText("Couverture du projet Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux project cover"),
        caption: createLocalizedText("Couverture", "Cover"),
      },
      {
        src: "/images/projects/maison-menagere-anne-marie-desvarieux/website.webp",
        alt: createLocalizedText("Capture du site web Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux website screenshot"),
        caption: createLocalizedText("Site web", "Website"),
      },
      {
        src: "/images/projects/maison-menagere-anne-marie-desvarieux/documents.webp",
        alt: createLocalizedText("Capture des documents Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux document screenshot"),
        caption: createLocalizedText("Documents", "Documents"),
      },
      {
        src: "/images/projects/maison-menagere-anne-marie-desvarieux/flyer.webp",
        alt: createLocalizedText("Flyer Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux flyer"),
        caption: createLocalizedText("Flyer", "Flyer"),
      },
      {
        src: "/images/projects/maison-menagere-anne-marie-desvarieux/banner.webp",
        alt: createLocalizedText("Bannière Maison Ménagère Anne Marie Desvarieux", "Maison Ménagère Anne Marie Desvarieux banner"),
        caption: createLocalizedText("Bannière", "Banner"),
      },
    ],
  },
  {
    id: "project-bibliotheque-angular",
    slug: "bibliotheque-angular",
    href: "/projets/bibliotheque-angular",
    num: "05",
    title: createLocalizedText("Bibliothèque Angular", "Angular Library"),
    type: createLocalizedText("Application Web · 2023", "Web application · 2023"),
    desc: createLocalizedText("Application de gestion de bibliothèque avec composants, routing, formulaires et validations. Catalogue avec recherche/filtre avancé et gestion des prêts.", "Library management application with components, routing, forms, and validations. Includes a catalog with advanced search/filtering and loan management."),
    pitch: createLocalizedText("Application web de gestion de bibliothèque construite autour d'un catalogue exploitable et d'une logique de prêt claire.", "Library management web application built around an effective catalog and a clear loan workflow."),
    period: createLocalizedText("2023", "2023"),
    context: createLocalizedText("Projet web centré sur la structuration front-end, le routing et les interactions de formulaires.", "Web project centered on front-end structure, routing, and form interactions."),
    achievements: createLocalizedTextList(["Création d'une application Angular structurée par composants.", "Mise en place du routing et des formulaires avec validations.", "Ajout d'un catalogue avec recherche et filtres avancés.", "Gestion fonctionnelle des prêts et du suivi utilisateur."], ["Built an Angular application structured with components.", "Implemented routing and validated forms.", "Added a catalog with search and advanced filters.", "Implemented loan management and user tracking features."]),
    tags: createLocalizedTextList(["Angular", "TypeScript", "UX"], ["Angular", "TypeScript", "UX"]),
    screenshots: [
      {
        src: "/images/projects/bibliotheque-angular/ecran-01.jpg",
        alt: createLocalizedText("Capture de la vue catalogue du projet Bibliothèque Angular", "Screenshot of the Angular Library catalog view"),
        caption: createLocalizedText("Catalogue", "Catalog"),
      },
      {
        src: "/images/projects/bibliotheque-angular/ecran-02.jpg",
        alt: createLocalizedText("Capture de la recherche avancée du projet Bibliothèque Angular", "Screenshot of the Angular Library advanced search"),
        caption: createLocalizedText("Recherche avancée", "Advanced search"),
      },
      {
        src: "/images/projects/bibliotheque-angular/ecran-03.jpg",
        alt: createLocalizedText("Capture de la gestion des prêts du projet Bibliothèque Angular", "Screenshot of the Angular Library loan management"),
        caption: createLocalizedText("Gestion des prêts", "Loan management"),
      },
    ],
  },
  {
    id: "project-zombie-attack",
    slug: "zombie-attack",
    href: "/projets/zombie-attack",
    num: "06",
    title: createLocalizedText("Zombie Attack", "Zombie Attack"),
    type: createLocalizedText("Jeu Unity (C#) · 2023", "Unity game (C#) · 2023"),
    desc: createLocalizedText("Jeu développé sous Unity. Scripts C# pour déplacements, collisions, logique de jeu. Système de score et gestion des ennemis.", "Game developed in Unity. C# scripts for movement, collisions, and gameplay logic. Includes a scoring system and enemy management."),
    pitch: createLocalizedText("Prototype de jeu Unity avec logique de déplacement, collisions, ennemis et score.", "Unity game prototype with movement logic, collisions, enemies, and scoring."),
    period: createLocalizedText("2023", "2023"),
    context: createLocalizedText("Projet orienté game development, avec accent sur la logique interactive et la structuration des scripts.", "Game development project focused on interactive logic and script structure."),
    achievements: createLocalizedTextList(["Développement du gameplay sous Unity.", "Création de scripts C# pour déplacements et collisions.", "Ajout d'un système de score.", "Gestion de la logique des ennemis et du déroulement de partie."], ["Developed gameplay in Unity.", "Created C# scripts for movement and collisions.", "Added a scoring system.", "Handled enemy logic and game flow."]),
    tags: createLocalizedTextList(["Unity", "C#", "Game Dev"], ["Unity", "C#", "Game Dev"]),
    screenshots: [
      {
        src: "/images/projects/zombie-attack/ecran-01.jpg",
        alt: createLocalizedText("Capture du gameplay principal de Zombie Attack", "Screenshot of Zombie Attack main gameplay"),
        caption: createLocalizedText("Gameplay principal", "Main gameplay"),
      },
      {
        src: "/images/projects/zombie-attack/ecran-02.jpg",
        alt: createLocalizedText("Capture des ennemis du jeu Zombie Attack", "Screenshot of Zombie Attack enemies"),
        caption: createLocalizedText("Gestion des ennemis", "Enemy management"),
      },
      {
        src: "/images/projects/zombie-attack/ecran-03.jpg",
        alt: createLocalizedText("Capture du système de score de Zombie Attack", "Screenshot of the Zombie Attack scoring system"),
        caption: createLocalizedText("Système de score", "Scoring system"),
      },
    ],
  },
  {
    id: "project-maurice-sixto",
    slug: "fondation-maurice-sixto",
    href: "/projets/fondation-maurice-sixto",
    num: "07",
    title: createLocalizedText("Fondation Maurice Sixto", "Maurice Sixto Foundation"),
    type: createLocalizedText("Identité visuelle & site web · Mandat client", "Visual identity & website · Client mandate"),
    desc: createLocalizedText("Refonte d’identité, documents institutionnels et site web pour une fondation engagée en éducation, culture et droits humains.", "Identity redesign, institutional documents and website for a foundation engaged in education, culture and human rights."),
    pitch: createLocalizedText("Donner à la fondation une présence visuelle plus claire, plus cohérente et plus crédible.", "Give the foundation a clearer, more coherent and more credible visual presence."),
    period: createLocalizedText("Mandat client", "Client mandate"),
    context: createLocalizedText("Projet global de communication pour une institution sans but lucratif, combinant identité, supports imprimés, communication interne et site vitrine.", "A global communication project for a non-profit institution, combining identity, printed materials, internal communication and a showcase website."),
    achievements: createLocalizedTextList(["Création complète du logo et de ses variantes d’usage.", "Conception de cartes d’affaires, flyers, brochures et documents institutionnels.", "Production de supports de communication internes et externes.", "Conception et développement du site vitrine de la fondation."], ["Complete logo design and usage variants.", "Creation of business cards, flyers, brochures and institutional documents.", "Production of internal and external communication materials.", "Design and development of the foundation showcase website."]),
    tags: createLocalizedTextList(["HTML", "CSS", "Illustrator", "InDesign"], ["HTML", "CSS", "Illustrator", "InDesign"]),
    screenshots: [
      {
        src: "/images/projects/fondation-maurice-sixto/cover.webp",
        alt: createLocalizedText("Couverture du projet Fondation Maurice Sixto", "Maurice Sixto Foundation project cover"),
        caption: createLocalizedText("Couverture", "Cover"),
      },
      {
        src: "/images/projects/fondation-maurice-sixto/website.webp",
        alt: createLocalizedText("Capture du site web Fondation Maurice Sixto", "Maurice Sixto Foundation website screenshot"),
        caption: createLocalizedText("Site web", "Website"),
      },
      {
        src: "/images/projects/fondation-maurice-sixto/documents.webp",
        alt: createLocalizedText("Capture des documents Fondation Maurice Sixto", "Maurice Sixto Foundation document screenshot"),
        caption: createLocalizedText("Documents", "Documents"),
      },
      {
        src: "/images/projects/fondation-maurice-sixto/banner.webp",
        alt: createLocalizedText("Bannière Fondation Maurice Sixto", "Maurice Sixto Foundation banner"),
        caption: createLocalizedText("Bannière", "Banner"),
      },
    ],
  },
  {
    id: "project-etreayisyen",
    slug: "fondation-etreayisyen",
    href: "/projets/fondation-etreayisyen",
    num: "08",
    title: createLocalizedText("Fondation ÊtreAyisyen", "ÊtreAyisyen Foundation"),
    type: createLocalizedText("Communication visuelle éditoriale · Mandat associatif", "Editorial visual communication · Association mandate"),
    desc: createLocalizedText("Communication visuelle, journal bimensuel, affiches, brochures et visuels numériques pour une fondation tournée vers l’entrepreneuriat et l’éducation.", "Visual communication, bi-monthly newspaper, posters, brochures and digital visuals for a foundation focused on entrepreneurship and education."),
    pitch: createLocalizedText("Structurer une production éditoriale et graphique récurrente dans un contexte associatif.", "Structure recurring editorial and graphic production within an association context."),
    period: createLocalizedText("Mandat associatif", "Association mandate"),
    context: createLocalizedText("Projet centré sur la production graphique et éditoriale de la fondation, avec un fort besoin de continuité entre journal, affiches, brochures et supports numériques.", "A project centered on the foundation graphic and editorial production, with a strong need for continuity across newspaper, posters, brochures and digital materials."),
    achievements: createLocalizedTextList(["Direction visuelle et mise en page du journal bimensuel Le Défi.", "Création d’affiches internes et externes pour des campagnes de communication.", "Production de flyers, brochures et visuels pour les réseaux sociaux.", "Conception de mockups et d’éléments graphiques destinés au web."], ["Visual direction and layout of the bi-monthly newspaper Le Défi.", "Creation of internal and external posters for communication campaigns.", "Production of flyers, brochures and social media visuals.", "Design of mockups and graphic elements intended for the web."]),
    tags: createLocalizedTextList(["InDesign", "Photoshop", "Illustrator", "Éditorial"], ["InDesign", "Photoshop", "Illustrator", "Editorial"]),
    screenshots: [
      {
        src: "/images/projects/fondation-etreayisyen/cover.webp",
        alt: createLocalizedText("Couverture du projet Fondation ÊtreAyisyen", "ÊtreAyisyen Foundation project cover"),
        caption: createLocalizedText("Couverture", "Cover"),
      },
      {
        src: "/images/projects/fondation-etreayisyen/web-design.webp",
        alt: createLocalizedText("Capture du web design Fondation ÊtreAyisyen", "ÊtreAyisyen Foundation web design screenshot"),
        caption: createLocalizedText("Web design", "Web design"),
      },
      {
        src: "/images/projects/fondation-etreayisyen/documents.webp",
        alt: createLocalizedText("Capture du journal et des documents Fondation ÊtreAyisyen", "ÊtreAyisyen Foundation newspaper and documents screenshot"),
        caption: createLocalizedText("Documents", "Documents"),
      },
      {
        src: "/images/projects/fondation-etreayisyen/banner.webp",
        alt: createLocalizedText("Bannière Fondation ÊtreAyisyen", "ÊtreAyisyen Foundation banner"),
        caption: createLocalizedText("Bannière", "Banner"),
      },
    ],
  },
];

const LOCALIZED_EXPERIENCES: LocalizedExperience[] = [
  {
    id: "experience-original",
    slug: "les-galeries-dart-loriginal",
    href: "/experiences/les-galeries-dart-loriginal",
    company: createLocalizedText("Les Galeries d'art L'Original", "Les Galeries d'art L'Original"),
    period: createLocalizedText("Mai 2025 – Mars 2026", "May 2025 – Mar. 2026"),
    role: createLocalizedText("Stage & Emploi — Soutien technologique", "Internship & Employment — Technology support"),
    summary: createLocalizedText("Soutien technologique transverse sur des besoins opérationnels, web et inventaire.", "Cross-functional technology support for operational, web, and inventory needs."),
    context: createLocalizedText("Intervention de soutien technologique couvrant plusieurs fonctions internes : comptabilité, RH, site web et inventaire.", "Technology support work spanning several internal functions: accounting, HR, website, and inventory."),
    points: createLocalizedTextList(["Soutien technologique : comptabilité, RH, site web, inventaire", "Mise à jour du contenu web, corrections et suivi technique", "Suivi des stocks via la plateforme interne"], ["Technology support: accounting, HR, website, and inventory", "Updated web content, fixes, and technical follow-up", "Tracked inventory through the internal platform"]),
  },
  {
    id: "experience-consultant-independant",
    slug: "consultant-web-independant",
    href: "/experiences/consultant-web-independant",
    company: createLocalizedText("Consultant Web Indépendant", "Independent Web Consultant"),
    period: createLocalizedText("Mars 2020 – Janv. 2025", "Mar. 2020 – Jan. 2025"),
    role: createLocalizedText("Conception web & accompagnement client", "Web design & client support"),
    summary: createLocalizedText("Conception de sites et accompagnement numérique pour plusieurs clients et organismes.", "Website design and digital support for several clients and organizations."),
    context: createLocalizedText("Activité indépendante mêlant production web, accompagnement client, identité visuelle et support numérique.", "Independent practice combining web production, client support, visual identity work, and digital assistance."),
    points: createLocalizedTextList(["Conception de sites web, support numérique et accompagnement client", "Sites réalisés pour AFPEC et Fondation Maurice Sixto", "Identité visuelle, supports marketing et réseaux sociaux"], ["Designed websites, provided digital support, and guided clients", "Delivered websites for AFPEC and Fondation Maurice Sixto", "Worked on visual identity, marketing assets, and social media"]),
  },
  {
    id: "experience-geninov",
    slug: "geninov",
    href: "/experiences/geninov",
    company: createLocalizedText("GENINOV", "GENINOV"),
    period: createLocalizedText("Janv. 2018 – Juil. 2020", "Jan. 2018 – Jul. 2020"),
    role: createLocalizedText("UI/UX Designer — Collaboration développement", "UI/UX Designer — Development collaboration"),
    summary: createLocalizedText("Production de wireframes, maquettes et prototypes au service de l'équipe de développement.", "Produced wireframes, mockups, and prototypes for the development team."),
    context: createLocalizedText("Collaboration design-développement autour de la cohérence visuelle, des prototypes et de l'accessibilité.", "Design-development collaboration focused on visual consistency, prototyping, and accessibility."),
    points: createLocalizedTextList(["Wireframes, maquettes et prototypes interactifs", "Collaboration avec l'équipe de développement", "Amélioration de la cohérence visuelle et de l'accessibilité"], ["Created wireframes, mockups, and interactive prototypes", "Collaborated with the development team", "Improved visual consistency and accessibility"]),
  },
  {
    id: "experience-orbit-image",
    slug: "agence-orbit-image",
    href: "/experiences/agence-orbit-image",
    company: createLocalizedText("Agence Orbit Image", "Orbit Image Agency"),
    period: createLocalizedText("Mars 2013 – Oct. 2017", "Mar. 2013 – Oct. 2017"),
    role: createLocalizedText("Développeur Web / Webmaster", "Web Developer / Webmaster"),
    summary: createLocalizedText("Développement web multi-clients, identité visuelle et accompagnement opérationnel.", "Multi-client web development, visual identity work, and operational support."),
    context: createLocalizedText("Travail en agence sur des sites clients, des interfaces conviviales et des supports de communication visuelle.", "Agency work on client websites, user-friendly interfaces, and visual communication assets."),
    points: createLocalizedTextList(["Développement de 11+ sites web pour divers clients", "Infrastructure & UX : interfaces conviviales", "Identité visuelle : logos, affichage, bannières", "Formation de 17+ employés chez les clients"], ["Developed 11+ websites for various clients", "Handled infrastructure and UX with user-friendly interfaces", "Created visual identity assets: logos, signage, and banners", "Trained 17+ employees on client-side workflows"]),
  },
  {
    id: "experience-fea",
    slug: "fondation-etreayisyen",
    href: "/experiences/fondation-etreayisyen",
    company: createLocalizedText("Fondation EtreAyisyen (FEA)", "Fondation EtreAyisyen (FEA)"),
    period: createLocalizedText("Fév. 2010 – Déc. 2012", "Feb. 2010 – Dec. 2012"),
    role: createLocalizedText("Responsable graphique et numérique", "Graphic and digital lead"),
    summary: createLocalizedText("Responsabilité graphique, numérique et éditoriale dans un cadre associatif.", "Graphic, digital, and editorial responsibility within a non-profit context."),
    context: createLocalizedText("Mission couvrant mise en page, animation numérique et maintenance du parc informatique.", "Role covering layout production, digital communication, and computer fleet maintenance."),
    points: createLocalizedTextList(["Mise en page mensuelle du journal \"Le Défi\" (20 pages)", "Animation stratégique des réseaux sociaux", "Administration et maintenance du parc informatique"], ["Produced the monthly layout for the \"Le Défi\" newspaper (20 pages)", "Led social media communication strategically", "Administered and maintained the computer fleet"]),
  },
];

const LOCALIZED_SERVICES: LocalizedService[] = [
  {
    icon: "⚡",
    title: createLocalizedText("Développement Web Front-End", "Front-end web development"),
    desc: createLocalizedText("Interfaces modernes, performantes et responsives.", "Modern, performant, and responsive interfaces."),
    items: createLocalizedTextList(["Sites vitrines & landing pages", "Applications React / Angular", "Intégration de maquettes pixel-perfect", "Optimisation performance & accessibilité"], ["Showcase websites and landing pages", "React / Angular applications", "Pixel-perfect design integration", "Performance and accessibility optimization"]),
  },
  {
    icon: "🎨",
    title: createLocalizedText("Design UI/UX & Identité Visuelle", "UI/UX design & visual identity"),
    desc: createLocalizedText("Du wireframe à la charte graphique complète.", "From wireframes to complete brand guidelines."),
    items: createLocalizedTextList(["Wireframes & prototypes interactifs", "Design d'interfaces web & mobile", "Logos & charte graphique", "Supports marketing & bannières"], ["Wireframes and interactive prototypes", "Web and mobile interface design", "Logos and brand guidelines", "Marketing assets and banners"]),
  },
  {
    icon: "📱",
    title: createLocalizedText("Applications Mobiles", "Mobile applications"),
    desc: createLocalizedText("Du concept au déploiement, cross-platform ou natif.", "From concept to deployment, cross-platform or native."),
    items: createLocalizedTextList(["Applications Flutter (Android & iOS)", "Applications Android natives (Kotlin)", "Architecture MVVM & intégration API", "UI/UX mobile"], ["Flutter applications (Android & iOS)", "Native Android applications (Kotlin)", "MVVM architecture and API integration", "Mobile UI/UX"]),
  },
  {
    icon: "🤝",
    title: createLocalizedText("Consultation & Support Numérique", "Consulting & digital support"),
    desc: createLocalizedText("Accompagnement personnalisé pour vos projets.", "Personalized support for your projects."),
    items: createLocalizedTextList(["Audit & recommandations web", "Formation équipes & transfert de connaissances", "Support technique & suivi de projet", "Community management"], ["Web audit and recommendations", "Team training and knowledge transfer", "Technical support and project follow-up", "Community management"]),
  },
];

const LOCALIZED_EDUCATION: LocalizedEducationEntry[] = [
  {
    year: "2025",
    degree: createLocalizedText("DEC — Techniques de l'informatique", "DCS — Computer Technology"),
    school: createLocalizedText("Collège de Rosemont", "Collège de Rosemont"),
  },
  {
    year: "2014",
    degree: createLocalizedText("Gestion de projet", "Project Management"),
    school: createLocalizedText("GENINOV · MS Project", "GENINOV · MS Project"),
  },
  {
    year: "2010",
    degree: createLocalizedText("Certificat — Infographie (UI/UX)", "Certificate — Computer Graphics (UI/UX)"),
    school: createLocalizedText("Ku Production", "Ku Production"),
  },
];

const LOCALIZED_LANGUAGES: LocalizedLanguageEntry[] = [
  {
    lang: createLocalizedText("Français", "French"),
    level: createLocalizedText("Professionnel", "Professional"),
  },
  {
    lang: createLocalizedText("Anglais", "English"),
    level: createLocalizedText("Professionnel", "Professional"),
  },
];

const LOCALIZED_PORTFOLIO_COPY: Record<PortfolioLocale, PortfolioCopy> = {
  fr: {
    home: {
      heroEyebrow: "Développeur · Designer · Consultant",
      heroIdentity: "Billy Marcelin",
      heroPromise: "Nous prenons soin de votre image.",
      heroRole: "Graphiste, développeur web et mobile",
      heroSupportText: "J'accompagne les marques, projets et présences numériques avec une approche visuelle soignée, claire et durable.",
      heroPrimaryCta: "Voir les projets",
      heroSecondaryCta: "Découvrir le parcours",
      aboutSectionLabel: "À propos",
      aboutTitleLine1: "Développeur, Designer,",
      aboutTitleLine2: "double compétence.",
      experienceSectionLabel: "Parcours",
      experienceTitleLine1: "Expérience &",
      experienceTitleLine2: "Trajectoire",
      projectsSectionLabel: "Réalisations",
      projectsTitleLine1: "Projets &",
      projectsTitleLine2: "Portfolio",
      skillsSectionLabel: "Compétences",
      skillsTitleLine1: "Compétences &",
      skillsTitleLine2: "Outils",
      servicesSectionLabel: "Services",
      servicesTitleLine1: "Ce que je peux",
      servicesTitleLine2: "construire pour vous",
      educationLabel: "Formation",
      languagesLabel: "Langues",
      toolsLabel: "Outils",
      contactTitleLine1: "Démarrons",
      contactTitleLine2: "un projet.",
      contactIntro: "Discutons de votre besoin, de votre image et de votre présence numérique.",
      contactNamePlaceholder: "Nom",
      contactEmailPlaceholder: "Email",
      contactMessagePlaceholder: "Message",
      contactSubmitLabel: "Envoyer",
      footerRights: "© 2026 BILLY MARCELIN · TOUS DROITS RÉSERVÉS",
    },
    projectsPage: {
      backToHomeLabel: "Retour à l'accueil",
      eyebrow: "Projets",
      title: "Mes projets",
      subtitle: "Une sélection de réalisations conçues pour démontrer la rigueur de l'exécution, la lisibilité des interfaces et la cohérence du rendu.",
      cardCtaLabel: "Voir le projet",
      emptyStateTitle: "Aucun projet disponible.",
      emptyStateDescription: "Aucun projet publiable n'est actuellement disponible dans la source de données.",
    },
    projectDetailPage: {
      backToHomeLabel: "Retour à l'accueil",
      backToProjectsLabel: "Retour aux projets",
      projectNumberLabel: "Projet",
      projectTypeLabel: "Type",
      projectPeriodLabel: "Période",
      projectContextLabel: "Contexte",
      projectAchievementsLabel: "Réalisations",
      projectTechnologiesLabel: "Technologies",
      projectGalleryLabel: "Démonstration visuelle",
      projectCoverLabel: "Couverture",
      projectScreenshotsLabel: "Captures",
      notFoundTitle: "Projet introuvable",
      notFoundDescription: "Le projet demandé n'existe pas ou n'est plus disponible dans la source de données.",
    },
  },
  en: {
    home: {
      heroEyebrow: "Developer · Designer · Consultant",
      heroIdentity: "Billy Marcelin",
      heroPromise: "We take care of your image.",
      heroRole: "Graphic designer, web & mobile developer",
      heroSupportText: "I support brands, projects, and digital presences with a visual approach that is thoughtful, clear, and built to last.",
      heroPrimaryCta: "View projects",
      heroSecondaryCta: "Discover the journey",
      aboutSectionLabel: "About",
      aboutTitleLine1: "Developer, Designer,",
      aboutTitleLine2: "dual expertise.",
      experienceSectionLabel: "Journey",
      experienceTitleLine1: "Experience &",
      experienceTitleLine2: "Trajectory",
      projectsSectionLabel: "Work",
      projectsTitleLine1: "Projects &",
      projectsTitleLine2: "Portfolio",
      skillsSectionLabel: "Skills",
      skillsTitleLine1: "Skills &",
      skillsTitleLine2: "Tools",
      servicesSectionLabel: "Services",
      servicesTitleLine1: "What I can",
      servicesTitleLine2: "build for you",
      educationLabel: "Education",
      languagesLabel: "Languages",
      toolsLabel: "Tools",
      contactTitleLine1: "Let's start",
      contactTitleLine2: "a project.",
      contactIntro: "Let's talk about your needs, your image, and your digital presence.",
      contactNamePlaceholder: "Name",
      contactEmailPlaceholder: "Email",
      contactMessagePlaceholder: "Message",
      contactSubmitLabel: "Send",
      footerRights: "© 2026 BILLY MARCELIN · ALL RIGHTS RESERVED",
    },
    projectsPage: {
      backToHomeLabel: "Back to home",
      eyebrow: "Projects",
      title: "My projects",
      subtitle: "A curated selection of work designed to show execution rigor, interface clarity, and consistency of the final result.",
      cardCtaLabel: "View project",
      emptyStateTitle: "No projects available.",
      emptyStateDescription: "There are currently no publishable projects available in the data source.",
    },
    projectDetailPage: {
      backToHomeLabel: "Back to home",
      backToProjectsLabel: "Back to projects",
      projectNumberLabel: "Project",
      projectTypeLabel: "Type",
      projectPeriodLabel: "Period",
      projectContextLabel: "Context",
      projectAchievementsLabel: "Achievements",
      projectTechnologiesLabel: "Technologies",
      projectGalleryLabel: "Visual showcase",
      projectCoverLabel: "Cover",
      projectScreenshotsLabel: "Screenshots",
      notFoundTitle: "Project not found",
      notFoundDescription: "The requested project does not exist or is no longer available in the data source.",
    },
  },
};

export const CONTACT_EMAIL = "billymarcelin@gmail.com";
export const CONTACT_PHONE = "+1 514 549 4732";
export const GITHUB_URL = "https://github.com/BillyMarcelin";

export function normalizePortfolioLocale(locale?: string | null): PortfolioLocale {
  return locale === "en" ? "en" : "fr";
}

function readLocalizedText(value: LocalizedText, locale: PortfolioLocale): string {
  return value[locale];
}

function readLocalizedTextList(value: LocalizedTextList, locale: PortfolioLocale): string[] {
  return [...value[locale]];
}

export function getLocalizedNavItems(locale?: string | null): NavItem[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_NAV_ITEMS.map((item) => ({
    label: readLocalizedText(item.label, resolvedLocale),
    id: item.id,
  }));
}

export function getLocalizedHeroDescription(locale?: string | null): string {
  return readLocalizedText(LOCALIZED_HERO_DESCRIPTION, normalizePortfolioLocale(locale));
}

export function getLocalizedHeroStats(locale?: string | null): HeroStat[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_HERO_STATS.map((item) => [item.value, readLocalizedText(item.label, resolvedLocale)] as const);
}

export function getLocalizedAboutParagraphs(locale?: string | null): string[] {
  return readLocalizedTextList(LOCALIZED_ABOUT_PARAGRAPHS, normalizePortfolioLocale(locale));
}

export function getLocalizedSkills(locale?: string | null): Skill[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_SKILLS.map((skill) => ({
    name: readLocalizedText(skill.name, resolvedLocale),
    level: skill.level,
  }));
}

export function getLocalizedTools(locale?: string | null): string[] {
  return readLocalizedTextList(LOCALIZED_TOOLS, normalizePortfolioLocale(locale));
}

export function getLocalizedProjects(locale?: string | null): Project[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_PROJECTS.map((project) => ({
    id: project.id,
    slug: project.slug,
    href: project.href,
    num: project.num,
    title: readLocalizedText(project.title, resolvedLocale),
    type: readLocalizedText(project.type, resolvedLocale),
    desc: readLocalizedText(project.desc, resolvedLocale),
    pitch: readLocalizedText(project.pitch, resolvedLocale),
    period: readLocalizedText(project.period, resolvedLocale),
    context: readLocalizedText(project.context, resolvedLocale),
    achievements: readLocalizedTextList(project.achievements, resolvedLocale),
    tags: readLocalizedTextList(project.tags, resolvedLocale),
    screenshots: project.screenshots.map((screenshot) => ({
      src: screenshot.src,
      alt: readLocalizedText(screenshot.alt, resolvedLocale),
      caption: readLocalizedText(screenshot.caption, resolvedLocale),
    })),
    isFeaturedOnHome: project.isFeaturedOnHome,
  }));
}

export function getLocalizedProjectBySlug(slug: string, locale?: string | null): Project | undefined {
  const localizedProjects = getLocalizedProjects(locale);
  return localizedProjects.find((project) => project.slug === slug);
}

export function getLocalizedExperiences(locale?: string | null): Experience[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_EXPERIENCES.map((experience) => ({
    id: experience.id,
    slug: experience.slug,
    href: experience.href,
    company: readLocalizedText(experience.company, resolvedLocale),
    period: readLocalizedText(experience.period, resolvedLocale),
    role: readLocalizedText(experience.role, resolvedLocale),
    summary: readLocalizedText(experience.summary, resolvedLocale),
    context: readLocalizedText(experience.context, resolvedLocale),
    points: readLocalizedTextList(experience.points, resolvedLocale),
  }));
}

export function getLocalizedServices(locale?: string | null): Service[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_SERVICES.map((service) => ({
    icon: service.icon,
    title: readLocalizedText(service.title, resolvedLocale),
    desc: readLocalizedText(service.desc, resolvedLocale),
    items: readLocalizedTextList(service.items, resolvedLocale),
  }));
}

export function getLocalizedEducation(locale?: string | null): EducationEntry[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_EDUCATION.map((entry) => ({
    year: entry.year,
    degree: readLocalizedText(entry.degree, resolvedLocale),
    school: readLocalizedText(entry.school, resolvedLocale),
  }));
}

export function getLocalizedLanguages(locale?: string | null): LanguageEntry[] {
  const resolvedLocale = normalizePortfolioLocale(locale);
  return LOCALIZED_LANGUAGES.map((entry) => ({
    lang: readLocalizedText(entry.lang, resolvedLocale),
    level: readLocalizedText(entry.level, resolvedLocale),
  }));
}

export function getLocalizedPortfolioCopy(locale?: string | null): PortfolioCopy {
  return LOCALIZED_PORTFOLIO_COPY[normalizePortfolioLocale(locale)];
}

export function getLocalizedHomePageCopy(locale?: string | null): HomePageCopy {
  return getLocalizedPortfolioCopy(locale).home;
}

export function getLocalizedProjectsPageCopy(locale?: string | null): ProjectsPageCopy {
  return getLocalizedPortfolioCopy(locale).projectsPage;
}

export function getLocalizedProjectDetailPageCopy(locale?: string | null): ProjectDetailPageCopy {
  return getLocalizedPortfolioCopy(locale).projectDetailPage;
}

export function getLocalizedPortfolioData(locale?: string | null) {
  return {
    locale: normalizePortfolioLocale(locale),
    navItems: getLocalizedNavItems(locale),
    heroDescription: getLocalizedHeroDescription(locale),
    heroStats: getLocalizedHeroStats(locale),
    aboutParagraphs: getLocalizedAboutParagraphs(locale),
    skills: getLocalizedSkills(locale),
    tools: getLocalizedTools(locale),
    projects: getLocalizedProjects(locale),
    experiences: getLocalizedExperiences(locale),
    services: getLocalizedServices(locale),
    education: getLocalizedEducation(locale),
    languages: getLocalizedLanguages(locale),
    copy: getLocalizedPortfolioCopy(locale),
    contactEmail: CONTACT_EMAIL,
    contactPhone: CONTACT_PHONE,
    githubUrl: GITHUB_URL,
  };
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getLocalizedProjectBySlug(slug, "fr");
}

export const NAV_ITEMS: NavItem[] = getLocalizedNavItems("fr");
export const HERO_DESCRIPTION = getLocalizedHeroDescription("fr");
export const HERO_STATS: HeroStat[] = getLocalizedHeroStats("fr");
export const ABOUT_PARAGRAPHS: string[] = getLocalizedAboutParagraphs("fr");
export const SKILLS: Skill[] = getLocalizedSkills("fr");
export const TOOLS: string[] = getLocalizedTools("fr");
export const PROJECTS: Project[] = getLocalizedProjects("fr");
export const EXPERIENCES: Experience[] = getLocalizedExperiences("fr");
export const SERVICES: Service[] = getLocalizedServices("fr");
export const EDUCATION: EducationEntry[] = getLocalizedEducation("fr");
export const LANGUAGES: LanguageEntry[] = getLocalizedLanguages("fr");
