import { useT, type L } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { UserRound, Eye, Heart, CheckCircle2, CalendarCheck, FileText, FlaskConical, Bell, Stethoscope } from "lucide-react";
import { SiteLayout } from "./Layout";
import { MapitalBadge } from "./Mapital";
import team from "@/assets/equipe.jpg";
import d1 from "@/assets/doc1.jpg"; import d2 from "@/assets/doc2.jpg"; import d3 from "@/assets/doc3.jpg"; import d4 from "@/assets/doc4.jpg";
import d5 from "@/assets/doc6.jpg"; import d6 from "@/assets/doc5.jpg"; import d7 from "@/assets/doc8.jpg"; import d8 from "@/assets/doc7.jpg";

const docs: [string, L, L, L][] = [
  [d1, { fr: "Dr. Jean Mbarga", en: "Dr. Jean Mbarga" }, { fr: "Médecine générale", en: "General medicine" }, { fr: "Plus de 10 ans d'expérience", en: "Over 10 years of experience" }],
  [d2, { fr: "Dr. Amina Nguimatsia", en: "Dr. Amina Nguimatsia" }, { fr: "Pédiatrie", en: "Paediatrics" }, { fr: "Spécialiste en santé infantile", en: "Child health specialist" }],
  [d3, { fr: "Dr. Paul Ekomo", en: "Dr. Paul Ekomo" }, { fr: "Gynécologie", en: "Gynaecology" }, { fr: "Expert en santé de la femme", en: "Women's health expert" }],
  [d4, { fr: "Dr. Claire Ndom", en: "Dr. Claire Ndom" }, { fr: "Cardiologie", en: "Cardiology" }, { fr: "Prise en charge des maladies cardio-vasculaires", en: "Cardiovascular disease management" }],
  [d5, { fr: "Dr. Michel Tchinda", en: "Dr. Michel Tchinda" }, { fr: "Dermatologie", en: "Dermatology" }, { fr: "Spécialiste des affections cutanées", en: "Skin condition specialist" }],
  [d6, { fr: "Dr. Synthia Bilou", en: "Dr. Synthia Bilou" }, { fr: "Ophtalmologie", en: "Ophthalmology" }, { fr: "Soins de santé visuelle", en: "Eye care" }],
  [d7, { fr: "Dr. Louis Mvondo", en: "Dr. Louis Mvondo" }, { fr: "Orthopédie", en: "Orthopaedics" }, { fr: "Spécialiste des pathologies ostéo-articulaires", en: "Bone and joint condition specialist" }],
  [d8, { fr: "Dr. Grace Etoune", en: "Dr. Grace Etoune" }, { fr: "Dentisterie", en: "Dentistry" }, { fr: "Soins dentaires complets pour tous", en: "Comprehensive dental care for everyone" }],
];

