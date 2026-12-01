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
          <h1 className="text-4xl font-extrabold md:text-5xl">{t("À propos de la Polyclinique La Solumed", "About Polyclinique La Solumed")}</h1>
          <p className="mt-3 text-lg">{t("Des soins de qualité pour tous", "Quality care for all")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14">
        <h2 className="text-2xl font-bold text-navy md:text-3xl">{t("Qui sommes-nous ?", "Who we are")}</h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>{t("La Polyclinique La Solumed est un établissement de santé situé à Yaoundé, au Cameroun. Ouverte en avril 2026, elle s'inscrit dans une dynamique de proximité et d'accompagnement médical, avec pour ambition de contribuer à l'amélioration de l'accès aux soins de santé pour tous.", "Polyclinique La Solumed is a healthcare facility in Yaoundé, Cameroon. Opened in April 2026, it is built around proximity and medical support, with the ambition of helping improve access to healthcare for everyone.")}</p>
          <p>{t("Née de la volonté de proposer un cadre de prise en charge médicale accueillant, accessible et adapté aux besoins de la population, la Polyclinique La Solumed place le patient au cœur de ses priorités.", "Founded to offer a welcoming, accessible medical setting suited to the needs of the population, Polyclinique La Solumed puts the patient at the heart of its priorities.")}</p>
          <p>{t("Depuis son ouverture, elle développe progressivement son offre de services médicaux afin de répondre à différents besoins de santé, de la prévention au diagnostic, en passant par les consultations et le suivi médical.", "Since opening, it has steadily expanded its medical services to meet a range of health needs, from prevention and diagnosis to consultations and follow-up care.")}</p>
          <p>{t("À travers ses différentes spécialités, notamment la radiologie, le laboratoire d'analyses médicales, la pharmacie interne, la chirurgie, l'urologie, la chirurgie orthopédique et la rhumatologie, La Solumed entend offrir aux patients un accompagnement médical diversifié.", "Through its specialties, including radiology, the medical laboratory, the in-house pharmacy, surgery, urology, orthopaedic surgery and rheumatology, La Solumed aims to offer patients diverse medical support.")}</p>
          <p>{t("Plus qu'un établissement de soins, la Polyclinique La Solumed souhaite être un espace d'écoute, de confiance et de proximité, où chaque patient bénéficie d'une attention particulière.", "More than a care facility, Polyclinique La Solumed aims to be a place of listening, trust and closeness, where every patient receives special attention.")}</p>
          <p className="font-semibold text-brand">{t("La Solumed : des soins de qualité pour tous.", "La Solumed: quality care for all.")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-lg bg-surface p-7">
            <UserRound className="h-8 w-8 fill-brand text-brand" />
            <h3 className="mt-3 text-lg font-bold text-navy">{t("Notre mission", "Our mission")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("Contribuer à la préservation et à l'amélioration de la santé des populations à travers des prestations médicales de qualité, une prise en charge attentive, la prévention et la sensibilisation aux bonnes pratiques de santé.", "To help preserve and improve people's health through quality medical services, attentive care, prevention and awareness of good health practices.")}</p>
          </div>
          <div className="rounded-lg bg-surface p-7">
            <Eye className="h-8 w-8 text-brand" />
            <h3 className="mt-3 text-lg font-bold text-navy">{t("Notre vision", "Our vision")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("Devenir une structure de référence dans le paysage sanitaire camerounais, reconnue pour la qualité de ses prestations, son professionnalisme, son accessibilité et la confiance qu'elle inspire aux patients.", "To become a leading healthcare facility in Cameroon, recognised for the quality of its services, its professionalism, its accessibility and the trust it inspires in patients.")}</p>
          </div>
        </div>
        <h3 className="mt-10 flex items-center gap-2 text-xl font-bold text-navy"><Heart className="h-6 w-6 fill-brand text-brand" />{t("Nos valeurs", "Our values")}</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {([
            [t("Professionnalisme", "Professionalism"), t("Mettre les compétences et le savoir-faire de nos équipes au service des patients.", "Putting our teams' skills and expertise at the service of patients.")],
            [t("Écoute", "Listening"), t("Accorder une attention particulière aux besoins et aux préoccupations de chaque patient.", "Paying close attention to each patient's needs and concerns.")],
            [t("Respect", "Respect"), t("Garantir un accueil respectueux de la dignité et de la confidentialité de chacun.", "Ensuring a welcome that respects everyone's dignity and confidentiality.")],
            [t("Qualité", "Quality"), t("Rechercher constamment l'amélioration de nos prestations et de notre organisation.", "Constantly seeking to improve our services and organisation.")],
            [t("Proximité", "Proximity"), t("Favoriser une relation humaine et accessible avec les populations.", "Fostering a human, accessible relationship with the community.")],
          ] as const).map(([n, d]) => (
            <div key={n} className="rounded-lg border border-border bg-card p-5 shadow-card">
              <CheckCircle2 className="h-6 w-6 fill-brand text-background" />
              <div className="mt-2 font-bold text-navy">{n}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center">
          <h2 className="text-2xl font-bold text-navy md:text-3xl">{t("Notre engagement", "Our commitment")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("À la Polyclinique La Solumed, nous sommes convaincus que la santé ne se limite pas au traitement des maladies. Elle passe également par la prévention, l'information, l'écoute et l'accompagnement.", "At Polyclinique La Solumed, we believe health is not just about treating illness. It also means prevention, information, listening and support.")}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t("C'est pourquoi nous nous engageons à promouvoir une approche humaine de la santé, dans laquelle chaque patient mérite attention, respect et considération.", "That is why we are committed to a human approach to health, in which every patient deserves attention, respect and consideration.")}</p>
          <p className="mt-6 font-extrabold tracking-wide text-navy">POLYCLINIQUE LA SOLUMED <span className="font-semibold text-brand">– {t("Soins de qualité pour tous.", "Quality care for all.")}</span></p>
        </div>
      </section>

      <div className="h-12" />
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
