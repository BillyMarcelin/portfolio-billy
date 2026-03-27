"use client";

// Importe le composant Link de Next.js pour la navigation interne.
import Link from "next/link";

// Importe les types React utiles aux composants et aux styles inline.
import type {
  ChangeEvent,
  CSSProperties,
  FormEvent,
  ReactNode,
  RefObject,
} from "react";

// Importe les hooks React nécessaires au comportement de la page.
import { useEffect, useRef, useState } from "react";

// Importe le sélecteur de langue client.
import LanguageSwitcher from "@/components/language-switcher";

// Importe les types métier utiles aux composants locaux.
import type {
  EducationEntry,
  Experience,
  HeroStat,
  HomePageCopy,
  LanguageEntry,
  NavItem,
  Project,
  Service,
  Skill,
} from "@/data/portfolio";

// Importe les helpers localisés centralisés du portfolio.
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  GITHUB_URL,
  getLocalizedAboutParagraphs,
  getLocalizedEducation,
  getLocalizedExperiences,
  getLocalizedHeroDescription,
  getLocalizedHeroStats,
  getLocalizedHomePageCopy,
  getLocalizedLanguages,
  getLocalizedNavItems,
  getLocalizedProjects,
  getLocalizedServices,
  getLocalizedSkills,
  getLocalizedTools,
} from "@/data/portfolio";

// Importe le type de locale supportée.
import type { SupportedLocale } from "@/lib/locale";

// Importe le dictionnaire de traductions d’interface encore utilisé par la page.
import { getTranslations } from "@/lib/translations";

// Déclare la palette et les constantes déjà présentes dans la page.
const S = {
  // Déclare la couleur marine principale.
  navy: "#0b1622",
  // Déclare la variante marine secondaire.
  navyL: "#122033",
  // Déclare la couleur or principale.
  gold: "#c4933f",
  // Déclare la variante or claire.
  goldL: "#e0b86a",
  // Déclare la couleur texte principale.
  white: "#f5f1eb",
  // Déclare la couleur texte atténuée.
  muted: "rgba(245,241,235,0.6)",
  // Déclare une bordure standard claire.
  border: "rgba(255, 255, 255, 0.12)",
  // Déclare une variante or pâle.
  goldPale: "rgba(196,147,63,0.12)",
  // Déclare la largeur maximale du contenu.
  maxWidth: 1100,
} as const;

// Déclare le nom du cookie de langue utilisé côté client.
const LOCALE_COOKIE_NAME = "portfolio-locale";

// Déclare le type minimal des champs du formulaire de contact.
type ContactFormValues = {
  // Déclare le nom du contact.
  name: string;
  // Déclare l’email du contact.
  email: string;
  // Déclare le message du contact.
  message: string;
};

// Déclare les états d’envoi du formulaire.
type ContactSubmissionStatus = "idle" | "submitting" | "success" | "error";

// Vérifie si une valeur correspond à une langue supportée.
function isSupportedLocale(value: string): value is SupportedLocale {
  // Retourne vrai si la valeur est française ou anglaise.
  return value === "fr" || value === "en";
}

// Normalise une langue côté client.
function normalizeRuntimeLocale(value: string | null | undefined): SupportedLocale | null {
  // Retourne null si aucune valeur n’est fournie.
  if (!value) {
    // Quitte immédiatement la fonction.
    return null;
  }

  // Convertit la valeur en minuscules et retire les espaces parasites.
  const normalizedValue = value.trim().toLowerCase();

  // Retourne la valeur directement si elle est déjà supportée.
  if (isSupportedLocale(normalizedValue)) {
    // Retourne la locale valide.
    return normalizedValue;
  }

  // Extrait la langue de base avant le suffixe régional éventuel.
  const baseLanguage = normalizedValue.split("-")[0];

  // Retourne la langue de base si elle est supportée.
  if (isSupportedLocale(baseLanguage)) {
    // Retourne la langue de base valide.
    return baseLanguage;
  }

  // Retourne null si rien n’est supporté.
  return null;
}

// Lit la valeur d’un cookie côté navigateur.
function readCookieValue(name: string): string | null {
  // Retourne null si le document n’existe pas côté runtime.
  if (typeof document === "undefined") {
    // Quitte la fonction avec null.
    return null;
  }

  // Découpe tous les cookies disponibles.
  const cookieEntries = document.cookie.split(";");

  // Parcourt les cookies existants.
  for (const cookieEntry of cookieEntries) {
    // Nettoie l’entrée courante.
    const trimmedEntry = cookieEntry.trim();

    // Construit le préfixe recherché.
    const expectedPrefix = `${name}=`;

    // Retourne la valeur si le cookie recherché correspond.
    if (trimmedEntry.startsWith(expectedPrefix)) {
      // Retourne la valeur décodée du cookie.
      return decodeURIComponent(trimmedEntry.slice(expectedPrefix.length));
    }
  }

  // Retourne null si le cookie n’a pas été trouvé.
  return null;
}

// Résout la locale active côté client.
function resolveClientLocale(): SupportedLocale {
  // Lit d’abord la préférence déjà mémorisée en cookie.
  const localeFromCookie = normalizeRuntimeLocale(readCookieValue(LOCALE_COOKIE_NAME));

  // Retourne la locale du cookie si elle existe.
  if (localeFromCookie) {
    // Retourne la locale mémorisée.
    return localeFromCookie;
  }

  // Lit ensuite la langue du navigateur si disponible.
  const localeFromNavigator =
    typeof navigator !== "undefined" ? normalizeRuntimeLocale(navigator.language) : null;

  // Retourne la locale du navigateur si elle est supportée.
  if (localeFromNavigator) {
    // Retourne la locale détectée.
    return localeFromNavigator;
  }

  // Retourne le français par défaut.
  return "fr";
}

// Retourne le texte de progression du formulaire selon la langue.
function getContactSubmittingLabel(locale: SupportedLocale): string {
  // Retourne la version anglaise si nécessaire.
  if (locale === "en") {
    // Retourne le texte anglais.
    return "Sending...";
  }

  // Retourne la version française par défaut.
  return "Envoi...";
}

