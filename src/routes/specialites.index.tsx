import { useT, pick, type L } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";

import { Baby, Activity, Brain, Stethoscope, ScanLine, FlaskConical, Pill, Scissors, Droplets, Bone,HeartPulse, Users, Hand, Smile, ArrowRight, Phone, CalendarDays,} from "lucide-react";
import maternite from "@/assets/sp-maternite.jpg";
import gyneco from "@/assets/sp-gynecologie.jpg";
import generale from "@/assets/sp-medecine-generale.jpg";
import radiology from "@/assets/radiology.jpg";
import labo from "@/assets/sp-laboratoire.jpg";
import pharma from "@/assets/sp-pharmacie.jpg";
import chir from "@/assets/sp-chirurgie.jpg";
import uro from "@/assets/sp-urologie.jpg";
import ortho from "@/assets/sp-orthopedie.jpg";
import interne from "@/assets/sp-medecine-interne.jpg";
import cardio from "@/assets/sp-cardiologie.jpg";
import neuro from "@/assets/sp-neurologie.jpg";
import rhumato from "@/assets/sp-rhumatologie.jpg";
import pedia from "@/assets/sp-pediatrie.jpg";

type Item = { name: L; desc: L; img: string; icon: typeof Brain; slug?: string };

const items: Item[] = [
  { name: { fr: "Santé maternelle & infantile", en: "Maternal & child health" }, desc: { fr: "Suivi de la mère et de l'enfant, de la grossesse aux premières années.", en: "Care for mother and child, from pregnancy through the early years." }, img: maternite, icon: Smile },
  { name: { fr: "Gynécologie", en: "Gynaecology" }, desc: { fr: "Santé de la femme, suivi de grossesse et échographies.", en: "Women's health, pregnancy care and ultrasound scans." }, img: gyneco, icon: Users, slug: "gynecologie" },
  { name: { fr: "Médecine générale", en: "General medicine" }, desc: { fr: "Votre premier recours pour toute la famille.", en: "Your first point of care for the whole family." }, img: generale, icon: Stethoscope, slug: "medecine-generale" },
  { name: { fr: "Radiologie conventionnelle", en: "Conventional radiology" }, desc: { fr: "Imagerie médicale précise pour un diagnostic fiable.", en: "Precise medical imaging for a reliable diagnosis." }, img: radiology, icon: ScanLine, slug:"radiologie" },
  { name: { fr: "Dentisterie", en: "Dentistry" }, desc: { fr: "Analyses biologiques rapides et résultats fiables.", en: "Fast laboratory tests and reliable results." }, img: labo, icon: FlaskConical, slug: "dentisterie" },
  { name: { fr: "Pharmacie", en: "Pharmacy" }, desc: { fr: "Médicaments disponibles sur place, conseils personnalisés.", en: "Medicines available on site, with personalised advice." }, img: pharma, icon: Pill, slug:"pharmacie" },
  { name: { fr: "Consultation de pathologie chirurgicale", en: "Surgical consultation" }, desc: { fr: "Avis et prise en charge chirurgicale par nos spécialistes.", en: "Surgical advice and care from our specialists." }, img: chir, icon: Scissors },
  { name: { fr: "Urologie", en: "Urology" }, desc: { fr: "Reins, voies urinaires et santé masculine.", en: "Kidneys, urinary tract and men's health." }, img: uro, icon: Droplets, slug: "urologie" },
  { name: { fr: "Chirurgie orthopédique", en: "Orthopaedic surgery" }, desc: { fr: "Os, articulations, fractures et traumatismes.", en: "Bones, joints, fractures and injuries." }, img: ortho, icon: Bone ,slug: "chirurgie-orthopedique" },
  { name: { fr: "Médecine interne", en: "Internal medicine" }, desc: { fr: "Une approche globale des maladies de l'adulte.", en: "A holistic approach to adult diseases." }, img: interne, icon: Stethoscope, slug: "medecine-interne" },
  { name: { fr: "Cardiologie", en: "Cardiology" }, desc: { fr: "Prévention et traitement des maladies du cœur.", en: "Prevention and treatment of heart disease." }, img: cardio, icon: HeartPulse, slug: "cardiologie" },
  { name: { fr: "Neurologie", en: "Neurology" }, desc: { fr: "Cerveau, moelle épinière et système nerveux.", en: "Brain, spinal cord and nervous system." }, img: neuro, icon: Brain, slug: "neurologie" },
  { name: { fr: "Rhumatologie", en: "Rheumatology" }, desc: { fr: "Douleurs articulaires, arthrose et maladies inflammatoires.", en: "Joint pain, osteoarthritis and inflammatory conditions." }, img: rhumato, icon: Hand, slug: "rhumatologie" },
  { name: { fr: "Pédiatrie & néonatologie", en: "Paediatrics & neonatology" }, desc: { fr: "Des soins attentifs pour nouveau-nés et enfants.", en: "Attentive care for newborns and children." }, img: pedia, icon: Baby, slug: "pediatrie" },
];

