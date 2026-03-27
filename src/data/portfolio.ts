// Exporte le type minimal d’un lien de navigation.
export type NavItem = {
  // Déclare le libellé visible du lien.
  label: string;
  // Déclare l’identifiant de section ciblé.
  id: string;
};

// Exporte le type minimal d’une compétence affichée.
export type Skill = {
  // Déclare le nom visible de la compétence.
  name: string;
  // Déclare le niveau affiché de la compétence.
  level: number;
};

// Exporte le type d’une capture de projet.
export type ProjectScreenshot = {
  // Déclare le chemin public de l’image.
  src: string;
  // Déclare le texte alternatif de l’image.
  alt: string;
  // Déclare la légende courte visible sous l’image.
  caption: string;
};

// Exporte le type minimal d’un projet affiché et détaillable.
export type Project = {
  // Déclare l’identifiant stable du projet.
  id: string;
  // Déclare le slug de routage du projet.
  slug: string;
  // Déclare le href cible de la fiche projet.
  href: string;
  // Déclare le numéro éditorial du projet.
  num: string;
  // Déclare le titre visible du projet.
  title: string;
  // Déclare la nature courte du projet.
  type: string;
  // Déclare la description visible du projet.
  desc: string;
  // Déclare l’accroche courte de la fiche projet.
  pitch: string;
  // Déclare la période visible du projet.
  period: string;
  // Déclare le contexte de réalisation.
  context: string;
  // Déclare les éléments d’accomplissement détaillés.
  achievements: string[];
  // Déclare les tags visibles du projet.
  tags: string[];
  // Déclare les captures réelles ou prévues du projet.
  screenshots: ProjectScreenshot[];
  // Déclare éventuellement si le projet doit être mis en avant sur l’accueil.
  isFeaturedOnHome?: boolean;
};

// Exporte le type minimal d’une expérience affichée et détaillable.
export type Experience = {
  // Déclare l’identifiant stable de l’expérience.
  id: string;
  // Déclare le slug de routage de l’expérience.
  slug: string;
  // Déclare le href cible de la fiche expérience.
  href: string;
  // Déclare le nom de la structure ou du contexte.
  company: string;
  // Déclare la période visible.
  period: string;
  // Déclare le rôle visible.
  role: string;
  // Déclare le résumé court de la fiche expérience.
  summary: string;
  // Déclare le contexte détaillé.
  context: string;
  // Déclare la liste des points visibles.
  points: string[];
};

// Exporte le type minimal d’un service affiché.
export type Service = {
  // Déclare l’icône visible du service.
  icon: string;
  // Déclare le titre visible du service.
  title: string;
  // Déclare la description visible du service.
  desc: string;
  // Déclare la liste des éléments visibles du service.
  items: string[];
};

// Exporte le type minimal d’une entrée de formation.
export type EducationEntry = {
  // Déclare l’année visible.
  year: string;
  // Déclare le diplôme visible.
  degree: string;
  // Déclare l’établissement visible.
  school: string;
};

// Exporte le type minimal d’une langue affichée.
export type LanguageEntry = {
  // Déclare le nom visible de la langue.
  lang: string;
  // Déclare le niveau visible.
  level: string;
};

// Exporte le type tuple minimal d’une statistique hero.
export type HeroStat = readonly [string, string];

// Exporte les locales de portfolio prises en charge.
export const PORTFOLIO_LOCALES = ["fr", "en"] as const;

// Exporte le type des locales prises en charge.
export type PortfolioLocale = (typeof PORTFOLIO_LOCALES)[number];

// Déclare la structure minimale d’un texte localisé.
type LocalizedText = Readonly<Record<PortfolioLocale, string>>;

// Déclare la structure minimale d’une liste de textes localisés.
type LocalizedTextList = Readonly<Record<PortfolioLocale, readonly string[]>>;

// Déclare la structure minimale d’un item de navigation localisé.
type LocalizedNavItem = {
  // Déclare le libellé localisé.
  label: LocalizedText;
  // Déclare l’identifiant de section stable.
  id: string;
};

// Déclare la structure minimale d’une statistique hero localisée.
type LocalizedHeroStat = {
  // Déclare la valeur numérique ou éditoriale stable.
  value: string;
  // Déclare le libellé localisé.
  label: LocalizedText;
};

// Déclare la structure minimale d’une compétence localisée.
type LocalizedSkill = {
  // Déclare le nom localisé de la compétence.
  name: LocalizedText;
  // Déclare le niveau stable.
  level: number;
};

// Déclare la structure minimale d’une capture de projet localisée.
type LocalizedProjectScreenshot = {
  // Déclare le chemin public stable.
  src: string;
  // Déclare le texte alternatif localisé.
  alt: LocalizedText;
  // Déclare la légende localisée.
  caption: LocalizedText;
};

// Déclare la structure minimale d’un projet localisé.
type LocalizedProject = {
  // Déclare l’identifiant stable du projet.
  id: string;
  // Déclare le slug stable du projet.
  slug: string;
  // Déclare le href stable du projet.
  href: string;
  // Déclare le numéro éditorial stable.
  num: string;
  // Déclare le titre localisé du projet.
  title: LocalizedText;
  // Déclare la nature localisée du projet.
  type: LocalizedText;
  // Déclare la description localisée du projet.
  desc: LocalizedText;
  // Déclare l’accroche localisée du projet.
  pitch: LocalizedText;
  // Déclare la période localisée du projet.
  period: LocalizedText;
  // Déclare le contexte localisé du projet.
  context: LocalizedText;
  // Déclare les accomplissements localisés du projet.
  achievements: LocalizedTextList;
  // Déclare les tags localisés du projet.
  tags: LocalizedTextList;
  // Déclare les captures localisées du projet.
  screenshots: LocalizedProjectScreenshot[];
  // Déclare éventuellement si le projet doit être mis en avant sur l’accueil.
  isFeaturedOnHome?: boolean;
};

