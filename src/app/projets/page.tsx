// Importe le composant de lien de Next.js pour la navigation interne.
import Link from "next/link";

// Importe le sélecteur de langue côté client.
import LanguageSwitcher from "@/components/language-switcher";

// Importe le type canonique d’un projet.
import type { Project } from "@/data/portfolio";

// Importe les helpers localisés centralisés du portfolio.
import {
  // Importe la lecture localisée de la copie de la page projets.
  getLocalizedProjectsPageCopy,
  // Importe la lecture localisée de la liste des projets.
  getLocalizedProjects,
} from "@/data/portfolio";

// Importe le helper serveur qui lit la langue courante.
import { getCurrentLocale } from "@/lib/locale";

// Importe le type de langue supportée.
import type { SupportedLocale } from "@/lib/locale";

// Exporte les métadonnées minimales de la page projets.
export const metadata = {
  // Déclare le titre SEO de la page.
  title: "Projets | Billy Marcelin",
  // Déclare la description SEO de la page.
  description:
    "Tous les projets de Billy Marcelin : applications, sites web, identité visuelle, communication et interfaces.",
};

// Déclare la palette locale alignée sur la page d’accueil.
const S = {
  // Déclare la couleur marine principale.
  navy: "#0b1622",
  // Déclare la couleur marine secondaire.
  navyL: "#122033",
  // Déclare la couleur or principale.
  gold: "#c4933f",
  // Déclare la couleur texte principale.
  white: "#f5f1eb",
  // Déclare la couleur texte atténuée.
  muted: "rgba(245,241,235,0.6)",
} as const;

