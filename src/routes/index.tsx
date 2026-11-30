import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, CalendarDays, ArrowRight, PlusCircle, Stethoscope, Baby, Syringe,
  Clock, MapPin, MessageCircle, ChevronLeft, ChevronRight, Users, Monitor, HeartHandshake,
  Heart, Star, Mail, Maximize2, User, Lock, ShieldCheck,Facebook, Instagram, Linkedin, Youtube,
  UserCheck, Ear, Zap, Home, BarChart3, Smile, Bone, FlaskConical, CheckCircle2,
} from "lucide-react";
import clinic from "@/assets/clinic.jpg";
import doctor from "@/assets/doctor.jpg";
import dentist from "@/assets/dentist.jpg";
import radiology from "@/assets/radiology.jpg";
import vaccine from "@/assets/vaccine.jpg";
import nurse from "@/assets/nurse.jpg";
import spGen from "@/assets/sp-medecine-generale.jpg";
import spCardio from "@/assets/sp-cardiologie.jpg";
import spGyn from "@/assets/sp-gynecologie.jpg";
import spPed from "@/assets/sp-pediatrie.jpg";
import spOrtho from "@/assets/sp-orthopedie.jpg";
import spLab from "@/assets/sp-laboratoire.jpg";
import { CountUp } from "@/components/site/SiteMotion";
import { Navbar } from "@/components/navbar";
import { useLang } from "@/lib/i18n";
import { EN } from "@/lib/home-en";

