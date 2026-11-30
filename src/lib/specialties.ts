import { type L } from "@/lib/i18n";
import radiologie from "@/assets/radiologie.jpg";
import laboratoire from "@/assets/laboratoire.jpg";
import pharmacie from "@/assets/pharmacie.jpg";
import chirurgie from "@/assets/chirurgie.jpg";
import urologie from "@/assets/urologie.jpg";
import orthopedie from "@/assets/orthopedie.jpg";
import rhumatologie from "@/assets/rhumatologie.jpg";

export type SpecialtyService = {
  title: L;
  note?: L;
  price: L;
};

export type Specialty = {
  slug: string;
  name: L;
  subtitle: L;
  badge?: L;
  badgeColor?: "red" | "green";
  whatsapp?: boolean;
  hero: string;
  services: SpecialtyService[];
  symptoms: L[];
  checks?: L[];
  cta: L;
  ctaButton: L;
  related: L[];
};

export const specialties: Specialty[] = [
  {
    slug: "radiologie",
    name: { fr: "Radiologie", en: "Radiology" },
    subtitle: { fr: "Radiologie conventionnelle & digitale", en: "Conventional & digital radiology" },
    badge: { fr: "-10% en ce moment", en: "-10% right now" },
    badgeColor: "red",
    hero: radiologie,
    services: [
      { title: { fr: "Radiographie standard", en: "Standard X-ray" }, note: { fr: "À partir de", en: "From" }, price: { fr: "6 000 FCFA", en: "6 000 FCFA" } },
      { title: { fr: "Échographie abdominale", en: "Abdominal ultrasound" }, note: { fr: "À partir de", en: "From" }, price: { fr: "25 000 FCFA", en: "25 000 FCFA" } },
      { title: { fr: "Radiographie ostéo-articulaire", en: "Bone and joint X-ray" }, note: { fr: "À partir de", en: "From" }, price: { fr: "15 000 FCFA", en: "15 000 FCFA" } },
    ],
    symptoms: [
      { fr: "Douleurs osseuses et articulaires", en: "Bone and joint pain" },
      { fr: "Traumatismes et fractures", en: "Injuries and fractures" },
      { fr: "Suivi médical et diagnostics", en: "Medical follow-up and diagnosis" },
    ],
    cta: { fr: "Réservez votre radiographie au meilleur prix", en: "Book your X-ray at the best price" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Laboratoire", en: "Laboratory" }, { fr: "Consultation", en: "Consultation" }, { fr: "Chirurgie", en: "Surgery" }, { fr: "Pharmacie", en: "Pharmacy" }],
  },
  {
    slug: "laboratoire",
    name: { fr: "Laboratoire d'Analyses Médicales", en: "Medical Laboratory" },
    subtitle: { fr: "Recevez vos résultats via WhatsApp", en: "Receive your results via WhatsApp" },
    badge: { fr: "Résultats en ligne", en: "Online results" },
    badgeColor: "green",
    whatsapp: true,
    hero: laboratoire,
    services: [
      { title: { fr: "Bilan sanguin complet", en: "Full blood panel" }, note: { fr: "À partir de", en: "From" }, price: { fr: "15 000 FCFA", en: "15 000 FCFA" } },
      { title: { fr: "Analyses urinaires", en: "Urine tests" }, note: { fr: "À partir de", en: "From" }, price: { fr: "5 000 FCFA", en: "5 000 FCFA" } },
      { title: { fr: "Test rapide paludisme", en: "Rapid malaria test" }, note: { fr: "Résultat en 15 minutes", en: "Results in 15 minutes" }, price: { fr: "1 500 FCFA", en: "1 500 FCFA" } },
      { title: { fr: "Bilan hépatique", en: "Liver function tests" }, note: { fr: "À partir de", en: "From" }, price: { fr: "20 000 FCFA", en: "20 000 FCFA" } },
    ],
    symptoms: [
      { fr: "Fatigue et faiblesse", en: "Fatigue and weakness" },
      { fr: "Fièvre persistante", en: "Persistent fever" },
      { fr: "Douleurs abdominales", en: "Abdominal pain" },
      { fr: "Suivi de maladies chroniques", en: "Chronic disease monitoring" },
    ],
    cta: { fr: "Réservez votre analyse en ligne ou contactez-nous", en: "Book your test online or contact us" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Radiologie", en: "Radiology" }, { fr: "Consultation", en: "Consultation" }, { fr: "Pharmacie", en: "Pharmacy" }, { fr: "Chirurgie", en: "Surgery" }],
  },
  {
    slug: "pharmacie",
    name: { fr: "Pharmacie Interne", en: "In-house Pharmacy" },
    subtitle: { fr: "Médicaments de qualité, prix compétitifs", en: "Quality medicines, competitive prices" },
    hero: pharmacie,
    services: [
      { title: { fr: "Médicaments sur ordonnance", en: "Prescription medicines" }, note: { fr: "Prix selon prescription", en: "Price depends on prescription" }, price: { fr: "", en: "" } },
      { title: { fr: "Médicaments sans ordonnance", en: "Over-the-counter medicines" }, note: { fr: "Prix selon produit", en: "Price depends on product" }, price: { fr: "", en: "" } },
      { title: { fr: "Conseil pharmaceutique", en: "Pharmaceutical advice" }, note: { fr: "", en: "" }, price: { fr: "GRATUIT", en: "FREE" } },
    ],
    symptoms: [],
    checks: [
      { fr: "Pharmacien disponible en permanence", en: "Pharmacist always available" },
      { fr: "Médicaments disponibles sur place", en: "Medicines available on site" },
      { fr: "Prix compétitifs", en: "Competitive prices" },
    ],
    cta: { fr: "Besoin d'un conseil ou d'un médicament ?", en: "Need advice or medication?" },
    ctaButton: { fr: "Nous contacter", en: "Contact us" },
    related: [{ fr: "Consultation", en: "Consultation" }, { fr: "Laboratoire", en: "Laboratory" }, { fr: "Radiologie", en: "Radiology" }, { fr: "Chirurgie", en: "Surgery" }],
  },
  {
    slug: "chirurgie",
    name: { fr: "Chirurgie & Consultation de Pathologie Chirurgicale", en: "Surgery & Surgical Consultation" },
    subtitle: { fr: "Bloc opératoire aux normes internationales", en: "Operating theatre meeting international standards" },
    hero: chirurgie,
    services: [
      { title: { fr: "Consultation pré-opératoire", en: "Pre-operative consultation" }, price: { fr: "10 000 FCFA", en: "10 000 FCFA" } },
      { title: { fr: "Petite chirurgie ambulatoire", en: "Minor outpatient surgery" }, note: { fr: "À partir de", en: "From" }, price: { fr: "50 000 FCFA", en: "50 000 FCFA" } },
      { title: { fr: "Consultation post-opératoire", en: "Post-operative consultation" }, price: { fr: "10 000 FCFA", en: "10 000 FCFA" } },
    ],
    symptoms: [{ fr: "Douleurs et masses", en: "Pain and lumps" }, { fr: "Kystes et lipomes", en: "Cysts and lipomas" }, { fr: "Plaies et abcès", en: "Wounds and abscesses" }],
    cta: { fr: "Consultation et interventions chirurgicales", en: "Surgical consultations and procedures" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Anesthésie", en: "Anaesthesia" }, { fr: "Laboratoire", en: "Laboratory" }, { fr: "Radiologie", en: "Radiology" }, { fr: "Rééducation", en: "Rehabilitation" }],
  },
  {
    slug: "urologie",
    name: { fr: "Urologie", en: "Urology" },
    subtitle: { fr: "Santé urinaire et reproductive masculine", en: "Urinary and male reproductive health" },
    hero: urologie,
    services: [
      { title: { fr: "Consultation pré-opératoire", en: "Pre-operative consultation" }, price: { fr: "10 000 FCFA", en: "10 000 FCFA" } },
      { title: { fr: "Échographie prostatique", en: "Prostate ultrasound" }, price: { fr: "25 000 FCFA", en: "25 000 FCFA" } },
      { title: { fr: "Bilan urologique complet", en: "Comprehensive urological assessment" }, price: { fr: "40 000 FCFA", en: "40 000 FCFA" } },
    ],
    symptoms: [
      { fr: "Douleurs urinaires", en: "Pain when urinating" },
      { fr: "Problèmes de prostate", en: "Prostate problems" },
      { fr: "Calculs rénaux", en: "Kidney stones" },
      { fr: "Infections urinaires récurrentes", en: "Recurrent urinary tract infections" },
    ],
    cta: { fr: "Consultation spécialisée en urologie", en: "Specialist urology consultation" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Anesthésie", en: "Anaesthesia" }, { fr: "Radiologie", en: "Radiology" }, { fr: "Consultation", en: "Consultation" }, { fr: "Chirurgie", en: "Surgery" }],
  },
  {
    slug: "chirurgie-orthopedique",
    name: { fr: "Chirurgie Orthopédique", en: "Orthopaedic Surgery" },
    subtitle: { fr: "Os, articulations et muscles", en: "Bones, joints and muscles" },
    hero: orthopedie,
    services: [
      { title: { fr: "Consultation orthopédique", en: "Orthopaedic consultation" }, price: { fr: "10 000 FCFA", en: "10 000 FCFA" } },
      { title: { fr: "Immobilisation plâtre", en: "Plaster cast immobilisation" }, note: { fr: "À partir de", en: "From" }, price: { fr: "15 000 FCFA", en: "15 000 FCFA" } },
      { title: { fr: "Infiltration articulaire", en: "Joint injection" }, price: { fr: "30 000 FCFA", en: "30 000 FCFA" } },
      { title: { fr: "Rééducation post-opératoire", en: "Post-operative rehabilitation" }, note: { fr: "Sur prescription", en: "As prescribed" }, price: { fr: "", en: "" } },
    ],
    symptoms: [{ fr: "Fractures", en: "Fractures" }, { fr: "Entorses", en: "Sprains" }, { fr: "Douleurs articulaires", en: "Joint pain" }, { fr: "Déformations osseuses", en: "Bone deformities" }],
    cta: { fr: "Consultation et soins orthopédiques", en: "Orthopaedic consultations and care" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Radiologie", en: "Radiology" }, { fr: "Rééducation", en: "Rehabilitation" }, { fr: "Rhumatologie", en: "Rheumatology" }, { fr: "Chirurgie", en: "Surgery" }],
  },
  {
    slug: "rhumatologie",
    name: { fr: "Rhumatologie", en: "Rheumatology" },
    subtitle: { fr: "Articulations, os et muscles", en: "Joints, bones and muscles" },
    hero: rhumatologie,
    services: [
      { title: { fr: "Consultation rhumatologique", en: "Rheumatology consultation" }, price: { fr: "10 000 FCFA", en: "10 000 FCFA" } },
      { title: { fr: "Bilan articulaire", en: "Joint assessment" }, note: { fr: "À partir de", en: "From" }, price: { fr: "30 000 FCFA", en: "30 000 FCFA" } },
      { title: { fr: "Traitement arthrose / polyarthrite", en: "Osteoarthritis / polyarthritis treatment" }, note: { fr: "Sur prescription", en: "As prescribed" }, price: { fr: "", en: "" } },
    ],
    symptoms: [
      { fr: "Douleurs articulaires", en: "Joint pain" },
      { fr: "Raideurs matinales", en: "Morning stiffness" },
      { fr: "Gonflement des articulations", en: "Joint swelling" },
      { fr: "Arthrose", en: "Osteoarthritis" },
    ],
    cta: { fr: "Consultez un spécialiste en rhumatologie", en: "See a rheumatology specialist" },
    ctaButton: { fr: "Réserver maintenant", en: "Book now" },
    related: [{ fr: "Radiologie", en: "Radiology" }, { fr: "Laboratoire", en: "Laboratory" }, { fr: "Rééducation", en: "Rehabilitation" }, { fr: "Orthopédie", en: "Orthopaedics" }],
  },
];
