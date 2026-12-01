/*
 * Source unique des services de la Polyclinique Solumed.
 *
 * Structure calquée sur celle d'un futur dashboard administrateur
 * (modules Spécialités / Services / Tarifs / Promotions) : ajouter ou
 * modifier une entrée ici met la page /nos-services à jour sans toucher au code.
 *
 * Toutes les descriptions sont À VALIDER par la clinique.
 * Aucun prix, horaire, chiffre, nom de médecin ou témoignage n'est inventé :
 * un champ laissé à null / [] n'est pas affiché.
 */

export type CategoryId =
  | "medico-techniques"
  | "prestations-sante";

export type BadgeTone = "promo" | "gratuit" | "nouveau";

export interface ServiceBadge {
  label: string;
  tone: BadgeTone;
}

export interface Service {
  slug: string;
  name: string;
  category: CategoryId;
  /** Nom de l'icône dans ICONS (src/components/site/ServicesPage.tsx). */
  icon: string;
  description: string;
  image: string;
  imageAlt: string;
  badges: ServiceBadge[];
  /** Prix « à partir de » en FCFA. null = non renseigné, donc non affiché. */
  priceFrom: number | null;
  /** Points clés affichés sur la fiche de la spécialité. */
  details: string[];
}

export interface ServiceCategory {
  id: CategoryId;
  label: string;
}

export interface Promotion {
  id: string;
  serviceSlug: string;
  label: string;
  percent: number;
  /** Date de fin ISO. null = date à renseigner par la clinique. */
  expiresAt: string | null;
}

export const clinic = {
  name: "Polyclinique Solumed",
  slogan: "Your health, our priority",
  phone1: "+237 652 487 154",
  phone2: "+237 686 204 678",
  whatsappUrl: "https://wa.me/237686204678",
  addressShort: "Carrefour TKC, Entrée Prodige, Biyem-Assi, Yaoundé",
  addressSteps: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi",
};

export const categories: ServiceCategory[] = [
  { id: "medico-techniques", label: "Nos services médico-techniques" },
  { id: "prestations-sante", label: "Nos prestations de santé" },
];

