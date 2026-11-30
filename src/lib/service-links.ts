import { pick, type L } from "@/lib/i18n";
export const servicePaths = {
  Radiologie: "/specialites/radiologie",
  "Laboratoire Moderne": "/specialites/laboratoire",
  Laboratoire: "/specialites/laboratoire",
  Pharmacie: "/specialites/pharmacie",
  Chirurgie: "/specialites/chirurgie",
  Urologie: "/specialites/urologie",
  "Chirurgie Orthopédique": "/specialites/chirurgie-orthopedique",
  Orthopédie: "/specialites/chirurgie-orthopedique",
  Rhumatologie: "/specialites/rhumatologie",
} as const;

export function getServicePath(name: L) {
  return servicePaths[pick(name, "fr") as keyof typeof servicePaths];
}
