import { useT, type L } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Navbar, desktopLinks } from "../navbar";

function Tr({ v }: { v: L }) {
  const t = useT(); return <>{t(v)}</>; }

export function Logo({ light = false }: { light?: boolean }) {
  const t = useT();
  return (
    <Link to="/" className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <path d="M14 2h12v12h12v12H26v12H14V26H2V14h12z" className={light ? "fill-background" : "fill-navy"} />
        <path d="M14 14h12v12H14z" className="fill-brand" />
        <path d="M17 20h2l1.5-3 2 6 1.5-3h2" fill="none" strokeWidth="1.6" className="stroke-background" />
      </svg>
      <div className="leading-none">
        <div className={`text-[10px] font-semibold ${light ? "text-background/80" : "text-navy/80"}`}>{t("Polyclinique", "Polyclinic")}</div>
        <div className={`text-lg font-extrabold tracking-tight ${light ? "text-background" : "text-navy"}`}>{t("Solumed", "Solumed")}</div>
      </div>
    </Link>
  );
}

export function Header() {
  return (
    <Navbar/>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="bg-navy-deep text-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-background/70">{t("Your health, our priority", "Your health, our priority")}</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">{t("Liens rapides", "Quick links")}</h4>
          <ul className="space-y-1.5 text-sm text-background/75">
            {desktopLinks.filter(({ to }) => to !== "/specialites").map(({ label, to }) => <li key={to}><Link to={to}><Tr v={label} /></Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">{t("Nos coordonnées", "Contact details")}</h4>
          <ul className="space-y-2 text-sm text-background/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{t("Carrefour TKC, Biyem-Assi, Yaoundé", "Carrefour TKC, Biyem-Assi, Yaoundé")}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" />{t("+237 652 487 154", "+237 652 487 154")}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" />{t("+237 686 204 678", "+237 686 204 678")}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" />{t("contact@solumed.cm", "contact@solumed.cm")}</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">{t("Suivez-nous", "Follow us")}</h4>
          <div className="flex gap-2">
            {[Facebook, Twitter, Instagram, Youtube].map((I, i) => (
              <span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-background/10"><I className="h-4 w-4" /></span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs text-background/60">
        {t("© 2024 Polyclinique Solumed. Tous droits réservés. | Propulsé par", "© 2024 Polyclinique Solumed. All rights reserved. | Powered by")} <span className="font-bold text-background">{t("NERVDEV", "NERVDEV")}</span>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  const t = useT();
  return (
    <div className="text-xs text-background/80">
      <Link to="/" className="hover:underline">{t("Accueil", "Home")}</Link> <span className="mx-1">{t("›", "›")}</span> {current}
    </div>
  );
}
