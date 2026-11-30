import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/site/BrandLogo";
import { useRef, useState } from "react";
import { Phone, CalendarDays, PlusCircle, Home, Stethoscope, Newspaper, Info, Mail, Monitor, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang, useT } from "@/lib/i18n";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Langue / Language" className="flex rounded-full border border-navy/20 p-0.5 text-xs font-bold">
      {(["fr", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1 uppercase ${lang === l ? "bg-navy text-navy-foreground" : "text-navy"}`}>{l}</button>
      ))}
    </div>
  );
}

const Logo = () => <BrandLogo />;

export const desktopLinks = [
  { label: { fr: "Accueil", en: "Home" }, to: "/" },
  { label: { fr: "Nos spécialités", en: "Specialties" }, to: "/specialites" },
  { label: { fr: "Nos services", en: "Services" }, to: "/services" },
  { label: { fr: "Nos équipements", en: "Equipment" }, to: "/nos-equipements" },
  { label: { fr: "À propos", en: "About" }, to: "/a-propos" },
  { label: { fr: "Actualités", en: "News" }, to: "/actualites" },
  { label: { fr: "Contact", en: "Contact" }, to: "/contact" },
] as const;

const mobileLinks = [
  { label: { fr: "Accueil", en: "Home" }, to: "/", icon: Home },
  { label: { fr: "Spécialités", en: "Specialties" }, to: "/specialites", icon: Stethoscope },
  { label: { fr: "Équipements", en: "Equipment" }, to: "/nos-equipements", icon: Monitor },
  { label: { fr: "Actualités", en: "News" }, to: "/actualites", icon: Newspaper },
  { label: { fr: "À propos", en: "About" }, to: "/a-propos", icon: Info },
  { label: { fr: "Contact", en: "Contact" }, to: "/contact", icon: Mail },
] as const;

function MobileTabBar() {
  const t = useT();
  return (
    <nav aria-label="Menu principal" className="mobile-menu fixed inset-x-3 bottom-3 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center gap-1 rounded-full bg-navy p-1.5 shadow-2xl">
        {mobileLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            aria-label={t(l.label)}
            activeOptions={{ exact: l.to === "/" }}
            className="group flex h-12 min-w-0 flex-1 items-center justify-center gap-1 rounded-full text-navy-foreground data-[status=active]:flex-[3.2] data-[status=active]:bg-background data-[status=active]:text-navy"
          >
            <l.icon className="h-5 w-5 shrink-0" />
            <span className="hidden truncate text-xs font-semibold group-data-[status=active]:inline sm:text-sm">{t(l.label)}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = useT();
  return (
    <>
    <MobileTabBar />
    <header className="site-header sticky top-0 z-30">
      <div className="site-header-row mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav aria-label={t("Menu principal", "Main menu")} className="hidden items-center gap-4 text-sm font-medium text-navy lg:flex xl:gap-5">
          {desktopLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-underline whitespace-nowrap py-2 hover:text-brand-green"
              activeOptions={{ exact: l.to === "/" }}
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <LangSwitch />
          <div className="hidden items-center gap-2 md:flex lg:hidden xl:flex">
            <Phone className="h-4 w-4 text-navy" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-navy">+237 652 467 154</div>
              <div className="text-[10px] text-muted-foreground">{t("Lun - Dim 24h/24", "Mon - Sun 24/7")}</div>
            </div>
          </div>
          <Link to="/" hash="rdv" className="site-action flex items-center gap-2 whitespace-nowrap rounded-lg bg-navy px-3 py-2.5 sm:px-5 text-sm font-semibold text-navy-foreground">
            <CalendarDays className="h-4 w-4" />
            {t("Prendre RDV", "Book")}
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}