export const services: Service[] = [
  {
    "slug": "radiologie",
    "name": "Radiologie et imagerie médicale",
    "category": "medico-techniques",
    "icon": "ScanLine",
    "description": "Des examens d’imagerie pour aider le médecin à établir un diagnostic et à suivre votre état de santé.",
    "image": "radiologie",
    "imageAlt": "Médecin consultant des images médicales",
    "badges": [
      {
        "label": "-10 %",
        "tone": "promo"
      }
    ],
    "priceFrom": null,
    "details": [
      "Examens d’imagerie",
      "Aide au diagnostic",
      "Suivi médical"
    ]
  },
  {
    "slug": "laboratoire-analyses-medicales",
    "name": "Laboratoire d’analyses médicales",
    "category": "medico-techniques",
    "icon": "Microscope",
    "description": "Des analyses biologiques pour accompagner le diagnostic, les bilans de santé et le suivi des traitements.",
    "image": "laboratoire",
    "imageAlt": "Technicien de laboratoire devant un microscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Analyses biologiques",
      "Bilans de santé",
      "Suivi des traitements"
    ]
  },
  {
    "slug": "pharmacie",
    "name": "Pharmacie",
    "category": "medico-techniques",
    "icon": "Pill",
    "description": "La délivrance de médicaments sur ordonnance, accompagnée de conseils pour leur bonne utilisation.",
    "image": "pharmacie",
    "imageAlt": "Pharmacien vérifiant des médicaments",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Médicaments sur ordonnance",
      "Conseils de prise"
    ]
  },
  {
    "slug": "orl",
    "name": "ORL",
    "category": "medico-techniques",
    "icon": "Stethoscope",
    "description": "Des consultations pour les troubles de l’oreille, du nez et de la gorge, ainsi que les difficultés d’audition.",
    "image": "orl",
    "imageAlt": "Spécialiste ORL examinant une oreille avec un otoscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Oreille, nez et gorge",
      "Troubles de l’audition"
    ]
  },
  {
    "slug": "endocrinologie",
    "name": "Endocrinologie",
    "category": "medico-techniques",
    "icon": "Activity",
    "description": "Une prise en charge des troubles hormonaux, notamment le diabète et les affections de la thyroïde.",
    "image": "endocrinologie",
    "imageAlt": "Consultation en endocrinologie avec un lecteur de glycémie",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Troubles hormonaux",
      "Diabète",
      "Affections de la thyroïde"
    ]
  },
  {
    "slug": "neurologie",
    "name": "Neurologie",
    "category": "medico-techniques",
    "icon": "Brain",
    "description": "Des consultations et un suivi pour les affections du cerveau, de la moelle épinière et des nerfs.",
    "image": "neurologie",
    "imageAlt": "Neurologue expliquant une image du cerveau à un patient",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Consultation neurologique",
      "Suivi des affections du système nerveux"
    ]
  },
  {
    "slug": "neurochirurgie",
    "name": "Neurochirurgie",
    "category": "medico-techniques",
    "icon": "Brain",
    "description": "Un avis spécialisé pour les affections du cerveau, de la colonne vertébrale et des nerfs pouvant nécessiter un traitement chirurgical.",
    "image": "neurochirurgie",
    "imageAlt": "Neurochirurgien étudiant une imagerie du cerveau",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Avis neurochirurgical",
      "Évaluation des options de traitement"
    ]
  },
  {
    "slug": "sante-maternelle-et-infantile",
    "name": "Santé maternelle et infantile",
    "category": "prestations-sante",
    "icon": "HandHeart",
    "description": "Un accompagnement de la grossesse et un suivi de la santé et du développement de l’enfant.",
    "image": "maternel",
    "imageAlt": "Professionnelle de santé accueillant une mère et son bébé",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Suivi de grossesse",
      "Santé et développement de l’enfant"
    ]
  },
  {
    "slug": "vaccinations-de-routine",
    "name": "Vaccinations de routine",
    "category": "prestations-sante",
    "icon": "Syringe",
    "description": "Les vaccinations du calendrier vaccinal pour protéger les enfants et les femmes enceintes, avec un suivi des rappels.",
    "image": "vaccination",
    "imageAlt": "Professionnelle de santé vaccinant un enfant",
    "badges": [
      {
        "label": "Gratuit",
        "tone": "gratuit"
      }
    ],
    "priceFrom": null,
    "details": [
      "Calendrier vaccinal",
      "Suivi des rappels"
    ]
  },
  {
    "slug": "consultations-et-suivi-medical",
    "name": "Consultations et suivi médical",
    "category": "prestations-sante",
    "icon": "Stethoscope",
    "description": "Des consultations pour les soins courants, les bilans de santé et le suivi médical, avec une orientation adaptée à vos besoins.",
    "image": "consultation",
    "imageAlt": "Médecin réalisant une consultation avec un stéthoscope",
    "badges": [],
    "priceFrom": null,
    "details": [
      "Soins courants",
      "Bilans de santé",
      "Suivi médical"
    ]
  }
];

export const promotions: Promotion[] = [
  {
    id: "radiologie-10",
    serviceSlug: "radiologie",
    label: "Radiologie conventionnelle",
    percent: 10,
    expiresAt: null, // À RENSEIGNER par la clinique.
  },
];

/** Une promotion est active si aucune date de fin n'est encore dépassée. */
export function activePromotions(now: Date = new Date(), list: Promotion[] = promotions): Promotion[] {
  return list.filter((p) => !p.expiresAt || new Date(p.expiresAt).getTime() >= now.getTime());
}

export const steps = [
  {
    icon: "ListChecks",
    title: "Choisissez votre service",
    text: "Parcourez la liste ou cherchez le soin dont vous avez besoin.",
  },
  {
    icon: "CalendarCheck",
    title: "Demandez un rendez-vous",
    text: "En ligne depuis la page Contact, ou par WhatsApp au +237 686 204 678.",
  },
  {
    icon: "MapPin",
    title: "Venez à la clinique",
    text: "Carrefour TKC, Entrée Prodige (100 m du goudron), Biyem-Assi.",
  },
];

export function categoryLabel(id?: string): string {
  return categories.find((c) => c.id === id)?.label ?? "";
}
