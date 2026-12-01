import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage, type ServicesSearch } from "@/components/site/ServicesPage";
import { categories, clinic, services } from "@/data/services";
import { Navbar } from "@/components/navbar";


const TITLE = "Nos services médicaux | Polyclinique Solumed Yaoundé";
const DESCRIPTION =
  "Les services médico-techniques et prestations de santé de la Polyclinique Solumed à Yaoundé : imagerie, laboratoire, pharmacie, ORL, endocrinologie, neurologie, neurochirurgie, santé maternelle, vaccinations et consultations.";

export const Route = createFileRoute("/nos-services")({
  // Recherche instantanée et catégorie sont conservées dans l'URL (?categorie=...&q=...).
  validateSearch: (search: Record<string, unknown>): ServicesSearch => {
    const rawCat = search["categorie"];
    const rawQ = search["q"];
    const categorie = typeof rawCat === "string" && rawCat.trim() ? rawCat.trim() : undefined;
    const q = typeof rawQ === "string" && rawQ.trim() ? rawQ : undefined;
    return { categorie, q };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "/nos-services" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/nos-services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: clinic.name,
          slogan: clinic.slogan,
          description: DESCRIPTION,
          url: "/nos-services",
          telephone: [clinic.phone1, clinic.phone2],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Carrefour TKC, Entrée Prodige, Biyem-Assi",
            addressLocality: "Yaoundé",
            addressCountry: "CM",
          },
          availableService: services.map((s) => ({
            "@type": "MedicalProcedure",
            name: s.name,
            procedureType: categoryLabelFor(s.category),
          })),
        }),
      },
    ],
  }),
  component: NosServicesPage,
});

function categoryLabelFor(id: string) {
  return categories.find((c) => c.id === id)?.label ?? "";
}

function NosServicesPage() {
  const search = Route.useSearch();
  return <ServicesPage search={search} />;
}
