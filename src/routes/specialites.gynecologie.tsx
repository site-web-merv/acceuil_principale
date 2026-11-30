import { useT, pick, type L } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, ArrowRight, Clock, CheckCircle2, HeartHandshake, Smartphone, ChevronRight, HeartPulse, ShieldCheck, Ribbon } from "lucide-react";
import gyneco from "@/assets/gyneco.jpg";
import doctor from "@/assets/doctor.jpg";
import pediatrie from "@/assets/pediatrie.jpg";
import generale from "@/assets/generale.jpg";
import { Navbar } from "@/components/navbar";


export const Route = createFileRoute("/specialites/gynecologie")({
  head: () => ({
    meta: [
      { title: "Gynécologie — Polyclinique Solumed" },
      { name: "description", content: "Un suivi complet pour la santé de la femme à chaque étape de la vie : consultations, suivi de grossesse et dépistage." },
      { property: "og:title", content: "Gynécologie — Polyclinique Solumed" },
      { property: "og:description", content: "Un suivi complet pour la santé de la femme à chaque étape de la vie. -20% sur toutes les consultations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gynecologie,
});

function Check({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
      <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" /> {children}
    </span>
  );
}

const soins = [
  { title: { fr: "Consultation gynécologique", en: "Gynaecology consultation" }, text: { fr: "Un examen complet et un moment d'échange en toute confiance pour répondre à toutes vos questions sur votre santé intime et reproductive.", en: "A thorough examination and a confidential conversation to answer all your questions about your intimate and reproductive health." }, time: { fr: "30 minutes", en: "30 minutes" }, price: { fr: "À partir de 12 000 FCFA", en: "From 12 000 FCFA" }, checks: [{ fr: "Écoute et confidentialité", en: "Attentive listening and confidentiality" }, { fr: "Conseils personnalisés", en: "Personalised advice" }] },
  { title: { fr: "Suivi de grossesse", en: "Pregnancy care" }, text: { fr: "Un accompagnement complet de la future maman, du premier trimestre à l'accouchement : échographies, bilans et conseils pour une grossesse sereine.", en: "Comprehensive support for expectant mothers, from the first trimester to delivery: ultrasound scans, assessments and advice for a calm, confident pregnancy." }, time: { fr: "30 à 45 minutes", en: "30 to 45 minutes" }, price: { fr: "À partir de 15 000 FCFA", en: "From 15 000 FCFA" }, checks: [{ fr: "Échographies", en: "Ultrasound scans" }, { fr: "Accompagnement complet", en: "Comprehensive support" }] },
  { title: { fr: "Dépistage & prévention", en: "Screening & prevention" }, text: { fr: "Frottis, mammographies et bilans de prévention pour dépister au plus tôt les cancers féminins et les infections. La prévention reste la meilleure protection.", en: "Cervical screening, mammograms and preventive assessments to detect gynaecological cancers and infections as early as possible. Prevention remains the best protection." }, time: { fr: "20 à 30 minutes", en: "20 to 30 minutes" }, price: { fr: "À partir de 10 000 FCFA", en: "From 10 000 FCFA" }, checks: [{ fr: "Dépistage précoce", en: "Early screening" }, { fr: "Résultats rapides", en: "Fast results" }] },
  { title: { fr: "Planification familiale", en: "Family planning" }, text: { fr: "Un accompagnement personnalisé pour choisir la méthode de contraception adaptée à votre situation, avec un suivi régulier et des conseils d'experts.", en: "Personalised support to choose the right contraceptive method for your situation, with regular follow-up and expert advice." }, time: { fr: "20 à 30 minutes", en: "20 to 30 minutes" }, price: { fr: "À partir de 8 000 FCFA", en: "From 8 000 FCFA" }, checks: [{ fr: "Conseils adaptés", en: "Tailored advice" }, { fr: "Suivi régulier", en: "Regular follow-up" }] },
];

function Gynecologie() {
  const t = useT();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-10 px-6 py-10 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            <p className="text-xs text-muted-foreground">{t("Accueil", "Home")} <span className="mx-2">{t("›", "›")}</span>  {t("Services", "Services")} <span className="mx-2">{t("›", "›")}</span> <span className="font-semibold text-navy">{t("Gynécologie", "Gynaecology")}</span></p>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-navy md:text-6xl">{t("Gynécologie", "Gynaecology")}</h1>
            <div className="mt-5 h-1 w-12 rounded bg-brand-green" />
            <p className="mt-6 text-lg text-muted-foreground">{t("Un suivi complet pour la santé de la femme à chaque étape de la vie.", "Comprehensive care for women's health at every stage of life.")}</p>
            <div className="mt-8 flex items-center gap-4">
              <Link to="/" hash="rdv" className="inline-flex items-center gap-3 rounded-md bg-navy px-7 py-4 text-sm font-semibold text-primary-foreground">
                <CalendarDays className="h-4 w-4" />  {t("Prendre RDV", "Book an appointment")} <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="rounded-md bg-mint px-4 py-1.5 text-center">
                <div className="text-2xl font-extrabold leading-none text-brand-green">{t("-20%", "-20%")}</div>
                <div className="text-[10px] text-brand-green">{t("en ce moment", "right now")}</div>
              </div>
            </div>
            <div className="mt-14 flex flex-wrap gap-10 text-xs text-muted-foreground">
              <span className="flex items-center gap-3"><HeartPulse className="h-6 w-6 text-navy" />{t("Une équipe", "A team")}<br />{t("à l'écoute", "here to listen")}</span>
              <span className="flex items-center gap-3"><ShieldCheck className="h-6 w-6 text-navy" />{t("Confidentialité", "Confidentiality")}<br />{t("garantie", "guaranteed")}</span>
              <span className="flex items-center gap-3"><Ribbon className="h-6 w-6 text-navy" />{t("Dépistage", "Screening")}<br />{t("et prévention", "and prevention")}</span>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <img src={gyneco} alt={t("Consultation gynécologique", "Gynaecology consultation")} width={816} height={816} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
            <p className="absolute bottom-8 right-8 -rotate-12 font-hand text-2xl leading-tight text-navy">{t("Votre santé", "Your health")}<br />{t("mérite toute", "deserves our")}<br />{t("notre attention !", "full attention!")}</p>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-soft py-10">
        <div className="mx-auto flex max-w-5xl items-start gap-8 px-6">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-navy text-primary-foreground"><HeartPulse className="h-8 w-8" /></div>
          <div>
            <p className="text-xl font-bold text-navy md:text-2xl">{t("“ La gynécologie accompagne la femme à chaque étape de sa vie, de l'adolescence à la ménopause. ”", "“ Gynaecology supports women at every stage of life, from adolescence to menopause. ”")}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t("Un suivi gynécologique régulier est essentiel pour prévenir, dépister et soigner. Nos équipes vous accueillent dans un cadre bienveillant et confidentiel, pour que chaque consultation soit un moment d'écoute et de confiance.", "Regular gynaecological care is essential for prevention, screening and treatment. Our teams welcome you in a caring, confidential setting, making every consultation a time for listening and trust.")}</p>
          </div>
        </div>
      </section>

      {/* Soins */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">{t("Nos soins gynécologiques", "Our gynaecological care")}</h2>
            <div className="mt-3 h-1 w-12 rounded bg-brand-green" />
          </div>
          <p className="max-w-md text-right text-sm text-muted-foreground">{t("Une prise en charge complète et personnalisée, dans le respect et la confidentialité.", "Comprehensive, personalised care with respect and confidentiality.")}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {soins.map((s) => (
            <article key={pick(s.title, "fr")} className="flex gap-5 rounded-xl border bg-card p-4 shadow-sm">
              <div className="relative w-2/5 shrink-0 overflow-hidden rounded-lg">
                <img src={gyneco} alt={t(s.title)} loading="lazy" width={816} height={816} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-navy">{t(s.title)}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t(s.text)}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1.5 text-xs text-navy"><Clock className="h-4 w-4" />{t(s.time)}</span>
                  <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-primary-foreground">{t(s.price)}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1.5">{s.checks.map((c) => <Check key={pick(c, "fr")}>{t(c)}</Check>)}</div>
                <div className="mt-4">
                  <Link to="/" hash="rdv" className="inline-flex items-center gap-2 rounded-md bg-brand-green px-5 py-2 text-xs font-semibold text-secondary-foreground hover:opacity-90">
                    
                    {t("Prendre RDV", "Book an appointment")} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-xl bg-navy px-10 py-8 text-primary-foreground">
          <HeartPulse className="absolute -right-4 -top-6 h-48 w-48 opacity-10" />
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-5xl font-extrabold text-mint">{t("-20%", "-20%")}</span>
            <div>
              <p className="text-xl font-bold">{t("sur toutes les consultations gynécologiques", "on all gynaecology consultations")}</p>
              <p className="text-sm opacity-80">{t("Offre limitée — Profitez-en maintenant", "Limited offer — Take advantage now")}</p>
            </div>
          </div>
          <Link to="/" hash="rdv" className="mt-5 inline-flex items-center gap-3 rounded-md bg-background px-6 py-3 text-sm font-semibold text-navy">
            <CalendarDays className="h-4 w-4" />  {t("Prendre RDV maintenant", "Book an appointment now")} <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="absolute bottom-8 right-24 hidden -rotate-12 font-hand text-2xl leading-tight md:block">{t("Prendre soin", "Taking care")}<br />{t("de soi, c'est", "of yourself is")}<br />{t("essentiel !", "essential!")}</p>
        </div>
      </section>

      {/* RDV */}
      <section className="mt-14 bg-brand-green py-14 text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">{t("Prenez rendez-vous", "Book an appointment")}<br />{t("en toute confiance", "with confidence")}</h2>
            <div className="mt-4 h-1 w-12 rounded bg-background" />
            <p className="mt-6 max-w-md opacity-90">{t("Notre équipe gynécologique est à votre écoute pour vous accompagner à chaque étape de votre vie.", "Our gynaecology team is here to support you at every stage of life.")}</p>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center text-xs">
              {[[Smartphone, t("Rendez-vous rapide", "Quick appointments"), t("en ligne ou par téléphone", "online or by phone")], [Clock, t("Horaires flexibles", "Flexible hours"), t("du lundi au samedi", "Monday to Saturday")], [HeartHandshake, t("Une équipe", "A team"), "bienveillante"]].map(([Icon, label, s]) => {
                const I = Icon as typeof Clock;
                return (
                  <div key={label as string}>
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full border-2 border-background/70"><I className="h-5 w-5" /></div>
                    <p className="font-semibold">{label as string}</p><p className="opacity-80">{s as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative">
            <img src={doctor} alt={t("Médecin gynécologue", "Gynaecologist")} loading="lazy" width={768} height={896} className="ml-auto h-[420px] w-auto rounded-xl object-cover" />
            <div className="absolute bottom-6 left-0 rounded-md bg-background/90 px-4 py-2">
              <p className="text-sm font-bold text-navy">{t("Dr. Awa Koné", "Dr. Awa Koné")}</p>
              <p className="text-xs text-muted-foreground">{t("Gynécologue", "Gynaecologist")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Discover */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="text-2xl font-extrabold text-navy">{t("Découvrez aussi", "Discover more")}</h2><div className="mt-3 h-1 w-12 rounded bg-brand-green" /></div>
          <p className="text-sm text-muted-foreground">{t("D'autres services pour prendre soin de votre santé.", "Other services to care for your health.")}</p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Link to="/specialites/pediatrie" className="flex gap-4 rounded-xl border bg-card p-2 shadow-sm transition hover:shadow-md">
            <img src={pediatrie} alt={t("Pédiatrie", "Paediatrics")} loading="lazy" width={816} height={816} className="h-24 w-28 rounded-lg object-cover" />
            <div className="flex flex-col py-2">
              <p className="font-bold text-navy">{t("Pédiatrie", "Paediatrics")}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t("Des soins adaptés aux enfants, de la naissance à l'adolescence.", "Care tailored to children, from birth to adolescence.")}</p>
              <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy">{t("En savoir plus", "Find out more")} <ChevronRight className="h-3.5 w-3.5" /></span>
            </div>
          </Link>
          <Link to="/" className="flex gap-4 rounded-xl border bg-card p-2 shadow-sm transition hover:shadow-md">
            <img src={generale} alt={t("Dentisterie", "Dentistry")} loading="lazy" width={816} height={816} className="h-24 w-28 rounded-lg object-cover" />
            <div className="flex flex-col py-2">
              <p className="font-bold text-navy">{t("Dentisterie", "Dentistry")}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t("Des soins dentaires de qualité pour toute la famille.", "Quality dental care for the whole family.")}</p>
              <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy">{t("En savoir plus", "Find out more")} <ChevronRight className="h-3.5 w-3.5" /></span>
            </div>
          </Link>
          <a href="#" className="flex gap-4 rounded-xl border bg-card p-2 shadow-sm transition hover:shadow-md">
            <img src={generale} alt={t("Médecine générale", "General medicine")} loading="lazy" width={816} height={816} className="h-24 w-28 rounded-lg object-cover" />
            <div className="flex flex-col py-2">
              <p className="font-bold text-navy">{t("Médecine générale", "General medicine")}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t("Des consultations pour toute la famille.", "Consultations for the whole family.")}</p>
              <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy">{t("En savoir plus", "Find out more")} <ChevronRight className="h-3.5 w-3.5" /></span>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
