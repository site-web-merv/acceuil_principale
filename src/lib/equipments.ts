import type { L } from "@/lib/i18n";
import { Baby, ScanLine, FlaskConical, Smile } from "lucide-react";

export const equipmentCategories = [
  { id: "neonatologie", label: { fr: "Néonatologie", en: "Neonatology" }, icon: Baby },
  { id: "imagerie", label: { fr: "Imagerie", en: "Imaging" }, icon: ScanLine },
  { id: "laboratoire", label: { fr: "Laboratoire", en: "Laboratory" }, icon: FlaskConical },
  { id: "dentisterie", label: { fr: "Dentisterie", en: "Dentistry" }, icon: Smile },
] as const;

export type EquipmentCategory = (typeof equipmentCategories)[number]["id"];
export type EquipmentFilter = "tous" | EquipmentCategory;
type Photo = { src: string; alt: L };
type Equipment = {
  id: string;
  name: L;
  category: EquipmentCategory;
  description: L;
  details: L;
  benefits: [L, L, L];
  service: "/specialites/pediatrie" | "/specialites/radiologie" | "/specialites/laboratoire" | "/specialites/dentisterie";
  photos: Photo[];
};

export const equipments: Equipment[] = [
  // À CONFIRMER avec la clinique — TODO : ajouter les vraies photos.
  { id: "incubateurs", name: { fr: "Incubateurs néonatals", en: "Neonatal incubators" }, category: "neonatologie", service: "/specialites/pediatrie", photos: [],
    description: { fr: "Un environnement adapté à la surveillance et aux soins des prématurés et des nouveau-nés à terme.", en: "An environment suited to monitoring and caring for premature and full-term newborns." },
    details: { fr: "L’incubateur aide l’équipe à maintenir une température stable et à observer le nouveau-né pendant sa prise en charge. Son utilisation dépend des besoins de chaque enfant.", en: "The incubator helps the team maintain a stable temperature and monitor the newborn during care. Its use depends on each baby's needs." },
    benefits: [{ fr: "Température adaptée", en: "Appropriate temperature" }, { fr: "Surveillance rapprochée", en: "Close monitoring" }, { fr: "Soins adaptés au nouveau-né", en: "Care tailored to newborns" }] },
  // À CONFIRMER avec la clinique — désignation exacte à vérifier. TODO : ajouter les vraies photos.
  { id: "poste-neonatal", name: { fr: "Poste de soins néonatals avec lumière bleue", en: "Neonatal care station with blue light" }, category: "neonatologie", service: "/specialites/pediatrie", photos: [],
    description: { fr: "Un poste dédié à la prise en charge des nouveau-nés. La désignation exacte de l’équipement reste à confirmer.", en: "A station dedicated to newborn care. The exact equipment designation is yet to be confirmed." },
    details: { fr: "Le poste permet à l’équipe de garder le bébé à portée de vue pendant les soins. L’équipe soignante précise l’indication et les modalités d’utilisation de la lumière bleue selon l’équipement disponible.", en: "The station lets the team keep the baby in view during care. The care team explains when and how the blue light is used, depending on the equipment available." },
    benefits: [{ fr: "Observation facilitée", en: "Easier observation" }, { fr: "Accès direct pour les soignants", en: "Direct access for caregivers" }, { fr: "Prise en charge adaptée", en: "Tailored care" }] },
  // À CONFIRMER avec la clinique — TODO : ajouter les vraies photos.
  { id: "radiologie", name: { fr: "Radiologie numérique", en: "Digital radiology" }, category: "imagerie", service: "/specialites/radiologie", photos: [],
    description: { fr: "Des images haute résolution pour aider l’équipe médicale à poser un diagnostic précis.", en: "High-resolution images to help the medical team make an accurate diagnosis." },
    details: { fr: "La radiologie numérique produit des clichés que l’équipe peut consulter à l’écran. Le médecin choisit l’examen adapté et interprète les images avec les autres éléments du dossier.", en: "Digital radiology produces images the team can view on screen. The doctor selects the appropriate examination and interprets the images alongside the other information in the medical record." },
    benefits: [{ fr: "Imagerie haute résolution", en: "High-resolution imaging" }, { fr: "Appui au diagnostic", en: "Diagnostic support" }, { fr: "Résultats rapides", en: "Fast results" }] },
  // À CONFIRMER avec la clinique — appareils à préciser. TODO : ajouter les vraies photos.
  { id: "laboratoire", name: { fr: "Laboratoire moderne", en: "Modern laboratory" }, category: "laboratoire", service: "/specialites/laboratoire", photos: [],
    description: { fr: "Des analyses fiables et rapides pour éclairer le diagnostic et le suivi des soins.", en: "Reliable, fast tests to support diagnosis and ongoing care." },
    details: { fr: "Le laboratoire analyse les prélèvements demandés par le médecin. Les conditions de préparation et les délais varient selon le type d’analyse.", en: "The laboratory analyses samples requested by the doctor. Preparation requirements and turnaround times vary by test." },
    benefits: [{ fr: "Analyses fiables", en: "Reliable testing" }, { fr: "Résultats rapides", en: "Fast results" }, { fr: "Aide au suivi médical", en: "Support for ongoing care" }] },
  // À CONFIRMER avec la clinique — TODO : ajouter les vraies photos.
  { id: "salle-dentaire", name: { fr: "Salle de dentisterie", en: "Dental treatment room" }, category: "dentisterie", service: "/specialites/dentisterie", photos: [],
    description: { fr: "Un fauteuil et du matériel adaptés aux consultations et aux soins dentaires.", en: "A dental chair and equipment suited to consultations and dental treatments." },
    details: { fr: "Le dentiste évalue les besoins lors de la consultation et discute des options : détartrage, extraction, prothèses ou implants, selon l’indication.", en: "During the consultation, the dentist assesses your needs and discusses options such as scaling, extraction, dentures or implants, as clinically appropriate." },
    benefits: [{ fr: "Confort lors des soins", en: "Comfort during treatment" }, { fr: "Examen dentaire facilité", en: "Easier dental examinations" }, { fr: "Matériel adapté à différents soins", en: "Equipment for a range of treatments" }] },
];

export function parseEquipmentFilter(value: unknown): EquipmentFilter {
  return equipmentCategories.find(({ id }) => id === value)?.id ?? "tous";
}

export function filterEquipments(filter: EquipmentFilter) {
  return filter === "tous" ? equipments : equipments.filter(({ category }) => category === filter);
}