// Déclare la structure minimale d’une expérience localisée.
type LocalizedExperience = {
  // Déclare l’identifiant stable de l’expérience.
  id: string;
  // Déclare le slug stable de l’expérience.
  slug: string;
  // Déclare le href stable de l’expérience.
  href: string;
  // Déclare le nom localisé de la structure.
  company: LocalizedText;
  // Déclare la période localisée.
  period: LocalizedText;
  // Déclare le rôle localisé.
  role: LocalizedText;
  // Déclare le résumé localisé.
  summary: LocalizedText;
  // Déclare le contexte localisé.
  context: LocalizedText;
  // Déclare les points localisés.
  points: LocalizedTextList;
};

// Déclare la structure minimale d’un service localisé.
type LocalizedService = {
  // Déclare l’icône stable du service.
  icon: string;
  // Déclare le titre localisé du service.
  title: LocalizedText;
  // Déclare la description localisée du service.
  desc: LocalizedText;
  // Déclare les éléments localisés du service.
  items: LocalizedTextList;
};

// Déclare la structure minimale d’une entrée de formation localisée.
type LocalizedEducationEntry = {
  // Déclare l’année stable.
  year: string;
  // Déclare le diplôme localisé.
  degree: LocalizedText;
  // Déclare l’établissement localisé.
  school: LocalizedText;
};

// Déclare la structure minimale d’une langue localisée.
type LocalizedLanguageEntry = {
  // Déclare le nom localisé de la langue.
  lang: LocalizedText;
  // Déclare le niveau localisé.
  level: LocalizedText;
};

// Exporte le type du contenu texte de la page d’accueil.
export type HomePageCopy = {
  // Déclare le surtitre du hero.
  heroEyebrow: string;
  // Déclare l’identité affichée dans le hero.
  heroIdentity: string;
  // Déclare la promesse visible du hero.
  heroPromise: string;
  // Déclare la ligne métier du hero.
  heroRole: string;
  // Déclare le texte d’appui du hero.
  heroSupportText: string;
  // Déclare le libellé du CTA principal du hero.
  heroPrimaryCta: string;
  // Déclare le libellé du CTA secondaire du hero.
  heroSecondaryCta: string;
  // Déclare le libellé de la section à propos.
  aboutSectionLabel: string;
  // Déclare la première ligne du titre à propos.
  aboutTitleLine1: string;
  // Déclare la deuxième ligne du titre à propos.
  aboutTitleLine2: string;
  // Déclare le libellé de la section expériences.
  experienceSectionLabel: string;
  // Déclare la première ligne du titre expériences.
  experienceTitleLine1: string;
  // Déclare la deuxième ligne du titre expériences.
  experienceTitleLine2: string;
  // Déclare le libellé de la section projets.
  projectsSectionLabel: string;
  // Déclare la première ligne du titre projets.
  projectsTitleLine1: string;
  // Déclare la deuxième ligne du titre projets.
  projectsTitleLine2: string;
  // Déclare le libellé de la section compétences.
  skillsSectionLabel: string;
  // Déclare la première ligne du titre compétences.
  skillsTitleLine1: string;
  // Déclare la deuxième ligne du titre compétences.
  skillsTitleLine2: string;
  // Déclare le libellé de la section services.
  servicesSectionLabel: string;
  // Déclare la première ligne du titre services.
  servicesTitleLine1: string;
  // Déclare la deuxième ligne du titre services.
  servicesTitleLine2: string;
  // Déclare le libellé de la section formation.
  educationLabel: string;
  // Déclare le libellé de la section langues.
  languagesLabel: string;
  // Déclare le libellé de la section outils.
  toolsLabel: string;
  // Déclare la première ligne du titre contact.
  contactTitleLine1: string;
  // Déclare la deuxième ligne du titre contact.
  contactTitleLine2: string;
  // Déclare le texte d’introduction du bloc contact.
  contactIntro: string;
  // Déclare le placeholder du champ nom.
  contactNamePlaceholder: string;
  // Déclare le placeholder du champ email.
  contactEmailPlaceholder: string;
  // Déclare le placeholder du champ message.
  contactMessagePlaceholder: string;
  // Déclare le libellé du bouton d’envoi.
  contactSubmitLabel: string;
  // Déclare le texte du footer.
  footerRights: string;
};

// Exporte le type du contenu texte de la page liste des projets.
export type ProjectsPageCopy = {
  // Déclare le libellé de retour vers l’accueil.
  backToHomeLabel: string;
  // Déclare le surtitre de la page projets.
  eyebrow: string;
  // Déclare le titre principal de la page projets.
  title: string;
  // Déclare le sous-texte de la page projets.
  subtitle: string;
  // Déclare le libellé d’appel à l’action des cartes.
  cardCtaLabel: string;
  // Déclare le titre d’état vide.
  emptyStateTitle: string;
  // Déclare le texte d’état vide.
  emptyStateDescription: string;
};

