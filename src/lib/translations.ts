// Importe le type de langue supportée depuis le helper de locale.
import type { SupportedLocale } from "@/lib/locale";

// Déclare la structure minimale des textes traduits de l’accueil.
export type HomeTranslations = {
  // Déclare les textes du hero.
  hero: {
    // Déclare la promesse visible.
    promise: string;
    // Déclare la ligne métier visible.
    role: string;
    // Déclare le texte d’appui du hero.
    support: string;
    // Déclare le libellé du CTA principal.
    primaryCta: string;
    // Déclare le libellé du CTA secondaire.
    secondaryCta: string;
  };
  // Déclare les textes globaux de navigation.
  nav: {
    // Déclare le libellé de la section À propos.
    apropos: string;
    // Déclare le libellé de la section Expérience.
    experience: string;
    // Déclare le libellé de la section Projets.
    projets: string;
    // Déclare le libellé de la section Compétences.
    competences: string;
    // Déclare le libellé de la section Services.
    services: string;
    // Déclare le libellé de la section Contact.
    contact: string;
  };
  // Déclare les textes de la section projets de l’accueil.
  projects: {
    // Déclare le label de section.
    label: string;
    // Déclare la première ligne du titre.
    titleLine1: string;
    // Déclare la deuxième ligne du titre.
    titleLine2: string;
    // Déclare le bouton vers la page complète.
    moreButton: string;
    // Déclare le bouton de fiche projet.
    detailButton: string;
  };
  // Déclare les textes de la page complète des projets.
  projectsPage: {
    // Déclare le bouton de retour vers l’accueil.
    backHome: string;
    // Déclare la sur-ligne éditoriale.
    eyebrow: string;
    // Déclare la première ligne du titre.
    titleLine1: string;
    // Déclare la deuxième ligne du titre.
    titleLine2: string;
    // Déclare le texte d’introduction.
    intro: string;
    // Déclare le suffixe du compteur.
    counterSuffix: string;
    // Déclare le libellé du bouton fiche.
    detailButton: string;
    // Déclare le badge des projets présents sur l’accueil.
    featuredBadge: string;
    // Déclare le badge des projets additionnels.
    additionalBadge: string;
  };
};

// Déclare la structure minimale des textes traduits de détail.
export type DetailTranslations = {
  // Déclare les textes génériques des pages détail.
  detail: {
    // Déclare le libellé de retour à l’accueil.
    backHome: string;
    // Déclare le libellé du bloc contexte.
    context: string;
    // Déclare le libellé du bloc réalisations.
    achievements: string;
    // Déclare le libellé du bloc technologies.
    technologies: string;
    // Déclare le libellé du bloc galerie.
    gallery: string;
    // Déclare le libellé du bouton de zoom.
    zoomImage: string;
    // Déclare le libellé du bouton de fermeture du zoom.
    closeZoom: string;
  };
};

// Déclare la structure complète des traductions du site.
export type SiteTranslations = HomeTranslations & DetailTranslations;

// Déclare le dictionnaire canonique du français.
const fr: SiteTranslations = {
  // Déclare les textes français du hero.
  hero: {
    promise: "Nous prenons soin de votre image.",
    role: "Graphiste et développeur web",
    support:
      "J’accompagne les marques, projets et présences numériques avec une approche visuelle soignée, claire et durable.",
    primaryCta: "Voir les projets",
    secondaryCta: "Découvrir le parcours",
  },
  // Déclare les textes français de navigation.
  nav: {
    apropos: "À propos",
    experience: "Expérience",
    projets: "Projets",
    competences: "Compétences",
    services: "Services",
    contact: "Contact",
  },
  // Déclare les textes français de la section projets.
  projects: {
    label: "Réalisations",
    titleLine1: "Projets &",
    titleLine2: "Portfolio",
    moreButton: "Voir plus de projets",
    detailButton: "Voir la fiche →",
  },
  // Déclare les textes français de la page complète des projets.
  projectsPage: {
    backHome: "← Retour à l’accueil",
    eyebrow: "Tous les projets",
    titleLine1: "Une vue complète",
    titleLine2: "des réalisations.",
    intro:
      "Cette page rassemble l’ensemble des projets du portfolio dans le même langage visuel que la façade principale, avec une lecture plus complète, mais sans rupture de style.",
    counterSuffix: "projets",
    detailButton: "Voir la fiche →",
    featuredBadge: "Présent sur l’accueil",
    additionalBadge: "Projet additionnel",
  },
  // Déclare les textes français des pages détail.
  detail: {
    backHome: "← Retour à l’accueil",
    context: "Contexte",
    achievements: "Réalisations",
    technologies: "Technologies",
    gallery: "Galerie",
    zoomImage: "Agrandir l’image",
    closeZoom: "Fermer l’agrandissement",
  },
};

// Déclare le dictionnaire canonique de l’anglais.
const en: SiteTranslations = {
  // Déclare les textes anglais du hero.
  hero: {
    promise: "We take care of your image.",
    role: "Graphic designer and web developer",
    support:
      "I help brands, projects and digital presences with a visual approach that is refined, clear and built to last.",
    primaryCta: "View projects",
    secondaryCta: "Explore experience",
  },
  // Déclare les textes anglais de navigation.
  nav: {
    apropos: "About",
    experience: "Experience",
    projets: "Projects",
    competences: "Skills",
    services: "Services",
    contact: "Contact",
  },
  // Déclare les textes anglais de la section projets.
  projects: {
    label: "Work",
    titleLine1: "Projects &",
    titleLine2: "Portfolio",
    moreButton: "See more projects",
    detailButton: "View details →",
  },
  // Déclare les textes anglais de la page complète des projets.
  projectsPage: {
    backHome: "← Back to home",
    eyebrow: "All projects",
    titleLine1: "A complete view",
    titleLine2: "of the work.",
    intro:
      "This page gathers every project in the portfolio within the same visual language as the homepage, with a fuller reading but no stylistic break.",
    counterSuffix: "projects",
    detailButton: "View details →",
    featuredBadge: "Shown on homepage",
    additionalBadge: "Additional project",
  },
  // Déclare les textes anglais des pages détail.
  detail: {
    backHome: "← Back to home",
    context: "Context",
    achievements: "Achievements",
    technologies: "Technologies",
    gallery: "Gallery",
    zoomImage: "Zoom image",
    closeZoom: "Close zoom",
  },
};

// Déclare la table canonique des dictionnaires disponibles.
const TRANSLATIONS: Record<SupportedLocale, SiteTranslations> = {
  // Déclare le dictionnaire français.
  fr,
  // Déclare le dictionnaire anglais.
  en,
};

// Retourne le dictionnaire complet correspondant à la langue fournie.
export function getTranslations(locale: SupportedLocale): SiteTranslations {
  // Retourne le dictionnaire correspondant à la langue demandée.
  return TRANSLATIONS[locale];
}