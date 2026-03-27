// Importe le composant Image de Next.js pour afficher les captures locales du dossier public.
import Image from "next/image";

// Importe le composant Link de Next.js pour la navigation interne.
import Link from "next/link";

// Importe les types React utiles aux composants locaux.
import type { ReactNode } from "react";

// Importe la fonction notFound de Next.js pour retourner une 404 propre.
import { notFound } from "next/navigation";

// Importe le sélecteur de langue client.
import LanguageSwitcher from "@/components/language-switcher";

// Importe les helpers centralisés des projets localisés.
import {
  // Importe la lecture localisée d’un projet par slug.
  getLocalizedProjectBySlug,
  // Importe la lecture localisée des textes de la fiche projet.
  getLocalizedProjectDetailPageCopy,
  // Importe la lecture localisée de la liste des projets.
  getLocalizedProjects,
} from "@/data/portfolio";

// Importe le type d’un projet pour typer les paramètres statiques.
import type { Project } from "@/data/portfolio";

// Importe le type d’une capture projet pour typer les composants locaux.
import type { ProjectScreenshot } from "@/data/portfolio";

// Importe le helper serveur de langue courante.
import { getCurrentLocale } from "@/lib/locale";

// Importe le type de langue supportée.
import type { SupportedLocale } from "@/lib/locale";

// Importe le dictionnaire de traductions centralisé.
import { getTranslations } from "@/lib/translations";

// Déclare la palette minimale locale alignée sur l'identité déjà validée.
const S = {
  // Déclare le bleu marine principal.
  navy: "#0b1622",
  // Déclare le bleu marine plus sombre.
  navyDeep: "#091018",
  // Déclare la couleur or principale.
  gold: "#c4933f",
  // Déclare la variante or claire.
  goldLight: "#e0b86a",
  // Déclare la couleur de texte principale.
  white: "#f5f1eb",
  // Déclare la couleur de texte secondaire.
  muted: "rgba(245,241,235,0.68)",
  // Déclare la largeur maximale de contenu.
  maxWidth: 1100,
} as const;

// Déclare le type minimal des paramètres de page dynamique.
type ProjectDetailPageProps = {
  // Déclare la forme des paramètres dynamiques fournis par Next.js.
  params: Promise<{
    // Déclare le slug de route projet.
    slug: string;
  }>;
};

// Déclare les variantes d’affichage possibles d’une capture.
type ScreenshotVariant = "cover" | "detail";

// Exporte les paramètres statiques afin de générer les pages projet connues.
export function generateStaticParams() {
  // Retourne tous les slugs disponibles à partir des données centralisées.
  return getLocalizedProjects("fr").map((project: Project) => ({
    // Expose le slug attendu par la route dynamique.
    slug: project.slug,
  }));
}

// Déclare un petit composant de section de détail réutilisable.
function DetailSection({
  // Déclare le titre de la section.
  title,
  // Déclare le contenu de la section.
  children,
}: {
  // Déclare le type du titre.
  title: string;
  // Déclare le type du contenu enfant.
  children: ReactNode;
}) {
  // Retourne un bloc de contenu cohérent avec la page.
  return (
    // Déclare le conteneur principal de section.
    <section
      // Applique le style de la section.
      style={{
        marginTop: 28,
      }}
    >
      {/* Déclare l’étiquette visuelle de la section. */}
      <div
        // Applique le style de l’étiquette.
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: S.gold,
          marginBottom: 18,
        }}
      >
        {/* Déclare le filet horizontal or. */}
        <div
          // Applique le style du filet.
          style={{
            width: 28,
            height: 1,
            background: S.gold,
          }}
        />
        {/* Affiche le titre de la section. */}
        {title}
      </div>

      {/* Rend le contenu de la section. */}
      {children}
    </section>
  );
}