// Exporte le type du contenu texte de la page détail projet.
export type ProjectDetailPageCopy = {
  // Déclare le libellé de retour vers l’accueil.
  backToHomeLabel: string;
  // Déclare le libellé de retour vers la liste des projets.
  backToProjectsLabel: string;
  // Déclare le libellé du numéro du projet.
  projectNumberLabel: string;
  // Déclare le libellé du type du projet.
  projectTypeLabel: string;
  // Déclare le libellé de la période du projet.
  projectPeriodLabel: string;
  // Déclare le libellé du contexte du projet.
  projectContextLabel: string;
  // Déclare le libellé des réalisations du projet.
  projectAchievementsLabel: string;
  // Déclare le libellé des technologies du projet.
  projectTechnologiesLabel: string;
  // Déclare le libellé de la galerie du projet.
  projectGalleryLabel: string;
  // Déclare le libellé de la couverture du projet.
  projectCoverLabel: string;
  // Déclare le libellé des captures secondaires du projet.
  projectScreenshotsLabel: string;
  // Déclare le titre de non-trouvé.
  notFoundTitle: string;
  // Déclare le texte de non-trouvé.
  notFoundDescription: string;
};

// Exporte le type du contenu texte global du portfolio.
export type PortfolioCopy = {
  // Déclare le contenu texte de l’accueil.
  home: HomePageCopy;
  // Déclare le contenu texte de la liste des projets.
  projectsPage: ProjectsPageCopy;
  // Déclare le contenu texte de la fiche projet.
  projectDetailPage: ProjectDetailPageCopy;
};

// Déclare un helper minimal pour créer un texte localisé.
function createLocalizedText(fr: string, en: string): LocalizedText {
  // Retourne le texte localisé.
  return { fr, en };
}

// Déclare un helper minimal pour créer une liste de textes localisée.
function createLocalizedTextList(fr: readonly string[], en: readonly string[]): LocalizedTextList {
  // Retourne la liste localisée.
  return { fr, en };
}

// Déclare les liens de navigation localisés.
const LOCALIZED_NAV_ITEMS: LocalizedNavItem[] = [
  // Déclare le lien À propos / About.
  { label: createLocalizedText("À propos", "About"), id: "apropos" },
  // Déclare le lien Expérience / Experience.
  { label: createLocalizedText("Expérience", "Experience"), id: "experience" },
  // Déclare le lien Projets / Projects.
  { label: createLocalizedText("Projets", "Projects"), id: "projets" },
  // Déclare le lien Compétences / Skills.
  { label: createLocalizedText("Compétences", "Skills"), id: "competences" },
  // Déclare le lien Services / Services.
  { label: createLocalizedText("Services", "Services"), id: "services" },
  // Déclare le lien Contact / Contact.
  { label: createLocalizedText("Contact", "Contact"), id: "contact" },
];

// Déclare la description du hero localisée.
const LOCALIZED_HERO_DESCRIPTION = createLocalizedText(
  "Développeur front-end avec plus de 16 ans d'expérience — interfaces cohérentes, accessibles et mémorables grâce à ma double compétence développement & design.",
  "Front-end developer with more than 16 years of experience — coherent, accessible, and memorable interfaces shaped by my dual expertise in development and design.",
);

// Déclare les statistiques rapides localisées du hero.
const LOCALIZED_HERO_STATS: LocalizedHeroStat[] = [
  // Déclare la première statistique localisée.
  { value: "16+", label: createLocalizedText("Ans d'expérience", "Years of experience") },
  // Déclare la deuxième statistique localisée.
  { value: "11+", label: createLocalizedText("Sites réalisés", "Websites delivered") },
  // Déclare la troisième statistique localisée.
  { value: "17+", label: createLocalizedText("Employés formés", "Employees trained") },
];

// Déclare les paragraphes localisés de la section à propos.
const LOCALIZED_ABOUT_PARAGRAPHS = createLocalizedTextList(
  [
    "Je suis Billy Marcelin, développeur front-end et graphiste UI/UX basé à Montréal. Fort d'une double expertise en programmation et en design, je crée des expériences numériques qui allient rigueur technique et sensibilité esthétique.",
    "Diplômé en Techniques de l'informatique (DEC) du Collège de Rosemont, je maîtrise React, JavaScript, HTML/CSS et de nombreux autres langages.",
    "Au fil de ma carrière, j'ai travaillé en agence et en consultation — mettant la technologie au service de projets qui ont du sens.",
  ],
  [
    "I am Billy Marcelin, a front-end developer and UI/UX designer based in Montreal. With a dual background in programming and design, I build digital experiences that combine technical rigor with aesthetic sensitivity.",
    "Graduated in Computer Technology (DCS) from Collège de Rosemont, I work confidently with React, JavaScript, HTML/CSS, and many other languages.",
    "Throughout my career, I have worked in agencies and consulting — putting technology at the service of meaningful projects.",
  ],
);

