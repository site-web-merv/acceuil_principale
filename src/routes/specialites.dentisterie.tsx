import { useT, pick, type L } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarDays, ArrowRight, Search, Users, Microscope, HeartHandshake, Clock,
  CheckCircle2, Plus, Minus, Smartphone, ChevronRight,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import doctor from "@/assets/doctor.jpg";
import scaling from "@/assets/scaling.jpg";
import implant from "@/assets/implant.jpg";
import smile from "@/assets/smile.jpg";
import pediatrie from "@/assets/pediatrie.jpg";
import gyneco from "@/assets/gyneco.jpg";
import generale from "@/assets/generale.jpg";
import { Navbar } from "@/components/navbar";


export const Route = createFileRoute("/specialites/dentisterie")({
  head: () => ({
    meta: [
      { title: "Dentisterie — Polyclinique Solumed" },
      { name: "description", content: "Des soins dentaires de qualité pour toute la famille : détartrage, blanchiment, extraction, prothèses et implants." },
      { property: "og:title", content: "Dentisterie — Polyclinique Solumed" },
      { property: "og:description", content: "Des soins dentaires de qualité pour toute la famille. -20% sur toutes les consultations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Tooth({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M7 3c-2.5 0-4 2-4 4.5 0 2 1 3.5 1.5 5.5.6 2.5.8 8 2.8 8 1.8 0 1.7-5 4.7-5s2.9 5 4.7 5c2 0 2.2-5.5 2.8-8 .5-2 1.5-3.5 1.5-5.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z" />
    </svg>
  );
}

const nav = [{ fr: "Accueil", en: "Home" }, { fr: "À propos", en: "About us" }, { fr: "Services", en: "Services" }, { fr: "Nos médecins", en: "Our doctors" }, { fr: "Actualités", en: "News" }, { fr: "Contact", en: "Contact" }];

function GreenBtn({ children }: { children: React.ReactNode }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-md bg-brand-green px-5 py-2 text-xs font-semibold text-secondary-foreground hover:opacity-90">
      {children} <ArrowRight className="h-3.5 w-3.5" />
    </button>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
      <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" /> {children}
    </span>
  );
}

type Service = { title: L; text: L; time: L; price: L; checks: L[]; img: string; imgLeft: boolean; beforeAfter?: boolean };
const services: Service[] = [
  { title: { fr: "Détartrage & Nettoyage Dentaire", en: "Dental Scaling & Cleaning" }, text: { fr: "Élimine la plaque dentaire et le tartre pour des dents plus saines et un sourire éclatant. Prévient les caries, les maladies des gencives et la mauvaise haleine. Recommandé tous les 6 mois.", en: "Removes plaque and tartar for healthier teeth and a brighter smile. Prevents cavities, gum disease and bad breath. Recommended every 6 months." }, time: { fr: "30 à 45 minutes", en: "30 to 45 minutes" }, price: { fr: "À partir de 15 000 FCFA", en: "From 15 000 FCFA" }, checks: [{ fr: "Sans douleur", en: "Pain-free" }, { fr: "Résultats immédiats", en: "Immediate results" }, { fr: "Recommandé 2x/an", en: "Recommended twice a year" }], img: scaling, imgLeft: true },
  { title: { fr: "Blanchiment Dentaire", en: "Teeth Whitening" }, text: { fr: "Éclaircit la teinte de vos dents grâce à des produits professionnels sûrs et efficaces. Une procédure simple et confortable pour un sourire plus blanc. Les résultats peuvent durer plusieurs mois avec un bon entretien.", en: "Lightens the shade of your teeth using safe, effective professional products. A simple, comfortable procedure for a whiter smile. Results can last several months with proper care." }, time: { fr: "60 à 90 minutes", en: "60 to 90 minutes" }, price: { fr: "À partir de 35 000 FCFA", en: "From 35 000 FCFA" }, checks: [{ fr: "Résultats visibles dès la 1ère séance", en: "Visible results from the first session" }, { fr: "Sans abîmer l'émail", en: "Without damaging enamel" }], img: smile, imgLeft: false, beforeAfter: true },
  { title: { fr: "Extraction Dentaire", en: "Tooth Extraction" }, text: { fr: "Nécessaire en cas de dent fortement cariée, fracturée ou pour des raisons orthodontiques. L'intervention est réalisée sous anesthésie locale et se déroule rapidement. Un suivi est assuré pour une bonne cicatrisation.", en: "Needed for a severely decayed or fractured tooth, or for orthodontic reasons. The procedure is performed under local anaesthesia and is completed quickly. Follow-up care supports proper healing." }, time: { fr: "20 à 40 minutes", en: "20 to 40 minutes" }, price: { fr: "À partir de 20 000 FCFA", en: "From 20 000 FCFA" }, checks: [{ fr: "Anesthésie locale", en: "Local anaesthesia" }, { fr: "Procédure rapide", en: "Quick procedure" }, { fr: "Suivi post-opératoire", en: "Post-operative follow-up" }], img: scaling, imgLeft: true },
  { title: { fr: "Prothèses & Implants Dentaires", en: "Dentures & Dental Implants" }, text: { fr: "Des solutions durables pour remplacer une ou plusieurs dents manquantes : couronnes, bridges, prothèses amovibles ou implants. Des matériaux de haute qualité pour un résultat naturel et confortable.", en: "Lasting solutions to replace one or more missing teeth: crowns, bridges, removable dentures or implants. High-quality materials for a natural, comfortable result." }, time: { fr: "Plusieurs séances", en: "Several sessions" }, price: { fr: "Sur devis — À partir de 150 000 FCFA", en: "Quotation required — From 150 000 FCFA" }, checks: [{ fr: "Matériaux premium", en: "Premium materials" }, { fr: "Résultats naturels", en: "Natural results" }], img: implant, imgLeft: false },
];

const faqs = [
  { q: { fr: "La pose d'implant est-elle douloureuse ?", en: "Is dental implant placement painful?" }, a: { fr: "Non, l'intervention se fait sous anesthésie locale. Une légère gêne peut apparaître quelques jours après.", en: "No, the procedure is performed under local anaesthesia. Mild discomfort may occur for a few days afterwards." } },
  { q: { fr: "À quelle fréquence consulter un dentiste ?", en: "How often should I see a dentist?" }, a: { fr: "Nous recommandons une visite de contrôle tous les 6 mois.", en: "We recommend a check-up every 6 months." } },
  { q: { fr: "Le blanchiment abîme-t-il les dents ?", en: "Does whitening damage teeth?" }, a: { fr: "Réalisé par un professionnel, le blanchiment est sûr et n'abîme pas l'émail.", en: "When performed by a professional, whitening is safe and does not damage enamel." } },
  { q: { fr: "Mon enfant peut-il consulter ?", en: "Can my child have an appointment?" }, a: { fr: "Oui, nous accueillons les enfants dès l'apparition des premières dents.", en: "Yes, we welcome children as soon as their first teeth appear." } },
  { q: { fr: "Acceptez-vous les mutuelles ?", en: "Do you accept health insurance?" }, a: { fr: "Oui, nous travaillons avec la plupart des mutuelles et assurances. Contactez-nous pour vérifier la vôtre.", en: "Yes, we work with most health insurance providers. Contact us to check whether yours is accepted." } },
];

function Index() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Header */}
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-10 px-6 py-10 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            <p className="text-xs text-muted-foreground">{t("Accueil", "Home")} <span className="mx-2">{t("›", "›")}</span>  {t("Services", "Services")} <span className="mx-2">{t("›", "›")}</span> <span className="font-semibold text-navy">{t("Dentisterie", "Dentistry")}</span></p>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-navy md:text-6xl">{t("Dentisterie", "Dentistry")}</h1>
            <div className="mt-5 h-1 w-12 rounded bg-brand-green" />
            <p className="mt-6 text-lg text-muted-foreground">{t("Des soins dentaires de qualité pour toute la famille.", "Quality dental care for the whole family.")}</p>
            <div className="mt-8 flex items-center gap-4">
              <a href="#rdv" className="inline-flex items-center gap-3 rounded-md bg-navy px-7 py-4 text-sm font-semibold text-primary-foreground">
                <CalendarDays className="h-4 w-4" />  {t("Prendre RDV", "Book an appointment")} <ArrowRight className="h-4 w-4" />
              </a>
              <div className="rounded-md bg-mint px-4 py-1.5 text-center">
                <div className="text-2xl font-extrabold leading-none text-brand-green">{t("-20%", "-20%")}</div>
                <div className="text-[10px] text-brand-green">{t("en ce moment", "right now")}</div>
              </div>
            </div>
            <div className="mt-14 flex flex-wrap gap-10 text-xs text-muted-foreground">
              <span className="flex items-center gap-3"><Tooth className="h-6 w-6 text-navy" />{t("Une équipe", "A team")}<br />{t("de dentistes qualifiés", "of qualified dentists")}</span>
              <span className="flex items-center gap-3"><Microscope className="h-6 w-6 text-navy" />{t("Des équipements", "Modern")}<br />{t("modernes", "equipment")}</span>
              <span className="flex items-center gap-3"><Users className="h-6 w-6 text-navy" />{t("Des soins pour", "Care for")}<br />{t("toute la famille", "the whole family")}</span>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <img src={hero} alt={t("Patiente souriante chez le dentiste", "Smiling patient at the dentist")} width={1280} height={832} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
            <img src={smile} alt={t("Sourire éclatant", "Bright smile")} width={816} height={816} loading="lazy" className="absolute right-6 top-6 h-56 w-56 rounded-full border-4 border-background object-cover shadow-xl" />
            <p className="absolute bottom-8 right-8 -rotate-12 font-hand text-2xl leading-tight text-navy">{t("Un sourire en", "A healthy")}<br />{t("bonne santé,", "smile,")}<br />{t("une vie plus belle !", "a brighter life!")}</p>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-soft py-10">
        <div className="mx-auto flex max-w-5xl items-start gap-8 px-6">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-navy text-primary-foreground"><Tooth className="h-8 w-8" /></div>
          <div>
            <p className="text-xl font-bold text-navy md:text-2xl">{t("“ La dentisterie est la branche de la médecine qui s'occupe de la santé bucco-dentaire — dents, gencives et mâchoire. ”", "“ Dentistry is the branch of medicine focused on oral health — teeth, gums and the jaw. ”")}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t("Une bonne santé bucco-dentaire est essentielle pour bien manger, bien parler et avoir confiance en soi. Elle contribue aussi à la santé générale et à la prévention de nombreuses maladies.", "Good oral health is essential for eating well, speaking clearly and feeling confident. It also contributes to overall health and the prevention of many conditions.")}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">{t("Nos soins dentaires", "Our dental treatments")}</h2>
            <div className="mt-3 h-1 w-12 rounded bg-brand-green" />
          </div>
          <p className="max-w-md text-right text-sm text-muted-foreground">{t("Des solutions adaptées à tous vos besoins, avec des technologies modernes et une approche douce et personnalisée.", "Solutions tailored to all your needs, with modern technology and a gentle, personalised approach.")}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={pick(s.title, "fr")} className={`flex gap-5 rounded-xl border bg-card p-4 shadow-sm ${s.imgLeft ? "" : "flex-row-reverse"}`}>
              <div className="relative w-2/5 shrink-0 overflow-hidden rounded-lg">
                <img src={s.img} alt={t(s.title)} loading="lazy" width={816} height={816} className="h-full w-full object-cover" />
                {s.beforeAfter && (
                  <>
                    <div className="absolute inset-y-0 left-1/2 w-0.5 bg-background" />
                    <span className="absolute bottom-2 left-2 rounded bg-background/80 px-2 py-0.5 text-[10px]">{t("Avant", "Before")}</span>
                    <span className="absolute bottom-2 right-2 rounded bg-background/80 px-2 py-0.5 text-[10px]">{t("Après", "After")}</span>
                  </>
                )}
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-navy">{t(s.title)}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t(s.text)}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1.5 text-xs text-navy"><Clock className="h-4 w-4" />{t(s.time)}</span>
                  <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-primary-foreground">{t(s.price)}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1.5">{s.checks.map((c) => <Check key={pick(c, "fr")}>{t(c)}</Check>)}</div>
                <div className="mt-4"><GreenBtn>{t("Prendre RDV", "Book an appointment")}</GreenBtn></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-xl bg-navy px-10 py-8 text-primary-foreground">
          <Tooth className="absolute -right-4 -top-6 h-48 w-48 opacity-10" />
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-5xl font-extrabold text-mint">{t("-20%", "-20%")}</span>
            <div>
              <p className="text-xl font-bold">{t("sur toutes les consultations dentaires", "on all dental consultations")}</p>
              <p className="text-sm opacity-80">{t("Offre limitée — Profitez-en maintenant", "Limited offer — Take advantage now")}</p>
            </div>
          </div>
          <a href="#rdv" className="mt-5 inline-flex items-center gap-3 rounded-md bg-background px-6 py-3 text-sm font-semibold text-navy">
            <CalendarDays className="h-4 w-4" />  {t("Prendre RDV maintenant", "Book an appointment now")} <ArrowRight className="h-4 w-4" />
          </a>
          <p className="absolute bottom-8 right-24 hidden -rotate-12 font-hand text-2xl leading-tight md:block">{t("Un sourire", "A smile")}<br />{t("plus accessible", "within reach")}<br />{t("pour tous !", "for everyone!")}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">{t("Questions fréquentes", "Frequently asked questions")}</h2>
          <div className="mt-3 h-1 w-12 rounded bg-brand-green" />
          <div className="mt-6 space-y-2">
            {faqs.map((f, i) => (
              <div key={pick(f.q, "fr")} className="rounded-md bg-soft">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-5 px-5 py-3.5 text-left text-sm font-medium text-navy">
                  {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{t(f.q)}
                </button>
                {open === i && <p className="px-14 pb-4 text-sm text-muted-foreground">{t(f.a)}</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={doctor} alt={t("Dr. Awa Koné", "Dr. Awa Koné")} loading="lazy" width={768} height={896} className="ml-auto h-[420px] w-auto rounded-xl object-cover" />
          <p className="absolute left-0 top-6 -rotate-6 font-hand text-2xl leading-tight text-navy">{t("“ Des réponses claires", "“ Clear answers")}<br />{t("pour un sourire", "for a confident")}<br />{t("serein ! ”", "smile! ”")}</p>
          <div className="absolute bottom-6 left-0 rounded-md bg-background/90 px-4 py-2">
            <p className="text-sm font-bold text-navy">{t("Dr. Awa Koné", "Dr. Awa Koné")}</p>
            <p className="text-xs text-muted-foreground">{t("Chirurgien-dentiste", "Dental Surgeon")}</p>
          </div>
        </div>
      </section>

      {/* RDV */}
      <section id="rdv" className="bg-brand-green py-14 text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">{t("Prenez soin de votre sourire", "Take care of your smile")}<br />{t("dès aujourd'hui", "starting today")}</h2>
            <div className="mt-4 h-1 w-12 rounded bg-background" />
            <p className="mt-6 max-w-md opacity-90">{t("Notre équipe est à votre écoute pour vous accueillir et vous proposer les meilleurs soins dentaires.", "Our team is here to welcome you and provide the best dental care.")}</p>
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
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-xl bg-card p-6 text-card-foreground shadow-xl">
            <h3 className="text-lg font-bold text-navy">{t("Prendre un rendez-vous", "Book an appointment")}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label={t("Nom complet", "Full name")} required><input required placeholder={t("Votre nom", "Your name")} className="inp" /></Field>
              <Field label={t("Téléphone", "Phone number")} required><input required type="tel" placeholder={t("Votre téléphone", "Your phone number")} className="inp" /></Field>
              <Field label={t("Service concerné", "Requested service")} required>
                <select className="inp"><option>{t("Dentisterie", "Dentistry")}</option><option>{t("Pédiatrie", "Paediatrics")}</option><option>{t("Gynécologie", "Gynaecology")}</option><option>{t("Médecine générale", "General medicine")}</option></select>
              </Field>
              <Field label={t("Date souhaitée", "Preferred date")} required><input required type="date" className="inp" /></Field>
              <div className="sm:col-span-2"><Field label={t("Message (optionnel)", "Message (optional)")}><textarea rows={3} placeholder={t("Votre message...", "Your message...")} className="inp" /></Field></div>
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-brand-green py-3 text-sm font-semibold text-secondary-foreground">
              {sent ? t("Demande envoyée ✓", "Request sent ✓") : <>{t("Confirmer ma demande", "Confirm my request")} <ArrowRight className="h-4 w-4" /></>}
            </button>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">{t("Nous vous recontacterons rapidement pour confirmer votre rendez-vous.", "We will contact you shortly to confirm your appointment.")}</p>
          </form>
        </div>
      </section>

      {/* Discover */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="text-2xl font-extrabold text-navy">{t("Découvrez aussi", "Discover more")}</h2><div className="mt-3 h-1 w-12 rounded bg-brand-green" /></div>
          <p className="text-sm text-muted-foreground">{t("D'autres services pour prendre soin de votre santé.", "Other services to care for your health.")}</p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[[pediatrie, t("Pédiatrie", "Paediatrics"), t("Des soins adaptés aux enfants, de la naissance à l'adolescence.", "Care tailored to children, from birth to adolescence."), "/pediatrie"], [gyneco, t("Gynécologie", "Gynaecology"), t("Un suivi complet pour la santé de la femme à chaque étape de la vie.", "Comprehensive care for women's health at every stage of life."), "/gynecologie"], [generale, t("Médecine générale", "General medicine"), t("Des consultations pour toute la famille.", "Consultations for the whole family."), ""]].map(([img, label, d, to]) => (
            to ? (
              <Link key={label as string} to={to as string} className="flex gap-4 rounded-xl border bg-card p-2 shadow-sm transition hover:shadow-md">
                <img src={img as string} alt={label as string} loading="lazy" width={816} height={816} className="h-24 w-28 rounded-lg object-cover" />
                <div className="flex flex-col py-2">
                  <p className="font-bold text-navy">{label as string}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{d as string}</p>
                  <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy">{t("En savoir plus", "Find out more")} <ChevronRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ) : (
              <a key={label as string} href="#" className="flex gap-4 rounded-xl border bg-card p-2 shadow-sm transition hover:shadow-md">
                <img src={img as string} alt={label as string} loading="lazy" width={816} height={816} className="h-24 w-28 rounded-lg object-cover" />
                <div className="flex flex-col py-2">
                  <p className="font-bold text-navy">{label as string}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{d as string}</p>
                  <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy">{t("En savoir plus", "Find out more")} <ChevronRight className="h-3.5 w-3.5" /></span>
                </div>
              </a>
            )
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block text-xs text-navy">
      {label} {required && <span className="text-destructive">*</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