// Retourne le message de succès du formulaire selon la langue.
function getContactSuccessMessage(locale: SupportedLocale): string {
  // Retourne la version anglaise si nécessaire.
  if (locale === "en") {
    // Retourne le texte anglais.
    return "Your message has been sent successfully.";
  }

  // Retourne la version française par défaut.
  return "Votre message a bien été envoyé.";
}

// Retourne le message d’erreur du formulaire selon la langue et le code reçu.
function getContactErrorMessage(locale: SupportedLocale, errorCode?: string): string {
  // Retourne une version anglaise plus précise pour les erreurs de validation.
  if (locale === "en") {
    // Retourne un message adapté aux erreurs de validation attendues.
    if (
      errorCode === "contact-name-required" ||
      errorCode === "contact-email-required" ||
      errorCode === "contact-message-required" ||
      errorCode === "contact-email-invalid"
    ) {
      // Retourne le message anglais de validation.
      return "Please verify the form fields and try again.";
    }

    // Retourne le message anglais générique.
    return "The message could not be sent right now. Please try again.";
  }

  // Retourne une version française plus précise pour les erreurs de validation.
  if (
    errorCode === "contact-name-required" ||
    errorCode === "contact-email-required" ||
    errorCode === "contact-message-required" ||
    errorCode === "contact-email-invalid"
  ) {
    // Retourne le message français de validation.
    return "Veuillez vérifier les champs du formulaire puis réessayer.";
  }

  // Retourne le message français générique.
  return "Le message n’a pas pu être envoyé pour le moment. Veuillez réessayer.";
}

// Déclare le hook qui détecte l’entrée d’un élément dans le viewport.
function useInView<T extends HTMLElement>(ref: RefObject<T | null>, threshold = 0.15) {
  // Déclare l’état de visibilité courant.
  const [visible, setVisible] = useState(false);

  // Monte l’observateur d’intersection.
  useEffect(() => {
    // Crée l’observateur d’intersection.
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Rend l’élément visible lorsqu’il entre dans le viewport.
        if (entry.isIntersecting) {
          // Active la visibilité.
          setVisible(true);
          // Coupe l’observation après la première entrée.
          observer.disconnect();
        }
      },
      { threshold },
    );

    // Observe l’élément si la référence existe.
    if (ref.current) {
      // Commence l’observation.
      observer.observe(ref.current);
    }

    // Nettoie l’observateur au démontage.
    return () => {
      // Déconnecte proprement l’observateur.
      observer.disconnect();
    };
  }, [ref, threshold]);

  // Retourne l’état de visibilité courant.
  return visible;
}

// Déclare le composant de montée douce.
function FadeUp({
  // Déclare le contenu enfant.
  children,
  // Déclare le délai d’animation.
  delay = 0,
  // Déclare les styles additionnels optionnels.
  style = {},
}: {
  // Déclare le type du contenu enfant.
  children: ReactNode;
  // Déclare le type du délai.
  delay?: number;
  // Déclare le type des styles additionnels.
  style?: CSSProperties;
}) {
  // Déclare la référence du wrapper observé.
  const ref = useRef<HTMLDivElement | null>(null);

  // Récupère l’état de visibilité du wrapper.
  const visible = useInView(ref);

  // Retourne le wrapper animé.
  return (
    // Déclare le conteneur animé.
    <div
      // Relie la référence à l’élément rendu.
      ref={ref}
      // Applique l’animation d’apparition.
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
        ...style,
      }}
    >
      {/* Rend le contenu enfant. */}
      {children}
    </div>
  );
}

// Déclare la barre animée de compétence.
function AnimatedBar({
  // Déclare le niveau cible.
  level,
  // Déclare le délai d’animation.
  delay = 0,
}: {
  // Déclare le type du niveau.
  level: number;
  // Déclare le type du délai.
  delay?: number;
}) {
  // Déclare la largeur courante de la barre.
  const [width, setWidth] = useState(0);

  // Déclare la référence du conteneur observé.
  const ref = useRef<HTMLDivElement | null>(null);

  // Récupère l’état de visibilité de la barre.
  const visible = useInView(ref, 0.3);

  // Lance l’animation lorsque la barre devient visible.
  useEffect(() => {
    // Sort immédiatement si la barre n’est pas visible.
    if (!visible) {
      // Quitte l’effet sans rien faire.
      return;
    }

    // Déclare le timer de départ différé.
    const timeout = window.setTimeout(() => {
      // Applique la largeur finale.
      setWidth(level);
    }, delay);

    // Nettoie le timer au démontage.
    return () => {
      // Annule le timer si nécessaire.
      window.clearTimeout(timeout);
    };
  }, [delay, level, visible]);

  // Retourne la piste et la barre animée.
  return (
    // Déclare la piste de fond.
    <div
      // Relie la référence à la piste.
      ref={ref}
      // Applique les styles de la piste.
      style={{ flex: 1, margin: "0 14px", height: 2, background: "rgba(255,255,255,0.05)" }}
    >
      {/* Déclare la barre colorée animée. */}
      <div
        // Applique les styles de la barre.
        style={{
          height: "100%",
          width: `${width}%`,
          background: S.gold,
          transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  );
}

// Déclare le label de section.
function SectionLabel({
  // Déclare le texte visible du label.
  text,
}: {
  // Déclare le type du texte.
  text: string;
}) {
  // Retourne le label de section.
  return (
    // Déclare la ligne du label.
    <div
      // Applique les styles du label.
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: S.gold,
        marginBottom: 20,
      }}
    >
      {/* Déclare le filet horizontal du label. */}
      <div style={{ width: 28, height: 1, background: S.gold }} />
      {/* Affiche le texte du label. */}
      {text}
    </div>
  );
}

