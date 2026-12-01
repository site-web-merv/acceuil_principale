import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";

import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CalendarCheck,
  Check,
  Cross,
  Droplets,
  HandHeart,
  HeartPulse,
  ListChecks,
  MapPin,
  MessageCircle,
  Microscope,
  Pill,
  ScanLine,
  Search,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  Venus,
  X,
  type LucideIcon,
} from "lucide-react";
import { SiteLayout, Breadcrumb } from "./Layout";
import { MapIllustration } from "./MapIllustration";
import {
  activePromotions,
  categories,
  categoryLabel,
  clinic,
  services,
  steps,
  type Service,
} from "@/data/services";
import art2 from "@/assets/art2.jpg";
import art3 from "@/assets/art3.jpg";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import laboratoireImage from "@/assets/service-laboratoire.jpg.asset.json";
import pharmacieImage from "@/assets/service-pharmacie.jpg.asset.json";
import orlImage from "@/assets/service-orl.jpg.asset.json";
import endocrinologieImage from "@/assets/service-endocrinologie.jpg.asset.json";
import neurologieImage from "@/assets/service-neurologie.jpg.asset.json";
import neurochirurgieImage from "@/assets/service-neurochirurgie.jpg.asset.json";
import maternelImage from "@/assets/service-maternel.jpg.asset.json";
import consultationImage from "@/assets/service-consultation.jpg.asset.json";


export const ICONS: Record<string, LucideIcon> = {
  Activity, Baby, Bone, Brain, CalendarCheck, Cross, Droplets, HandHeart, HeartPulse,
  ListChecks, MapPin, Microscope, Pill, ScanLine, Smile, Stethoscope, Syringe, Venus,
};

const SERVICE_IMAGES: Record<string, string> = {
  radiologie: art2,
  vaccination: art3,
  laboratoire: laboratoireImage.url,
  pharmacie: pharmacieImage.url,
  orl: orlImage.url,
  endocrinologie: endocrinologieImage.url,
  neurologie: neurologieImage.url,
  neurochirurgie: neurochirurgieImage.url,
  maternel: maternelImage.url,
  consultation: consultationImage.url,
};

export interface ServicesSearch {
  categorie?: string | undefined;
  q?: string | undefined;
}

