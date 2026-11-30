import { useT, pick, type L } from "@/lib/i18n";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Activity, Brain, Stethoscope, Users, ArrowRight, HeartPulse, CheckCircle2, AlertCircle,
  CalendarDays, Facebook, Linkedin, Instagram, Youtube, Baby, Bone, Heart,
} from "lucide-react";
import cardio from "@/assets/sp-cardiologie.jpg";
import neuro from "@/assets/sp-neurologie.jpg";
import interne from "@/assets/sp-medecine-interne.jpg";
import generale from "@/assets/sp-medecine-generale.jpg";
import heroDoctor from "@/assets/hero-doctor.jpg";
import nurse from "@/assets/nurse.jpg";
import radiology from "@/assets/radiology.jpg";
import vaccine from "@/assets/vaccine.jpg";
import hospital from "@/assets/hospital.jpg";
import { Navbar } from "@/components/navbar";


type Svc = { t: L; p: L; img: string; items: L[] };
type Sp = {
  name: L; icon: typeof Brain; img: string; tagline: L; intro: L; whatTitle: L; what: L;
  services: Svc[]; who: L; signs: L[]; ctaSub: L; related: { t: L; d: L; icon: typeof Brain; slug?: string }[];
};

const data: Record<string, Sp> = {
  cardiologie: {
    name: { fr: "Cardiologie", en: "Cardiology" }, icon: Activity, img: cardio, tagline: { fr: "Prenez soin de votre cœur", en: "Take care of your heart" },
    intro: { fr: "Une prise en charge experte pour un cœur en bonne santé.", en: "Expert care for a healthy heart." },
    whatTitle: { fr: "Qu'est-ce que la cardiologie ?", en: "What is cardiology?" },
    what: { fr: "La cardiologie est la spécialité médicale qui s'occupe du cœur et des vaisseaux sanguins. Elle permet de prévenir, diagnostiquer et traiter les maladies cardiovasculaires pour une meilleure qualité de vie.", en: "Cardiology is the medical specialty focused on the heart and blood vessels. It helps prevent, diagnose and treat cardiovascular disease for a better quality of life." },
    services: [
      { t: { fr: "Consultation Cardiologique", en: "Cardiology Consultation" }, p: { fr: "À partir de 15 000 FCFA", en: "From 15 000 FCFA" }, img: heroDoctor, items: [{ fr: "ECG inclus", en: "ECG included" }, { fr: "Bilan cardiovasculaire complet", en: "Comprehensive cardiovascular assessment" }] },
      { t: { fr: "Électrocardiogramme (ECG)", en: "Electrocardiogram (ECG)" }, p: { fr: "À partir de 10 000 FCFA", en: "From 10 000 FCFA" }, img: nurse, items: [{ fr: "15 minutes", en: "15 minutes" }, { fr: "Résultats immédiats", en: "Immediate results" }, { fr: "Lecture par cardiologue", en: "Interpreted by a cardiologist" }] },
      { t: { fr: "Échocardiographie", en: "Echocardiography" }, p: { fr: "À partir de 25 000 FCFA", en: "From 25 000 FCFA" }, img: radiology, items: [{ fr: "Imagerie temps réel", en: "Real-time imaging" }, { fr: "Sans radiation", en: "Radiation-free" }] },
    ],
    who: { fr: "un cardiologue", en: "a cardiologist" }, signs: [{ fr: "Douleur thoracique", en: "Chest pain" }, { fr: "Essoufflement anormal", en: "Unusual shortness of breath" }, { fr: "Palpitations", en: "Palpitations" }, { fr: "Vertiges", en: "Dizziness" }, { fr: "Hypertension", en: "High blood pressure" }],
    ctaSub: { fr: "Un cœur en bonne santé pour un meilleur demain.", en: "A healthy heart for a better tomorrow." },
    related: [
      { t: { fr: "Médecine interne", en: "Internal medicine" }, d: { fr: "Gestion des maladies complexes", en: "Management of complex conditions" }, icon: Stethoscope, slug: "medecine-interne" },
      { t: { fr: "Néphrologie", en: "Nephrology" }, d: { fr: "Santé rénale et hypertension", en: "Kidney health and high blood pressure" }, icon: Bone },
      { t: { fr: "Endocrinologie", en: "Endocrinology" }, d: { fr: "Diabète et métabolisme", en: "Diabetes and metabolism" }, icon: Activity },
    ],
  },
  neurologie: {
    name: { fr: "Neurologie", en: "Neurology" }, icon: Brain, img: neuro, tagline: { fr: "Santé du cerveau et du système nerveux", en: "Brain and nervous system health" },
    intro: { fr: "Une expertise pour comprendre, soigner et vous accompagner.", en: "Expertise to understand, treat and support you." },
    whatTitle: { fr: "Qu'est-ce que la neurologie ?", en: "What is neurology?" },
    what: { fr: "La neurologie est la spécialité médicale qui s'occupe du cerveau, de la moelle épinière et du système nerveux. Elle permet de diagnostiquer et traiter les troubles neurologiques pour préserver vos capacités et améliorer votre qualité de vie.", en: "Neurology is the medical specialty focused on the brain, spinal cord and nervous system. It helps diagnose and treat neurological conditions to preserve your abilities and improve your quality of life." },
    services: [
      { t: { fr: "Consultation Neurologique", en: "Neurology Consultation" }, p: { fr: "À partir de 15 000 FCFA", en: "From 15 000 FCFA" }, img: heroDoctor, items: [{ fr: "Examen neurologique complet", en: "Comprehensive neurological examination" }, { fr: "Plan de prise en charge personnalisé", en: "Personalised care plan" }] },
      { t: { fr: "Électroencéphalogramme (EEG)", en: "Electroencephalogram (EEG)" }, p: { fr: "À partir de 25 000 FCFA", en: "From 25 000 FCFA" }, img: nurse, items: [{ fr: "Enregistrement de l'activité cérébrale", en: "Recording brain activity" }, { fr: "Lecture par neurologue", en: "Interpreted by a neurologist" }] },
      { t: { fr: "Suivi Maladies Neurologiques", en: "Neurological Condition Follow-up" }, p: { fr: "Prix sur devis", en: "Price on request" }, img: radiology, items: [{ fr: "Épilepsie", en: "Epilepsy" }, { fr: "Parkinson", en: "Parkinson's disease" }, { fr: "Migraines chroniques", en: "Chronic migraines" }, { fr: "Autres troubles neurologiques", en: "Other neurological conditions" }] },
    ],
    who: { fr: "un neurologue", en: "a neurologist" }, signs: [{ fr: "Maux de tête intenses", en: "Severe headaches" }, { fr: "Pertes de mémoire", en: "Memory loss" }, { fr: "Convulsions", en: "Seizures" }, { fr: "Engourdissements", en: "Numbness" }, { fr: "Troubles de la vision", en: "Vision problems" }],
    ctaSub: { fr: "Votre santé neurologique, notre priorité.", en: "Your neurological health, our priority." },
    related: [
      { t: { fr: "Neurochirurgie", en: "Neurosurgery" }, d: { fr: "Chirurgie du système nerveux", en: "Surgery of the nervous system" }, icon: Brain },
      { t: { fr: "Psychiatrie", en: "Psychiatry" }, d: { fr: "Santé mentale", en: "Mental health" }, icon: Users },
      { t: { fr: "Médecine interne", en: "Internal medicine" }, d: { fr: "Bilan global et suivi", en: "Comprehensive assessment and follow-up" }, icon: Stethoscope, slug: "medecine-interne" },
    ],
  },
  "medecine-interne": {
    name: { fr: "Médecine Interne", en: "Internal Medicine" }, icon: Stethoscope, img: interne, tagline: { fr: "Une approche globale de votre santé", en: "A holistic approach to your health" },
    intro: { fr: "Prévenir, diagnostiquer et traiter les maladies de l'adulte dans leur globalité.", en: "Preventing, diagnosing and treating adult diseases with a comprehensive approach." },
    whatTitle: { fr: "Qu'est-ce que la médecine interne ?", en: "What is internal medicine?" },
    what: { fr: "La médecine interne est une spécialité qui prend en charge l'adulte dans sa globalité. Elle s'intéresse à l'ensemble des organes et systèmes pour diagnostiquer et traiter les maladies parfois complexes, en assurant un suivi coordonné et personnalisé.", en: "Internal medicine provides comprehensive care for adults. It considers all organs and body systems to diagnose and treat conditions that can be complex, with coordinated, personalised follow-up." },
    services: [
      { t: { fr: "Bilan de Santé Complet", en: "Comprehensive Health Check" }, p: { fr: "À partir de 40 000 FCFA", en: "From 40 000 FCFA" }, img: vaccine, items: [{ fr: "Bilan sanguin complet", en: "Full blood panel" }, { fr: "Examen clinique", en: "Clinical examination" }, { fr: "Compte-rendu détaillé", en: "Detailed report" }] },
      { t: { fr: "Diabète & Maladies Chroniques", en: "Diabetes & Chronic Conditions" }, p: { fr: "12 000 FCFA / consultation", en: "12 000 FCFA / consultation" }, img: nurse, items: [{ fr: "Suivi personnalisé", en: "Personalised follow-up" }, { fr: "Équilibre du traitement", en: "Treatment optimisation" }, { fr: "Conseils hygiéno-diététiques", en: "Lifestyle and dietary advice" }] },
      { t: { fr: "Maladies Infectieuses", en: "Infectious Diseases" }, p: { fr: "À partir de 10 000 FCFA", en: "From 10 000 FCFA" }, img: heroDoctor, items: [{ fr: "Diagnostic précis", en: "Accurate diagnosis" }, { fr: "Traitement adapté", en: "Appropriate treatment" }, { fr: "Suivi médical", en: "Medical follow-up" }] },
    ],
    who: { fr: "un interniste", en: "an internal medicine specialist" }, signs: [{ fr: "Fièvre persistante", en: "Persistent fever" }, { fr: "Fatigue inexpliquée", en: "Unexplained fatigue" }, { fr: "Perte de poids", en: "Weight loss" }, { fr: "Troubles digestifs", en: "Digestive problems" }, { fr: "Maladies chroniques non équilibrées", en: "Poorly controlled chronic conditions" }],
    ctaSub: { fr: "Une prise en charge complète, au service de votre santé.", en: "Comprehensive care for your health." },
    related: [
      { t: { fr: "Endocrinologie", en: "Endocrinology" }, d: { fr: "Diabète et hormones", en: "Diabetes and hormones" }, icon: Activity },
      { t: { fr: "Néphrologie", en: "Nephrology" }, d: { fr: "Santé rénale", en: "Kidney health" }, icon: Bone },
      { t: { fr: "Cardiologie", en: "Cardiology" }, d: { fr: "Santé cardiovasculaire", en: "Cardiovascular health" }, icon: Heart, slug: "cardiologie" },
    ],
  },
  "medecine-generale": {
    name: { fr: "Médecine Générale", en: "General Medicine" }, icon: Users, img: generale, tagline: { fr: "Votre premier recours médical", en: "Your first point of medical care" },
    intro: { fr: "Une écoute attentive, des soins de qualité pour toute la famille.", en: "Attentive listening and quality care for the whole family." },
    whatTitle: { fr: "Qu'est-ce que la médecine générale ?", en: "What is general medicine?" },
    what: { fr: "La médecine générale est votre premier point de contact dans le parcours de soins. Elle assure la prévention, le diagnostic et le traitement des maladies courantes, et vous accompagne, vous et votre famille, à toutes les étapes de votre vie.", en: "General medicine is your first point of contact in your healthcare journey. It provides prevention, diagnosis and treatment of common conditions, supporting you and your family at every stage of life." },
    services: [
      { t: { fr: "Consultation Générale", en: "General Consultation" }, p: { fr: "À partir de 7 000 FCFA", en: "From 7 000 FCFA" }, img: heroDoctor, items: [{ fr: "Sans rendez-vous", en: "Walk-in appointments" }, { fr: "Résultats rapides", en: "Fast results" }, { fr: "Ordonnance incluse", en: "Prescription included" }] },
      { t: { fr: "Certificat Médical", en: "Medical Certificate" }, p: { fr: "5 000 FCFA", en: "5 000 FCFA" }, img: hospital, items: [{ fr: "Certificat pour école, travail, sport…", en: "Certificate for school, work, sport…" }, { fr: "Délivrance rapide", en: "Prompt issue" }] },
      { t: { fr: "Bilan Pré-emploi", en: "Pre-employment Health Check" }, p: { fr: "20 000 FCFA", en: "20 000 FCFA" }, img: nurse, items: [{ fr: "Examen clinique", en: "Clinical examination" }, { fr: "Analyses selon poste", en: "Tests tailored to the role" }, { fr: "Rapport médical", en: "Medical report" }] },
      { t: { fr: "Suivi Maladies Courantes", en: "Common Condition Follow-up" }, p: { fr: "7 000 FCFA", en: "7 000 FCFA" }, img: vaccine, items: [{ fr: "Infections, grippe, paludisme…", en: "Infections, flu, malaria…" }, { fr: "Suivi et conseils", en: "Follow-up and advice" }] },
    ],
    who: { fr: "un médecin généraliste", en: "a general practitioner" }, signs: [{ fr: "Fièvre", en: "Fever" }, { fr: "Douleurs (ventre, tête, dos…)", en: "Pain (abdomen, head, back…)" }, { fr: "Infections courantes", en: "Common infections" }, { fr: "Tout problème de santé", en: "Any health concern" }],
    ctaSub: { fr: "Des soins de proximité pour toute la famille.", en: "Local care for the whole family." },
    related: [
      { t: { fr: "Pédiatrie", en: "Paediatrics" }, d: { fr: "Soins pour enfants", en: "Care for children" }, icon: Baby },
      { t: { fr: "Médecine interne", en: "Internal medicine" }, d: { fr: "Bilan approfondi", en: "In-depth assessment" }, icon: Stethoscope, slug: "medecine-interne" },
      { t: { fr: "Gynécologie", en: "Gynaecology" }, d: { fr: "Santé de la femme", en: "Women's health" }, icon: Users },
    ],
  },
};