// Déclare la carte réutilisable d’un projet.
function ProjectCard({
  // Déclare le projet reçu par la carte.
  project,
  // Déclare le libellé traduit du bouton de détail.
  detailButtonLabel,
}: {
  // Déclare le type du projet reçu.
  project: Project;
  // Déclare le type du texte du bouton.
  detailButtonLabel: string;
}) {
  // Retourne la carte projet complète.
  return (
    // Déclare le lien principal vers la fiche du projet.
    <Link
      // Déclare la destination du lien.
      href={project.href}
      // Déclare le libellé d’accessibilité du lien.
      aria-label={`Ouvrir la fiche du projet ${project.title}`}
      // Applique les styles du lien conteneur.
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        height: "100%",
      }}
    >
      {/* Déclare le panneau principal de la carte. */}
      <article
        // Applique la classe visuelle canonique du site.
        className="glass-panel"
        // Applique les styles structurels de la carte.
        style={{
          padding: "34px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          borderRadius: "8px",
        }}
      >
        {/* Déclare la ligne haute de la carte. */}
        <div
          // Applique les styles de la ligne haute.
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          {/* Déclare le bloc numéro + type. */}
          <div>
            {/* Affiche le numéro éditorial du projet. */}
            <div
              // Applique les styles du numéro éditorial.
              style={{
                fontSize: "0.72rem",
                color: S.gold,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              {project.num}
            </div>

            {/* Affiche la nature du projet. */}
            <div
              // Applique les styles de la nature du projet.
              style={{
                fontSize: "0.72rem",
                color: S.gold,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                lineHeight: 1.6,
              }}
            >
              {project.type}
            </div>
          </div>

          {/* Affiche la période du projet. */}
          <div
            // Applique les styles du badge période.
            style={{
              fontSize: "0.68rem",
              color: S.white,
              fontWeight: 700,
              background: "rgba(255,255,255,0.05)",
              padding: "5px 12px",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "3px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {project.period}
          </div>
        </div>

        {/* Affiche le titre du projet. */}
        <h2
          // Applique les styles du titre du projet.
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 3vw, 3rem)",
            fontWeight: 600,
            lineHeight: 1.05,
            color: S.white,
          }}
        >
          {project.title}
        </h2>

        {/* Affiche la description courte du projet. */}
        <p
          // Applique les styles de la description.
          style={{
            fontSize: "0.96rem",
            color: S.muted,
            lineHeight: 1.9,
            flex: 1,
          }}
        >
          {project.desc}
        </p>

        {/* Déclare la zone des tags si le projet en contient. */}
        {project.tags.length > 0 && (
          // Déclare la ligne des tags.
          <div
            // Applique les styles de la ligne des tags.
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            {/* Parcourt les tags du projet. */}
            {project.tags.map((tag: string) => (
              // Affiche chaque tag du projet.
              <span
                // Déclare la clé stable du tag.
                key={tag}
                // Applique les styles du badge tag.
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: S.white,
                  background: "rgba(196,147,63,0.12)",
                  border: "1px solid rgba(196,147,63,0.22)",
                  padding: "4px 10px",
                  borderRadius: "999px",
                  letterSpacing: "0.06em",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Déclare la zone d’action basse de la carte. */}
        <div
          // Applique les styles de la zone d’action.
          style={{
            marginTop: "4px",
          }}
        >
          {/* Déclare le faux bouton visuel de la carte. */}
          <span
            // Applique les classes du bouton secondaire du site.
            className="liq-btn secondary"
            // Applique un style complémentaire pour garder le bouton compact.
            style={{
              padding: "12px 22px",
            }}
          >
            {/* Déclare le texte interne du bouton. */}
            <span>{detailButtonLabel}</span>
          </span>
        </div>
      </article>
    </Link>
  );
}

// Exporte la page complète des projets.
export default async function ProjectsPage() {
  // Lit la langue active côté serveur.
  const currentLocale: SupportedLocale = await getCurrentLocale();

  // Lit la copie localisée de la page projets depuis la couche data.
  const pageCopy = getLocalizedProjectsPageCopy(currentLocale);

  // Lit tous les projets dans la langue active depuis la couche data.
  const projects: Project[] = getLocalizedProjects(currentLocale);

  // Découpe le titre localisé en mots pour garder un rendu sur deux lignes.
  const titleWords = pageCopy.title.trim().split(/\s+/);

  // Déclare la première ligne du titre principal.
  const titleLine1 =
    titleWords.length > 1
      ? titleWords.slice(0, -1).join(" ")
      : pageCopy.title;

  // Déclare la deuxième ligne du titre principal.
  const titleLine2 =
    titleWords.length > 1
      ? titleWords[titleWords.length - 1]
      : pageCopy.title;

  // Déclare le suffixe du compteur à partir de la deuxième ligne du titre.
  const counterSuffix = titleLine2;

  // Retourne la page complète.
  return (
    // Déclare la racine principale de la page.
    <main
      // Applique le fond global cohérent avec l’accueil.
      style={{
        minHeight: "100vh",
        background: S.navy,
      }}
    >
      {/* Déclare le bandeau supérieur de la page. */}
      <section
        // Applique le fond premium du haut de page.
        style={{
          padding: "72px 0 36px",
          background: [
            "radial-gradient(ellipse 32% 40% at 94% 8%, rgba(255,220,95,0.60) 0%, rgba(230,160,40,0.30) 40%, transparent 65%)",
            "radial-gradient(ellipse 58% 65% at 96% 15%, rgba(205,125,20,0.22) 0%, rgba(160,90,10,0.08) 52%, transparent 70%)",
            "radial-gradient(ellipse 82% 90% at 100% 22%, rgba(170,95,12,0.12) 0%, rgba(120,65,5,0.04) 55%, transparent 72%)",
            "radial-gradient(ellipse 110% 120% at 105% 30%, rgba(130,70,8,0.07) 0%, transparent 65%)",
            "#0b1622",
          ].join(", "),
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Déclare le conteneur canonique du site. */}
        <div className="site-container">
          {/* Déclare la ligne haute retour + compteur + langue. */}
          <div
            // Applique les styles de la ligne haute.
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "26px",
            }}
          >
            {/* Déclare le groupe de gauche. */}
            <div
              // Applique les styles du groupe de gauche.
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                flexWrap: "wrap",
              }}
            >
              {/* Déclare le lien de retour vers l’accueil. */}
              <Link
                // Déclare la destination du retour.
                href="/"
                // Applique les classes du bouton secondaire du site.
                className="liq-btn secondary"
                // Applique un style complémentaire pour le rendre compact.
                style={{
                  padding: "12px 22px",
                }}
              >
                {/* Déclare le texte du bouton retour. */}
                <span>{pageCopy.backToHomeLabel}</span>
              </Link>

              {/* Affiche le compteur total des projets. */}
              <div
                // Applique les styles du compteur.
                style={{
                  fontSize: "0.72rem",
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  background: "rgba(196,147,63,0.10)",
                  border: "1px solid rgba(196,147,63,0.24)",
                  padding: "10px 14px",
                  borderRadius: "3px",
                }}
              >
                {projects.length} {counterSuffix}
              </div>
            </div>

            {/* Affiche le sélecteur de langue. */}
            <LanguageSwitcher currentLocale={currentLocale} />
          </div>

          {/* Déclare le panneau éditorial d’introduction. */}
          <div
            // Applique la classe panneau canonique.
            className="glass-panel"
            // Applique les styles du panneau d’introduction.
            style={{
              padding: "52px",
              borderRadius: "8px",
            }}
          >
            {/* Affiche la sur-ligne éditoriale. */}
            <div
              // Applique les styles de la sur-ligne.
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.20em",
                textTransform: "uppercase",
                color: S.gold,
                marginBottom: "22px",
              }}
            >
              {/* Affiche le filet horizontal. */}
              <div
                // Applique les styles du filet.
                style={{
                  width: "28px",
                  height: "1px",
                  background: S.gold,
                }}
              />
              {/* Affiche le texte de la sur-ligne. */}
              {pageCopy.eyebrow}
            </div>

            {/* Affiche le titre principal de la page. */}
            <h1
              // Applique les styles du titre principal.
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
                fontWeight: 300,
                lineHeight: 1,
                color: S.white,
                marginBottom: "22px",
              }}
            >
              {/* Affiche la première partie du titre. */}
              {titleLine1}
              {/* Force le retour à la ligne. */}
              <br />
              {/* Affiche la seconde partie renforcée du titre. */}
              <strong style={{ fontWeight: 700 }}>{titleLine2}</strong>
            </h1>

            {/* Affiche le texte d’introduction de la page. */}
            <p
              // Applique les styles du texte d’introduction.
              style={{
                maxWidth: "860px",
                fontSize: "1rem",
                lineHeight: 1.9,
                color: S.muted,
              }}
            >
              {pageCopy.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Déclare la section grille de projets. */}
      <section
        // Applique les espacements de la section liste.
        style={{
          padding: "40px 0 110px",
          background: `linear-gradient(180deg, ${S.navy} 0%, #091018 100%)`,
        }}
      >
        {/* Déclare le conteneur canonique du site. */}
        <div className="site-container">
          {/* Déclare la grille responsive des cartes projets. */}
          <div
            // Applique les styles de la grille.
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            {/* Parcourt tous les projets disponibles. */}
            {projects.map((project: Project) => (
              // Affiche la carte complète de chaque projet.
              <ProjectCard
                key={project.id}
                project={project}
                detailButtonLabel={pageCopy.cardCtaLabel}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}