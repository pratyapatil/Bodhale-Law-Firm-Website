/**
 * Centralized site configuration.
 *
 * All configurable contact details, external service URLs, and firm metadata
 * live here so they can be updated in a single location.
 *
 * Environment variables (prefixed NEXT_PUBLIC_) can override defaults at
 * build time when deploying on Vercel.  Every value has a sensible fallback
 * so the site works without any .env file during development.
 */

export const siteConfig = {
  /** Full firm display name */
  firmName: "Bodhale",

  /** Tagline shown in header / footer */
  tagline: "Law, Advocacy & Representation",

  // ──────────────────────────────────────────────
  //  Contact channels  (single source of truth)
  // ──────────────────────────────────────────────

  /** WhatsApp number in international format (digits only, no +) */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918637731909",

  /** Pre-filled WhatsApp greeting message */
  whatsappGreeting:
    "Hello Advocates at Bodhale, I would like to discuss a legal matter.",

  /** Primary contact email address */
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "pratappatilmh24@gmail.com",

  /** Display phone number */
  phoneDisplay:
    process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 8637731909",

  /** Raw phone number for tel: links */
  phoneRaw:
    process.env.NEXT_PUBLIC_PHONE_RAW || "+918637731909",

  /** Office address */
  officeAddress:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
    "District & Sessions Court Chambers, Shivajinagar, Pune, Maharashtra 411005",

  // ──────────────────────────────────────────────
  //  Google Form (lead collection)
  // ──────────────────────────────────────────────

  /**
   * Full URL of the Google Form for legal queries.
   *
   * Replace this placeholder once the actual form is created.
   * The form can be embedded as an iframe or opened in a new tab.
   */
  googleFormUrl:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLSfR-cx08Y4kEZMOZ7MGrIufmfpJb5RiBHmTPRAsw0qtI9yKKQ/viewform?embedded=true",

  /**
   * Whether to embed the Google Form in an iframe (true)
   * or open it in a new browser tab (false).
   */
  googleFormEmbed: true,

  // ──────────────────────────────────────────────
  //  URLs
  // ──────────────────────────────────────────────

  /** Canonical base URL for the live site */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://bodhalelaw.com",

  /** Working hours text */
  workingHours: "Mon – Sat: 9:30 AM – 7:00 PM (By Appointment)",
} as const;

// ──────────────────────────────────────────────
//  Derived helper URLs
// ──────────────────────────────────────────────

/** Ready-to-use WhatsApp deep link (with greeting) */
export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage || siteConfig.whatsappGreeting;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/** Ready-to-use mailto link */
export function getMailtoUrl(subject?: string): string {
  const base = `mailto:${siteConfig.contactEmail}`;
  if (subject) {
    return `${base}?subject=${encodeURIComponent(subject)}`;
  }
  return base;
}

/** Ready-to-use tel: link */
export function getTelUrl(): string {
  return `tel:${siteConfig.phoneRaw}`;
}
