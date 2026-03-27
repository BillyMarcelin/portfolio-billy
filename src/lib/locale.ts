// Importe l’accès serveur aux cookies dans l’App Router.
import { cookies } from "next/headers";

// Déclare la liste canonique des langues supportées.
export const SUPPORTED_LOCALES = ["fr", "en"] as const;

// Déclare le type littéral des langues supportées.
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Déclare la langue par défaut du portfolio.
export const DEFAULT_LOCALE: SupportedLocale = "fr";

// Déclare le nom du cookie utilisé pour mémoriser la langue choisie.
export const LOCALE_COOKIE_NAME = "portfolio-locale";

// Vérifie qu’une valeur donnée correspond exactement à une langue supportée.
export function isSupportedLocale(value: string): value is SupportedLocale {
  // Retourne vrai si la valeur existe dans la liste canonique.
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}

// Normalise une langue candidate comme "fr-CA" en "fr" si elle est supportée.
export function normalizeLocaleCandidate(value: string | null | undefined): SupportedLocale | null {
  // Retourne null immédiatement si la valeur n’existe pas.
  if (!value) {
    // Quitte la fonction avec null.
    return null;
  }

  // Nettoie la valeur reçue et la convertit en minuscules.
  const normalizedValue = value.trim().toLowerCase();

  // Retourne directement la valeur si elle est déjà supportée.
  if (isSupportedLocale(normalizedValue)) {
    // Retourne la valeur valide telle quelle.
    return normalizedValue;
  }

  // Extrait la langue de base avant un éventuel suffixe régional.
  const baseLanguage = normalizedValue.split("-")[0];

  // Retourne la langue de base si elle est supportée.
  if (isSupportedLocale(baseLanguage)) {
    // Retourne la langue de base valide.
    return baseLanguage;
  }

  // Retourne null si aucune langue supportée n’a été trouvée.
  return null;
}

// Lit la langue courante depuis le cookie serveur du portfolio.
export async function getCurrentLocale(): Promise<SupportedLocale> {
  // Lit le magasin de cookies côté serveur.
  const cookieStore = await cookies();

  // Lit la valeur brute du cookie de langue.
  const rawCookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  // Normalise la valeur lue depuis le cookie.
  const normalizedLocale = normalizeLocaleCandidate(rawCookieLocale);

  // Retourne la langue normalisée si elle est valide.
  if (normalizedLocale) {
    // Retourne la langue effectivement mémorisée.
    return normalizedLocale;
  }

  // Retourne la langue par défaut si aucun cookie valide n’existe.
  return DEFAULT_LOCALE;
}