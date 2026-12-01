import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { CalendarDays, Check, Clock3, MapPin, MessageCircle, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { SiteLayout, Breadcrumb } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { equipmentCategories, equipmentCount, parseEquipmentCategory, type EquipmentCategory } from "@/lib/equipments";
import hero from "@/assets/equipements-hero.webp";

const title = "Nos équipements | Polyclinique Solumed Yaoundé";
const description = "Découvrez les équipements de la Polyclinique Solumed à Yaoundé : néonatologie, gynécologie, imagerie, laboratoire, dentisterie, ophtalmologie, cardiologie, urologie, pharmacie et plus.";

export const Route = createFileRoute("/nos-equipements")({
  validateSearch: (search: Record<string, unknown>): { categorie?: EquipmentCategory } =>
    search["categorie"] === undefined ? {} : (() => { const c = parseEquipmentCategory(search["categorie"]); return c ? { categorie: c } : {}; })(),
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EquipmentPage,
});

function EquipmentPage() {
  const t = useT();
  const { categorie } = Route.useSearch();
  useEffect(() => {
    if (categorie) document.getElementById(categorie)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [categorie]);
  const benefits = [
    { icon: ScanLine, title: t("Précision du diagnostic", "Diagnostic accuracy"), text: t("Des examens qui éclairent les décisions de votre médecin.", "Tests that inform your doctor's decisions.") },
    { icon: Clock3, title: t("Rapidité des résultats", "Fast results"), text: t("Des résultats disponibles plus vite selon l’examen prescrit.", "Faster results, depending on the test prescribed.") },
    { icon: Sparkles, title: t("Confort", "Comfort"), text: t("Du matériel adapté au déroulement de vos soins.", "Equipment suited to your care.") },
    { icon: ShieldCheck, title: t("Sécurité", "Safety"), text: t("Des équipements utilisés selon les besoins de chaque patient.", "Equipment used according to each patient's needs.") },
  ];
  return <SiteLayout>
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      <img src={hero} alt={t("Façade de la Polyclinique Solumed à Yaoundé", "Exterior of Polyclinique Solumed in Yaoundé")} width={1440} height={821} fetchPriority="high" className="absolute inset-0 size-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        <Breadcrumb current={t("Nos équipements", "Our equipment")} />
        <h1 className="hero-line mt-5 text-4xl font-extrabold md:text-6xl">{t("Nos équipements", "Our equipment")}</h1>
        <p className="hero-line mt-4 max-w-md text-lg font-medium" data-step="1">{t("Des équipements modernes au service de votre santé", "Modern equipment dedicated to your health")}</p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <div data-reveal className="max-w-3xl">
        <h2 className="text-2xl font-extrabold text-navy md:text-3xl">{t("La technologie au service des soins", "Technology supporting patient care")}</h2>
        <p className="mt-3 leading-7 text-muted-foreground">{t("La Polyclinique Solumed investit dans la technologie médicale pour soutenir le travail de ses équipes. Ces équipements les aident à réaliser des examens et des soins adaptés à chaque patient. Lors de votre consultation, le personnel vous explique quel matériel sera utilisé et pourquoi.", "Polyclinique Solumed invests in medical technology to support its teams. This equipment helps them provide examinations and care tailored to each patient. During your consultation, staff explain which equipment will be used and why.")}</p>
      </div>
      <dl className="mt-8 flex flex-wrap gap-10 border-y py-6">
        <div><dd className="text-4xl font-extrabold text-navy">{equipmentCategories.length}</dd><dt className="text-sm text-muted-foreground">{t("Services équipés", "Equipped services")}</dt></div>
        <div><dd className="text-4xl font-extrabold text-navy">{equipmentCount}</dd><dt className="text-sm text-muted-foreground">{t("Équipements recensés", "Items listed")}</dt></div>
        <div><dd className="text-4xl font-extrabold text-navy">24h/24</dd><dt className="text-sm text-muted-foreground">{t("Plateau disponible", "Available round the clock")}</dt></div>
      </dl>
      <nav aria-label={t("Services", "Services")} className="mt-8 flex flex-wrap gap-2">
        {equipmentCategories.map(({ id, label, icon: Icon }) => <Link key={id} to="/nos-equipements" search={{ categorie: id }} replace resetScroll={false} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-navy-foreground ${categorie === id ? "border-navy bg-navy text-navy-foreground" : "bg-card text-navy"}`}><Icon className="size-4" aria-hidden="true" />{t(label)}</Link>)}
      </nav>
    </section>

    <div className="pb-8">
      {equipmentCategories.map(({ id, label, icon: Icon, image, items }, index) => <section key={id} id={id} className={`scroll-mt-20 ${index % 2 ? "bg-blue-soft/50" : ""}`}>
        <div data-reveal className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-12 md:py-16 lg:grid-cols-2 lg:gap-14">
          <div className={`relative lg:sticky lg:top-24 ${index % 2 ? "lg:order-2" : ""}`}>
            <img src={image} alt={t(label)} loading="lazy" width={1280} height={896} className="aspect-[10/7] w-full rounded-xl object-cover shadow-lg" />
            <span className="absolute left-4 top-4 rounded-md bg-background/95 px-3 py-1.5 text-sm font-extrabold tabular-nums text-navy shadow-sm">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div>
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-md bg-green-soft text-brand-green"><Icon className="size-5" aria-hidden="true" /></span><p className="text-xs font-bold uppercase tracking-widest text-brand-green">{items.length} {t("équipements", "items")}</p></div>
            <h3 className="mt-4 text-2xl font-extrabold text-navy md:text-3xl">{t(label)}</h3>
            <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
              {items.map((item) => <li key={t(item)} className="flex items-start gap-3 border-b py-3 text-sm text-navy"><Check className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" />{t(item)}</li>)}
            </ul>
          </div>
        </div>
      </section>)}
    </div>

    <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <h2 className="text-3xl font-extrabold text-navy">{t("Pourquoi cela compte pour vous", "Why this matters to you")}</h2>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map(({ icon: Icon, title: heading, text }) => <article key={heading} className="rounded-lg border bg-card p-5"><Icon className="size-6 text-brand-green" /><h3 className="mt-3 font-bold text-navy">{heading}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}
      </div>
    </section>

    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-10 lg:grid-cols-[1fr_auto]">
        <div><h2 className="text-2xl font-extrabold">{t("Prendre rendez-vous", "Book an appointment")}</h2><p className="mt-3 flex items-start gap-2 text-sm"><MapPin className="size-4 shrink-0" />{t("Carrefour TKC, Entrée Prodige (100m du goudron), Biyem-Assi, Yaoundé.", "Carrefour TKC, Entrée Prodige (100m du goudron), Biyem-Assi, Yaoundé.")}</p></div>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="bg-background text-navy hover:bg-blue-soft"><Link to="/" hash="rdv"><CalendarDays /> {t("Prendre RDV", "Book an appointment")}</Link></Button>
          <Button asChild variant="outline" className="border-navy-foreground/50 bg-transparent text-navy-foreground hover:bg-background hover:text-navy"><a href="https://wa.me/237686204678" target="_blank" rel="noreferrer"><MessageCircle /> {t("WhatsApp : +237 686 204 678", "WhatsApp : +237 686 204 678")}</a></Button>
        </div>
      </div>
    </section>
  </SiteLayout>;
}