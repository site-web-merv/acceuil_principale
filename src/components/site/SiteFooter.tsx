import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Heart, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/site/BrandLogo";
import { useT, type L } from "@/lib/i18n";

type Item = { l: L; to?: string };
const cols: { h: L; items: Item[] }[] = [
  { h: { fr: "Liens rapides", en: "Quick links" }, items: [
    { l: { fr: "Accueil", en: "Home" }, to: "/" },
    { l: { fr: "Nos spécialités", en: "Our specialties" }, to: "/specialites" },
    { l: { fr: "Nos équipements", en: "Our equipment" }, to: "/nos-equipements" },
    { l: { fr: "À propos", en: "About us" }, to: "/a-propos" },
    { l: { fr: "Actualités", en: "News" }, to: "/actualites" },
    { l: "Contact", to: "/contact" },
  ] },
  { h: { fr: "Nos services", en: "Our services" }, items: [
    { l: { fr: "Prise de rendez-vous", en: "Appointment booking" }, to: "/contact" },
    { l: { fr: "Urgences 24h/24", en: "24/7 emergencies" } },
    { l: { fr: "Hospitalisation", en: "Hospitalization" } },
    { l: { fr: "Imagerie médicale", en: "Medical imaging" } },
    { l: { fr: "Laboratoire", en: "Laboratory" } },
    { l: { fr: "Pharmacie", en: "Pharmacy" } },
  ] },
  { h: "Informations", items: [
    { l: "FAQ" }, { l: { fr: "Assurances", en: "Insurance" } }, { l: { fr: "Recrutement", en: "Careers" } },
    { l: { fr: "Mentions légales", en: "Legal notice" } }, { l: { fr: "Politique de confidentialité", en: "Privacy policy" } },
  ] },
];

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <BrandLogo light link={false} />
          <p className="mt-4 max-w-xs text-xs text-navy-foreground/70">{t("Une polyclinique moderne, humaine et accessible, au service de votre santé et de celle de votre famille à Yaoundé.", "A modern, caring and accessible polyclinic, serving your health and your family's in Yaoundé.")}</p>
          <div className="mt-4 flex gap-2">{[Facebook, Instagram, Linkedin, Youtube].map((I, k) => <div key={k} className="grid h-7 w-7 place-items-center rounded-full bg-navy-foreground/10"><I className="h-3.5 w-3.5" /></div>)}</div>
        </div>
        {cols.map((c, i) => (
          <div key={i}><div className="text-sm font-bold">{t(c.h)}</div>
            <ul className="mt-3 space-y-1.5 text-xs text-navy-foreground/70">
              {c.items.map((x, j) => <li key={j}>{x.to ? <Link to={x.to as "/"} className="hover:text-navy-foreground">{t(x.l)}</Link> : t(x.l)}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-6 py-4 text-[11px] text-navy-foreground/60">
          <span>{t("© 2026 Polyclinique Solumed. Tous droits réservés.", "© 2026 Solumed Polyclinic. All rights reserved.")}</span>
          <span className="flex items-center gap-1">{t("Conçu avec", "Made with")} <Heart className="h-3 w-3 fill-destructive text-destructive" /> {t("pour une meilleure santé au Cameroun.", "for better health in Cameroon.")} <ShieldCheck className="h-3 w-3" /></span>
        </div>
      </div>
    </footer>
  );
}
