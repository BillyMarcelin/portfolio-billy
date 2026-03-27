// Importe les types serveur de Next.js utiles à la route API.
import { NextRequest, NextResponse } from "next/server";

// Déclare le type minimal du payload attendu depuis le formulaire.
type ContactPayload = {
  // Déclare le nom transmis par le formulaire.
  name?: unknown;
  // Déclare l’email transmis par le formulaire.
  email?: unknown;
  // Déclare le message transmis par le formulaire.
  message?: unknown;
  // Déclare la langue transmise par le formulaire.
  locale?: unknown;
};

// Déclare le type minimal de la réponse Resend attendue.
type ResendSuccessResponse = {
  // Déclare l’identifiant du mail créé côté Resend.
  id?: string;
};

// Déclare le pattern minimal de validation d’un email.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

// Déclare la longueur maximale tolérée pour le nom.
const MAX_NAME_LENGTH = 120;

// Déclare la longueur maximale tolérée pour l’email.
const MAX_EMAIL_LENGTH = 320;

// Déclare la longueur maximale tolérée pour le message.
const MAX_MESSAGE_LENGTH = 5000;

// Normalise une valeur libre en chaîne nettoyée.
function normalizeString(value: unknown): string {
  // Retourne une chaîne vide si la valeur n’est pas une chaîne.
  if (typeof value !== "string") {
    // Retourne une chaîne vide.
    return "";
  }

  // Retourne la valeur nettoyée.
  return value.trim();
}

// Retourne la langue supportée à partir d’une valeur libre.
function normalizeLocale(value: unknown): "fr" | "en" {
  // Retourne anglais si la valeur vaut en.
  if (value === "en") {
    // Retourne la locale anglaise.
    return "en";
  }

  // Retourne français par défaut.
  return "fr";
}

// Construit le sujet de mail à partir de la langue et du nom.
function buildSubject(name: string, locale: "fr" | "en"): string {
  // Retourne le sujet anglais si nécessaire.
  if (locale === "en") {
    // Retourne le sujet anglais.
    return `New portfolio contact — ${name}`;
  }

  // Retourne le sujet français par défaut.
  return `Nouveau contact portfolio — ${name}`;
}

// Construit la version texte brute du mail.
function buildTextBody(name: string, email: string, message: string, locale: "fr" | "en"): string {
  // Retourne la version anglaise si nécessaire.
  if (locale === "en") {
    // Retourne le contenu texte anglais.
    return [
      "New contact request from the portfolio.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
    ].join("\n");
  }

  // Retourne la version française par défaut.
  return [
    "Nouvelle demande de contact depuis le portfolio.",
    "",
    `Nom : ${name}`,
    `Email : ${email}`,
    "",
    "Message :",
    message,
  ].join("\n");
}

