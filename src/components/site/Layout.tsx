import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, ChevronDown, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Navbar } from "../navbar";
import { SiteFooter } from "./SiteFooter";
import { useT } from "@/lib/i18n";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <path d="M14 2h12v12h12v12H26v12H14V26H2V14h12z" className={light ? "fill-background" : "fill-navy"} />
        <path d="M14 14h12v12H14z" className="fill-brand" />
        <path d="M17 20h2l1.5-3 2 6 1.5-3h2" fill="none" strokeWidth="1.6" className="stroke-background" />
      </svg>
      <div className="leading-none">
        <div className={`text-[10px] font-semibold ${light ? "text-background/80" : "text-navy/80"}`}>Polyclinique</div>
        <div className={`text-lg font-extrabold tracking-tight ${light ? "text-background" : "text-navy"}`}>Solumed</div>
      </div>
    </Link>
  );
}

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/nos-services", label: "Nos services", caret: true },
  { to: "/a-propos", label: "À propos" },
  { to: "/actualites", label: "Actualités" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="flex items-center gap-1 text-sm font-medium text-navy hover:text-brand"
              activeProps={{ className: "text-brand font-semibold" }}>
              {n.label}{"caret" in n && <ChevronDown className="h-3.5 w-3.5" />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90 sm:inline-flex">Prendre RDV</Link>
          <button className="md:hidden text-navy" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border px-5 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-navy">{n.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-background/70">Your health, our priority</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Liens rapides</h4>
          <ul className="space-y-1.5 text-sm text-background/75">
            {["Accueil", "Nos services", "À propos", "Actualités", "Contact"].map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Nos coordonnées</h4>
          <ul className="space-y-2 text-sm text-background/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />Carrefour TKC, Biyem-Assi, Yaoundé</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" />+237 652 487 154</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" />+237 686 204 678</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" />contact@solumed.cm</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Suivez-nous</h4>
          <div className="flex gap-2">
            {[Facebook, Twitter, Instagram, Youtube].map((I, i) => (
              <span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-background/10"><I className="h-4 w-4" /></span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs text-background/60">
        © 2024 Polyclinique Solumed. Tous droits réservés. | Propulsé par <span className="font-bold text-background">NERVDEV</span>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  const t = useT();
  return (
    <div className="text-xs text-background/80">
      <Link to="/" className="hover:underline">{t("Accueil", "Home")}</Link> <span className="mx-1">›</span> {current}
    </div>
  );
}