// Déclare les compétences localisées.
const LOCALIZED_SKILLS: LocalizedSkill[] = [
  // Déclare la première compétence.
  { name: createLocalizedText("React.js / JavaScript", "React.js / JavaScript"), level: 92 },
  // Déclare la deuxième compétence.
  { name: createLocalizedText("HTML / CSS", "HTML / CSS"), level: 95 },
  // Déclare la troisième compétence.
  { name: createLocalizedText("Angular", "Angular"), level: 78 },
  // Déclare la quatrième compétence.
  { name: createLocalizedText("PHP / SQL", "PHP / SQL"), level: 72 },
  // Déclare la cinquième compétence.
  { name: createLocalizedText("Kotlin / Android", "Kotlin / Android"), level: 68 },
  // Déclare la sixième compétence.
  { name: createLocalizedText("Flutter / Dart", "Flutter / Dart"), level: 65 },
  // Déclare la septième compétence.
  { name: createLocalizedText("Adobe Photoshop", "Adobe Photoshop"), level: 88 },
  // Déclare la huitième compétence.
  { name: createLocalizedText("Adobe Illustrator", "Adobe Illustrator"), level: 84 },
  // Déclare la neuvième compétence.
  { name: createLocalizedText("UI/UX Design", "UI/UX Design"), level: 90 },
];

// Déclare les outils visibles localisés.
const LOCALIZED_TOOLS = createLocalizedTextList(
  ["GitLab", "VS Code", "Android Studio", "Unity", "Eclipse", "IntelliJ IDEA", "Bootstrap", "MS Project", "Adobe InDesign", "Figma"],
  ["GitLab", "VS Code", "Android Studio", "Unity", "Eclipse", "IntelliJ IDEA", "Bootstrap", "MS Project", "Adobe InDesign", "Figma"],
);