// Déclare un composant réutilisable pour afficher une capture avec popup.
function ScreenshotCard({
  // Déclare la capture affichée.
  screenshot,
  // Déclare l’identifiant unique du popup.
  popoverId,
  // Déclare la variante visuelle de la capture.
  variant,
  // Déclare le texte du bouton de zoom.
  zoomImageLabel,
  // Déclare le texte du bouton de fermeture.
  closeZoomLabel,
}: {
  // Déclare le type de la capture.
  screenshot: ProjectScreenshot;
  // Déclare le type de l’identifiant popup.
  popoverId: string;
  // Déclare le type de la variante.
  variant: ScreenshotVariant;
  // Déclare le type du libellé de zoom.
  zoomImageLabel: string;
  // Déclare le type du libellé de fermeture.
  closeZoomLabel: string;
}) {
  // Déclare la hauteur visible des captures secondaires.
  const detailPreviewHeight = "min(58vh, 760px)";

  // Retourne la figure complète avec aperçu et popup.
  return (
    // Déclare la figure principale.
    <figure
      // Applique le style principal.
      className="glass-panel"
      style={{
        margin: 0,
        padding: 14,
      }}
    >
      {/* Déclare le bouton miniature qui ouvre le popup. */}
      <button
        type="button"
        popoverTarget={popoverId}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: "none",
          background: "transparent",
          cursor: "zoom-in",
          textAlign: "left",
        }}
        aria-label={`${zoomImageLabel} : ${screenshot.caption}`}
      >
        {/* Affiche la couverture sans hauteur imposée pour que le conteneur suive l’image. */}
        {variant === "cover" ? (
          // Déclare le conteneur naturel de la couverture.
          <div
            // Applique le style du conteneur naturel.
            style={{
              width: "100%",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {/* Affiche la couverture en pleine largeur avec hauteur automatique. */}
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              style={{
                display: "block",
                width: "100%",
                height: "auto",
              }}
            />
          </div>
        ) : (
          // Affiche les captures secondaires avec une hauteur fixe plus grande.
          <div
            // Applique le style du conteneur visuel secondaire.
            style={{
              position: "relative",
              width: "100%",
              height: detailPreviewHeight,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {/* Affiche l’image secondaire dans son aperçu. */}
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{
                objectFit: "contain",
              }}
            />
          </div>
        )}
      </button>

      {/* Affiche la légende de la capture. */}
      <figcaption
        // Applique le style de la légende.
        style={{
          marginTop: 12,
          fontSize: "0.82rem",
          color: S.muted,
          lineHeight: 1.6,
        }}
      >
        {screenshot.caption}
      </figcaption>

      {/* Déclare le popup plein écran de la capture. */}
      <div
        id={popoverId}
        popover="auto"
        style={{
          inset: 0,
          width: "100vw",
          height: "100vh",
          maxWidth: "100vw",
          maxHeight: "100vh",
          margin: 0,
          padding: 0,
          border: "none",
          background: "transparent",
          overflow: "hidden",
        }}
      >
        {/* Déclare le fond cliquable qui referme le popup. */}
        <button
          type="button"
          popoverTarget={popoverId}
          popoverTargetAction="hide"
          aria-label={closeZoomLabel}
          style={{
            position: "fixed",
            inset: 0,
            border: "none",
            background: "rgba(4, 8, 14, 0.90)",
            cursor: "zoom-out",
          }}
        />

        {/* Déclare le panneau centré du popup. */}
        <div
          style={{
            position: "fixed",
            inset: "4vh 4vw",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            pointerEvents: "none",
          }}
        >
          {/* Déclare la barre haute du popup. */}
          <div
            className="glass-panel"
            style={{
              width: "min(1200px, 92vw)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              padding: "14px 16px",
              pointerEvents: "auto",
            }}
          >
            {/* Affiche la légende du popup. */}
            <div
              style={{
                fontSize: "0.9rem",
                color: S.white,
                lineHeight: 1.5,
              }}
            >
              {screenshot.caption}
            </div>

            {/* Affiche le bouton de fermeture du popup. */}
            <button
              type="button"
              popoverTarget={popoverId}
              popoverTargetAction="hide"
              className="liq-btn secondary"
              style={{
                pointerEvents: "auto",
              }}
              aria-label={closeZoomLabel}
            >
              <span>{closeZoomLabel}</span>
            </button>
          </div>

          {/* Déclare le cadre principal de l’image agrandie. */}
          <div
            className="glass-panel"
            style={{
              width: "min(1200px, 92vw)",
              height: "min(78vh, 900px)",
              padding: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "auto",
            }}
          >
            {/* Déclare le conteneur relatif de l’image agrandie. */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
              }}
            >
              {/* Affiche l’image en grand dans le popup. */}
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                sizes="100vw"
                style={{
                  objectFit: "contain",
                }}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

// Exporte la page de détail projet.
export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  // Attend la résolution des paramètres de route.
  const { slug } = await params;

  // Lit la langue courante côté serveur.
  const currentLocale: SupportedLocale = await getCurrentLocale();

  // Récupère le dictionnaire principal de traductions pour la langue courante.
  const t = getTranslations(currentLocale);

  // Récupère les textes localisés centralisés spécifiques à la fiche projet.
  const pageCopy = getLocalizedProjectDetailPageCopy(currentLocale);

  // Déclare le projet localisé adapté à la langue active.
  const runtimeProject = getLocalizedProjectBySlug(slug, currentLocale);

  // Retourne une 404 propre si le projet n’existe pas.
  if (!runtimeProject) {
    // Déclenche la page not found de Next.js.
    notFound();
  }

  // Déclare la capture de couverture comme première image disponible.
  const coverScreenshot = runtimeProject.screenshots[0] ?? null;

  // Déclare les captures secondaires après la couverture.
  const detailScreenshots = runtimeProject.screenshots.slice(1);

  // Retourne la page complète du projet trouvé.
  return (
    // Déclare le wrapper global de la page.
    <main
      // Applique le style global de la page.
      style={{
        minHeight: "100vh",
        background: [
          "radial-gradient(ellipse 34% 42% at 94% 8%, rgba(255,220,95,0.40) 0%, rgba(230,160,40,0.18) 40%, transparent 65%)",
          "radial-gradient(ellipse 60% 70% at 96% 15%, rgba(205,125,20,0.18) 0%, rgba(160,90,10,0.06) 52%, transparent 70%)",
          S.navy,
        ].join(", "),
        color: S.white,
      }}
    >
      {/* Déclare la barre haute minimale de navigation. */}
      <header
        // Applique le style de la barre haute.
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "rgba(11,22,34,0.45)",
          backdropFilter: "blur(52px) saturate(260%) brightness(115%)",
          WebkitBackdropFilter: "blur(52px) saturate(260%) brightness(115%)",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "inset 0 -1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {/* Déclare le conteneur interne de la barre haute. */}
        <div
          // Applique le style du conteneur interne.
          style={{
            maxWidth: S.maxWidth,
            margin: "0 auto",
            padding: "20px 60px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          {/* Affiche la signature principale. */}
          <div
            // Applique le style de la signature.
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.6rem",
              fontWeight: 600,
            }}
          >
            {/* Affiche le nom principal. */}
            Billy Marcelin
            {/* Affiche le point or. */}
            <span
              // Applique le style du point.
              style={{
                color: S.gold,
              }}
            >
              .
            </span>
          </div>

          {/* Déclare la zone d’actions haute. */}
          <div
            // Applique le style de la zone d’actions.
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            {/* Affiche le retour vers l’accueil. */}
            <Link href="/" className="liq-btn secondary">
              <span>{pageCopy.backToHomeLabel}</span>
            </Link>

            {/* Affiche le saut direct vers les projets de l’accueil. */}
            <Link href="/#projets" className="liq-btn primary">
              <span>{pageCopy.backToProjectsLabel}</span>
            </Link>

            {/* Affiche le sélecteur de langue. */}
            <LanguageSwitcher currentLocale={currentLocale} />
          </div>
        </div>
      </header>

      {/* Déclare la zone centrale de contenu. */}
      <div
        // Applique le style du conteneur principal.
        style={{
          maxWidth: S.maxWidth,
          margin: "0 auto",
          padding: "72px 60px 120px",
        }}
      >
        {/* Déclare le panneau principal d’introduction. */}
        <section
          // Applique le style du panneau principal.
          className="glass-panel"
          style={{
            padding: "72px 64px",
          }}
        >
          {/* Déclare la ligne d’introduction. */}
          <div
            // Applique le style de la ligne d’introduction.
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 20,
              flexWrap: "wrap",
              marginBottom: 26,
            }}
          >
            {/* Déclare le bloc gauche d’introduction. */}
            <div>
              {/* Affiche le numéro du projet. */}
              <div
                // Applique le style du numéro.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {pageCopy.projectNumberLabel} {runtimeProject.num}
              </div>

              {/* Affiche le titre principal du projet. */}
              <h1
                // Applique le style du titre principal.
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(3rem, 6vw, 4.8rem)",
                  fontWeight: 600,
                  lineHeight: 0.98,
                  margin: 0,
                  color: S.white,
                }}
              >
                {runtimeProject.title}
              </h1>
            </div>

            {/* Affiche la période du projet. */}
            <div
              // Applique le style du badge période.
              style={{
                fontSize: 10,
                color: S.white,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "8px 14px",
              }}
            >
              {runtimeProject.period}
            </div>
          </div>

          {/* Affiche la nature courte du projet. */}
          <div
            // Applique le style de la nature courte.
            style={{
              fontSize: 11,
              color: S.goldLight,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            {runtimeProject.type}
          </div>

          {/* Affiche l’accroche courte du projet. */}
          <p
            // Applique le style de l’accroche courte.
            style={{
              fontSize: "1.05rem",
              color: S.muted,
              lineHeight: 1.9,
              maxWidth: 760,
              margin: 0,
            }}
          >
            {runtimeProject.pitch}
          </p>

          {/* Déclare la grille de synthèse rapide. */}
          <div
            // Applique le style de la grille de synthèse.
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 16,
              marginTop: 34,
            }}
          >
            {/* Déclare la première carte de synthèse. */}
            <div
              // Applique le style de la carte.
              className="glass-panel"
              style={{
                padding: "22px 20px",
              }}
            >
              {/* Affiche le libellé. */}
              <div
                // Applique le style du libellé.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {pageCopy.projectTypeLabel}
              </div>

              {/* Affiche la valeur. */}
              <div
                // Applique le style de la valeur.
                style={{
                  fontSize: "0.95rem",
                  color: S.white,
                  lineHeight: 1.7,
                }}
              >
                {runtimeProject.type}
              </div>
            </div>

            {/* Déclare la deuxième carte de synthèse. */}
            <div
              // Applique le style de la carte.
              className="glass-panel"
              style={{
                padding: "22px 20px",
              }}
            >
              {/* Affiche le libellé. */}
              <div
                // Applique le style du libellé.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {pageCopy.projectPeriodLabel}
              </div>

              {/* Affiche la valeur. */}
              <div
                // Applique le style de la valeur.
                style={{
                  fontSize: "0.95rem",
                  color: S.white,
                  lineHeight: 1.7,
                }}
              >
                {runtimeProject.period}
              </div>
            </div>

            {/* Déclare la troisième carte de synthèse. */}
            <div
              // Applique le style de la carte.
              className="glass-panel"
              style={{
                padding: "22px 20px",
              }}
            >
              {/* Affiche le libellé. */}
              <div
                // Applique le style du libellé.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {pageCopy.projectTechnologiesLabel}
              </div>

              {/* Déclare la zone des tags. */}
              <div
                // Applique le style de la zone des tags.
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {/* Parcourt les tags du projet. */}
                {runtimeProject.tags.map((tag: string) => (
                  // Affiche chaque tag.
                  <span
                    key={tag}
                    className="glass-panel"
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: S.white,
                      padding: "4px 10px",
                      borderRadius: "2px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Affiche l’image de couverture si elle existe. */}
        {coverScreenshot ? (
          // Déclare la section couverture du projet.
          <section
            // Applique le style de la section couverture.
            className="glass-panel"
            style={{
              padding: "42px 40px",
              marginTop: 28,
            }}
          >
            {/* Affiche le titre de la couverture. */}
            <DetailSection title={pageCopy.projectCoverLabel}>
              {/* Affiche la capture principale en pleine largeur sur une seule ligne. */}
              <ScreenshotCard
                screenshot={coverScreenshot}
                popoverId={`project-shot-cover-${runtimeProject.slug}`}
                variant="cover"
                zoomImageLabel={t.detail.zoomImage}
                closeZoomLabel={t.detail.closeZoom}
              />
            </DetailSection>
          </section>
        ) : null}

        {/* Affiche les captures secondaires si elles existent. */}
        {detailScreenshots.length > 0 ? (
          // Déclare la section des captures détaillées.
          <section
            // Applique le style de la section.
            className="glass-panel"
            style={{
              padding: "42px 40px",
              marginTop: 28,
            }}
          >
            {/* Affiche le titre des captures secondaires. */}
            <DetailSection title={pageCopy.projectScreenshotsLabel}>
              {/* Déclare la grille des captures secondaires sur 2 colonnes. */}
              <div
                // Applique le style de la grille.
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 20,
                }}
              >
                {/* Parcourt les captures secondaires. */}
                {detailScreenshots.map((screenshot: ProjectScreenshot, index: number) => (
                  // Affiche chaque capture secondaire.
                  <ScreenshotCard
                    key={screenshot.src}
                    screenshot={screenshot}
                    popoverId={`project-shot-detail-${runtimeProject.slug}-${index}`}
                    variant="detail"
                    zoomImageLabel={t.detail.zoomImage}
                    closeZoomLabel={t.detail.closeZoom}
                  />
                ))}
              </div>
            </DetailSection>
          </section>
        ) : null}

        {/* Déclare la grille secondaire de contenu. */}
        <div
          // Applique le style de la grille secondaire.
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 28,
            marginTop: 28,
          }}
        >
          {/* Déclare la colonne principale. */}
          <div
            // Applique le style de la colonne principale.
            className="glass-panel"
            style={{
              padding: "42px 40px",
            }}
          >
            {/* Affiche d’abord le résumé descriptif sans bloc de traduction locale supplémentaire. */}
            <p
              // Applique le style du paragraphe d’ouverture.
              style={{
                fontSize: "0.96rem",
                color: S.muted,
                lineHeight: 1.9,
                margin: 0,
              }}
            >
              {runtimeProject.desc}
            </p>

            {/* Déclare la section contexte. */}
            <DetailSection title={pageCopy.projectContextLabel}>
              {/* Affiche le contexte du projet. */}
              <p
                // Applique le style du paragraphe.
                style={{
                  fontSize: "0.96rem",
                  color: S.muted,
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                {runtimeProject.context}
              </p>
            </DetailSection>

            {/* Déclare la section réalisations. */}
            <DetailSection title={pageCopy.projectAchievementsLabel}>
              {/* Déclare la liste des réalisations. */}
              <ul
                // Applique le style de la liste.
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                {/* Parcourt les réalisations du projet. */}
                {runtimeProject.achievements.map((achievement: string) => (
                  // Affiche chaque réalisation.
                  <li
                    key={achievement}
                    // Applique le style de l’élément.
                    style={{
                      position: "relative",
                      paddingLeft: 18,
                      marginBottom: 10,
                      fontSize: "0.95rem",
                      color: S.muted,
                      lineHeight: 1.8,
                    }}
                  >
                    {/* Affiche la puce visuelle. */}
                    <span
                      // Applique le style de la puce.
                      style={{
                        position: "absolute",
                        left: 0,
                        color: S.gold,
                      }}
                    >
                      •
                    </span>
                    {/* Affiche le texte de réalisation. */}
                    {achievement}
                  </li>
                ))}
              </ul>
            </DetailSection>

            {/* Déclare la section technologies. */}
            <DetailSection title={pageCopy.projectTechnologiesLabel}>
              {/* Déclare la zone des tags techniques. */}
              <div
                // Applique le style de la zone des tags.
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {/* Parcourt les tags du projet comme stack visible. */}
                {runtimeProject.tags.map((tag: string) => (
                  // Affiche chaque tag technique.
                  <span
                    key={`stack-${tag}`}
                    className="glass-panel"
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: S.white,
                      padding: "6px 12px",
                      borderRadius: "2px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </DetailSection>
          </div>

          {/* Déclare la colonne latérale. */}
          <aside
            // Applique le style de la colonne latérale.
            className="glass-panel"
            style={{
              padding: "42px 40px",
            }}
          >
            {/* Déclare la zone d’actions latérales. */}
            <div
              // Applique le style de la zone d’actions.
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {/* Affiche le retour vers l’accueil. */}
              <Link href="/" className="liq-btn secondary">
                <span>{pageCopy.backToHomeLabel}</span>
              </Link>

              {/* Affiche le retour vers la section projets. */}
              <Link href="/#projets" className="liq-btn primary">
                <span>{pageCopy.backToProjectsLabel}</span>
              </Link>
            </div>

            {/* Déclare le panneau d’identité éditoriale simplifié sans duplication locale de traduction. */}
            <div
              // Applique le style du panneau d’identité.
              className="glass-panel"
              style={{
                marginTop: 28,
                padding: "22px 20px",
              }}
            >
              {/* Affiche le titre du projet dans la colonne latérale. */}
              <div
                // Applique le style du titre latéral.
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  lineHeight: 1.1,
                  color: S.white,
                  marginBottom: 16,
                }}
              >
                {runtimeProject.title}
              </div>

              {/* Affiche le numéro du projet. */}
              <div
                // Applique le style du libellé numéro.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {pageCopy.projectNumberLabel}
              </div>

              {/* Affiche la valeur du numéro. */}
              <div
                // Applique le style de la valeur numéro.
                style={{
                  fontSize: "0.95rem",
                  color: S.white,
                  lineHeight: 1.7,
                  marginBottom: 18,
                }}
              >
                {runtimeProject.num}
              </div>

              {/* Affiche le slug en information technique secondaire. */}
              <div
                // Applique le style du slug.
                style={{
                  fontSize: "0.82rem",
                  color: S.muted,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "14px 16px",
                  wordBreak: "break-word",
                }}
              >
                {runtimeProject.slug}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}