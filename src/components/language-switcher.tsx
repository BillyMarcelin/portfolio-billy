"use client";

// Importe les hooks de navigation côté client de Next.js.
import { usePathname, useSearchParams } from "next/navigation";

// Importe le type d’événement souris de React.
import type { MouseEvent } from "react";

// Déclare la liste canonique des langues supportées.
const SUPPORTED_LOCALES = ["fr", "en"] as const;

// Déclare le type littéral des langues supportées.
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Déclare le libellé visible associé à chaque langue.
const LOCALE_LABELS: Record<SupportedLocale, string> = {
  // Déclare le libellé du français.
  fr: "FR",
  // Déclare le libellé de l’anglais.
  en: "EN",
};

// Déclare les propriétés minimales du sélecteur de langue.
type LanguageSwitcherProps = {
  // Déclare la langue actuellement active dans l’interface.
  currentLocale: SupportedLocale;
};

// Exporte le composant de sélection manuelle de langue.
export default function LanguageSwitcher({
  // Récupère la langue active courante.
  currentLocale,
}: LanguageSwitcherProps) {
  // Lit le chemin courant de la page.
  const pathname = usePathname();

  // Lit les paramètres de recherche courants.
  const searchParams = useSearchParams();

  // Déclare la fonction qui change la langue en rechargeant l’URL.
  const handleLocaleChange =
    // Reçoit la langue cible à appliquer.
    (nextLocale: SupportedLocale) =>
    // Reçoit l’événement de clic du bouton.
    (event: MouseEvent<HTMLButtonElement>) => {
      // Empêche tout comportement natif résiduel.
      event.preventDefault();

      // Ne fait rien si la langue choisie est déjà active.
      if (nextLocale === currentLocale) {
        // Quitte immédiatement la fonction.
        return;
      }

      // Reconstruit les paramètres de recherche courants dans un objet modifiable.
      const nextSearchParams = new URLSearchParams(searchParams.toString());

      // Injecte la langue voulue dans la query string.
      nextSearchParams.set("lang", nextLocale);

      // Construit l’URL cible complète.
      const nextUrl = `${pathname}?${nextSearchParams.toString()}`;

      // Recharge la page vers l’URL cible pour laisser le proxy poser le cookie.
      window.location.assign(nextUrl);
    };

  // Retourne l’interface du sélecteur de langue.
  return (
    // Déclare le conteneur du sélecteur.
    <div
      // Déclare le rôle sémantique du groupe.
      role="group"
      // Déclare le libellé d’accessibilité du groupe.
      aria-label="Sélecteur de langue"
      // Applique les styles minimaux du groupe.
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {/* Parcourt les langues supportées. */}
      {SUPPORTED_LOCALES.map((locale) => {
        // Déclare si la langue courante est active.
        const isActive = locale === currentLocale;

        // Retourne le bouton associé à cette langue.
        return (
          // Déclare le bouton de sélection de langue.
          <button
            // Déclare la clé stable du bouton.
            key={locale}
            // Déclare le type HTML du bouton.
            type="button"
            // Déclare l’action exécutée au clic.
            onClick={handleLocaleChange(locale)}
            // Déclare l’état pressé pour l’accessibilité.
            aria-pressed={isActive}
            // Déclare le libellé d’accessibilité du bouton.
            aria-label={`Choisir la langue ${locale}`}
            // Applique les styles minimaux du bouton.
            style={{
              border: isActive ? "1px solid rgba(196,147,63,0.38)" : "1px solid rgba(255,255,255,0.12)",
              background: isActive ? "rgba(196,147,63,0.12)" : "rgba(255,255,255,0.04)",
              color: isActive ? "#f5f1eb" : "rgba(245,241,235,0.72)",
              padding: "8px 12px",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              borderRadius: 3,
              cursor: isActive ? "default" : "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {/* Affiche le libellé court de la langue. */}
            {LOCALE_LABELS[locale]}
          </button>
        );
      })}
    </div>
  );
}