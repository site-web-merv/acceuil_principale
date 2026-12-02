import { type L } from "@/lib/i18n";
import pediatrie from "@/assets/sp-pediatrie.jpg";
import neonat from "@/assets/sp-neonatologie.jpg";
import gyneco from "@/assets/sp-gynecologie.jpg";
import generale from "@/assets/sp-medecine-generale.jpg";
import chirurgie from "@/assets/sp-chirurgie.jpg";
import urologie from "@/assets/sp-urologie.jpg";
import ortho from "@/assets/sp-orthopedie.jpg";
import interne from "@/assets/sp-medecine-interne.jpg";
import cardio from "@/assets/sp-cardiologie.jpg";
import neuro from "@/assets/sp-neurologie.jpg";
import rhumato from "@/assets/sp-rhumatologie.jpg";
import ophtalmo from "@/assets/sp-ophtalmologie.jpg";
import dentist from "@/assets/dentist.jpg";

/** A highlighted term shown in bold italics, e.g. "(myopie, hypermétropie…)". */
export type Prestation = { text: L; detail?: L };

export type SpecialtyEntry = {
  slug: string;
  name: L;
  tagline: L;
  intro: L;
  img: string;
  prestations: Prestation[];
  examens: L[];
};

const p = (fr: string, en: string, dfr?: string, den?: string): Prestation =>
  dfr ? { text: { fr, en }, detail: { fr: dfr, en: den ?? dfr } } : { text: { fr, en } };
const l = (fr: string, en: string): L => ({ fr, en });