// Déclare le grand titre de section.
function SectionTitle({
  // Déclare la première ligne du titre.
  line1,
  // Déclare la deuxième ligne du titre.
  line2,
}: {
  // Déclare le type de la première ligne.
  line1: string;
  // Déclare le type de la deuxième ligne.
  line2: string;
}) {
  // Retourne le titre de section.
  return (
    // Déclare le titre principal.
    <h2
      // Applique les styles du titre.
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "clamp(2rem,5vw,3.2rem)",
        fontWeight: 300,
        lineHeight: 1.1,
        marginBottom: 56,
        color: S.white,
      }}
    >
      {/* Affiche la première ligne. */}
      {line1}
      {/* Force un retour ligne. */}
      <br />
      {/* Affiche la deuxième ligne renforcée. */}
      <strong style={{ fontWeight: 700 }}>{line2}</strong>
    </h2>
  );
}

// Déclare le bouton réutilisable.
function Btn({
  // Déclare la cible du bouton.
  href,
  // Déclare le contenu visible du bouton.
  children,
  // Déclare la variante du bouton.
  primary = false,
}: {
  // Déclare le type du href.
  href: string;
  // Déclare le type du contenu.
  children: ReactNode;
  // Déclare le type de la variante.
  primary?: boolean;
}) {
  // Retourne le lien stylisé en bouton.
  return (
    // Déclare le lien principal ou secondaire.
    <a href={href} className={`liq-btn ${primary ? "primary" : "secondary"}`}>
      {/* Place le contenu du bouton dans le span interne. */}
      <span>{children}</span>
    </a>
  );
}

// Déclare la navigation principale.
function Nav({
  // Déclare les items de navigation visibles.
  navItems,
  // Déclare la locale courante.
  currentLocale,
}: {
  // Déclare le type des items de navigation.
  navItems: NavItem[];
  // Déclare le type de la locale courante.
  currentLocale: SupportedLocale;
}) {
  // Déclare l’état de compression du header.
  const [scrolled, setScrolled] = useState(false);

  // Observe la position de scroll.
  useEffect(() => {
    // Déclare la fonction de suivi du scroll.
    const onScroll = () => {
      // Met à jour l’état selon la position verticale.
      setScrolled(window.scrollY > 40);
    };

    // Attache l’écouteur de scroll.
    window.addEventListener("scroll", onScroll);

    // Nettoie l’écouteur au démontage.
    return () => {
      // Retire l’écouteur de scroll.
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Retourne la barre de navigation fixe.
  return (
    // Déclare le nav principal.
    <nav
      // Applique les styles dynamiques du nav.
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.4s",
        background: scrolled ? "rgba(11,22,34,0.45)" : "transparent",
        backdropFilter: scrolled ? "blur(52px) saturate(260%) brightness(115%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(52px) saturate(260%) brightness(115%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.14)" : "none",
        boxShadow: scrolled ? "inset 0 -1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.3)" : "none",
      }}
    >
      {/* Déclare le conteneur interne du nav. */}
      <div
        // Applique les styles du conteneur interne.
        style={{
          maxWidth: S.maxWidth,
          margin: "0 auto",
          padding: scrolled ? "15px 60px" : "30px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "all 0.3s",
          gap: 24,
        }}
      >
        {/* Affiche la signature principale. */}
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600 }}>
          {/* Affiche le nom. */}
          Billy Marcelin
          {/* Affiche le point or. */}
          <span style={{ color: S.gold }}>.</span>
        </div>

        {/* Déclare la zone droite du nav. */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* Déclare la zone des liens du nav. */}
          <div style={{ display: "flex", gap: 32 }}>
            {/* Parcourt les liens du nav. */}
            {navItems.map((item: NavItem) => (
              // Affiche chaque lien du nav.
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{
                  color: S.muted,
                  textDecoration: "none",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(event) => {
                  // Éclaircit la couleur au survol.
                  event.currentTarget.style.color = S.white;
                }}
                onMouseLeave={(event) => {
                  // Restaure la couleur après survol.
                  event.currentTarget.style.color = S.muted;
                }}
              >
                {/* Affiche le libellé du lien. */}
                {item.label}
              </a>
            ))}
          </div>

          {/* Affiche le sélecteur de langue. */}
          <LanguageSwitcher currentLocale={currentLocale} />
        </div>
      </div>
    </nav>
  );
}

// Déclare les textes du hero attendus.
type HeroTexts = {
  // Déclare la ligne d’accroche visible.
  eyebrow: string;
  // Déclare l’identité affichée.
  identity: string;
  // Déclare la ligne métier visible.
  role: string;
  // Déclare le texte du CTA principal.
  primaryCta: string;
  // Déclare le texte du CTA secondaire.
  secondaryCta: string;
};