function useTr() {
  const { lang } = useLang();
  return (s: string) => (lang === "en" ? EN[s] ?? s : s);
}
import directionMap from "@/assets/solumed-direction-map.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Polyclinique Solumed — Yaoundé | Votre santé, notre priorité" },
      { name: "description", content: "Polyclinique Solumed à Yaoundé : 14 spécialités, urgences 24h/24 et 7j/7, prise de rendez-vous en ligne." },
      { property: "og:title", content: "Polyclinique Solumed — Yaoundé" },
      { property: "og:description", content: "Des soins de qualité, une équipe engagée à vos côtés, chaque jour." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`}>{children}</p>
);



const Logo = ({ light }: { light?: boolean }) => { const tr = useTr(); return (
  <div className="flex items-center gap-2">
    <div className={`grid h-10 w-10 place-items-center rounded-full border-2 ${light ? "border-navy-foreground" : "border-brand-green"}`}>
      <PlusCircle className={`h-6 w-6 ${light ? "text-navy-foreground" : "text-brand-green"}`} />
    </div>
    <div className="leading-tight">
      <div className={`text-lg font-extrabold ${light ? "text-navy-foreground" : "text-navy"}`}>SOLUMED</div>
      <div className={`text-xs ${light ? "text-navy-foreground/80" : "text-navy"}`}>Polyclinique Solumed</div>
      <div className={`text-[9px] ${light ? "text-navy-foreground/60" : "text-muted-foreground"}`}>{tr("Soins pour une vie meilleure")}</div>
    </div>
  </div>
); };
const specialties = [
  { icon: Stethoscope, t: "Médecine générale", d: "Suivi médical pour tous les âges.", slug: "medecine-generale", img: spGen },
  { icon: Heart, t: "Cardiologie", d: "Un cœur en bonne santé, une vie meilleure.", slug: "cardiologie", img: spCardio },
  { icon: Users, t: "Gynécologie - Obstétrique", d: "Accompagner chaque étape de la vie." , slug: "gynecologie", img: spGyn },
  { icon: Baby, t: "Pédiatrie", d: "Des soins tout en douceur." , slug: "pediatrie", img: spPed },
  { icon: Bone, t: "Orthopédie", d: "Retrouver votre mobilité." ,slug: "chirurgie-orthopedique", img: spOrtho },
  { icon: FlaskConical, t: "Analyses médicales", d: "Des résultats fiables, rapidement.", slug: "laboratoire", img: spLab },
];


const reviews = [
  { name: "Marie N.", text: "« Une équipe exceptionnelle et à l'écoute. J'ai été très bien prise en charge pendant ma grossesse. Merci Solumed ! »" },
  { name: "Jean P.", text: "« Des soins de qualité et un personnel très professionnel. Je recommande vivement cette polyclinique. »" },
  { name: "Aïssatou M.", text: "« Accueil chaleureux, délais courts et médecins compétents. Ma famille et moi sommes fidèles ! »" },
];

function Index() {
  const tr = useTr();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      {/* HERO — full-bleed photo */}
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={clinic} alt={tr("Façade de la Polyclinique La Solumed à Yaoundé")} className="photo-parallax absolute inset-0 -z-10 h-full w-full object-cover object-left" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-deep lg:via-navy-deep/80 lg:to-navy-deep/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-deep to-transparent" />
        <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-24">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold"><span className="h-px w-10 bg-gold" />{tr("Polyclinique Solumed · Yaoundé")}</p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] md:text-7xl">{tr("Votre santé,")}<br />{tr("notre")} <em className="text-brand-green">{tr("priorité.")}</em></h1>
          <p className="mt-6 max-w-xl text-lg text-navy-foreground/80">{tr("L'excellence médicale au cœur de Biyem-Assi : 14 spécialités, un plateau technique moderne et une équipe engagée à vos côtés, jour et nuit.")}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#rdv" className="inline-flex items-center gap-3 rounded-full bg-brand-green px-7 py-4 text-sm font-semibold text-brand-foreground shadow-luxe transition hover:bg-brand-green/90"><CalendarDays className="h-4 w-4" />{tr("Prendre rendez-vous")}<ArrowRight className="site-arrow h-4 w-4" /></a>
            <a href="tel:+237652467154" className="inline-flex items-center gap-3 rounded-full border border-navy-foreground/30 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:bg-navy-foreground/10"><Phone className="h-4 w-4" />{tr("Urgences 24h/24")}</a>
          </div>
        </div>
      </section>

      {/* STATS — overlapping card */}
      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-6">
        <div className="grid grid-cols-2 divide-border overflow-hidden rounded-3xl bg-card shadow-luxe md:grid-cols-4 md:divide-x">
          {[{ n: <CountUp value={14} />, l: "Spécialités médicales" }, { n: "24/7", l: "Urgences & garde" }, { n: <CountUp value={98} suffix="%" />, l: "Patients satisfaits" }, { n: "0–5 ans", l: "Vaccins gratuits" }].map((x, k) => (
            <div key={k} className="p-6 text-center md:p-8"><div className="font-display text-4xl text-navy md:text-5xl">{typeof x.n === "string" ? tr(x.n) : x.n}</div><div className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{tr(x.l)}</div></div>
          ))}
        </div>
      </div>

      {/* SPECIALTIES — photo cards */}
      <section id="specialites" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div><Eyebrow>{tr("Des soins pour toute la famille")}</Eyebrow><h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">{tr("Nos spécialités")}</h2></div>
          <p className="text-muted-foreground md:text-right">{tr("Des médecins expérimentés réunis sous un même toit, pour un parcours de soins fluide, de la consultation au suivi.")}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s) => <SpecialtyCard key={s.t} {...s} />)}
        </div>
        <div className="mt-12 text-center">
          <Link to="/specialites" className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-navy-foreground">{tr("Toutes nos spécialités")} <ArrowRight className="site-arrow h-4 w-4" /></Link>
        </div>
      </section>

      {/* WHY — editorial */}
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <div className="relative">
            <img src={doctor} alt={tr("Médecin de la Polyclinique Solumed")} loading="lazy" className="h-[520px] w-full rounded-[2rem] object-cover" />
            <div className="absolute -bottom-8 right-6 max-w-xs rounded-2xl bg-card p-6 text-navy shadow-luxe">
              <p className="font-display text-xl italic">{tr("« Soigner avec humanité, aujourd'hui et demain. »")}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{tr("La direction médicale")}</p>
            </div>
          </div>
          <div>
            <Eyebrow light>{tr("Pourquoi Solumed")}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">{tr("Une polyclinique moderne au service de votre santé")}</h2>
            <p className="mt-6 text-navy-foreground/75">{tr("Solumed allie expertise médicale, technologie de pointe et accueil chaleureux pour offrir à chaque patient une prise en charge digne des meilleurs établissements.")}</p>
            <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {[{ i: Monitor, t: "Plateau technique moderne", d: "Imagerie, laboratoire et néonatologie équipés." }, { i: Users, t: "Équipe qualifiée", d: "Médecins spécialistes et personnel dévoué." }, { i: Zap, t: "Prise en charge rapide", d: "Urgences ouvertes 24h/24, 7j/7." }, { i: HeartHandshake, t: "Suivi personnalisé", d: "Une écoute attentive à chaque étape." }].map(({ i: I, t, d }) => (
                <div key={t} className="flex gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold"><I className="h-5 w-5" /></div><div><div className="font-semibold">{tr(t)}</div><div className="mt-1 text-sm text-navy-foreground/65">{tr(d)}</div></div></div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/a-propos" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-navy">{tr("Découvrir Solumed")} <ArrowRight className="site-arrow h-4 w-4" /></Link>
              <Link to="/nos-equipements" className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/30 px-6 py-3.5 text-sm font-semibold">{tr("Nos équipements")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>{tr("En ce moment")}</Eyebrow>
        <h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">{tr("Nos offres du moment")}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { t: "Dentisterie", big: "-20%", s: "Sur tous les soins dentaires", img: dentist },
            { t: "Radiologie", big: "-10%", s: "Sur tous les examens d'imagerie", img: radiology },
            { t: "Vaccins enfants", big: "Gratuit", s: "Pour les enfants de 0 à 5 ans", img: vaccine },
          ].map((o) => (
            <a href="#rdv" key={tr(o.t)} className="group relative block h-80 overflow-hidden rounded-3xl text-navy-foreground">
              <img src={o.img} alt={tr(o.t)} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{tr(o.t)}</div>
                <div className="mt-2 font-display text-5xl">{tr(o.big)}</div>
                <div className="mt-2 text-sm text-navy-foreground/80">{tr(o.s)}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* RDV */}
      <section id="rdv" className="bg-blue-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>{tr("Prenez rendez-vous")}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">{tr("Un rendez-vous en quelques clics")}</h2>
            <p className="mt-4 text-muted-foreground">{tr("Réservez votre consultation en ligne ; notre équipe vous rappelle pour confirmer.")}</p>
            <ul className="mt-8 space-y-3 text-navy">
              {["Rapide et simple", "Choix du spécialiste", "Confirmation par téléphone", "Modification possible"].map((x) => (
                <li key={x} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-brand-green" /> {tr(x)}</li>
              ))}
            </ul>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); alert(tr("Votre demande de rendez-vous a été envoyée !")); }} className="grid gap-5 rounded-3xl bg-card p-8 shadow-luxe sm:grid-cols-2">
            <Field label={tr("Nom complet")}><input required placeholder={tr("Votre nom complet")} className="input" /></Field>
            <Field label={tr("Numéro de téléphone")}><input required placeholder={tr("+237 6XX XX XX XX")} className="input" /></Field>
            <Field label={tr("Spécialité")}>
              <select required className="input" defaultValue=""><option value="" disabled>{tr("Choisissez une spécialité")}</option>{specialties.map((s) => <option key={s.t} value={s.t}>{tr(s.t)}</option>)}</select>
            </Field>
            <Field label={tr("Date souhaitée")}><input required type="date" className="input" /></Field>
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-navy py-4 text-sm font-semibold text-navy-foreground sm:col-span-2"><CalendarDays className="h-4 w-4" /> {tr("Envoyer ma demande")}</button>
            <p className="flex items-center justify-center gap-1 text-center text-xs text-muted-foreground sm:col-span-2"><Lock className="h-3 w-3" /> {tr("Vos informations sont sécurisées et confidentielles.")}</p>
          </form>
        </div>
      </section>

{/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between">
          <div><h2 className="font-display text-4xl text-navy md:text-5xl">{tr("Ils nous font confiance")}</h2><p className="mt-1 text-sm text-muted-foreground">{tr("Des centaines de patients nous font déjà confiance. Voici leurs témoignages.")}</p></div>
          <a className="hidden items-center gap-2 rounded-lg border border-navy/30 px-4 py-2 text-xs font-semibold text-navy md:flex">{tr("Voir tous les avis")}<ArrowRight className="h-3 w-3" /></a>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-3xl border bg-card p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-blue-soft font-bold text-navy">{r.name[0]}</div>
                <div><div className="font-bold text-navy">{r.name}</div><div className="text-xs text-muted-foreground">{tr("Yaoundé")}</div><div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-star text-star" />)}</div></div>
              </div>
              <p className="mt-5 font-display text-lg leading-relaxed text-navy">{tr(r.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MAP */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex items-end justify-between">
          <div><h2 className="font-display text-4xl text-navy md:text-5xl">{tr("Nous trouver à Yaoundé")}</h2><p className="mt-1 text-sm text-muted-foreground">{tr("Un accès facile, en plein cœur de la ville.")}</p></div>
          <a href="https://maps.app.goo.gl/uvtwHxjVvaJjNvnE6?g_st=aw" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg border border-navy/30 px-4 py-2 text-xs font-semibold text-navy md:flex">{tr("Obtenir l'itinéraire")}<ArrowRight className="h-3 w-3" /></a>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[2fr_1fr]">
          <div className="relative overflow-hidden rounded-xl border bg-background">
            <img src={directionMap.url} alt={tr("Plan d'accès à la Polyclinique Solumed depuis le Carrefour TKC, Biyem-Assi")} loading="lazy" className="h-auto w-full" />
            <a href="https://maps.app.goo.gl/uvtwHxjVvaJjNvnE6?g_st=aw" target="_blank" rel="noreferrer" aria-label={tr("Ouvrir la Polyclinique La Solumed dans Google Maps")} title={tr("Ouvrir dans Google Maps")} className="absolute cursor-pointer" style={{ left: "30.9%", top: "77.6%", width: "8.7%", height: "14.1%" }} />
          </div>
          <div className="space-y-3">
            {[{ i: MapPin, t: "Adresse", a: "Carrefour TKC, Entrée Prodige", b: "100m du goudron, Biyem-Assi, Yaoundé" }, { i: Phone, t: "Téléphone", a: "+237 652 467 154 / +237 686 204 678", b: "Urgences 24h/24 — Consultations 7h00 - 20h00" }, { i: MessageCircle, t: "WhatsApp", a: "+237 686 204 678", b: "Réponse rapide garantie" }, { i: Mail, t: "Email", a: "contact@solumed.cm", b: "Nous vous répondons sous 24h" }].map(({ i: I, t, a, b }) => (
              <div key={t} className="flex items-start gap-3 rounded-xl border bg-card p-3"><div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-green"><I className="h-4 w-4 text-navy-foreground" /></div><div className="text-xs"><div className="font-bold text-navy">{tr(t)}</div><div className="text-navy">{a}</div><div className="text-muted-foreground">{tr(b)}</div></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo light />
            <p className="mt-4 max-w-xs text-xs text-navy-foreground/70">{tr("Une polyclinique moderne, humaine et accessible, au service de votre santé et de celle de votre famille à Yaoundé.")}</p>
            <div className="mt-4 flex gap-2">{[Facebook, Instagram, Linkedin, Youtube].map((I, k) => <div key={k} className="grid h-7 w-7 place-items-center rounded-full bg-navy-foreground/10"><I className="h-3.5 w-3.5" /></div>)}</div>
          </div>
          {[
            { h: "Liens rapides", l: ["Accueil", "Nos spécialités", "Nos services", "À propos", "Actualités", "Contact"] },
            { h: "Nos services", l: ["Prise de rendez-vous", "Urgences 24h/24", "Hospitalisation", "Imagerie médicale", "Laboratoire", "Pharmacie"] },
            { h: "Informations", l: ["FAQ", "Assurances", "Recrutement", "Mentions légales", "Politique de confidentialité"] },
          ].map((c) => (
            <div key={tr(c.h)}><div className="text-sm font-bold">{tr(c.h)}</div><ul className="mt-3 space-y-1.5 text-xs text-navy-foreground/70">{c.l.map((x) => <li key={x}>{tr(x)}</li>)}</ul></div>
          ))}
        </div>
        <div className="border-t border-navy-foreground/10">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-6 py-4 text-[11px] text-navy-foreground/60">
            <span>{tr("© 2026 Polyclinique Solumed. Tous droits réservés.")}</span>
            <span className="flex items-center gap-1">{tr("Conçu avec")} <Heart className="h-3 w-3 fill-destructive text-destructive" /> {tr("pour une meilleure santé au Cameroun.")} <ShieldCheck className="h-3 w-3" /></span>
          </div>
        </div>
      </footer>
    </div>
  );
}


function SpecialtyCard({ icon: I, t, d, slug, img }: { icon: typeof Clock; t: string; d: string; slug: string; img: string }) {
  const tr = useTr();
  return (
    <Link to="/specialites/$slug" params={{ slug }} aria-label={tr("Voir la page") + " " + tr(t)} className="group relative block overflow-hidden rounded-3xl border bg-card transition hover:shadow-luxe">
      <div className="h-52 overflow-hidden"><img src={img} alt={tr(t)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
      <div className="relative p-7">
        <div className="absolute -top-7 left-7 grid h-14 w-14 place-items-center rounded-2xl bg-brand-green text-brand-foreground shadow-luxe"><I className="h-6 w-6" /></div>
        <h3 className="mt-4 font-display text-2xl text-navy">{tr(t)}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{tr(d)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-green">{tr("En savoir plus")} <ArrowRight className="site-arrow h-4 w-4" /></span>
      </div>
    </Link>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const tr = useTr();
  return <label className="text-xs font-semibold text-navy space-y-1 block">{tr(label)} <span className="text-destructive">*</span>{children}</label>;
}

function Contact({ icon: I, t, l }: { icon: typeof Clock; t: string; l: string[] }) {
  return (
    <div className="rounded-lg border bg-card p-4 flex gap-3">
      <I className="h-5 w-5 text-primary shrink-0" />
      <div className="text-xs"><b className="text-navy">{t}</b>{l.map((x) => <p key={x} className="text-muted-foreground">{x}</p>)}</div>
    </div>
  );
}

function FootCol({ t, l }: { t: string; l: string[] }) {
  return <div><b>{t}</b><ul className="mt-3 space-y-1.5 text-xs text-navy-foreground/70">{l.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul></div>;
}