export function AboutPage() {
  const t = useT();
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={team} alt={t("Équipe médicale Solumed", "Solumed medical team")} width={1600} height={704} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/45" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center text-background md:py-32">
          <h1 className="text-4xl font-extrabold md:text-5xl">{t("À propos de Polyclinique Solumed", "About Polyclinique Solumed")}</h1>
          <p className="mt-3 text-lg">{t("Your health, our priority — depuis notre fondation", "Your health, our priority — since our founding")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <h2 className="text-xl font-bold text-navy">{t("Notre mission, notre vision, nos valeurs", "Our mission, vision and values")}</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[[UserRound, t("Notre Mission", "Our Mission"), t("Offrir des soins de qualité accessibles à tous les camerounais", "To provide quality care accessible to all Cameroonians")],
            [Eye, t("Notre Vision", "Our Vision"), t("Devenir la polyclinique de référence à Yaoundé et au Cameroun", "To become the leading polyclinic in Yaoundé and Cameroon")],
            [Heart, t("Nos Valeurs", "Our Values"), t("Excellence, Humanité, Innovation, Accessibilité", "Excellence, Compassion, Innovation, Accessibility")]].map(([I, labelText, d]: any) => (
            <div key={labelText} className="rounded-lg bg-surface p-7 text-center">
              <I className={`mx-auto h-8 w-8 text-brand ${labelText === t("Notre Vision", "Our Vision") ? "" : "fill-brand"}`} />
              <h3 className="mt-3 font-bold text-navy">{labelText}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12">
        <h2 className="text-xl font-bold text-navy">{t("Nos chiffres clés", "Key figures")}</h2>
        <div className="mt-6 grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[["14+", t("Spécialités", "Specialties")], [t("24h/24", "24/7"), t("Disponible", "Available")], ["100%", t("Vaccins gratuits", "Free vaccines")], ["2", t("Adresses", "Locations"), t("(Expansion à venir)", "(Expansion planned)")]].map(([n, l, s]) => (
            <div key={l}><div className="text-5xl font-extrabold text-navy">{t(n!)}</div><div className="mt-1 text-sm font-semibold text-brand">{l}</div>{s && <div className="text-xs text-muted-foreground">{t(s)}</div>}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14">
        <h2 className="text-xl font-bold text-navy">{t("Des spécialistes expérimentés", "Experienced specialists")}</h2>
        <p className="text-sm text-muted-foreground">{t("Une équipe engagée pour votre santé", "A team dedicated to your health")}</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {docs.map(([img, n, s, d]) => (
            <div key={t(n)} className="rounded-lg border border-border bg-card p-5 text-center shadow-card">
              <img src={img} alt={t(n)} loading="lazy" width={400} height={400} className="mx-auto h-24 w-24 rounded-full object-cover" />
              <h3 className="mt-3 font-bold text-navy">{t(n)}</h3>
              <div className="text-sm font-semibold text-brand">{t(s)}</div>
              <p className="mt-1 min-h-10 text-xs text-muted-foreground">{t(d)}</p>
              <Link to="/contact" className="mt-2 inline-block text-sm font-semibold text-brand">{t("Prendre RDV →", "Book an appointment →")}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-gradient text-background">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">{t("Une clinique 100% digitalisée", "A fully digital clinic")}</h2>
            <p className="mt-2 text-background/80">{t("Avec MAPITAL, votre dossier médical vous suit partout.", "With MAPITAL, your medical records go wherever you go.")}</p>
            <ul className="mt-5 space-y-2.5">
              {[t("Prise de rendez-vous en ligne", "Online appointment booking"), t("Dossier médical sécurisé", "Secure medical records"), t("Résultats d'examens en ligne", "Online test results"), t("Notifications et rappels", "Notifications and reminders"), t("Une meilleure expérience patient", "A better patient experience")].map((labelText) => (
                <li key={labelText} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-5 w-5 fill-brand text-navy" />{labelText}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#" className="rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground">{t("Découvrir Mapital", "Discover Mapital")}</a>
              <span className="rounded-md border border-background/30 px-3 py-2"><MapitalBadge light /></span>
            </div>
          </div>
          <div className="rounded-xl bg-background p-4 text-foreground shadow-card">
            <div className="grid grid-cols-[140px_1fr] gap-4">
              <div className="space-y-2 border-r border-border pr-3 text-xs">
                <div className="mb-3 font-extrabold text-navy">{t("Mapital", "Mapital")}</div>
                {[[CalendarCheck, t("Mes rendez-vous", "My appointments")], [FileText, t("Dossier médical", "Medical records")], [FlaskConical, t("Mes résultats", "My results")], [Stethoscope, t("Mes ordonnances", "My prescriptions")], [Bell, t("Notifications", "Notifications")]].map(([I, labelText]: any, i) => (
                  <div key={labelText} className={`flex items-center gap-2 rounded px-2 py-1.5 ${i === 0 ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}><I className="h-3.5 w-3.5" />{labelText}</div>
                ))}
              </div>
              <div>
                <div className="text-sm font-bold text-navy">{t("Prochain rendez-vous", "Next appointment")}</div>
                <div className="mt-3 flex items-center gap-3 rounded-lg border border-border p-3">
                  <img src={d2} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div className="text-xs"><div className="font-bold text-navy">{t("Dr. Amina Nguimatsia", "Dr. Amina Nguimatsia")}</div><div className="text-muted-foreground">{t("Pédiatre", "Paediatrician")}</div><div className="mt-1 text-navy">{t("24 Oct 2024 · 10h00", "24 Oct 2024 · 10:00 am")}</div></div>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px] text-muted-foreground">
                  {[t("Analyses", "Lab tests"), t("Radiologie", "Radiology"), t("Ordonnances", "Prescriptions"), t("Paiement", "Payment")].map((labelText) => <div key={labelText} className="rounded bg-surface py-3">{labelText}</div>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
