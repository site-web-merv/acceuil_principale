import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { specialtyCatalog } from "@/lib/specialty-catalog";

// Business rule: the specialty pages must never display a price.
describe("Specialty pages carry no prices", () => {
  it("keeps the catalogue and page free of amounts", () => {
    expect(JSON.stringify(specialtyCatalog)).not.toMatch(/FCFA|price/i);
    for (const f of ["src/lib/specialty-catalog.ts", "src/routes/specialites.$slug.tsx"]) {
      expect(readFileSync(f, "utf8")).not.toMatch(/FCFA/i);
    }
  });
  it("lists exactly the 13 official specialties", () => {
    expect(specialtyCatalog).toHaveLength(13);
  });
});
