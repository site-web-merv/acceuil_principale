import { useT, type L } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { UserRound, Eye, Heart, CheckCircle2, CalendarCheck, FileText, FlaskConical, Bell, Stethoscope, ArrowRight, MapPin, Ear, ShieldCheck, Award, HandHeart } from "lucide-react";
import { SiteLayout } from "./Layout";
import { MapitalBadge } from "./Mapital";
import team from "@/assets/equipe.jpg";
import clinic from "@/assets/clinic.jpg";
import { Button } from "@/components/ui/button";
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
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={clinic} alt={t("La Polyclinique La Solumed à Yaoundé", "Polyclinique La Solumed in Yaoundé")} width={1600} height={900} className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
        <div className="about-hero-shade absolute inset-0 -z-10" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-24 lg:py-28">
          <p className="hero-line flex items-center gap-3 text-xs font-semibold text-navy-foreground/80"><span className="h-px w-8 bg-gold" />{t("À PROPOS · YAOUNDÉ, CAMEROUN", "ABOUT US · YAOUNDÉ, CAMEROON")}</p>
          <h1 className="hero-line mt-6 max-w-2xl font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl" data-step="1">Polyclinique<br />La Solumed<span className="text-brand-green">.</span></h1>
          <p className="hero-line mt-6 max-w-md font-display text-2xl italic text-navy-foreground/90" data-step="2">{t("Des soins de qualité pour tous", "Quality care for all")}</p>
          <div className="hero-line mt-9 flex flex-wrap gap-3" data-step="3">
            <Button asChild size="lg" className="h-12 bg-brand text-brand-foreground hover:bg-brand/90"><Link to="/contact">{t("Prendre rendez-vous", "Book an appointment")}<ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-navy-foreground/40 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"><a href="#notre-histoire">{t("Découvrir La Solumed", "Discover La Solumed")}</a></Button>
          </div>
        </div>
        <div className="border-t border-navy-foreground/20">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-sm text-navy-foreground/85">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" />{t("Biyem-Assi · Yaoundé", "Biyem-Assi · Yaoundé")}</span>
            <span>{t("À vos côtés depuis avril 2026", "By your side since April 2026")}</span>
          </div>
        </div>
      </section>

      <section id="notre-histoire" className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
        <div>
          <p className="text-xs font-semibold text-brand">{t("NOTRE HISTOIRE", "OUR STORY")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-navy md:text-5xl">{t("Qui sommes-nous ?", "Who we are")}</h2>
          <figure className="media-zoom mt-8 overflow-hidden">
            <img src={team} alt={t("Équipe médicale Solumed", "Solumed medical team")} loading="lazy" width={1600} height={704} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="border-l-2 border-brand py-3 pl-4 text-sm text-muted-foreground">{t("Une équipe engagée pour votre santé", "A team dedicated to your health")}</figcaption>
          </figure>
        </div>
        <div className="space-y-5 text-base leading-7 text-muted-foreground lg:pt-8">
          <p>{t("La Polyclinique La Solumed est un établissement de santé situé à Yaoundé, au Cameroun. Ouverte en avril 2026, elle s'inscrit dans une dynamique de proximité et d'accompagnement médical, avec pour ambition de contribuer à l'amélioration de l'accès aux soins de santé pour tous.", "Polyclinique La Solumed is a healthcare facility in Yaoundé, Cameroon. Opened in April 2026, it is built around proximity and medical support, with the ambition of helping improve access to healthcare for everyone.")}</p>
          <p>{t("Née de la volonté de proposer un cadre de prise en charge médicale accueillant, accessible et adapté aux besoins de la population, la Polyclinique La Solumed place le patient au cœur de ses priorités.", "Founded to offer a welcoming, accessible medical setting suited to the needs of the population, Polyclinique La Solumed puts the patient at the heart of its priorities.")}</p>
          <p>{t("Depuis son ouverture, elle développe progressivement son offre de services médicaux afin de répondre à différents besoins de santé, de la prévention au diagnostic, en passant par les consultations et le suivi médical.", "Since opening, it has steadily expanded its medical services to meet a range of health needs, from prevention and diagnosis to consultations and follow-up care.")}</p>
          <p>{t("À travers ses différentes spécialités, notamment la radiologie, le laboratoire d'analyses médicales, la pharmacie interne, la chirurgie, l'urologie, la chirurgie orthopédique et la rhumatologie, La Solumed entend offrir aux patients un accompagnement médical diversifié.", "Through its specialties, including radiology, the medical laboratory, the in-house pharmacy, surgery, urology, orthopaedic surgery and rheumatology, La Solumed aims to offer patients diverse medical support.")}</p>
          <p>{t("Plus qu'un établissement de soins, la Polyclinique La Solumed souhaite être un espace d'écoute, de confiance et de proximité, où chaque patient bénéficie d'une attention particulière.", "More than a care facility, Polyclinique La Solumed aims to be a place of listening, trust and closeness, where every patient receives special attention.")}</p>
          <p className="border-t border-border pt-5 font-display text-2xl italic text-brand">{t("La Solumed : des soins de qualité pour tous.", "La Solumed: quality care for all.")}</p>
        </div>
      </section>

      <section className="bg-navy-deep text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 lg:py-20">
          <div className="border-t border-navy-foreground/25 pt-7">
            <UserRound className="h-7 w-7 text-gold" />
            <h3 className="mt-5 font-display text-3xl">{t("Notre mission", "Our mission")}</h3>
            <p className="mt-4 max-w-lg text-base leading-7 text-navy-foreground/75">{t("Contribuer à la préservation et à l'amélioration de la santé des populations à travers des prestations médicales de qualité, une prise en charge attentive, la prévention et la sensibilisation aux bonnes pratiques de santé.", "To help preserve and improve people's health through quality medical services, attentive care, prevention and awareness of good health practices.")}</p>
          </div>
          <div className="border-t border-navy-foreground/25 pt-7">
            <Eye className="h-7 w-7 text-gold" />
            <h3 className="mt-5 font-display text-3xl">{t("Notre vision", "Our vision")}</h3>
            <p className="mt-4 max-w-lg text-base leading-7 text-navy-foreground/75">{t("Devenir une structure de référence dans le paysage sanitaire camerounais, reconnue pour la qualité de ses prestations, son professionnalisme, son accessibilité et la confiance qu'elle inspire aux patients.", "To become a leading healthcare facility in Cameroon, recognised for the quality of its services, its professionalism, its accessibility and the trust it inspires in patients.")}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <p className="text-xs font-semibold text-brand">{t("CE QUI NOUS GUIDE", "WHAT GUIDES US")}</p>
        <h2 className="mt-4 font-display text-4xl text-navy md:text-5xl">{t("Nos valeurs", "Our values")}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {([
            [t("Professionnalisme", "Professionalism"), t("Mettre les compétences et le savoir-faire de nos équipes au service des patients.", "Putting our teams' skills and expertise at the service of patients.")],
            [t("Écoute", "Listening"), t("Accorder une attention particulière aux besoins et aux préoccupations de chaque patient.", "Paying close attention to each patient's needs and concerns.")],
            [t("Respect", "Respect"), t("Garantir un accueil respectueux de la dignité et de la confidentialité de chacun.", "Ensuring a welcome that respects everyone's dignity and confidentiality.")],
            [t("Qualité", "Quality"), t("Rechercher constamment l'amélioration de nos prestations et de notre organisation.", "Constantly seeking to improve our services and organisation.")],
            [t("Proximité", "Proximity"), t("Favoriser une relation humaine et accessible avec les populations.", "Fostering a human, accessible relationship with the community.")],
          ] as const).map(([n, d], index) => (
            <div key={n} className="lift-card border-t border-border bg-surface px-5 py-7">
              <div className="flex items-center justify-between text-brand">
                {index === 0 ? <Award className="h-6 w-6" /> : index === 1 ? <Ear className="h-6 w-6" /> : index === 2 ? <ShieldCheck className="h-6 w-6" /> : index === 3 ? <CheckCircle2 className="h-6 w-6" /> : <HandHeart className="h-6 w-6" />}
                <span className="text-xs text-muted-foreground">0{index + 1}</span>
              </div>
              <div className="mt-6 text-base font-semibold text-navy">{n}</div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-green-soft">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-20">
          <Heart className="mx-auto mb-5 h-8 w-8 text-brand" />
          <h2 className="font-display text-4xl text-navy md:text-5xl">{t("Notre engagement", "Our commitment")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("À la Polyclinique La Solumed, nous sommes convaincus que la santé ne se limite pas au traitement des maladies. Elle passe également par la prévention, l'information, l'écoute et l'accompagnement.", "At Polyclinique La Solumed, we believe health is not just about treating illness. It also means prevention, information, listening and support.")}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t("C'est pourquoi nous nous engageons à promouvoir une approche humaine de la santé, dans laquelle chaque patient mérite attention, respect et considération.", "That is why we are committed to a human approach to health, in which every patient deserves attention, respect and consideration.")}</p>
          <p className="mt-8 text-sm font-semibold text-navy">POLYCLINIQUE LA SOLUMED <span className="font-semibold text-brand">– {t("Soins de qualité pour tous.", "Quality care for all.")}</span></p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("Nos chiffres clés", "Key figures")}</h2>
        <div className="mt-8 grid grid-cols-2 gap-y-8 border-y border-border py-8 md:grid-cols-4">
          {[["14+", t("Spécialités", "Specialties")], [t("24h/24", "24/7"), t("Disponible", "Available")], ["100%", t("Vaccins gratuits", "Free vaccines")], ["2", t("Adresses", "Locations"), t("(Expansion à venir)", "(Expansion planned)")]].map(([n, l, s]) => (
            <div key={l} className="px-4 md:border-r md:border-border md:last:border-0"><div className="font-display text-4xl text-navy md:text-5xl">{n}</div><div className="mt-1 text-sm font-semibold text-brand">{l}</div>{s && <div className="text-xs text-muted-foreground">{t(s)}</div>}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:pb-24">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("Des spécialistes expérimentés", "Experienced specialists")}</h2>
        <p className="mt-3 text-base text-muted-foreground">{t("Une équipe engagée pour votre santé", "A team dedicated to your health")}</p>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {docs.map(([img, n, s, d]) => (
            <div key={t(n)} className="group min-w-0">
              <img src={img} alt={t(n)} loading="lazy" width={400} height={400} className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:-translate-y-1" />
              <h3 className="mt-4 text-base font-semibold text-navy">{t(n)}</h3>
              <div className="mt-1 text-sm font-medium text-brand">{t(s)}</div>
              <p className="mt-2 min-h-10 text-sm leading-5 text-muted-foreground">{t(d)}</p>
              <Button asChild variant="link" className="mt-1 h-auto whitespace-normal p-0 text-left text-brand"><Link to="/contact">{t("Prendre RDV", "Book an appointment")}<ArrowRight /></Link></Button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface text-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <h2 className="font-display text-4xl text-navy md:text-5xl">{t("Une clinique 100% digitalisée", "A fully digital clinic")}</h2>
            <p className="mt-5 text-muted-foreground">{t("Avec MAPITAL, votre dossier médical vous suit partout.", "With MAPITAL, your medical records go wherever you go.")}</p>
            <ul className="mt-5 space-y-2.5">
              {[t("Prise de rendez-vous en ligne", "Online appointment booking"), t("Dossier médical sécurisé", "Secure medical records"), t("Résultats d'examens en ligne", "Online test results"), t("Notifications et rappels", "Notifications and reminders"), t("Une meilleure expérience patient", "A better patient experience")].map((labelText) => (
                <li key={labelText} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-5 w-5 fill-brand text-navy" />{labelText}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button asChild className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"><a href="#mapital">{t("Découvrir Mapital", "Discover Mapital")}<ArrowRight /></a></Button>
              <MapitalBadge />
            </div>
          </div>
          <div id="mapital" className="min-w-0 rounded-lg border border-border bg-background p-4 text-foreground shadow-luxe sm:p-6">
            <div className="grid min-w-0 gap-4 sm:grid-cols-[140px_1fr]">
              <div className="hidden space-y-2 border-r border-border pr-3 text-xs sm:block">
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