// Construit la version HTML du mail.
function buildHtmlBody(name: string, email: string, message: string, locale: "fr" | "en"): string {
  // Déclare le message sécurisé minimalement pour le HTML.
  const safeMessage = message
    // Remplace les esperluettes.
    .replaceAll("&", "&amp;")
    // Remplace les chevrons ouvrants.
    .replaceAll("<", "&lt;")
    // Remplace les chevrons fermants.
    .replaceAll(">", "&gt;")
    // Remplace les sauts de ligne par des balises HTML.
    .replaceAll("\n", "<br />");

  // Retourne la version anglaise si nécessaire.
  if (locale === "en") {
    // Retourne le HTML anglais.
    return `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
        <h2 style="margin-bottom: 16px;">New contact request from the portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <div>${safeMessage}</div>
      </div>
    `;
  }

  // Retourne la version française par défaut.
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
      <h2 style="margin-bottom: 16px;">Nouvelle demande de contact depuis le portfolio</h2>
      <p><strong>Nom :</strong> ${name}</p>
      <p><strong>Email :</strong> ${email}</p>
      <p><strong>Message :</strong></p>
      <div>${safeMessage}</div>
    </div>
  `;
}

// Exporte la route POST du formulaire de contact.
export async function POST(request: NextRequest) {
  // Déclare les variables d’environnement requises pour l’envoi réel.
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;

  // Vérifie que la configuration serveur minimale existe.
  if (!resendApiKey || !contactFromEmail || !contactToEmail) {
    // Retourne une erreur serveur explicite si la configuration manque.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-email-config-missing",
      },
      {
        status: 500,
      },
    );
  }

  // Déclare le corps brut reçu depuis le formulaire.
  let rawBody: ContactPayload;

  // Tente de lire le JSON reçu.
  try {
    // Lit le corps JSON de la requête.
    rawBody = (await request.json()) as ContactPayload;
  } catch {
    // Retourne une erreur si le JSON est invalide.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-invalid-json",
      },
      {
        status: 400,
      },
    );
  }

  // Normalise le nom reçu.
  const name = normalizeString(rawBody.name);

  // Normalise l’email reçu.
  const email = normalizeString(rawBody.email);

  // Normalise le message reçu.
  const message = normalizeString(rawBody.message);

  // Normalise la langue reçue.
  const locale = normalizeLocale(rawBody.locale);

  // Refuse un nom vide.
  if (name.length === 0) {
    // Retourne une erreur de validation sur le nom.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-name-required",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un nom trop long.
  if (name.length > MAX_NAME_LENGTH) {
    // Retourne une erreur de validation sur la longueur du nom.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-name-too-long",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un email vide.
  if (email.length === 0) {
    // Retourne une erreur de validation sur l’email.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-email-required",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un email trop long.
  if (email.length > MAX_EMAIL_LENGTH) {
    // Retourne une erreur de validation sur la longueur de l’email.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-email-too-long",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un format d’email invalide.
  if (!EMAIL_PATTERN.test(email)) {
    // Retourne une erreur de validation sur le format email.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-email-invalid",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un message vide.
  if (message.length === 0) {
    // Retourne une erreur de validation sur le message.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-message-required",
      },
      {
        status: 400,
      },
    );
  }

  // Refuse un message trop long.
  if (message.length > MAX_MESSAGE_LENGTH) {
    // Retourne une erreur de validation sur la longueur du message.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-message-too-long",
      },
      {
        status: 400,
      },
    );
  }

  // Construit le sujet du mail.
  const subject = buildSubject(name, locale);

  // Construit le corps texte du mail.
  const text = buildTextBody(name, email, message, locale);

  // Construit le corps HTML du mail.
  const html = buildHtmlBody(name, email, message, locale);

  // Tente l’envoi réel via Resend.
  try {
    // Appelle l’API HTTP de Resend.
    const resendResponse = await fetch("https://api.resend.com/emails", {
      // Déclare la méthode HTTP.
      method: "POST",
      // Déclare les en-têtes requis.
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      // Déclare le corps JSON envoyé à Resend.
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    // Lit la réponse JSON de Resend.
    const resendBody = (await resendResponse.json()) as ResendSuccessResponse & {
      error?: { message?: string };
    };

    // Refuse explicitement l’échec fournisseur.
    if (!resendResponse.ok) {
      // Journalise l’erreur côté serveur pour le diagnostic.
      console.error("contact-resend-error", resendBody);

      // Retourne une erreur métier stable.
      return NextResponse.json(
        {
          ok: false,
          error: "contact-email-send-failed",
        },
        {
          status: 502,
        },
      );
    }

    // Retourne le succès d’envoi.
    return NextResponse.json(
      {
        ok: true,
        id: resendBody.id ?? null,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    // Journalise l’erreur réseau ou inattendue.
    console.error("contact-email-unexpected-error", error);

    // Retourne une erreur serveur stable.
    return NextResponse.json(
      {
        ok: false,
        error: "contact-email-unexpected-error",
      },
      {
        status: 500,
      },
    );
  }
}