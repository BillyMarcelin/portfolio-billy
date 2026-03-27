// Importe le type Metadata de Next.js pour typer les métadonnées de l’application.
import type { Metadata } from "next";

// Importe la police Geist sans serif fournie par Next.js.
import { Geist } from "next/font/google";

// Importe la police Geist Mono fournie par Next.js.
import { Geist_Mono } from "next/font/google";

// Importe le helper serveur qui lit la langue courante depuis le cookie.
import { getCurrentLocale } from "@/lib/locale";

// Importe les styles globaux de l’application.
import "./globals.css";

// Déclare la police principale sans serif et sa variable CSS.
const geistSans = Geist({
  // Déclare la variable CSS injectée pour la police principale.
  variable: "--font-geist-sans",
  // Déclare le sous-ensemble latin utilisé.
  subsets: ["latin"],
});

// Déclare la police monospace et sa variable CSS.
const geistMono = Geist_Mono({
  // Déclare la variable CSS injectée pour la police monospace.
  variable: "--font-geist-mono",
  // Déclare le sous-ensemble latin utilisé.
  subsets: ["latin"],
});

// Exporte les métadonnées minimales de l’application.
export const metadata: Metadata = {
  // Déclare le titre par défaut du site.
  title: "Billy Marcelin | Graphiste et développeur web",
  // Déclare la description par défaut du site.
  description:
    "Portfolio de Billy Marcelin — graphiste et développeur web. Projets, expériences, identité visuelle et interfaces premium.",
};

// Exporte le layout racine de l’application.
export default async function RootLayout({
  // Récupère les enfants rendus dans le layout.
  children,
}: Readonly<{
  // Déclare le type des enfants React rendus dans le layout.
  children: React.ReactNode;
}>) {
  // Lit la langue courante côté serveur.
  const currentLocale = await getCurrentLocale();

  // Retourne la structure HTML racine de l’application.
  return (
    // Déclare l’élément html racine avec la langue active et les classes globales de police.
    <html
      // Applique la langue réellement active au document HTML.
      lang={currentLocale}
      // Applique les variables de police et les classes globales existantes.
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Déclare l’élément body principal sans modifier le style structurel existant. */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}