/** Insensible aux accents et à la casse. */
function norm(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

const TABS = ["Tous", ...categories.map((c) => c.id)] as const;

export function ServicesPage({ search }: { search: ServicesSearch }) {
  const navigate = useNavigate();
  const cat = search.categorie && TABS.includes(search.categorie as never) ? search.categorie : "Tous";
  const [term, setTerm] = useState(search.q ?? "");
  const [openService, setOpenService] = useState<Service | null>(null);

  // Garde le champ aligné si l'URL change (précédent / suivant du navigateur).
  useEffect(() => setTerm(search.q ?? ""), [search.q]);

  const list = useMemo(() => {
    const needle = norm(term);
    return services.filter((s) => {
      const okCat = cat === "Tous" || s.category === cat;
      const okTerm = !needle || norm(`${s.name} ${s.description}`).includes(needle);
      return okCat && okTerm;
    });
  }, [cat, term]);

  const promos = activePromotions();

  const selectCategory = (next: string) => {
    navigate({
      to: "/nos-services",
      search: (prev) => ({ ...prev, categorie: next === "Tous" ? undefined : next }),
    });
  };

  const onTerm = (value: string) => {
    setTerm(value);
    navigate({
      to: "/nos-services",
      search: (prev) => ({ ...prev, q: value.trim() ? value : undefined }),
      replace: true,
    });
  };

  const reset = () => {
    setTerm("");
    navigate({ to: "/nos-services", search: () => ({}) });
  };

  return (
    <SiteLayout>
      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <HeroImage />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 text-background md:py-24">
          <Breadcrumb current="Nos services" />
          <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">Nos services</h1>
          <p className="mt-3 max-w-2xl text-lg font-medium text-background/90">
            Des soins complets pour vous et votre famille, sous un même toit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
            >
              <CalendarCheck className="h-4 w-4" />
              Prendre rendez-vous
            </Link>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-background/80 px-6 py-3 text-sm font-semibold hover:bg-background/10"
            >
              <MessageCircle className="h-4 w-4" />
              Nous écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. Recherche et filtres, collants sous la navigation */}
      <div className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-5 py-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <div className="flex w-full items-center gap-2 rounded-md border border-input bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring md:w-72 md:shrink-0">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                type="search"
                value={term}
                onChange={(e) => onTerm(e.target.value)}
                placeholder="Rechercher un service..."
                aria-label="Rechercher un service"
                className="w-full bg-transparent text-sm text-foreground outline-none"
              />
              {term && (
                <Button variant="ghost" size="icon" onClick={() => onTerm("")} aria-label="Effacer la recherche" className="h-6 w-6 shrink-0 text-muted-foreground hover:text-navy">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <CategoryTabs value={cat} onChange={selectCategory} />
          </div>
          <p className="mt-2 text-xs font-medium text-muted-foreground" aria-live="polite">
            {list.length} service{list.length > 1 ? "s" : ""} affiché{list.length > 1 ? "s" : ""}
            {cat !== "Tous" ? ` · ${categoryLabel(cat)}` : ""}
            {term ? ` · « ${term} »` : ""}
          </p>
        </div>
      </div>

      {/* 3. Promotions en cours */}
      {promos.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-8">
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-brand/30 bg-accent/50 px-5 py-4">
            <Sparkles className="h-5 w-5 shrink-0 text-brand" />
            <h2 className="text-sm font-bold text-navy">Promotions en cours</h2>
            <ul className="flex flex-wrap items-center gap-2">
              {promos.map((p) => (
                <li key={p.id} className="badge-pulse rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
                  {p.label} −{p.percent} %
                </li>
              ))}
            </ul>
            <span className="ml-auto text-xs font-medium text-muted-foreground">Offre limitée</span>
          </div>
        </section>
      )}

      {/* Services regroupés selon les rubriques de la clinique. */}
      {list.length > 0 ? (
        <div className="mx-auto max-w-7xl px-5 py-10">
          {categories.map((category) => {
            const grouped = list.filter((service) => service.category === category.id);
            if (grouped.length === 0) return null;
            return (
              <section key={category.id} aria-labelledby={`heading-${category.id}`} className="mb-12 last:mb-0">
                <div className="mb-6 border-b border-border pb-4">
                  <h2 id={`heading-${category.id}`} className="text-2xl font-bold text-navy">{category.label}</h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {grouped.map((service, i) => (
                    <Reveal key={service.slug} delay={Math.min(i, 7) * 80} className="h-full">
                      <ServiceCard service={service} onOpen={() => setOpenService(service)} />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="mx-auto max-w-7xl px-5 py-10">
          <EmptyState term={term} cat={cat} onReset={reset} />
        </section>
      )}

      {/* 6. Comment ça marche */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <h2 className="text-xl font-bold text-navy">Comment ça marche</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map((st, i) => {
            const I = ICONS[st.icon] ?? ListChecks;
            return (
              <Reveal key={st.title} delay={i * 80} className="h-full">
                <li className="svc-card flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="svc-icon grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="text-3xl font-extrabold text-navy/15">{i + 1}</span>
                  </div>
                  <h3 className="mt-3 font-bold text-navy">{st.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{st.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </section>

      {/* 7. Aide au choix */}
      <section className="mx-auto max-w-7xl px-5 pb-12">
        <div className="grid items-center gap-6 rounded-lg bg-surface p-7 md:grid-cols-[1fr_auto]">
          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <HandHeart className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-navy">Vous ne savez pas quel service choisir ?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Écrivez-nous : notre accueil vous oriente vers la bonne spécialité.
              </p>
              <p className="mt-2 text-xs font-semibold text-navy">
                En cas d'urgence, présentez-vous directement à la clinique.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5"
            >
              Page Contact
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Bandeau d'appel final */}
      <section className="bg-navy-gradient text-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Un soin en tête ? Prenez rendez-vous.</h2>
            <p className="mt-2 text-background/80">{clinic.slogan}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
              >
                <CalendarCheck className="h-4 w-4" /> Prendre RDV
              </Link>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-background/70 px-6 py-3 text-sm font-semibold hover:bg-background/10"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-background/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {clinic.addressSteps}
            </p>
          </div>
          <div className="rounded-lg bg-background p-4 text-foreground shadow-card">
            <h3 className="text-sm font-bold text-navy">Comment nous trouver ?</h3>
            <MapIllustration />
          </div>
        </div>
      </section>

      {/* Fiche descriptive du service choisi. */}
      <ServiceDialog service={openService} onClose={() => setOpenService(null)} />

      {/* Bouton WhatsApp flottant (mobile) */}
      <a
        href={clinic.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Écrire sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-card md:hidden"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </SiteLayout>
  );
}

function HeroImage() {
  return (
    <img
      src={art2}
      alt=""
      aria-hidden
      width={1600}
      height={900}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/** Clic sur la carte : ouvre le descriptif du service. */
function ServiceCard({ service, onOpen }: { service: Service; onOpen: () => void }) {
  const I = ICONS[service.icon] ?? Stethoscope;
  return (
    <button
      type="button"
      onClick={onOpen}
      data-service={service.slug}
      aria-haspopup="dialog"
      className="svc-card flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card text-left shadow-card"
    >
      <img
        src={SERVICE_IMAGES[service.image]}
        alt={service.imageAlt}
        loading="lazy"
        width={512}
        height={512}
        className="aspect-square w-full object-cover object-top"
      />
      <div className="flex flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="svc-icon grid h-11 w-11 place-items-center rounded-md bg-accent text-accent-foreground">
          <I className="h-5 w-5" />
        </span>
        {service.badges.length > 0 && (
          <div className="flex flex-wrap justify-end gap-1">
            {service.badges.map((b) => (
              <span key={b.label} className={`badge-pulse rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(b.tone)}`}>
                {b.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <h3 className="mt-3 font-bold text-navy">{service.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
      {service.priceFrom != null && (
        <div className="mt-3 text-sm font-semibold text-navy">À partir de {service.priceFrom} FCFA</div>
      )}
      <span className="svc-link mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
        Voir le descriptif <ArrowRight className="svc-arrow h-4 w-4" />
      </span>
      </div>
    </button>
  );
}

/** Petite fiche qui s'ouvre au clic : image, description et points clés du service. */
function ServiceDialog({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const I = service ? ICONS[service.icon] ?? Stethoscope : Stethoscope;
  return (
    <Dialog open={service != null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-label={service?.name}
        className="max-h-[88vh] w-[calc(100%-2rem)] max-w-lg gap-0 overflow-y-auto p-0"
      >
        {service && (
          <>
            <img
              src={SERVICE_IMAGES[service.image]}
              alt={service.imageAlt}
              width={768}
              height={512}
              className="h-44 w-full object-cover object-top sm:h-52"
            />
            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                  <I className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">{categoryLabel(service.category)}</p>
                  <DialogTitle className="text-xl font-extrabold text-navy">{service.name}</DialogTitle>
                </div>
              </div>
              <DialogDescription className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </DialogDescription>
              {service.details.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {service.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
              {service.badges.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.badges.map((b) => (
                    <span key={b.label} className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", badgeClass(b.tone))}>
                      {b.label}
                    </span>
                  ))}
                </div>
              )}
              {service.priceFrom != null && (
                <div className="mt-4 text-sm font-semibold text-navy">À partir de {service.priceFrom} FCFA</div>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90"
                >
                  <CalendarCheck className="h-4 w-4" /> Prendre rendez-vous
                </Link>
                <DialogClose className="inline-flex items-center gap-2 rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5">
                  Fermer
                </DialogClose>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function badgeClass(tone: "promo" | "gratuit" | "nouveau") {
  if (tone === "promo") return "bg-brand text-brand-foreground";
  if (tone === "gratuit") return "border border-brand bg-accent text-accent-foreground";
  return "bg-navy text-primary-foreground";
}

function EmptyState({ term, cat, onReset }: { term: string; cat: string; onReset: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-surface px-6 py-14 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-background text-navy shadow-card">
        <Search className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-navy">Aucun service ne correspond</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
        {term
          ? `Rien trouvé pour « ${term} »${cat !== "Tous" ? ` dans ${categoryLabel(cat)}` : ""}.`
          : "Aucun service dans cette catégorie pour le moment."}{" "}
        Écrivez-nous sur WhatsApp, notre accueil vous orientera.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Button
          variant="outline"
          onClick={onReset}
          className="rounded-md border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy/5"
        >
          Voir tous les services
        </Button>
        <a
          href={clinic.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> Demander sur WhatsApp
        </a>
      </div>
    </div>
  );
}

/** Onglets de catégorie avec indicateur actif qui glisse, accessibles au clavier. */
function CategoryTabs({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[value];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = TABS.indexOf(value as never);
    const next = e.key === "ArrowRight" ? (i + 1) % TABS.length : (i - 1 + TABS.length) % TABS.length;
    const id = TABS[next] ?? "Tous";
    onChange(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <div
      ref={wrapRef}
      role="tablist"
      aria-label="Filtrer par catégorie"
      onKeyDown={onKeyDown}
      className="relative -mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-1 h-0.5 rounded-full bg-brand transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ left: indicator.left, width: indicator.width }}
      />
      {TABS.map((id) => {
        const label = id === "Tous" ? "Tous" : categoryLabel(id);
        const active = value === id;
        return (
          <Button
            variant="ghost"
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${
              active ? "text-navy" : "text-muted-foreground hover:text-navy"
            }`}
          >
            {label}
          </Button>
        );
      })}
    </div>
  );
}

/** Apparition au scroll : fade + montée, en cascade. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