// Déclare les projets localisés du portfolio.
const LOCALIZED_PROJECTS: LocalizedProject[] = [
  {
    id: "project-alotoya",
    slug: "fondation-alotoya",
    href: "/projets/fondation-alotoya",
    num: "01",
    title: createLocalizedText("Fondation AloTOYA", "AloTOYA Foundation"),
    type: createLocalizedText("App mobile · Bénévolat 2024–2025", "Mobile app · Volunteer work 2024–2025"),
    desc: createLocalizedText(
      "Application mobile d'aide et d'orientation : ressources, contacts, modules d'information. Module de suivi du cycle menstruel avec calendrier, journal et rappels.",
      "Mobile guidance and support application: resources, contacts, and information modules. Includes a menstrual cycle tracking module with calendar, journal, and reminders.",
    ),
    pitch: createLocalizedText(
      "Application mobile d'utilité sociale pensée pour guider, informer et accompagner les utilisatrices.",
      "A socially useful mobile application designed to guide, inform, and support its users.",
    ),
    period: createLocalizedText("2024–2025", "2024–2025"),
    context: createLocalizedText(
      "Projet bénévole orienté impact social, avec un travail centré sur l'expérience mobile, l'accès à l'information et la clarté fonctionnelle.",
      "Volunteer project focused on social impact, with work centered on mobile experience, access to information, and functional clarity.",
    ),
    achievements: createLocalizedTextList(
      [
        "Conception UX d'une application orientée aide et orientation.",
        "Structuration de ressources, contacts et modules d'information.",
        "Ajout d'un module de suivi du cycle menstruel avec calendrier, journal et rappels.",
        "Travail d'interface et de cohérence fonctionnelle sur mobile.",
      ],
      [
        "Designed the UX of an application focused on support and guidance.",
        "Structured resources, contacts, and information modules.",
        "Added a menstrual cycle tracking module with calendar, journal, and reminders.",
        "Worked on interface quality and functional consistency on mobile.",
      ],
    ),
    tags: createLocalizedTextList(["UI/UX", "Mobile", "Flutter", "Figma"], ["UI/UX", "Mobile", "Flutter", "Figma"]),
    screenshots: [
      {
        src: "/images/projects/fondation-alotoya/couverture-toya.webp",
        alt: createLocalizedText("Capture logo de la Fondation AloTOYA", "AloTOYA Foundation logo screenshot"),
        caption: createLocalizedText("Module Couverture AloTOYA", "AloTOYA cover module"),
      },
      {
        src: "/images/projects/fondation-alotoya/cycle-menstruel.webp",
        alt: createLocalizedText(
          "Capture du module cycle menstruel de la Fondation AloTOYA",
          "Screenshot of the AloTOYA Foundation menstrual cycle module",
        ),
        caption: createLocalizedText("Module Cycle Menstruel", "Menstrual cycle module"),
      },
      {
          src: "/images/projects/fondation-alotoya/support-psy.webp",
          alt: createLocalizedText(
            "Capture du module support psychologique de la Fondation AloTOYA",
            "Screenshot of the psychological support module of the AloTOYA Foundation",
          ),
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
    desc: createLocalizedText(
      "Application Android de location de véhicules. Authentification, catalogue avec réservation, gestion de compte. Architecture MVVM et intégration Retrofit.",
      "Android vehicle rental application. Authentication, catalog with booking flow, and account management. Built with MVVM architecture and Retrofit integration.",
    ),
    pitch: createLocalizedText(
      "Application Android de location de véhicules avec parcours de réservation structuré et architecture MVVM.",
      "Android vehicle rental application with a structured booking flow and MVVM architecture.",
    ),
    period: createLocalizedText("2025", "2025"),
    context: createLocalizedText(
      "Projet Android natif focalisé sur la réservation de véhicules, la lisibilité du catalogue et la stabilité technique.",
      "Native Android project focused on vehicle booking, catalog readability, and technical stability.",
    ),
    achievements: createLocalizedTextList(
      [
        "Mise en place d'une authentification utilisateur.",
        "Conception d'un catalogue avec consultation et réservation.",
        "Gestion de compte et structuration du parcours utilisateur.",
        "Intégration d'une architecture MVVM et de Retrofit.",
      ],
      [
        "Implemented user authentication.",
        "Designed a catalog with browsing and booking capabilities.",
        "Built account management and a structured user flow.",
        "Integrated MVVM architecture and Retrofit.",
      ],
    ),
    tags: createLocalizedTextList(["Kotlin", "Android", "MVVM", "Retrofit"], ["Kotlin", "Android", "MVVM", "Retrofit"]),
    screenshots: [
      {
        src: "/images/projects/louemonchar/cover.webp",
        alt: createLocalizedText("Capture du logo de l’application LoueMonChar", "Screenshot of the LoueMonChar logo"),
        caption: createLocalizedText("Logo", "Logo"),
      },
      {
        src: "/images/projects/louemonchar/marques.webp",
        alt: createLocalizedText(
            "Capture du catalogue des logos des véhicules de l’application LoueMonChar",
            "Screenshot of the LoueMonChar vehicle catalog"),
        caption: createLocalizedText("Catalogue des logos des véhicules", "Vehicle catalog logos"),
      },
      {
        src: "/images/projects/louemonchar/cars.webp",
        alt: createLocalizedText(
            "Capture du design de la page des véhicules de l’application LoueMonChar",
            "Screenshot of the vehicle page design in the LoueMonChar app"),
        caption: createLocalizedText("véhicules", "Vehicle"),
      },
    ],
  },
  {
    id: "project-bibliotheque-angular",
    slug: "bibliotheque-angular",
    href: "/projets/bibliotheque-angular",
    num: "03",
    title: createLocalizedText("Bibliothèque Angular", "Angular Library"),
    type: createLocalizedText("Application Web · 2023", "Web application · 2023"),
    desc: createLocalizedText(
      "Application de gestion de bibliothèque avec composants, routing, formulaires et validations. Catalogue avec recherche/filtre avancé et gestion des prêts.",
      "Library management application with components, routing, forms, and validations. Includes a catalog with advanced search/filtering and loan management.",
    ),
    pitch: createLocalizedText(
      "Application web de gestion de bibliothèque construite autour d'un catalogue exploitable et d'une logique de prêt claire.",
      "Library management web application built around an effective catalog and a clear loan workflow.",
    ),
    period: createLocalizedText("2023", "2023"),
    context: createLocalizedText(
      "Projet web centré sur la structuration front-end, le routing et les interactions de formulaires.",
      "Web project centered on front-end structure, routing, and form interactions.",
    ),
    achievements: createLocalizedTextList(
      [
        "Création d'une application Angular structurée par composants.",
        "Mise en place du routing et des formulaires avec validations.",
        "Ajout d'un catalogue avec recherche et filtres avancés.",
        "Gestion fonctionnelle des prêts et du suivi utilisateur.",
      ],
      [
        "Built an Angular application structured with components.",
        "Implemented routing and validated forms.",
        "Added a catalog with search and advanced filters.",
        "Implemented loan management and user tracking features.",
      ],
    ),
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
    num: "04",
    title: createLocalizedText("Zombie Attack", "Zombie Attack"),
    type: createLocalizedText("Jeu Unity (C#) · 2023", "Unity game (C#) · 2023"),
    desc: createLocalizedText(
      "Jeu développé sous Unity. Scripts C# pour déplacements, collisions, logique de jeu. Système de score et gestion des ennemis.",
      "Game developed in Unity. C# scripts for movement, collisions, and gameplay logic. Includes a scoring system and enemy management.",
    ),
    pitch: createLocalizedText(
      "Prototype de jeu Unity avec logique de déplacement, collisions, ennemis et score.",
      "Unity game prototype with movement logic, collisions, enemies, and scoring.",
    ),
    period: createLocalizedText("2023", "2023"),
    context: createLocalizedText(
      "Projet orienté game development, avec accent sur la logique interactive et la structuration des scripts.",
      "Game development project focused on interactive logic and script structure.",
    ),
    achievements: createLocalizedTextList(
      [
        "Développement du gameplay sous Unity.",
        "Création de scripts C# pour déplacements et collisions.",
        "Ajout d'un système de score.",
        "Gestion de la logique des ennemis et du déroulement de partie.",
      ],
      [
        "Developed gameplay in Unity.",
        "Created C# scripts for movement and collisions.",
        "Added a scoring system.",
        "Handled enemy logic and game flow.",
      ],
    ),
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
];

// Déclare les expériences localisées du portfolio.
const LOCALIZED_EXPERIENCES: LocalizedExperience[] = [
  {
    id: "experience-original",
    slug: "les-galeries-dart-loriginal",
    href: "/experiences/les-galeries-dart-loriginal",
    company: createLocalizedText("Les Galeries d'art L'Original", "Les Galeries d'art L'Original"),
    period: createLocalizedText("Mai 2025 – Mars 2026", "May 2025 – Mar. 2026"),
    role: createLocalizedText("Stage & Emploi — Soutien technologique", "Internship & Employment — Technology support"),
    summary: createLocalizedText(
      "Soutien technologique transverse sur des besoins opérationnels, web et inventaire.",
      "Cross-functional technology support for operational, web, and inventory needs.",
    ),
    context: createLocalizedText(
      "Intervention de soutien technologique couvrant plusieurs fonctions internes : comptabilité, RH, site web et inventaire.",
      "Technology support work spanning several internal functions: accounting, HR, website, and inventory.",
    ),
    points: createLocalizedTextList(
      [
        "Soutien technologique : comptabilité, RH, site web, inventaire",
        "Mise à jour du contenu web, corrections et suivi technique",
        "Suivi des stocks via la plateforme interne",
      ],
      [
        "Technology support: accounting, HR, website, and inventory",
        "Updated web content, fixes, and technical follow-up",
        "Tracked inventory through the internal platform",
      ],
    ),
  },
  {
    id: "experience-consultant-independant",
    slug: "consultant-web-independant",
    href: "/experiences/consultant-web-independant",
    company: createLocalizedText("Consultant Web Indépendant", "Independent Web Consultant"),
    period: createLocalizedText("Mars 2020 – Janv. 2025", "Mar. 2020 – Jan. 2025"),
    role: createLocalizedText("Conception web & accompagnement client", "Web design & client support"),
    summary: createLocalizedText(
      "Conception de sites et accompagnement numérique pour plusieurs clients et organismes.",
      "Website design and digital support for several clients and organizations.",
    ),
    context: createLocalizedText(
      "Activité indépendante mêlant production web, accompagnement client, identité visuelle et support numérique.",
      "Independent practice combining web production, client support, visual identity work, and digital assistance.",
    ),
    points: createLocalizedTextList(
      [
        "Conception de sites web, support numérique et accompagnement client",
        "Sites réalisés pour AFPEC et Fondation Maurice Sixto",
        "Identité visuelle, supports marketing et réseaux sociaux",
      ],
      [
        "Designed websites, provided digital support, and guided clients",
        "Delivered websites for AFPEC and Fondation Maurice Sixto",
        "Worked on visual identity, marketing assets, and social media",
      ],
    ),
  },
  {
    id: "experience-geninov",
    slug: "geninov",
    href: "/experiences/geninov",
    company: createLocalizedText("GENINOV", "GENINOV"),
    period: createLocalizedText("Janv. 2018 – Juil. 2020", "Jan. 2018 – Jul. 2020"),
    role: createLocalizedText("UI/UX Designer — Collaboration développement", "UI/UX Designer — Development collaboration"),
    summary: createLocalizedText(
      "Production de wireframes, maquettes et prototypes au service de l'équipe de développement.",
      "Produced wireframes, mockups, and prototypes for the development team.",
    ),
    context: createLocalizedText(
      "Collaboration design-développement autour de la cohérence visuelle, des prototypes et de l'accessibilité.",
      "Design-development collaboration focused on visual consistency, prototyping, and accessibility.",
    ),
    points: createLocalizedTextList(
      [
        "Wireframes, maquettes et prototypes interactifs",
        "Collaboration avec l'équipe de développement",
        "Amélioration de la cohérence visuelle et de l'accessibilité",
      ],
      [
        "Created wireframes, mockups, and interactive prototypes",
        "Collaborated with the development team",
        "Improved visual consistency and accessibility",
      ],
    ),
  },
  {
    id: "experience-orbit-image",
    slug: "agence-orbit-image",
    href: "/experiences/agence-orbit-image",
    company: createLocalizedText("Agence Orbit Image", "Orbit Image Agency"),
    period: createLocalizedText("Mars 2013 – Oct. 2017", "Mar. 2013 – Oct. 2017"),
    role: createLocalizedText("Développeur Web / Webmaster", "Web Developer / Webmaster"),
    summary: createLocalizedText(
      "Développement web multi-clients, identité visuelle et accompagnement opérationnel.",
      "Multi-client web development, visual identity work, and operational support.",
    ),
    context: createLocalizedText(
      "Travail en agence sur des sites clients, des interfaces conviviales et des supports de communication visuelle.",
      "Agency work on client websites, user-friendly interfaces, and visual communication assets.",
    ),
    points: createLocalizedTextList(
      [
        "Développement de 11+ sites web pour divers clients",
        "Infrastructure & UX : interfaces conviviales",
        "Identité visuelle : logos, affichage, bannières",
        "Formation de 17+ employés chez les clients",
      ],
      [
        "Developed 11+ websites for various clients",
        "Handled infrastructure and UX with user-friendly interfaces",
        "Created visual identity assets: logos, signage, and banners",
        "Trained 17+ employees on client-side workflows",
      ],
    ),
  },
  {
    id: "experience-fea",
    slug: "fondation-etreayisyen",
    href: "/experiences/fondation-etreayisyen",
    company: createLocalizedText("Fondation EtreAyisyen (FEA)", "Fondation EtreAyisyen (FEA)"),
    period: createLocalizedText("Fév. 2010 – Déc. 2012", "Feb. 2010 – Dec. 2012"),
    role: createLocalizedText("Responsable graphique et numérique", "Graphic and digital lead"),
    summary: createLocalizedText(
      "Responsabilité graphique, numérique et éditoriale dans un cadre associatif.",
      "Graphic, digital, and editorial responsibility within a non-profit context.",
    ),
    context: createLocalizedText(
      "Mission couvrant mise en page, animation numérique et maintenance du parc informatique.",
      "Role covering layout production, digital communication, and computer fleet maintenance.",
    ),
    points: createLocalizedTextList(
      [
        'Mise en page mensuelle du journal "Le Défi" (20 pages)',
        "Animation stratégique des réseaux sociaux",
        "Administration et maintenance du parc informatique",
      ],
      [
        'Produced the monthly layout for the "Le Défi" newspaper (20 pages)',
        "Led social media communication strategically",
        "Administered and maintained the computer fleet",
      ],
    ),
  },
];

// Déclare les services localisés du portfolio.
const LOCALIZED_SERVICES: LocalizedService[] = [
  {
    icon: "⚡",
    title: createLocalizedText("Développement Web Front-End", "Front-end web development"),
    desc: createLocalizedText("Interfaces modernes, performantes et responsives.", "Modern, performant, and responsive interfaces."),
    items: createLocalizedTextList(
      [
        "Sites vitrines & landing pages",
        "Applications React / Angular",
        "Intégration de maquettes pixel-perfect",
        "Optimisation performance & accessibilité",
      ],
      [
        "Showcase websites and landing pages",
        "React / Angular applications",
        "Pixel-perfect design integration",
        "Performance and accessibility optimization",
      ],
    ),
  },
  {
    icon: "🎨",
    title: createLocalizedText("Design UI/UX & Identité Visuelle", "UI/UX design & visual identity"),
    desc: createLocalizedText("Du wireframe à la charte graphique complète.", "From wireframes to complete brand guidelines."),
    items: createLocalizedTextList(
      [
        "Wireframes & prototypes interactifs",
        "Design d'interfaces web & mobile",
        "Logos & charte graphique",
        "Supports marketing & bannières",
      ],
      [
        "Wireframes and interactive prototypes",
        "Web and mobile interface design",
        "Logos and brand guidelines",
        "Marketing assets and banners",
      ],
    ),
  },
  {
    icon: "📱",
    title: createLocalizedText("Applications Mobiles", "Mobile applications"),
    desc: createLocalizedText("Du concept au déploiement, cross-platform ou natif.", "From concept to deployment, cross-platform or native."),
    items: createLocalizedTextList(
      [
        "Applications Flutter (Android & iOS)",
        "Applications Android natives (Kotlin)",
        "Architecture MVVM & intégration API",
        "UI/UX mobile",
      ],
      [
        "Flutter applications (Android & iOS)",
        "Native Android applications (Kotlin)",
        "MVVM architecture and API integration",
        "Mobile UI/UX",
      ],
    ),
  },
  {
    icon: "🤝",
    title: createLocalizedText("Consultation & Support Numérique", "Consulting & digital support"),
    desc: createLocalizedText("Accompagnement personnalisé pour vos projets.", "Personalized support for your projects."),
    items: createLocalizedTextList(
      [
        "Audit & recommandations web",
        "Formation équipes & transfert de connaissances",
        "Support technique & suivi de projet",
        "Community management",
      ],
      [
        "Web audit and recommendations",
        "Team training and knowledge transfer",
        "Technical support and project follow-up",
        "Community management",
      ],
    ),
  },
];

// Déclare les entrées de formation localisées.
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

// Déclare les langues localisées.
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

// Déclare le contenu texte localisé des pages du portfolio.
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

// Exporte l’adresse email de contact.
export const CONTACT_EMAIL = "billymarcelin@gmail.com";

// Exporte le numéro de téléphone de contact.
export const CONTACT_PHONE = "+1 514 549 4732";

// Exporte l’URL GitHub visible.
export const GITHUB_URL = "https://github.com/BillyMarcelin";

// Déclare un helper minimal pour normaliser la locale demandée.
export function normalizePortfolioLocale(locale?: string | null): PortfolioLocale {
  // Retourne anglais seulement quand la locale demandée vaut en.
  return locale === "en" ? "en" : "fr";
}

// Déclare un helper minimal pour lire un texte localisé.
function readLocalizedText(value: LocalizedText, locale: PortfolioLocale): string {
  // Retourne le texte de la locale demandée.
  return value[locale];
}

// Déclare un helper minimal pour lire une liste localisée.
function readLocalizedTextList(value: LocalizedTextList, locale: PortfolioLocale): string[] {
  // Retourne une copie mutable de la liste localisée.
  return [...value[locale]];
}

// Exporte les liens de navigation localisés.
export function getLocalizedNavItems(locale?: string | null): NavItem[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les liens localisés.
  return LOCALIZED_NAV_ITEMS.map((item) => ({
    label: readLocalizedText(item.label, resolvedLocale),
    id: item.id,
  }));
}

// Exporte la description localisée du hero.
export function getLocalizedHeroDescription(locale?: string | null): string {
  // Retourne la description localisée du hero.
  return readLocalizedText(LOCALIZED_HERO_DESCRIPTION, normalizePortfolioLocale(locale));
}

// Exporte les statistiques localisées du hero.
export function getLocalizedHeroStats(locale?: string | null): HeroStat[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les statistiques localisées du hero.
  return LOCALIZED_HERO_STATS.map((item) => [item.value, readLocalizedText(item.label, resolvedLocale)] as const);
}

// Exporte les paragraphes localisés de la section à propos.
export function getLocalizedAboutParagraphs(locale?: string | null): string[] {
  // Retourne les paragraphes localisés.
  return readLocalizedTextList(LOCALIZED_ABOUT_PARAGRAPHS, normalizePortfolioLocale(locale));
}

// Exporte les compétences localisées.
export function getLocalizedSkills(locale?: string | null): Skill[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les compétences localisées.
  return LOCALIZED_SKILLS.map((skill) => ({
    name: readLocalizedText(skill.name, resolvedLocale),
    level: skill.level,
  }));
}

// Exporte les outils localisés.
export function getLocalizedTools(locale?: string | null): string[] {
  // Retourne les outils localisés.
  return readLocalizedTextList(LOCALIZED_TOOLS, normalizePortfolioLocale(locale));
}

// Exporte les projets localisés.
export function getLocalizedProjects(locale?: string | null): Project[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les projets localisés.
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

// Exporte un projet localisé par slug.
export function getLocalizedProjectBySlug(slug: string, locale?: string | null): Project | undefined {
  // Déclare la liste localisée des projets.
  const localizedProjects = getLocalizedProjects(locale);
  // Parcourt les projets localisés un à un.
  for (const project of localizedProjects) {
    // Retourne immédiatement le projet si le slug correspond.
    if (project.slug === slug) {
      // Retourne le projet correspondant.
      return project;
    }
  }
  // Retourne undefined si aucun projet ne correspond.
  return undefined;
}

// Exporte les expériences localisées.
export function getLocalizedExperiences(locale?: string | null): Experience[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les expériences localisées.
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

// Exporte les services localisés.
export function getLocalizedServices(locale?: string | null): Service[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les services localisés.
  return LOCALIZED_SERVICES.map((service) => ({
    icon: service.icon,
    title: readLocalizedText(service.title, resolvedLocale),
    desc: readLocalizedText(service.desc, resolvedLocale),
    items: readLocalizedTextList(service.items, resolvedLocale),
  }));
}

// Exporte les entrées de formation localisées.
export function getLocalizedEducation(locale?: string | null): EducationEntry[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les entrées de formation localisées.
  return LOCALIZED_EDUCATION.map((entry) => ({
    year: entry.year,
    degree: readLocalizedText(entry.degree, resolvedLocale),
    school: readLocalizedText(entry.school, resolvedLocale),
  }));
}

// Exporte les langues localisées.
export function getLocalizedLanguages(locale?: string | null): LanguageEntry[] {
  // Normalise la locale demandée.
  const resolvedLocale = normalizePortfolioLocale(locale);
  // Retourne les langues localisées.
  return LOCALIZED_LANGUAGES.map((entry) => ({
    lang: readLocalizedText(entry.lang, resolvedLocale),
    level: readLocalizedText(entry.level, resolvedLocale),
  }));
}

// Exporte le contenu texte localisé du portfolio.
export function getLocalizedPortfolioCopy(locale?: string | null): PortfolioCopy {
  // Retourne le contenu texte localisé.
  return LOCALIZED_PORTFOLIO_COPY[normalizePortfolioLocale(locale)];
}

// Exporte le contenu texte localisé de la page d’accueil.
export function getLocalizedHomePageCopy(locale?: string | null): HomePageCopy {
  // Retourne le contenu texte localisé de l’accueil.
  return getLocalizedPortfolioCopy(locale).home;
}

// Exporte le contenu texte localisé de la page liste projets.
export function getLocalizedProjectsPageCopy(locale?: string | null): ProjectsPageCopy {
  // Retourne le contenu texte localisé de la page liste projets.
  return getLocalizedPortfolioCopy(locale).projectsPage;
}

// Exporte le contenu texte localisé de la page détail projet.
export function getLocalizedProjectDetailPageCopy(locale?: string | null): ProjectDetailPageCopy {
  // Retourne le contenu texte localisé de la page détail projet.
  return getLocalizedPortfolioCopy(locale).projectDetailPage;
}

// Exporte le paquet de données localisées du portfolio.
export function getLocalizedPortfolioData(locale?: string | null) {
  // Retourne toutes les données localisées du portfolio.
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

// Exporte le projet français par slug pour compatibilité minimale.
export function getProjectBySlug(slug: string): Project | undefined {
  // Retourne le projet français correspondant au slug.
  return getLocalizedProjectBySlug(slug, "fr");
}

// Exporte les liens visibles de navigation en français pour compatibilité.
export const NAV_ITEMS: NavItem[] = getLocalizedNavItems("fr");

// Exporte la description visible du hero en français pour compatibilité.
export const HERO_DESCRIPTION = getLocalizedHeroDescription("fr");

// Exporte les statistiques rapides visibles sous le hero en français pour compatibilité.
export const HERO_STATS: HeroStat[] = getLocalizedHeroStats("fr");

// Exporte les paragraphes visibles de la section À propos en français pour compatibilité.
export const ABOUT_PARAGRAPHS: string[] = getLocalizedAboutParagraphs("fr");

// Exporte les compétences visibles en français pour compatibilité.
export const SKILLS: Skill[] = getLocalizedSkills("fr");

// Exporte les outils visibles en français pour compatibilité.
export const TOOLS: string[] = getLocalizedTools("fr");

// Exporte les projets visibles en français pour compatibilité.
export const PROJECTS: Project[] = getLocalizedProjects("fr");

// Exporte les expériences visibles en français pour compatibilité.
export const EXPERIENCES: Experience[] = getLocalizedExperiences("fr");

// Exporte les services visibles en français pour compatibilité.
export const SERVICES: Service[] = getLocalizedServices("fr");

// Exporte les entrées visibles de formation en français pour compatibilité.
export const EDUCATION: EducationEntry[] = getLocalizedEducation("fr");

// Exporte les langues visibles en français pour compatibilité.
export const LANGUAGES: LanguageEntry[] = getLocalizedLanguages("fr");