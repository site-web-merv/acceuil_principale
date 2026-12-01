import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { specialties } from "@/lib/specialties";

// Business rule: the specialty pages must never display a price.
const SPECIALTY_SOURCES = [
  "src/lib/specialties.ts",
  "src/components/SpecialtyPage.tsx",
  "src/routes/specialites.$slug.tsx",
  "src/routes/specialites.pediatrie.tsx",
  "src/routes/specialites.gynecologie.tsx",
  "src/routes/specialites.dentisterie.tsx",
];

describe("Specialty pages carry no prices", () => {
  it("keeps the shared catalogue free of price fields and amounts", () => {
    for (const specialty of specialties) {
      for (const service of specialty.services) {
        expect(service).not.toHaveProperty("price");
      }
    }

    expect(JSON.stringify(specialties)).not.toMatch(/FCFA/i);
  });

  it("keeps no monetary amount or price field in the specialty page sources", () => {
    for (const file of SPECIALTY_SOURCES) {
      const source = readFileSync(file, "utf8");

      expect(source, file).not.toMatch(/FCFA/i);
      expect(source, file).not.toMatch(/\bprice\s*:/);
      expect(source, file).not.toMatch(/\.price\b/);
    }
  });
});
