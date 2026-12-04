import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { promotions } from "@/lib/promotions";
import { pick, useLang } from "@/lib/i18n";

export function PromoTicker() {
  const { lang } = useLang();
  const items = [...promotions, ...promotions];
  return (
    <section data-no-reveal aria-label={lang === "fr" ? "Promotions du moment" : "Current offers"} className="relative z-10 border-y border-gold/30 bg-navy-deep text-navy-foreground">
      <div className="flex items-stretch">
        <div className="relative z-10 flex shrink-0 items-center gap-2 bg-brand-green px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-navy-foreground shadow-luxe sm:px-6">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span className="hidden sm:inline">{lang === "fr" ? "Promotions du moment" : "Current offers"}</span>
          <span className="sm:hidden">Promo</span>
        </div>
        <div className="promo-ticker relative flex-1 overflow-hidden">
          <div className="promo-track flex w-max items-center">
            {items.map((p, i) => (
              <Link key={p.id + i} to={(p.href ?? "/contact") as "/contact"} aria-hidden={i >= promotions.length} tabIndex={i >= promotions.length ? -1 : 0} className="group flex items-center gap-3 px-6 py-3 text-sm">
                <span className="rounded-full bg-gold px-3 py-0.5 font-display text-sm font-semibold text-navy-deep">{pick(p.badge, lang)}</span>
                <span className="whitespace-nowrap text-navy-foreground/90 transition group-hover:text-gold">{pick(p.text, lang)}</span>
                <span className="ml-3 text-gold/60">✦</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