export const Route = createFileRoute("/specialites/$slug")({
  loader: ({ params }) => {
    const sp = data[params.slug];
    if (!sp) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const sp = loaderData ? data[loaderData.slug] : undefined;
    const title = sp ? `${pick(sp.name, "fr")} — Polyclinique Solumed Yaoundé` : "Spécialité — Polyclinique Solumed";
    const desc = sp ? `${pick(sp.tagline, "fr")}. ${pick(sp.intro, "fr")}` : "Spécialité médicale à la Polyclinique Solumed.";
    return { meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => <NotFoundSpecialty />,
  component: Page,
});

function NotFoundSpecialty() {
  const t = useT();
  return <div className="p-20 text-center text-navy">{t("Spécialité introuvable.", "Specialty not found.")} <Link to="/" className="text-primary underline">{t("Accueil", "Home")}</Link></div>;
}

function Logo() {
  const t = useT();
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="relative h-9 w-9 rounded-full bg-primary">
        <div className="absolute inset-y-2 left-[15px] w-1.5 rounded bg-primary-foreground" />
        <div className="absolute inset-x-2 top-[15px] h-1.5 rounded bg-brand-green" />
      </div>
      <div className="leading-none"><div className="text-[10px] font-semibold text-brand-green">{t("Polyclinique", "Polyclinic")}</div><div className="text-lg font-extrabold text-navy">{t("Solumed", "Solumed")}</div></div>
    </Link>
  );
}

function Page() {
  const t = useT();
  const { slug } = Route.useLoaderData();
  const sp = data[slug]!;
  const I = sp.icon;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative h-[460px] overflow-hidden">
        <img src={sp.img} alt={t(sp.name)} width={1536} height={768} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 h-full flex flex-col justify-center text-navy-foreground max-w-xl md:ml-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          <span className="h-16 w-16 rounded-full bg-brand-green flex items-center justify-center"><I className="h-8 w-8" /></span>
          <h1 className="mt-5 text-5xl font-extrabold">{t(sp.name)}</h1>
          <p className="mt-3 text-2xl font-semibold">{t(sp.tagline)}</p>
          <p className="mt-4 text-navy-foreground/80">{t(sp.intro)}</p>
          <a href="/#rdv" className="mt-8 self-start inline-flex items-center gap-2 rounded-md bg-brand-green px-6 py-3 text-sm font-semibold">{t("Prendre rendez-vous", "Book an appointment")} <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 flex gap-8 items-start justify-between">
        <div className="max-w-3xl"><h2 className="text-2xl font-bold text-navy">{t(sp.whatTitle)}</h2><p className="mt-3 text-muted-foreground">{t(sp.what)}</p></div>
        <span className="hidden md:flex h-20 w-20 shrink-0 rounded-xl bg-secondary items-center justify-center"><HeartPulse className="h-10 w-10 text-primary" strokeWidth={1.5} /></span>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-bold text-navy">{t("Nos services", "Our services")}</h2>
        <div className={`mt-6 grid gap-5 sm:grid-cols-2 ${sp.services.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {sp.services.map((s) => (
            <div key={pick(s.t, "fr")} className="rounded-xl border bg-card overflow-hidden shadow-sm">
              <img src={s.img} alt={t(s.t)} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-navy">{t(s.t)}</h3>
                <span className="mt-3 inline-block rounded-md bg-navy text-navy-foreground px-3 py-1.5 text-xs font-semibold">{t(s.p)}</span>
                <ul className="mt-4 space-y-2 text-sm text-navy">
                  {s.items.map((x) => <li key={pick(x, "fr")} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />{t(x)}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex gap-4 items-start">
          <AlertCircle className="h-10 w-10 fill-destructive text-primary-foreground shrink-0" />
          <div><h2 className="text-2xl font-bold text-navy">{t("Quand consulter ?", "When to seek care")}</h2><p className="text-sm text-muted-foreground">{t("Consultez", "See")} {t(sp.who)}  {t("en cas de :", "if you experience:")}</p></div>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sp.signs.map((x) => <div key={pick(x, "fr")} className="flex items-center gap-3 text-sm text-navy"><AlertCircle className="h-5 w-5 fill-destructive text-primary-foreground" />{t(x)}</div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl bg-gradient-to-r from-navy to-brand-green text-navy-foreground p-8 md:p-10 flex flex-col md:flex-row items-center gap-6">
          <span className="h-16 w-16 rounded-full bg-navy-foreground/15 flex items-center justify-center"><CalendarDays className="h-8 w-8" /></span>
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{t("Prenez rendez-vous dès aujourd'hui", "Book your appointment today")}</h2>
            <p className="mt-1 text-navy-foreground/80">{t(sp.ctaSub)}</p>
            <a href="/#rdv" className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand-green px-6 py-3 text-sm font-semibold">{t("Prendre rendez-vous", "Book an appointment")} <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-2xl font-bold text-navy">{t("Spécialités liées", "Related specialties")}</h2>
        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          {sp.related.map((r) => {
            const R = r.icon;
            const inner = <><span className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center"><R className="h-6 w-6 text-primary" /></span><div><b className="text-sm text-navy">{t(r.t)}</b><p className="text-xs text-muted-foreground">{t(r.d)}</p></div></>;
            return r.slug
              ? <Link key={pick(r.t, "fr")} to="/specialites/$slug" params={{ slug: r.slug }} className="rounded-xl border bg-card p-4 flex items-center gap-4 hover:shadow-md">{inner}</Link>
              : <div key={pick(r.t, "fr")} className="rounded-xl border bg-card p-4 flex items-center gap-4">{inner}</div>;
          })}
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap gap-4 items-center justify-between text-sm text-navy">
          <div><Logo /><p className="text-xs text-muted-foreground mt-1">{t("Votre santé, notre engagement", "Your health, our commitment")}</p></div>
          <nav className="flex gap-6"><Link to="/">{t("Accueil", "Home")}</Link><Link to="/specialites">{t("Nos spécialités", "Our specialties")}</Link><a href="/#">{t("À propos", "About us")}</a><a href="/#rdv">{t("Contact", "Contact")}</a></nav>
          <div className="flex gap-3">{[Facebook, Linkedin, Instagram, Youtube].map((S, i) => <S key={i} className="h-5 w-5" />)}</div>
        </div>
      </footer>
    </div>
  );
}