export const Route = createFileRoute("/specialites/")({
  head: () => ({
    meta: [
      { title: "Nos 14 spécialités — Polyclinique Solumed Yaoundé" },
      { name: "description", content: "Découvrez les 14 spécialités médicales de la Polyclinique Solumed à Yaoundé : cardiologie, pédiatrie, gynécologie, laboratoire, radiologie et plus." },
      { property: "og:title", content: "Nos 14 spécialités — Polyclinique Solumed" },
      { property: "og:description", content: "Toutes les spécialités médicales de la Polyclinique Solumed à Yaoundé." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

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

function Card({ it, i }: { it: Item; i: number }) {
  const t = useT();
  const I = it.icon;
  const body = (
    <>
      <div className="relative h-52">
        <div className="absolute inset-0 overflow-hidden">
        <img src={it.img} alt={t(it.name)} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-navy">{String(i + 1).padStart(2, "0")}</span>
        <span className="absolute -bottom-6 right-5 h-14 w-14 rounded-full bg-brand-green text-primary-foreground flex items-center justify-center shadow-lg ring-4 ring-card"><I className="h-6 w-6" /></span>
      </div>
      <div className="p-5 pt-7 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-navy">{t(it.name)}</h3>
        <p className="mt-2 text-sm text-muted-foreground flex-1">{t(it.desc)}</p>
        <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${it.slug ? "text-brand-green" : "text-primary"}`}>
          {it.slug ? t("Découvrir la spécialité", "Explore the specialty") : t("Prendre rendez-vous", "Book an appointment")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </>
  );
  const cls = "group flex flex-col rounded-2xl border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all";
  return it.slug
    ? <Link to="/specialites/$slug" params={{ slug: it.slug }} className={cls}>{body}</Link>
    : <a href="/#rdv" className={cls}>{body}</a>;
}

function Page() {
  const t = useT();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-green/30 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-primary/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <span className="inline-block rounded-full bg-brand-green/20 border border-brand-green/40 px-4 py-1 text-xs font-semibold tracking-wider uppercase">{t("Nos services", "Our services")}</span>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight">{t("14 spécialités médicales,", "14 medical specialties,")}<br /><span className="text-mint">{t("un seul lieu de confiance.", "one trusted place.")}</span></h1>
            <p className="mt-5 max-w-xl text-navy-foreground/80">{t("De la naissance à l'âge adulte, nos équipes vous accompagnent avec des soins de qualité, un laboratoire moderne et une pharmacie sur place.", "From birth to adulthood, our teams support you with quality care, a modern laboratory and an on-site pharmacy.")}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["14", t("Spécialités", "Specialties")], ["24h/24", t("Urgences", "Emergency care")], ["1", t("Laboratoire moderne", "Modern laboratory")], ["1", t("Pharmacie sur place", "On-site pharmacy")]].map(([n, l]) => (
              <div key={l} className="rounded-xl bg-navy-foreground/10 border border-navy-foreground/15 p-5">
                <div className="text-3xl font-extrabold text-mint">{n}</div>
                <div className="text-sm text-navy-foreground/80">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-navy">{t("Toutes nos spécialités", "All our specialties")}</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded bg-brand-green" />
          <p className="mt-4 text-muted-foreground">{t("Choisissez une spécialité pour en savoir plus ou prendre rendez-vous.", "Choose a specialty to learn more or book an appointment.")}</p>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((it, i) => <Card key={pick(it.name, "fr")} it={it} i={i} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-2xl bg-gradient-to-r from-navy to-brand-green text-navy-foreground p-8 md:p-10 flex flex-col md:flex-row items-center gap-6">
          <span className="h-16 w-16 rounded-full bg-navy-foreground/15 flex items-center justify-center"><CalendarDays className="h-8 w-8" /></span>
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{t("Vous ne savez pas quel spécialiste consulter ?", "Not sure which specialist to see?")}</h2>
            <p className="mt-1 text-navy-foreground/80">{t("Appelez-nous, nous vous orientons vers le bon médecin.", "Call us and we will guide you to the right doctor.")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+237652467154" className="inline-flex items-center gap-2 rounded-md bg-navy-foreground/15 px-5 py-3 text-sm font-semibold"><Phone className="h-4 w-4" />  {t("+237 652 467 154", "+237 652 467 154")}</a>
            <a href="/#rdv" className="inline-flex items-center gap-2 rounded-md bg-brand-green px-6 py-3 text-sm font-semibold">{t("Prendre rendez-vous", "Book an appointment")} <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap gap-4 items-center justify-between text-sm text-navy">
          <Logo />
          <p className="text-xs text-muted-foreground">{t("Carrefour TKC, Entrée Prodige, Biyem-Assi, Yaoundé", "Carrefour TKC, Entrée Prodige, Biyem-Assi, Yaoundé")}</p>
        </div>
      </footer>
    </div>
  );
}
