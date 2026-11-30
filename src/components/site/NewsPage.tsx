import { useT, type L } from "@/lib/i18n";
import { useState } from "react";
import { Search, CalendarDays, Mail } from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import rose from "@/assets/octobre-rose.jpg";
import a1 from "@/assets/art1.jpg"; import a2 from "@/assets/art2.jpg"; import a3 from "@/assets/art3.jpg";
import a4 from "@/assets/art4.jpg"; import a5 from "@/assets/art5.jpg"; import a6 from "@/assets/art6.jpg";

const cats = ["Tous", "Conseils santé", "Promotions", "Nouveautés", "Événements"];
const articles: [string, L, L, L][] = [
  [a1, { fr: "Promotions", en: "Special offers" }, { fr: "Promotion dentisterie -20% : Profitez-en maintenant", en: "20% off dental care: Take advantage now" }, { fr: "10 Octobre 2024", en: "10 October 2024" }],
  [a2, { fr: "Nouveautés", en: "What's new" }, { fr: "Nouveau service : La Radiologie Digitale est arrivée chez Solumed", en: "New service: Digital radiology is now available at Solumed" }, { fr: "5 Octobre 2024", en: "5 October 2024" }],
  [a3, { fr: "Conseils santé", en: "Health advice" }, { fr: "Vaccinations gratuites : Le programme complet pour vos enfants", en: "Free vaccinations: The full schedule for your children" }, { fr: "28 Septembre 2024", en: "28 September 2024" }],
  [a4, { fr: "Conseils santé", en: "Health advice" }, { fr: "Arthrose : Quand consulter un rhumatologue ?", en: "Osteoarthritis: When should you see a rheumatologist?" }, { fr: "20 Septembre 2024", en: "20 September 2024" }],
  [a5, { fr: "Conseils santé", en: "Health advice" }, { fr: "Hypertension : Les signes à ne pas ignorer", en: "High blood pressure: Signs you should not ignore" }, { fr: "15 Septembre 2024", en: "15 September 2024" }],
  [a6, { fr: "Événements", en: "Events" }, { fr: "Journée de santé communautaire à Biyem-Assi", en: "Community health day in Biyem-Assi" }, { fr: "8 Septembre 2024", en: "8 September 2024" }],
];

export function NewsPage() {
  const t = useT();
  const [cat, setCat] = useState("Tous");
  const list = articles.filter((a) => cat === "Tous" || (typeof a[1] === "string" ? a[1] : a[1].fr) === cat);
  return (
    <SiteLayout>
      <section className="bg-navy-gradient text-background">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-5">
          <Breadcrumb current={t("Actualités", "News")} />
          <div className="mt-8 text-center">
            <h1 className="text-4xl font-extrabold">{t("Actualités & Conseils Santé", "News & Health Advice")}</h1>
            <p className="mt-2 text-background/80">{t("Restez informé pour mieux prendre soin de vous.", "Stay informed to take better care of yourself.")}</p>
            <div className="mx-auto mt-6 flex max-w-md items-center rounded-full bg-background p-1 pl-5">
              <input placeholder={t("Rechercher un article...", "Search for an article...")} className="flex-1 bg-transparent text-sm text-foreground outline-none" />
              <button className="grid h-9 w-9 place-items-center rounded-full bg-navy" aria-label={t("Rechercher", "Search")}><Search className="h-4 w-4" /></button>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${cat === c ? "border-brand bg-brand" : "border-background/50 hover:bg-background/10"}`}>{t(({"Tous": { fr: "Tous", en: "All" }, "Conseils santé": { fr: "Conseils santé", en: "Health advice" }, "Promotions": { fr: "Promotions", en: "Special offers" }, "Nouveautés": { fr: "Nouveautés", en: "What's new" }, "Événements": { fr: "Événements", en: "Events" }} as Record<string, L>)[c]!)}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="text-xl font-bold text-navy">{t("Article à la une", "Featured article")}</h2>
        <article className="mt-4 grid overflow-hidden rounded-lg border border-border shadow-card md:grid-cols-2">
          <img src={rose} alt={t("Octobre Rose", "Breast Cancer Awareness Month")} width={1200} height={800} className="h-full min-h-64 w-full object-cover object-left" />
          <div className="p-7">
            <span className="rounded-full bg-rose/15 px-3 py-1 text-xs font-semibold text-rose">{t("Conseils santé", "Health advice")}</span>
            <h3 className="mt-4 text-2xl font-bold text-navy">{t("Octobre Rose : Tout savoir sur le dépistage du cancer du sein", "Breast Cancer Awareness Month: Everything you need to know about breast cancer screening")}</h3>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />{t("15 Octobre 2024", "15 October 2024")}</div>
            <p className="mt-4 text-sm text-muted-foreground">{t("Le dépistage précoce du cancer du sein sauve des vies. Découvrez quand et comment vous faire dépister, les signes à surveiller et nos conseils de prévention.", "Early breast cancer screening saves lives. Find out when and how to get screened, which signs to watch for and how to reduce your risk.")}</p>
            <a href="#" className="mt-5 inline-block text-sm font-semibold text-brand">{t("Lire l'article →", "Read the article →")}</a>
          </div>
        </article>

        <h2 className="mt-12 text-xl font-bold text-navy">{t("Nos derniers articles", "Our latest articles")}</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(([img, c, labelText, d]) => (
            <article key={t(labelText)} className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
              <div className="relative">
                <img src={img} alt={t(labelText)} loading="lazy" width={500} height={400} className="h-48 w-full object-cover" />
                <span className="absolute bottom-2 left-2 rounded bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground">{t(c)}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-navy">{t(labelText)}</h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />{t(d)}</div>
                <p className="mt-2 text-xs text-muted-foreground">{t("Découvrez tous les détails et nos conseils de spécialistes pour prendre soin de votre santé.", "Get the full details and expert advice to help you look after your health.")}</p>
                <a href="#" className="mt-3 inline-block text-xs font-semibold text-brand">{t("Lire l'article →", "Read the article →")}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand text-brand-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 md:flex-row">
          <div className="flex items-center gap-4">
            <Mail className="h-10 w-10" />
            <div><h3 className="text-lg font-bold">{t("Recevez nos actualités et conseils santé", "Receive our news and health advice")}</h3><p className="text-sm opacity-85">{t("Inscrivez-vous à notre newsletter pour ne rien manquer.", "Subscribe to our newsletter to stay up to date.")}</p></div>
          </div>
          <form className="flex w-full max-w-md overflow-hidden rounded-md bg-background p-1" onSubmit={(e) => e.preventDefault()}>
            <input placeholder={t("Votre adresse email", "Your email address")} className="flex-1 bg-transparent px-3 text-sm text-foreground outline-none" />
            <button className="rounded bg-navy px-5 py-2 text-sm font-semibold text-primary-foreground">{t("S'abonner", "Subscribe")}</button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
