// Importe le type de requête Next.js utilisé par le proxy.
import type { NextRequest } from "next/server";

// Importe la réponse Next.js utilisée pour continuer ou rediriger la requête.
import { NextResponse } from "next/server";

// Déclare la liste canonique des langues supportées pour cette première version.
const SUPPORTED_LOCALES = ["fr", "en"] as const;

// Déclare le type littéral des langues supportées.
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Déclare la langue par défaut du portfolio.
const DEFAULT_LOCALE: SupportedLocale = "fr";

// Déclare le nom du cookie qui mémorise la préférence de langue.
const LOCALE_COOKIE_NAME = "portfolio-locale";

// Déclare la durée de conservation du cookie en secondes.
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

// Déclare la forme minimale d’un candidat de langue trié.
type WeightedLanguage = {
  // Déclare la valeur brute de langue lue depuis l’en-tête.
  value: string;
  // Déclare le poids de priorité de la langue.
  quality: number;
};

// Vérifie qu’une chaîne correspond exactement à une langue supportée.
function isSupportedLocale(value: string): value is SupportedLocale {
  // Retourne vrai si la valeur est présente dans la liste canonique.
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}

// Normalise une langue candidate comme "fr-CA" en "fr" si elle est supportée.
function normalizeLocaleCandidate(value: string | null | undefined): SupportedLocale | null {
  // Retourne null immédiatement si la valeur n’existe pas.
  if (!value) {
    return null;
  }

  // Normalise la casse et retire les espaces parasites.
  const normalizedValue = value.trim().toLowerCase();

  // Retourne la valeur directement si elle est déjà supportée.
  if (isSupportedLocale(normalizedValue)) {
    return normalizedValue;
  }

  // Extrait la base de langue avant le tiret éventuel.
  const baseLanguage = normalizedValue.split("-")[0];

  // Retourne la base si elle est supportée.
  if (isSupportedLocale(baseLanguage)) {
    return baseLanguage;
  }

  // Retourne null si aucune langue supportée n’a été trouvée.
  return null;
}

// Parse l’en-tête Accept-Language et retourne les langues triées par qualité décroissante.
function parseAcceptLanguageHeader(headerValue: string | null): WeightedLanguage[] {
  // Retourne une liste vide si l’en-tête est absent.
  if (!headerValue) {
    return [];
  }

  // Découpe l’en-tête en segments séparés par virgule.
  const rawSegments = headerValue.split(",");

  // Transforme chaque segment en langue pondérée.
  const weightedLanguages = rawSegments
    .map((segment) => {
      // Sépare la partie langue et la partie paramètres.
      const [rawLanguagePart, rawQualityPart] = segment.split(";");

      // Normalise la langue lue.
      const languageValue = rawLanguagePart.trim().toLowerCase();

      // Extrait la qualité numérique éventuelle.
      const parsedQuality = rawQualityPart?.trim().startsWith("q=")
        ? Number(rawQualityPart.trim().slice(2))
        : 1;

      // Déclare la qualité finale sécurisée.
      const safeQuality = Number.isFinite(parsedQuality) ? parsedQuality : 1;

      // Retourne l’objet pondéré pour cette langue.
      return {
        value: languageValue,
        quality: safeQuality,
      };
    })
    // Retire les valeurs vides éventuelles.
    .filter((item) => item.value.length > 0)
    // Trie les langues par priorité décroissante.
    .sort((left, right) => right.quality - left.quality);

  // Retourne la liste pondérée finale.
  return weightedLanguages;
}

// Résout la meilleure langue à partir de l’en-tête Accept-Language.
function resolveLocaleFromAcceptLanguage(headerValue: string | null): SupportedLocale {
  // Parse les langues candidates de l’en-tête.
  const weightedLanguages = parseAcceptLanguageHeader(headerValue);

  // Parcourt les langues candidates dans l’ordre de priorité.
  for (const weightedLanguage of weightedLanguages) {
    // Normalise la langue candidate courante.
    const normalizedLocale = normalizeLocaleCandidate(weightedLanguage.value);

    // Retourne la première langue supportée trouvée.
    if (normalizedLocale) {
      return normalizedLocale;
    }
  }

  // Retourne la langue par défaut si rien n’est exploitable.
  return DEFAULT_LOCALE;
}

// Applique le cookie de langue sur une réponse Next.js.
function applyLocaleCookie(response: NextResponse, locale: SupportedLocale) {
  // Définit le cookie persistant de préférence de langue.
  response.cookies.set({
    name: LOCALE_COOKIE_NAME,
    value: locale,
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
  });
}

// Exporte le proxy principal exécuté avant le rendu des routes ciblées.
export function proxy(request: NextRequest) {
  // Lit l’URL enrichie de la requête courante.
  const requestUrl = request.nextUrl;

  // Lit le choix manuel éventuel fourni en query string.
  const manualLocaleFromQuery = normalizeLocaleCandidate(requestUrl.searchParams.get("lang"));

  // Lit la préférence déjà mémorisée dans le cookie.
  const localeFromCookie = normalizeLocaleCandidate(request.cookies.get(LOCALE_COOKIE_NAME)?.value);

  // Si un choix manuel valide est présent dans l’URL, il devient prioritaire.
  if (manualLocaleFromQuery) {
    // Clone l’URL courante pour nettoyer la query string.
    const cleanUrl = requestUrl.clone();

    // Supprime le paramètre lang de l’URL finale.
    cleanUrl.searchParams.delete("lang");

    // Crée une redirection propre vers l’URL nettoyée.
    const response = NextResponse.redirect(cleanUrl);

    // Persiste le choix manuel dans le cookie.
    applyLocaleCookie(response, manualLocaleFromQuery);

    // Retourne immédiatement la redirection.
    return response;
  }

  // Si un cookie valide existe déjà, on le conserve sans rien modifier.
  if (localeFromCookie) {
    // Laisse passer la requête telle quelle.
    return NextResponse.next();
  }

  // Résout la langue à partir de l’en-tête Accept-Language du navigateur.
  const detectedLocale = resolveLocaleFromAcceptLanguage(request.headers.get("accept-language"));

  // Crée la réponse de passage standard.
  const response = NextResponse.next();

  // Mémorise la langue détectée dans le cookie pour les requêtes suivantes.
  applyLocaleCookie(response, detectedLocale);

  // Retourne la réponse enrichie du cookie.
  return response;
}

// Exporte la configuration du proxy pour exclure les assets et routes non concernées.
export const config = {
  // Déclare les chemins sur lesquels le proxy doit s’exécuter.
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};