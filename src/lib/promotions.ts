import type { L } from "@/lib/i18n";

// Current promotions shown in the home page ticker. Will later be editable from the admin dashboard.
export type Promotion = { id: string; badge: L; text: L; href?: string };

export const promotions: Promotion[] = [
  { id: "dent", badge: "-20%", text: { fr: "Dentisterie : détartrage et soins dentaires", en: "Dentistry: scaling and dental care" }, href: "/contact" },
  { id: "radio", badge: "-10%", text: { fr: "Radiologie : échographie et radiographie", en: "Radiology: ultrasound and X-ray" }, href: "/contact" },
  { id: "vacc", badge: { fr: "Gratuit", en: "Free" }, text: { fr: "Vaccination des enfants de 0 à 5 ans", en: "Vaccination for children aged 0 to 5" }, href: "/contact" },
  { id: "bilan", badge: { fr: "Nouveau", en: "New" }, text: { fr: "Bilan de santé complet sur rendez-vous", en: "Full health check-up by appointment" }, href: "/contact" },
];