// Déclare le hero principal.
function Hero({
  // Déclare les textes traduits du hero.
  texts,
  // Déclare la description localisée du hero.
  heroDescription,
  // Déclare les statistiques localisées du hero.
  heroStats,
}: {
  // Déclare le type des textes traduits.
  texts: HeroTexts;
  // Déclare le type de la description localisée.
  heroDescription: string;
  // Déclare le type des statistiques localisées.
  heroStats: HeroStat[];
}) {
  // Retourne la section hero.
  return (
    // Déclare la section hero.
    <section
      // Applique les styles du hero.
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
        background: [
          "radial-gradient(ellipse 32% 40% at 94% 8%, rgba(255,220,95,0.60) 0%, rgba(230,160,40,0.30) 40%, transparent 65%)",
          "radial-gradient(ellipse 58% 65% at 96% 15%, rgba(205,125,20,0.22) 0%, rgba(160,90,10,0.08) 52%, transparent 70%)",
          "radial-gradient(ellipse 82% 90% at 100% 22%, rgba(170,95,12,0.12) 0%, rgba(120,65,5,0.04) 55%, transparent 72%)",
          "radial-gradient(ellipse 110% 120% at 105% 30%, rgba(130,70,8,0.07) 0%, transparent 65%)",
          "#0b1622",
        ].join(", "),
      }}
    >
      {/* Déclare le conteneur du hero. */}
      <div
        // Applique les styles du conteneur du hero.
        style={{
          maxWidth: S.maxWidth,
          margin: "0 auto",
          padding: "0 60px",
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Déclare le panneau principal du hero. */}
        <div className="glass-panel" style={{ width: "100%", padding: "80px", borderRadius: "6px" }}>
          {/* Déclare la ligne supérieure du hero. */}
          <div
            className="hero-eyebrow"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: S.gold,
              marginBottom: 28,
            }}
          >
            {/* Déclare le filet or du hero. */}
            <div style={{ width: 36, height: 1, background: S.gold }} />
            {/* Affiche l’accroche du hero. */}
            {texts.eyebrow}
          </div>

          {/* Déclare le titre principal du hero. */}
          <h1
            className="hero-h1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3.5rem, 8vw, 6.2rem)",
              fontWeight: 300,
              lineHeight: 1,
              marginBottom: 12,
            }}
          >
            {/* Affiche l’identité principale. */}
            <strong style={{ fontWeight: 700, display: "block" }}>{texts.identity}</strong>
            {/* Affiche la spécialité en italique. */}
            <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.88)", fontWeight: 300 }}>{texts.role}</em>
          </h1>

          {/* Affiche la description du hero. */}
          <p
            className="hero-desc"
            style={{
              fontSize: "1rem",
              color: S.muted,
              margin: "28px 0 48px",
              maxWidth: 560,
              lineHeight: 1.85,
            }}
          >
            {heroDescription}
          </p>

          {/* Déclare la zone des CTA du hero. */}
          <div className="hero-ctas" style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {/* Affiche le bouton vers les projets. */}
            <Btn href="#projets" primary>
              {texts.primaryCta}
            </Btn>

            {/* Affiche le bouton vers le parcours. */}
            <Btn href="#experience">{texts.secondaryCta}</Btn>
          </div>
        </div>

        {/* Déclare la ligne des statistiques du hero. */}
        <div className="hero-stats" style={{ marginTop: 20, display: "flex", justifyContent: "flex-end", gap: 12 }}>
          {/* Parcourt les statistiques du hero. */}
          {heroStats.map(([value, label]: HeroStat) => (
            // Affiche chaque statistique du hero.
            <div key={label} className="glass-panel" style={{ textAlign: "center", padding: "20px 30px", minWidth: 138 }}>
              {/* Affiche la valeur principale. */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.2rem",
                  fontWeight: 600,
                  color: S.gold,
                  lineHeight: 1,
                }}
              >
                {value}
              </div>

              {/* Affiche le libellé secondaire. */}
              <div
                style={{
                  fontSize: "0.58rem",
                  color: "rgba(245,241,235,0.5)",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginTop: 7,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Déclare la section À propos.
function About({
  // Déclare les paragraphes localisés À propos.
  paragraphs,
  // Déclare les formations localisées.
  education,
  // Déclare les langues localisées.
  languages,
  // Déclare la copie locale de la page.
  pageCopy,
}: {
  // Déclare le type des paragraphes localisés.
  paragraphs: string[];
  // Déclare le type des formations localisées.
  education: EducationEntry[];
  // Déclare le type des langues localisées.
  languages: LanguageEntry[];
  // Déclare le type de la copie locale.
  pageCopy: HomePageCopy;
}) {
  // Retourne la section À propos.
  return (
    // Déclare la section À propos.
    <section id="apropos" style={{ padding: "120px 0", background: "#091018" }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Déclare la grille principale. */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "80px" }}>
          {/* Anime la colonne gauche. */}
          <FadeUp>
            {/* Déclare le panneau principal de la colonne gauche. */}
            <div className="glass-panel" style={{ padding: "60px" }}>
              {/* Affiche le titre principal. */}
              <SectionTitle line1={pageCopy.aboutTitleLine1} line2={pageCopy.aboutTitleLine2} />

              {/* Parcourt les paragraphes visibles. */}
              {paragraphs.map((paragraph: string) => (
                // Affiche chaque paragraphe.
                <p key={paragraph} style={{ color: S.muted, marginBottom: 20, fontSize: "0.95rem", lineHeight: 1.8 }}>
                  {paragraph}
                </p>
              ))}

              {/* Déclare la zone des actions. */}
              <div style={{ marginTop: 36, display: "flex", gap: 20 }}>
                {/* Affiche le bouton mail. */}
                <Btn href={`mailto:${CONTACT_EMAIL}`} primary>
                  {CONTACT_EMAIL}
                </Btn>

                {/* Affiche le bouton GitHub. */}
                <Btn href={GITHUB_URL}>GitHub →</Btn>
              </div>
            </div>
          </FadeUp>

          {/* Anime la colonne droite. */}
          <FadeUp delay={0.2}>
            {/* Déclare la colonne contextuelle droite. */}
            <div style={{ paddingTop: "20px" }}>
              {/* Affiche le titre Formation. */}
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: S.gold,
                  letterSpacing: "0.2em",
                  marginBottom: "30px",
                  textTransform: "uppercase",
                }}
              >
                {pageCopy.educationLabel}
              </div>

              {/* Parcourt les entrées de formation. */}
              {education.map((entry: EducationEntry) => (
                // Affiche chaque entrée de formation.
                <div
                  key={`${entry.year}-${entry.degree}`}
                  style={{
                    marginBottom: "35px",
                    paddingLeft: "20px",
                    borderLeft: "1px solid rgba(255,255,255,0.1)",
                    position: "relative",
                  }}
                >
                  {/* Affiche le point de timeline. */}
                  <div
                    style={{
                      position: "absolute",
                      left: -4,
                      top: 6,
                      width: 7,
                      height: 7,
                      border: `1px solid ${S.gold}`,
                      background: "#091018",
                      borderRadius: "50%",
                    }}
                  />

                  {/* Affiche l’année. */}
                  <div style={{ fontSize: 11, color: S.gold }}>{entry.year}</div>

                  {/* Affiche le diplôme. */}
                  <div style={{ fontSize: "1rem", fontWeight: 600, margin: "5px 0" }}>{entry.degree}</div>

                  {/* Affiche l’établissement. */}
                  <div style={{ fontSize: "0.85rem", color: S.muted }}>{entry.school}</div>
                </div>
              ))}

              {/* Affiche le titre Langues. */}
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: S.gold,
                  letterSpacing: "0.2em",
                  marginTop: "50px",
                  marginBottom: "30px",
                  textTransform: "uppercase",
                }}
              >
                {pageCopy.languagesLabel}
              </div>

              {/* Parcourt les langues visibles. */}
              {languages.map((language: LanguageEntry) => (
                // Affiche chaque langue.
                <div
                  key={language.lang}
                  style={{
                    marginBottom: "20px",
                    paddingLeft: "20px",
                    borderLeft: "1px solid rgba(255,255,255,0.1)",
                    position: "relative",
                  }}
                >
                  {/* Affiche le point de timeline. */}
                  <div
                    style={{
                      position: "absolute",
                      left: -4,
                      top: 6,
                      width: 7,
                      height: 7,
                      border: `1px solid ${S.gold}`,
                      background: "#091018",
                      borderRadius: "50%",
                    }}
                  />

                  {/* Affiche le nom de la langue. */}
                  <div style={{ fontSize: "1rem", fontWeight: 600, color: S.white }}>{language.lang}</div>

                  {/* Affiche le niveau de langue. */}
                  <div style={{ fontSize: "0.85rem", color: S.muted }}>{language.level}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// Déclare la section Expérience.
function ExperienceSection({
  // Déclare les expériences localisées.
  experiences,
  // Déclare la copie locale de la page.
  pageCopy,
}: {
  // Déclare le type des expériences localisées.
  experiences: Experience[];
  // Déclare le type de la copie locale.
  pageCopy: HomePageCopy;
}) {
  // Retourne la section Expérience.
  return (
    // Déclare la section Expérience.
    <section id="experience" style={{ padding: "120px 0", background: S.navy }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Anime le label de section. */}
        <FadeUp>
          {/* Affiche le label de section. */}
          <SectionLabel text={pageCopy.experienceSectionLabel} />
        </FadeUp>

        {/* Anime le titre de section. */}
        <FadeUp delay={0.1}>
          {/* Affiche le titre de section. */}
          <SectionTitle line1={pageCopy.experienceTitleLine1} line2={pageCopy.experienceTitleLine2} />
        </FadeUp>

        {/* Déclare la colonne verticale des expériences. */}
        <div style={{ position: "relative" }}>
          {/* Affiche la ligne verticale de timeline. */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.05)" }} />

          {/* Parcourt les expériences. */}
          {experiences.map((experience: Experience, index: number) => (
            // Anime chaque expérience.
            <FadeUp key={experience.id} delay={index * 0.1}>
              {/* Déclare le lien principal du bloc expérience. */}
              <Link
                href={experience.href}
                aria-label={`Ouvrir la fiche de l’expérience ${experience.company}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {/* Déclare le bloc d’expérience. */}
                <div style={{ paddingLeft: 48, paddingBottom: 50, position: "relative", cursor: "pointer" }}>
                  {/* Affiche le point de timeline. */}
                  <div
                    style={{
                      position: "absolute",
                      left: -4,
                      top: 8,
                      width: 9,
                      height: 9,
                      background: S.gold,
                      borderRadius: "50%",
                      boxShadow: `0 0 10px ${S.gold}`,
                    }}
                  />

                  {/* Déclare la ligne haute de l’expérience. */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
                    {/* Affiche le nom de la structure. */}
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 600 }}>{experience.company}</div>

                    {/* Affiche la période de l’expérience. */}
                    <div
                      style={{
                        fontSize: 10,
                        color: S.white,
                        fontWeight: 700,
                        background: "rgba(255,255,255,0.05)",
                        padding: "4px 12px",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {experience.period}
                    </div>
                  </div>

                  {/* Affiche le rôle. */}
                  <div style={{ fontSize: "0.8rem", color: S.gold, marginBottom: 16, fontWeight: 600, letterSpacing: "0.05em" }}>{experience.role}</div>

                  {/* Déclare la liste des points. */}
                  <ul style={{ listStyle: "none" }}>
                    {/* Parcourt les points visibles. */}
                    {experience.points.map((point: string) => (
                      // Affiche chaque point.
                      <li
                        key={point}
                        style={{
                          fontSize: "0.88rem",
                          color: S.muted,
                          lineHeight: 1.8,
                          paddingLeft: 16,
                          position: "relative",
                          marginBottom: 6,
                        }}
                      >
                        {/* Affiche la puce. */}
                        <span style={{ position: "absolute", left: 0, color: S.gold }}>•</span>
                        {/* Affiche le texte du point. */}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// Déclare les textes traduits de la section projets.
type ProjectsTexts = {
  // Déclare le label de section.
  label: string;
  // Déclare la première ligne du titre.
  titleLine1: string;
  // Déclare la deuxième ligne du titre.
  titleLine2: string;
  // Déclare le texte du bouton secondaire.
  moreButton: string;
};

// Déclare la section Projets.
function ProjectsSection({
  // Déclare les textes traduits de la section.
  texts,
  // Déclare les projets localisés de l’accueil.
  featuredProjects,
}: {
  // Déclare le type des textes traduits.
  texts: ProjectsTexts;
  // Déclare le type des projets localisés.
  featuredProjects: Project[];
}) {
  // Retourne la section Projets.
  return (
    // Déclare la section Projets.
    <section id="projets" style={{ padding: "120px 0", background: "#091018" }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Anime le label de section. */}
        <FadeUp>
          {/* Affiche le label de section. */}
          <SectionLabel text={texts.label} />
        </FadeUp>

        {/* Anime la ligne titre + bouton de la section. */}
        <FadeUp delay={0.1}>
          {/* Déclare la ligne du titre et du bouton. */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 24,
              flexWrap: "wrap",
              marginBottom: 56,
            }}
          >
            {/* Déclare le bloc titre de la section. */}
            <div>
              {/* Affiche le titre de section. */}
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2rem,5vw,3.2rem)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  marginBottom: 0,
                  color: S.white,
                }}
              >
                {/* Affiche la première ligne du titre. */}
                {texts.titleLine1}
                {/* Force un retour ligne. */}
                <br />
                {/* Affiche la deuxième ligne renforcée. */}
                <strong style={{ fontWeight: 700 }}>{texts.titleLine2}</strong>
              </h2>
            </div>

            {/* Déclare la zone du bouton vers la page complète des projets. */}
            <div>
              {/* Affiche le bouton vers la page complète des projets. */}
              <Btn href="/projets">{texts.moreButton}</Btn>
            </div>
          </div>
        </FadeUp>

        {/* Déclare la grille des projets. */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 25 }}>
          {/* Parcourt uniquement les quatre projets de l’accueil. */}
          {featuredProjects.map((project: Project, index: number) => (
            // Anime chaque carte projet.
            <FadeUp key={project.id} delay={(index % 2) * 0.1}>
              {/* Affiche la carte projet. */}
              <ProjectCard project={project} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// Déclare la carte d’un projet.
function ProjectCard({
  // Déclare le projet reçu.
  project,
}: {
  // Déclare le type du projet reçu.
  project: Project;
}) {
  // Déclare l’état de survol de la carte.
  const [hovered, setHovered] = useState(false);

  // Retourne la carte projet.
  return (
    // Déclare le lien principal de la carte projet.
    <Link
      href={project.href}
      aria-label={`Ouvrir la fiche du projet ${project.title}`}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        height: "100%",
      }}
      onMouseEnter={() => {
        // Active l’état de survol.
        setHovered(true);
      }}
      onMouseLeave={() => {
        // Désactive l’état de survol.
        setHovered(false);
      }}
    >
      {/* Déclare le conteneur principal de la carte. */}
      <div
        className="glass-panel"
        style={{
          padding: "50px",
          height: "100%",
          transition: "all 0.4s",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Déclare la ligne or du haut. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: S.gold,
            transform: hovered ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
            transition: "transform 0.5s ease",
          }}
        />

        {/* Affiche le numéro éditorial. */}
        <div style={{ fontSize: 10, color: S.gold, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 20 }}>{project.num}</div>

        {/* Affiche le titre du projet. */}
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.8rem",
            fontWeight: 600,
            marginBottom: 12,
            color: S.white,
          }}
        >
          {project.title}
        </h3>

        {/* Affiche la nature du projet. */}
        <div style={{ fontSize: 10, color: S.muted, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18 }}>{project.type}</div>

        {/* Affiche la description du projet. */}
        <p style={{ fontSize: "0.9rem", color: S.muted, lineHeight: 1.8 }}>{project.desc}</p>

        {/* Déclare la zone des tags. */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
          {/* Parcourt les tags du projet. */}
          {project.tags.map((tag: string) => (
            // Affiche chaque tag.
            <span
              key={tag}
              className="glass-panel"
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: S.white,
                padding: "4px 12px",
                borderRadius: "2px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

// Déclare la section Compétences.
function SkillsSection({
  // Déclare les compétences localisées.
  skills,
  // Déclare les outils localisés.
  tools,
  // Déclare la copie locale de la page.
  pageCopy,
}: {
  // Déclare le type des compétences localisées.
  skills: Skill[];
  // Déclare le type des outils localisés.
  tools: string[];
  // Déclare le type de la copie locale.
  pageCopy: HomePageCopy;
}) {
  // Retourne la section Compétences.
  return (
    // Déclare la section Compétences.
    <section id="competences" style={{ padding: "120px 0", background: S.navy }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Anime le label de section. */}
        <FadeUp>
          {/* Affiche le label de section. */}
          <SectionLabel text={pageCopy.skillsSectionLabel} />
        </FadeUp>

        {/* Déclare la grille principale de la section. */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          {/* Anime la colonne gauche. */}
          <FadeUp delay={0.15}>
            {/* Déclare le panneau principal d’expertise. */}
            <div className="glass-panel" style={{ padding: "50px" }}>
              {/* Affiche le titre principal. */}
              <SectionTitle line1={pageCopy.skillsTitleLine1} line2={pageCopy.skillsTitleLine2} />

              {/* Parcourt les compétences. */}
              {skills.map((skill: Skill, index: number) => (
                // Affiche chaque ligne de compétence.
                <div key={skill.name} style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                  {/* Affiche le nom de la compétence. */}
                  <span style={{ fontSize: "0.88rem", color: S.white, fontWeight: 600, minWidth: 180 }}>{skill.name}</span>

                  {/* Affiche la barre animée. */}
                  <AnimatedBar level={skill.level} delay={index * 80} />

                  {/* Affiche le pourcentage. */}
                  <span style={{ fontSize: 10, color: S.muted, fontWeight: 700, minWidth: 60, textAlign: "right" }}>{skill.level}%</span>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Anime la colonne droite. */}
          <FadeUp delay={0.25}>
            {/* Déclare la grille des outils. */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(115px, 1fr))", gap: 15, paddingTop: "20px" }}>
              {/* Parcourt les outils. */}
              {tools.map((tool: string) => (
                // Affiche chaque outil.
                <div
                  key={tool}
                  className="glass-panel"
                  style={{
                    textAlign: "center",
                    padding: "18px 10px",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: S.muted,
                    transition: "0.3s",
                  }}
                >
                  {tool}
                </div>
              ))}
            </div>

            {/* Affiche le label outils. */}
            <div
              style={{
                marginTop: 18,
                fontSize: 11,
                fontWeight: 700,
                color: S.gold,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {pageCopy.toolsLabel}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// Déclare la section Services.
function ServicesSection({
  // Déclare les services localisés.
  services,
  // Déclare la copie locale de la page.
  pageCopy,
}: {
  // Déclare le type des services localisés.
  services: Service[];
  // Déclare le type de la copie locale.
  pageCopy: HomePageCopy;
}) {
  // Retourne la section Services.
  return (
    // Déclare la section Services.
    <section id="services" style={{ padding: "120px 0", background: "#091018" }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Anime le label de section. */}
        <FadeUp>
          {/* Affiche le label de section. */}
          <SectionLabel text={pageCopy.servicesSectionLabel} />
        </FadeUp>

        {/* Anime le titre de section. */}
        <FadeUp delay={0.1}>
          {/* Affiche le titre principal. */}
          <SectionTitle line1={pageCopy.servicesTitleLine1} line2={pageCopy.servicesTitleLine2} />
        </FadeUp>

        {/* Déclare la grille des services. */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "25px" }}>
          {/* Parcourt les services. */}
          {services.map((service: Service) => (
            // Affiche chaque carte service.
            <div key={service.title} className="glass-panel" style={{ padding: "40px" }}>
              {/* Affiche l’icône. */}
              <div style={{ fontSize: "2rem", marginBottom: "15px" }}>{service.icon}</div>

              {/* Affiche le titre. */}
              <h3 style={{ fontSize: "1.2rem", marginBottom: "15px" }}>{service.title}</h3>

              {/* Affiche la description. */}
              <p style={{ fontSize: "0.85rem", color: S.muted, marginBottom: "20px" }}>{service.desc}</p>

              {/* Déclare la liste des items. */}
              <ul style={{ listStyle: "none", fontSize: "0.8rem" }}>
                {/* Parcourt les items du service. */}
                {service.items.map((item: string) => (
                  // Affiche chaque item.
                  <li key={item} style={{ marginBottom: "5px" }}>
                    › {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Déclare la section Contact.
function ContactSection({
  // Déclare la copie locale de la page.
  pageCopy,
  // Déclare la langue courante pour l’envoi et les messages d’état.
  currentLocale,
}: {
  // Déclare le type de la copie locale.
  pageCopy: HomePageCopy;
  // Déclare le type de la langue courante.
  currentLocale: SupportedLocale;
}) {
  // Déclare les valeurs contrôlées du formulaire.
  const [formValues, setFormValues] = useState<ContactFormValues>({
    // Initialise le champ nom.
    name: "",
    // Initialise le champ email.
    email: "",
    // Initialise le champ message.
    message: "",
  });

  // Déclare l’état courant d’envoi du formulaire.
  const [submissionStatus, setSubmissionStatus] = useState<ContactSubmissionStatus>("idle");

  // Déclare le message de retour visible sous le formulaire.
  const [feedbackMessage, setFeedbackMessage] = useState("");

  // Met à jour un champ contrôlé du formulaire.
  function handleFieldChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    // Déstructure le nom du champ courant.
    const { name } = event.currentTarget;

    // Déstructure la valeur saisie du champ courant.
    const { value } = event.currentTarget;

    // Réinitialise l’état de succès ou d’erreur à la prochaine saisie.
    setSubmissionStatus("idle");

    // Réinitialise le message de retour à la prochaine saisie.
    setFeedbackMessage("");

    // Met à jour uniquement le champ modifié.
    setFormValues((previousValues) => ({
      // Recopie les valeurs précédentes.
      ...previousValues,
      // Écrase le champ modifié.
      [name]: value,
    }));
  }

  // Gère la soumission réelle du formulaire.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Empêche le rechargement natif de la page.
    event.preventDefault();

    // Passe le formulaire en état d’envoi.
    setSubmissionStatus("submitting");

    // Efface le message de retour précédent.
    setFeedbackMessage("");

    // Tente l’envoi vers la route serveur.
    try {
      // Appelle la route API de contact.
      const response = await fetch("/api/contact", {
        // Déclare la méthode HTTP.
        method: "POST",
        // Déclare les en-têtes JSON.
        headers: {
          "Content-Type": "application/json",
        },
        // Déclare le corps JSON envoyé au serveur.
        body: JSON.stringify({
          // Envoie le nom saisi.
          name: formValues.name,
          // Envoie l’email saisi.
          email: formValues.email,
          // Envoie le message saisi.
          message: formValues.message,
          // Envoie la langue active.
          locale: currentLocale,
        }),
      });

      // Lit la réponse JSON renvoyée par le serveur.
      const responseBody = (await response.json()) as {
        // Déclare le drapeau de succès éventuel.
        ok?: boolean;
        // Déclare le code d’erreur éventuel.
        error?: string;
      };

      // Gère le cas d’échec HTTP ou métier.
      if (!response.ok || !responseBody.ok) {
        // Passe le formulaire en état d’erreur.
        setSubmissionStatus("error");

        // Affiche un message d’erreur localisé.
        setFeedbackMessage(getContactErrorMessage(currentLocale, responseBody.error));

        // Quitte la fonction après l’erreur.
        return;
      }

      // Passe le formulaire en état de succès.
      setSubmissionStatus("success");

      // Affiche le message de succès localisé.
      setFeedbackMessage(getContactSuccessMessage(currentLocale));

      // Réinitialise les champs après succès.
      setFormValues({
        // Réinitialise le nom.
        name: "",
        // Réinitialise l’email.
        email: "",
        // Réinitialise le message.
        message: "",
      });
    } catch {
      // Passe le formulaire en état d’erreur réseau.
      setSubmissionStatus("error");

      // Affiche un message d’erreur générique localisé.
      setFeedbackMessage(getContactErrorMessage(currentLocale));
    }
  }

  // Déclare le texte courant du bouton d’envoi.
  const submitButtonLabel =
    submissionStatus === "submitting"
      ? getContactSubmittingLabel(currentLocale)
      : pageCopy.contactSubmitLabel;

  // Déclare le drapeau de désactivation du formulaire.
  const isSubmitting = submissionStatus === "submitting";

  // Retourne la section Contact.
  return (
    // Déclare la section Contact.
    <section id="contact" style={{ padding: "120px 0", background: S.navy }}>
      {/* Déclare le conteneur de la section. */}
      <div style={{ maxWidth: S.maxWidth, margin: "0 auto", padding: "0 60px" }}>
        {/* Déclare le panneau principal de contact. */}
        <div
          className="glass-panel"
          style={{
            padding: "80px",
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: "60px",
          }}
        >
          {/* Déclare la colonne gauche du contact. */}
          <div>
            {/* Affiche le titre principal. */}
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "3rem",
                marginBottom: "30px",
              }}
            >
              {pageCopy.contactTitleLine1}
              <br />
              <strong>{pageCopy.contactTitleLine2}</strong>
            </h2>

            {/* Affiche le texte de support du contact. */}
            <p style={{ color: S.muted, marginBottom: "30px", lineHeight: 1.9 }}>{pageCopy.contactIntro}</p>

            {/* Affiche les coordonnées visibles. */}
            <p style={{ color: S.muted, marginBottom: "30px" }}>
              {CONTACT_EMAIL}
              <br />
              {CONTACT_PHONE}
            </p>
          </div>

          {/* Déclare la colonne droite du contact. */}
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            aria-busy={isSubmitting}
          >
            {/* Affiche le champ Nom contrôlé. */}
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleFieldChange}
              placeholder={pageCopy.contactNamePlaceholder}
              autoComplete="name"
              required
              disabled={isSubmitting}
            />

            {/* Affiche le champ Email contrôlé. */}
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleFieldChange}
              placeholder={pageCopy.contactEmailPlaceholder}
              autoComplete="email"
              required
              disabled={isSubmitting}
            />

            {/* Affiche le champ Message contrôlé. */}
            <textarea
              name="message"
              value={formValues.message}
              onChange={handleFieldChange}
              placeholder={pageCopy.contactMessagePlaceholder}
              rows={4}
              required
              disabled={isSubmitting}
            />

            {/* Affiche le bouton d’envoi réel. */}
            <button
              className="liq-btn primary"
              style={{
                padding: "18px",
                width: "100%",
                fontFamily: "'Nunito Sans',sans-serif",
                opacity: isSubmitting ? 0.8 : 1,
                cursor: isSubmitting ? "progress" : "pointer",
              }}
              type="submit"
              disabled={isSubmitting}
            >
              <span>{submitButtonLabel}</span>
            </button>

            {/* Affiche le retour d’état si un message existe. */}
            {feedbackMessage ? (
              <p
                aria-live="polite"
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.7,
                  color: submissionStatus === "success" ? S.gold : S.muted,
                  margin: 0,
                }}
              >
                {feedbackMessage}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

// Exporte la vraie page d’accueil du projet.
export default function Home() {
  // Déclare la locale active côté interface.
  const [currentLocale, setCurrentLocale] = useState<SupportedLocale>("fr");

  // Met à jour la locale active depuis le cookie ou le navigateur après montage.
  useEffect(() => {
    // Résout la locale active côté client.
    const resolvedLocale = resolveClientLocale();

    // Applique la locale résolue à l’interface.
    setCurrentLocale(resolvedLocale);
  }, []);

  // Déclare le dictionnaire actif correspondant à la locale courante.
  const t = getTranslations(currentLocale);

  // Déclare la copie localisée de la page d’accueil depuis la couche data.
  const pageCopy = getLocalizedHomePageCopy(currentLocale);

  // Déclare les items de navigation localisés.
  const navItems = getLocalizedNavItems(currentLocale);

  // Déclare les paragraphes localisés À propos.
  const aboutParagraphs = getLocalizedAboutParagraphs(currentLocale);

  // Déclare les formations localisées.
  const education = getLocalizedEducation(currentLocale);

  // Déclare les langues localisées.
  const languages = getLocalizedLanguages(currentLocale);

  // Déclare les expériences localisées.
  const experiences = getLocalizedExperiences(currentLocale);

  // Déclare les services localisés.
  const services = getLocalizedServices(currentLocale);

  // Déclare les projets localisés de l’accueil.
  const homeProjects = getLocalizedProjects(currentLocale).slice(0, 4);

  // Déclare les compétences localisées.
  const skills = getLocalizedSkills(currentLocale);

  // Déclare les outils localisés.
  const tools = getLocalizedTools(currentLocale);

  // Déclare la description localisée du hero.
  const heroDescription = getLocalizedHeroDescription(currentLocale);

  // Déclare les statistiques localisées du hero.
  const heroStats = getLocalizedHeroStats(currentLocale);

  // Déclare les textes localisés du hero.
  const heroTexts: HeroTexts = {
    eyebrow: pageCopy.heroPromise,
    identity: pageCopy.heroIdentity,
    role: pageCopy.heroRole,
    primaryCta: pageCopy.heroPrimaryCta,
    secondaryCta: pageCopy.heroSecondaryCta,
  };

  // Déclare les textes localisés de la section projets.
  const projectsTexts: ProjectsTexts = {
    label: pageCopy.projectsSectionLabel,
    titleLine1: pageCopy.projectsTitleLine1,
    titleLine2: pageCopy.projectsTitleLine2,
    moreButton: t.projects.moreButton,
  };

  // Retourne la page complète.
  return (
    <>
      {/* Affiche la navigation principale. */}
      <Nav navItems={navItems} currentLocale={currentLocale} />

      {/* Affiche le hero principal. */}
      <Hero texts={heroTexts} heroDescription={heroDescription} heroStats={heroStats} />

      {/* Affiche la section À propos. */}
      <About paragraphs={aboutParagraphs} education={education} languages={languages} pageCopy={pageCopy} />

      {/* Affiche la section Expérience. */}
      <ExperienceSection experiences={experiences} pageCopy={pageCopy} />

      {/* Affiche la section Projets. */}
      <ProjectsSection texts={projectsTexts} featuredProjects={homeProjects} />

      {/* Affiche la section Compétences. */}
      <SkillsSection skills={skills} tools={tools} pageCopy={pageCopy} />

      {/* Affiche la section Services. */}
      <ServicesSection services={services} pageCopy={pageCopy} />

      {/* Affiche la section Contact. */}
      <ContactSection pageCopy={pageCopy} currentLocale={currentLocale} />

      {/* Affiche le footer final. */}
      <footer
        style={{
          padding: "60px 0",
          textAlign: "center",
          background: "#060d14",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Affiche la ligne de copyright. */}
        <div style={{ fontSize: "10px", color: S.muted, letterSpacing: "0.2em" }}>{pageCopy.footerRights}</div>
      </footer>
    </>
  );
}