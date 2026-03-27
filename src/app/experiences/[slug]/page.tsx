// Importe le composant Link de Next.js pour la navigation interne.
import Link from "next/link";

// Importe la fonction notFound de Next.js pour retourner une 404 propre.
import { notFound } from "next/navigation";

// Importe les données centralisées des expériences.
import { EXPERIENCES } from "@/data/portfolio";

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
type ExperienceDetailPageProps = {
  // Déclare la forme des paramètres dynamiques fournis par Next.js.
  params: Promise<{
    // Déclare le slug de route expérience.
    slug: string;
  }>;
};

// Exporte les paramètres statiques afin de générer les pages expérience connues.
export function generateStaticParams() {
  // Retourne tous les slugs disponibles à partir des données centralisées.
  return EXPERIENCES.map((experience) => ({
    // Expose le slug attendu par la route dynamique.
    slug: experience.slug,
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
  children: React.ReactNode;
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

// Exporte la page de détail expérience.
export default async function ExperienceDetailPage({ params }: ExperienceDetailPageProps) {
  // Attend la résolution des paramètres de route.
  const { slug } = await params;

  // Recherche l’expérience correspondant au slug courant.
  const experience = EXPERIENCES.find((item) => item.slug === slug);

  // Retourne une 404 propre si l’expérience n’existe pas.
  if (!experience) {
    // Déclenche la page not found de Next.js.
    notFound();
  }

  // Retourne la page complète de l’expérience trouvée.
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
              <span>Retour à l’accueil</span>
            </Link>

            {/* Affiche le saut direct vers les expériences de l’accueil. */}
            <Link href="/#experience" className="liq-btn primary">
              <span>Voir les autres expériences</span>
            </Link>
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
              {/* Affiche l’étiquette de la page. */}
              <div
                // Applique le style de l’étiquette.
                style={{
                  fontSize: 10,
                  color: S.gold,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                Expérience
              </div>

              {/* Affiche le titre principal de l’expérience. */}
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
                {experience.company}
              </h1>
            </div>

            {/* Affiche la période de l’expérience. */}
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
              {experience.period}
            </div>
          </div>

          {/* Affiche le rôle de l’expérience. */}
          <div
            // Applique le style du rôle.
            style={{
              fontSize: 11,
              color: S.goldLight,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            {experience.role}
          </div>

          {/* Affiche le résumé court de l’expérience. */}
          <p
            // Applique le style du résumé court.
            style={{
              fontSize: "1.05rem",
              color: S.muted,
              lineHeight: 1.9,
              maxWidth: 760,
              margin: 0,
            }}
          >
            {experience.summary}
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
                Structure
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
                {experience.company}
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
                Rôle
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
                {experience.role}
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
                Période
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
                {experience.period}
              </div>
            </div>
          </div>
        </section>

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
            {/* Déclare la section résumé. */}
            <DetailSection title="Résumé">
              {/* Affiche le résumé détaillé court de l’expérience. */}
              <p
                // Applique le style du paragraphe.
                style={{
                  fontSize: "0.96rem",
                  color: S.muted,
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                {experience.summary}
              </p>
            </DetailSection>

            {/* Déclare la section contexte. */}
            <DetailSection title="Contexte">
              {/* Affiche le contexte de l’expérience. */}
              <p
                // Applique le style du paragraphe.
                style={{
                  fontSize: "0.96rem",
                  color: S.muted,
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                {experience.context}
              </p>
            </DetailSection>

            {/* Déclare la section contributions. */}
            <DetailSection title="Contributions">
              {/* Déclare la liste des contributions. */}
              <ul
                // Applique le style de la liste.
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                {/* Parcourt les points de l’expérience. */}
                {experience.points.map((point) => (
                  // Affiche chaque contribution.
                  <li
                    key={point}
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
                    {/* Affiche le texte de contribution. */}
                    {point}
                  </li>
                ))}
              </ul>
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
            {/* Déclare la section navigation. */}
            <DetailSection title="Navigation">
              {/* Déclare la zone des actions latérales. */}
              <div
                // Applique le style des actions latérales.
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {/* Affiche le retour vers l’accueil. */}
                <Link href="/" className="liq-btn secondary">
                  <span>Retour à l’accueil</span>
                </Link>

                {/* Affiche le retour vers la section expérience. */}
                <Link href="/#experience" className="liq-btn primary">
                  <span>Retour à la section expérience</span>
                </Link>
              </div>
            </DetailSection>

            {/* Déclare la section slug. */}
            <DetailSection title="Slug">
              {/* Affiche le slug de l’expérience. */}
              <div
                // Applique le style du bloc slug.
                style={{
                  fontSize: "0.9rem",
                  color: S.white,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "14px 16px",
                  wordBreak: "break-word",
                }}
              >
                {experience.slug}
              </div>
            </DetailSection>

            {/* Déclare la section identité éditoriale. */}
            <DetailSection title="Identité éditoriale">
              {/* Déclare la liste d’identité. */}
              <div
                // Applique le style de la liste d’identité.
                style={{
                  display: "grid",
                  gap: 12,
                }}
              >
                {/* Déclare la ligne structure. */}
                <div>
                  {/* Affiche le libellé. */}
                  <div
                    // Applique le style du libellé.
                    style={{
                      fontSize: 10,
                      color: S.gold,
                      fontWeight: 700,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Structure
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
                    {experience.company}
                  </div>
                </div>

                {/* Déclare la ligne rôle. */}
                <div>
                  {/* Affiche le libellé. */}
                  <div
                    // Applique le style du libellé.
                    style={{
                      fontSize: 10,
                      color: S.gold,
                      fontWeight: 700,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Rôle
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
                    {experience.role}
                  </div>
                </div>
              </div>
            </DetailSection>
          </aside>
        </div>
      </div>
    </main>
  );
}