// The official list of the polyclinic's specialties, in display order.
export const specialtyCatalog: SpecialtyEntry[] = [
  {
    slug: "pediatrie", name: l("Pédiatrie", "Paediatrics"), img: pediatrie,
    tagline: l("Des soins tout en douceur pour vos enfants", "Gentle care for your children"),
    intro: l("Le suivi de la santé de votre enfant, de la naissance à l'adolescence.", "Your child's health, from birth to adolescence."),
    prestations: [
      p("Consultation pédiatrique", "Paediatric consultation"),
      p("Suivi de la croissance et du développement", "Growth and development monitoring"),
      p("Vaccination de l'enfant", "Childhood vaccination", "calendrier vaccinal", "vaccination schedule"),
      p("Prise en charge des maladies infantiles", "Treatment of childhood illnesses", "paludisme, fièvre, infections respiratoires, diarrhées", "malaria, fever, respiratory infections, diarrhoea"),
      p("Conseils nutritionnels et allaitement", "Nutrition and breastfeeding advice"),
    ],
    examens: [l("Bilan de croissance", "Growth assessment"), l("Test de diagnostic rapide du paludisme", "Rapid malaria test"), l("Bilan sanguin de l'enfant", "Child blood tests")],
  },
  {
    slug: "neonatologie", name: l("Néonatologie", "Neonatology"), img: neonat,
    tagline: l("Veiller sur vos nouveau-nés dès les premiers jours", "Caring for newborns from day one"),
    intro: l("Une prise en charge spécialisée du nouveau-né, y compris prématuré.", "Specialised care for newborns, including premature babies."),
    prestations: [
      p("Examen du nouveau-né", "Newborn examination"),
      p("Prise en charge des prématurés", "Care for premature babies"),
      p("Surveillance de l'ictère néonatal", "Neonatal jaundice monitoring", "jaunisse du nouveau-né", "newborn jaundice"),
      p("Prise en charge des infections néonatales", "Treatment of neonatal infections"),
      p("Accompagnement des parents et de l'allaitement", "Support for parents and breastfeeding"),
    ],
    examens: [l("Bilan néonatal", "Neonatal screening"), l("Dosage de la bilirubine", "Bilirubin test"), l("Surveillance en couveuse", "Incubator monitoring")],
  },
  {
    slug: "gynecologie", name: l("Gynécologie", "Gynaecology"), img: gyneco,
    tagline: l("La santé de la femme à chaque étape de la vie", "Women's health at every stage of life"),
    intro: l("Suivi gynécologique, grossesse et santé reproductive.", "Gynaecological care, pregnancy and reproductive health."),
    prestations: [
      p("Consultation gynécologique", "Gynaecological consultation"),
      p("Suivi de grossesse", "Pregnancy follow-up", "consultations prénatales", "antenatal visits"),
      p("Dépistage du cancer du col et du sein", "Cervical and breast cancer screening"),
      p("Planification familiale", "Family planning"),
      p("Prise en charge de l'infertilité et des troubles du cycle", "Infertility and menstrual disorder care"),
      p("Prise en charge des infections gynécologiques", "Treatment of gynaecological infections"),
    ],
    examens: [l("Échographie pelvienne et obstétricale", "Pelvic and obstetric ultrasound"), l("Frottis cervico-vaginal", "Pap smear"), l("Examen des seins", "Breast examination")],
  },
  {
    slug: "medecine-generale", name: l("Médecine générale", "General medicine"), img: generale,
    tagline: l("Votre premier recours pour toute la famille", "Your first point of care for the whole family"),
    intro: l("Prévention, diagnostic et traitement des maladies courantes.", "Prevention, diagnosis and treatment of common conditions."),
    prestations: [
      p("Consultation générale", "General consultation"),
      p("Prise en charge des maladies courantes", "Treatment of common illnesses", "paludisme, typhoïde, grippe, infections", "malaria, typhoid, flu, infections"),
      p("Certificats médicaux", "Medical certificates", "école, travail, sport", "school, work, sport"),
      p("Bilan de santé et visite pré-emploi", "Health check and pre-employment exam"),
      p("Orientation vers le spécialiste adapté", "Referral to the right specialist"),
    ],
    examens: [l("Examen clinique complet", "Full clinical examination"), l("Prise de tension et glycémie", "Blood pressure and blood sugar check"), l("Bilan sanguin de base", "Basic blood tests")],
  },
  {
    slug: "chirurgie-generale", name: l("Chirurgie générale", "General surgery"), img: chirurgie,
    tagline: l("Des interventions sûres par une équipe expérimentée", "Safe procedures by an experienced team"),
    intro: l("Consultations et interventions chirurgicales courantes.", "Consultations and common surgical procedures."),
    prestations: [
      p("Consultation de chirurgie", "Surgical consultation"),
      p("Chirurgie des hernies", "Hernia surgery", "inguinale, ombilicale", "inguinal, umbilical"),
      p("Appendicectomie", "Appendectomy"),
      p("Ablation de kystes, lipomes et abcès", "Removal of cysts, lipomas and abscesses"),
      p("Petite chirurgie et soins des plaies", "Minor surgery and wound care"),
      p("Suivi post-opératoire", "Post-operative follow-up"),
    ],
    examens: [l("Bilan pré-opératoire", "Pre-operative assessment"), l("Échographie abdominale", "Abdominal ultrasound")],
  },
  {
    slug: "urologie", name: l("Urologie", "Urology"), img: urologie,
    tagline: l("Reins, voies urinaires et santé masculine", "Kidneys, urinary tract and men's health"),
    intro: l("Diagnostic et traitement des troubles urinaires et génitaux.", "Diagnosis and treatment of urinary and genital disorders."),
    prestations: [
      p("Consultation d'urologie", "Urology consultation"),
      p("Prise en charge de la prostate", "Prostate care", "adénome, dépistage du cancer", "enlargement, cancer screening"),
      p("Calculs urinaires", "Urinary stones"),
      p("Infections urinaires à répétition", "Recurrent urinary infections"),
      p("Troubles de l'érection et infertilité masculine", "Erectile dysfunction and male infertility"),
    ],
    examens: [l("Échographie rénale et prostatique", "Kidney and prostate ultrasound"), l("Dosage du PSA", "PSA test"), l("Examen cytobactériologique des urines (ECBU)", "Urine culture")],
  },
  {
    slug: "traumatologie-orthopedie", name: l("Traumatologie et orthopédie", "Traumatology and orthopaedics"), img: ortho,
    tagline: l("Retrouver votre mobilité", "Get moving again"),
    intro: l("Os, articulations, fractures et traumatismes.", "Bones, joints, fractures and injuries."),
    prestations: [
      p("Consultation d'orthopédie", "Orthopaedic consultation"),
      p("Prise en charge des fractures et entorses", "Treatment of fractures and sprains", "plâtre, attelle, chirurgie", "cast, splint, surgery"),
      p("Luxations et traumatismes du sport", "Dislocations and sports injuries"),
      p("Douleurs du dos, du genou et de la hanche", "Back, knee and hip pain"),
      p("Suivi et rééducation après traumatisme", "Follow-up and rehabilitation after injury"),
    ],
    examens: [l("Radiographie osseuse", "Bone X-ray"), l("Examen clinique ostéo-articulaire", "Bone and joint examination")],
  },
  {
    slug: "medecine-interne", name: l("Médecine interne", "Internal medicine"), img: interne,
    tagline: l("Une approche globale de votre santé", "A holistic approach to your health"),
    intro: l("Prise en charge des maladies complexes et chroniques de l'adulte.", "Care for complex and chronic adult conditions."),
    prestations: [
      p("Consultation de médecine interne", "Internal medicine consultation"),
      p("Suivi du diabète et de l'hypertension", "Diabetes and high blood pressure follow-up"),
      p("Maladies infectieuses", "Infectious diseases", "fièvres prolongées, hépatites, VIH", "prolonged fevers, hepatitis, HIV"),
      p("Bilan de santé complet", "Comprehensive health check"),
      p("Maladies chroniques et multiples", "Chronic and multiple conditions"),
    ],
    examens: [l("Bilan sanguin complet", "Full blood panel"), l("Glycémie et hémoglobine glyquée", "Blood sugar and HbA1c"), l("Bilan rénal et hépatique", "Kidney and liver tests")],
  },
  {
    slug: "cardiologie", name: l("Cardiologie", "Cardiology"), img: cardio,
    tagline: l("Prenez soin de votre cœur", "Take care of your heart"),
    intro: l("Prévention, diagnostic et traitement des maladies du cœur et des vaisseaux.", "Prevention, diagnosis and treatment of heart and vessel disease."),
    prestations: [
      p("Consultation de cardiologie", "Cardiology consultation"),
      p("Prise en charge de l'hypertension artérielle", "High blood pressure management"),
      p("Suivi de l'insuffisance cardiaque", "Heart failure follow-up"),
      p("Bilan des douleurs thoraciques et palpitations", "Assessment of chest pain and palpitations"),
      p("Bilan cardiaque avant sport ou chirurgie", "Heart check before sport or surgery"),
    ],
    examens: [l("Électrocardiogramme (ECG)", "Electrocardiogram (ECG)"), l("Échographie cardiaque", "Echocardiography"), l("Holter tensionnel", "Ambulatory blood pressure monitoring")],
  },
  {
    slug: "neurologie", name: l("Neurologie", "Neurology"), img: neuro,
    tagline: l("Santé du cerveau et du système nerveux", "Brain and nervous system health"),
    intro: l("Diagnostic et suivi des troubles neurologiques.", "Diagnosis and follow-up of neurological disorders."),
    prestations: [
      p("Consultation de neurologie", "Neurology consultation"),
      p("Prise en charge des maux de tête et migraines", "Headache and migraine care"),
      p("Épilepsie et convulsions", "Epilepsy and seizures"),
      p("Suivi après un AVC", "Stroke follow-up"),
      p("Troubles de la mémoire et maladie de Parkinson", "Memory disorders and Parkinson's disease"),
      p("Douleurs et engourdissements des membres", "Limb pain and numbness"),
    ],
    examens: [l("Examen neurologique complet", "Full neurological examination"), l("Électroencéphalogramme (EEG)", "Electroencephalogram (EEG)")],
  },
  {
    slug: "rhumatologie", name: l("Rhumatologie", "Rheumatology"), img: rhumato,
    tagline: l("Soulager vos articulations", "Relief for your joints"),
    intro: l("Maladies des articulations, des os et des muscles.", "Joint, bone and muscle conditions."),
    prestations: [
      p("Consultation de rhumatologie", "Rheumatology consultation"),
      p("Arthrose et douleurs articulaires", "Osteoarthritis and joint pain"),
      p("Goutte et polyarthrite", "Gout and polyarthritis"),
      p("Lombalgies, sciatiques et douleurs du cou", "Low back pain, sciatica and neck pain"),
      p("Ostéoporose", "Osteoporosis"),
    ],
    examens: [l("Dosage de l'acide urique", "Uric acid test"), l("Bilan inflammatoire", "Inflammation tests"), l("Radiographie des articulations", "Joint X-ray")],
  },
  {
    slug: "ophtalmologie", name: l("Ophtalmologie", "Ophthalmology"), img: ophtalmo,
    tagline: l("Prenez soin de votre vue", "Take care of your eyesight"),
    intro: l("Consultation, dépistage et suivi des maladies de l'œil.", "Eye consultations, screening and follow-up."),
    prestations: [
      p("Consultation et examen de la vue", "Eye consultation and examination"),
      p("Dépistage des troubles de la vision", "Vision disorder screening", "myopie, hypermétropie, astigmatisme…", "myopia, hyperopia, astigmatism…"),
      p("Mesure de la tension de l'œil, dépistage et suivi de la cataracte", "Eye pressure measurement, cataract screening and follow-up", "dépistage du glaucome", "glaucoma screening"),
      p("Suivi des yeux de l'enfant", "Children's eye care"),
      p("Suivi des patients diabétiques et hypertendus", "Eye follow-up for diabetic and hypertensive patients"),
      p("Prise en charge des infections et allergies de l'œil", "Treatment of eye infections and allergies"),
    ],
    examens: [
      l("Réfractométrie automatique non dilatée (examen des lunettes pour les plus de 40 ans)", "Automated non-dilated refractometry (glasses test for over-40s)"),
      l("Réfractométrie dilatée (moins de 40 ans, avec deux collyres)", "Dilated refractometry (under-40s, with two eye drops)"),
      l("Tonométrie / pression intraoculaire", "Tonometry / intraocular pressure"),
      l("Fond d'œil", "Fundus examination"),
      l("Gonioscopie", "Gonioscopy"),
      l("Verre à trois miroirs", "Three-mirror lens examination"),
    ],
  },
  {
    slug: "odontostomatologie", name: l("Odontostomatologie", "Odontostomatology"), img: dentist,
    tagline: l("Un beau sourire et une bouche en bonne santé", "A healthy mouth and a beautiful smile"),
    intro: l("Soins des dents, des gencives et de la bouche.", "Care for teeth, gums and mouth."),
    prestations: [
      p("Consultation dentaire", "Dental consultation"),
      p("Détartrage et polissage", "Scaling and polishing"),
      p("Soins des caries", "Treatment of cavities", "obturations, dévitalisations", "fillings, root canals"),
      p("Extractions dentaires", "Tooth extractions"),
      p("Prothèses dentaires", "Dentures and crowns"),
      p("Soins dentaires de l'enfant", "Children's dental care"),
    ],
    examens: [l("Examen bucco-dentaire complet", "Full oral examination"), l("Radiographie dentaire", "Dental X-ray")],
  },
];

export const getSpecialty = (slug: string) => specialtyCatalog.find((s) => s.slug === slug);
