import { useT, type L } from "@/lib/i18n";
import { Phone, MessageCircle, CalendarDays, Send, MapPin, Clock, Siren, Plus, CheckCircle2 } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { MapitalBadge } from "./Mapital";
import hero from "@/assets/clinique-hero.jpg";
import nurse from "@/assets/infirmiere.png";

const input = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
const label = "mb-1 block text-xs font-semibold text-navy";

const faqs: L[] = [
  { fr: "Comment prendre un rendez-vous ?", en: "How do I book an appointment?" },
  { fr: "Acceptez-vous les assurances ?", en: "Do you accept insurance?" },
  { fr: "Quels sont vos horaires ?", en: "What are your opening hours?" },
  { fr: "Les vaccinations sont-elles vraiment gratuites ?", en: "Are vaccinations really free?" },
  { fr: "Comment s'y rendre depuis le centre-ville ?", en: "How do I get there from the city centre?" },
];

export function ContactPage() {
  const t = useT();
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={hero} alt={t("Polyclinique La Solumed, Yaoundé", "Polyclinique La Solumed, Yaoundé")} width={1600} height={900}
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-28 text-background">
          <Breadcrumb current={t("Contact", "Contact")} />
          <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">{t("Contactez-nous", "Contact us")}</h1>
          <p className="mt-3 text-lg font-medium">{t("Notre équipe vous répond rapidement.", "Our team will respond promptly.")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[[Phone, t("Appeler", "Call")], [MessageCircle, t("WhatsApp", "WhatsApp")], [CalendarDays, t("RDV", "Appointment")]].map(([I, labelText]: any) => (
              <a key={labelText} href="#" className="flex min-w-32 items-center justify-center gap-2 rounded-md border border-background/80 px-5 py-2.5 text-sm font-semibold hover:bg-background/10">
                <I className="h-4 w-4" />{labelText}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-xl font-bold text-navy">{t("Envoyez-nous un message", "Send us a message")}</h2>
          <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div><label className={label}>{t("Nom complet *", "Full name *")}</label><input className={input} placeholder={t("Votre nom complet", "Your full name")} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={label}>{t("Téléphone *", "Phone number *")}</label><input className={input} placeholder={t("+237 6XX XXX XXX", "+237 6XX XXX XXX")} /></div>
              <div><label className={label}>{t("Email (optionnel)", "Email (optional)")}</label><input className={input} placeholder={t("votre@email.com", "you@email.com")} /></div>
            </div>
            <div><label className={label}>{t("Service concerné *", "Relevant department *")}</label>
              <select className={input}><option>{t("Sélectionnez un service", "Select a department")}</option><option>{t("Médecine générale", "General medicine")}</option><option>{t("Pédiatrie", "Paediatrics")}</option><option>{t("Gynécologie", "Gynaecology")}</option><option>{t("Dentisterie", "Dentistry")}</option></select></div>
            <div><label className={label}>{t("Objet du message *", "Subject *")}</label><input className={input} placeholder={t("Ex : Demande de rendez-vous", "E.g. Appointment request")} /></div>
            <div><label className={label}>{t("Message *", "Message *")}</label><textarea rows={5} className={input} placeholder={t("Votre message ici...", "Your message here...")} /></div>
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"><Send className="h-4 w-4" />{t("Envoyer le message", "Send message")}</button>
          </form>
          <div className="mt-6 rounded-lg bg-accent/50 p-6 text-center">
            <p className="text-sm font-semibold text-accent-foreground">{t("Ou contactez-nous directement sur WhatsApp", "Or contact us directly on WhatsApp")}</p>
            <a href="#" className="mx-auto mt-3 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground"><MessageCircle className="h-4 w-4" />{t("Discuter sur WhatsApp", "Chat on WhatsApp")}</a>
            <p className="mt-2 text-xs text-muted-foreground">{t("Réponse rapide pendant nos horaires d'ouverture", "Prompt replies during our opening hours")}</p>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg bg-surface p-6">
            <h3 className="text-lg font-bold text-navy">{t("Nos coordonnées", "Contact details")}</h3>
            <ul className="mt-5 space-y-5 text-sm">
              <Info icon={MapPin} title={t("Adresse", "Address")}>{t("Carrefour TKC, Entrée Prodige, 100m du pouvoir, Biyem-Assi, Yaoundé", "Carrefour TKC, Entrée Prodige, 100m du pouvoir, Biyem-Assi, Yaoundé")}</Info>
              <Info icon={Phone} title={t("Téléphone", "Phone")}>{t("+237 652 487 154", "+237 652 487 154")}<br />{t("+237 686 204 678", "+237 686 204 678")}</Info>
              <Info icon={MessageCircle} title={t("WhatsApp", "WhatsApp")}>{t("+237 686 204 678", "+237 686 204 678")}</Info>
              <Info icon={Clock} title={t("Horaires", "Opening hours")}>{t("Urgences 24h/24", "24-hour emergency care")}<br />{t("Consultations 7h–20h", "Consultations 7 am–8 pm")}</Info>
              <Info icon={Siren} title={t("Services urgents (24h/24)", "Emergency services (24/7)")}>
                <ul className="mt-1 space-y-1">
                  {[t("Urgences médicales", "Medical emergencies"), t("Urgences chirurgicales", "Surgical emergencies"), t("Maternité / Accouchement", "Maternity / Childbirth"), t("Pédiatrie d'urgence", "Paediatric emergencies"), t("Traumatologie", "Trauma care"), t("Réanimation", "Intensive care")].map((s) => (
                    <li key={s} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-navy" />{s}</li>
                  ))}
                </ul>
              </Info>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-surface p-6 pr-36">
            <h3 className="font-bold text-navy">{t("Une question ?", "Have a question?")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("Notre équipe est là pour vous aider.", "Our team is here to help.")}</p>
            <div className="mt-6"><MapitalBadge /></div>
            <img src={nurse} alt={t("Infirmière Solumed", "Solumed nurse")} loading="lazy" width={768} height={1024} className="absolute bottom-0 right-2 h-40 w-auto" />
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <h2 className="text-xl font-bold text-navy">{t("Comment nous trouver ?", "How to find us")}</h2>
        <MapIllustration />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14">
        <h2 className="text-xl font-bold text-navy">{t("Questions fréquentes", "Frequently asked questions")}</h2>
        <div className="mt-4 divide-y divide-border border-y border-border">
          {faqs.map((q, i) => (
            <details key={t(q)} className="group py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-navy">
                <span><span className="mr-3 font-bold">{i + 1}</span>{t(q)}</span><Plus className="h-4 w-4 transition group-open:rotate-45" />
              </summary>
              <p className="mt-2 pl-6 text-sm text-muted-foreground">{t("Contactez notre accueil au +237 652 487 154 ou par WhatsApp pour plus d'informations.", "Contact our reception on +237 652 487 154 or via WhatsApp for more information.")}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Info({ icon: I, title, children }: any) {
  return (
    <li className="flex gap-3">
      <I className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
      <div><div className="font-bold text-navy">{title}</div><div className="text-muted-foreground">{children}</div></div>
    </li>
  );
}

function MapIllustration() {
  const t = useT();
  return (
    <div className="relative mt-4 h-72 overflow-hidden rounded-lg bg-surface">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 220 Q250 180 500 200 T1000 150" className="stroke-background" strokeWidth="18" fill="none" />
        <path d="M150 0 L220 300 M600 0 L560 300 M850 0 L800 300" className="stroke-background" strokeWidth="12" fill="none" />
        <path d="M0 80 Q400 120 1000 60" className="stroke-background" strokeWidth="10" fill="none" />
        <path d="M110 205 C 300 120, 550 260, 830 110" className="stroke-navy" strokeWidth="4" strokeDasharray="8 8" fill="none" />
      </svg>
      <Pin x="11%" y="62%" title={t("Carrefour TKC", "Carrefour TKC")} sub={t("Point de départ", "Starting point")} />
      <Label x="34%" y="34%">{t("Complexe Ceemos", "Complexe Ceemos")}</Label>
      <Label x="53%" y="33%">{t("Me'a Pa Plantain", "Me'a Pa Plantain")}</Label>
      <Label x="44%" y="62%">{t("Pascalia Hôtel", "Pascalia Hôtel")}</Label>
      <Pin x="83%" y="30%" title={t("Polyclinique Solumed", "Polyclinique Solumed")} sub={t("Votre destination", "Your destination")} />
    </div>
  );
}
function Pin({ x, y, title, sub }: any) {
  return (
    <div className="absolute -translate-x-1/2 text-center" style={{ left: x, top: y }}>
      <MapPin className="mx-auto h-8 w-8 fill-navy text-background" />
      <div className="rounded bg-background px-2 py-1 text-xs font-bold text-navy shadow-card">{title}<div className="font-medium text-brand">{sub}</div></div>
    </div>
  );
}
function Label({ x, y, children }: any) {
  return <div className="absolute text-xs font-semibold text-navy" style={{ left: x, top: y }}>{children}</div>;
}
