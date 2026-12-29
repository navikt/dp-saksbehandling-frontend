import { describe, expect, test } from "vitest";

import { finnIkkeVurdertePerioder } from "./ikke-vurdert.utils";

describe("finnIkkeVurdertePerioder", () => {
  test("periode med sluttdato gir ikke vurdert fra dagen etter", () => {
    expect(
      finnIkkeVurdertePerioder([{ gyldigFraOgMed: undefined, gyldigTilOgMed: "2025-06-30" }]),
    ).toEqual([{ fraOgMed: "2025-07-01" }]);
  });

  test("åpen periode gir ingen ikke vurdert", () => {
    expect(finnIkkeVurdertePerioder([{}])).toEqual([]);
  });

  test("tidsrom før første fraOgMed er ikke vurdert", () => {
    expect(finnIkkeVurdertePerioder([{ gyldigFraOgMed: "2025-03-01" }])).toEqual([
      { tilOgMed: "2025-02-28" },
    ]);
  });

  test("hull mellom perioder er ikke vurdert, og sammenhengende perioder gir ikke hull", () => {
    expect(
      finnIkkeVurdertePerioder([
        { gyldigFraOgMed: "2025-01-01", gyldigTilOgMed: "2025-01-31" },
        { gyldigFraOgMed: "2025-02-01", gyldigTilOgMed: "2025-02-28" },
        { gyldigFraOgMed: "2025-04-01" },
      ]),
    ).toEqual([{ tilOgMed: "2024-12-31" }, { fraOgMed: "2025-03-01", tilOgMed: "2025-03-31" }]);
  });

  test("overlappende perioder gir ikke falske hull", () => {
    expect(
      finnIkkeVurdertePerioder([
        { gyldigTilOgMed: "2025-12-31" },
        { gyldigFraOgMed: "2025-02-01", gyldigTilOgMed: "2025-02-10" },
        { gyldigFraOgMed: "2025-03-01", gyldigTilOgMed: "2025-03-10" },
      ]),
    ).toEqual([{ fraOgMed: "2026-01-01" }]);
  });

  test("sorterer perioder før hull beregnes", () => {
    expect(
      finnIkkeVurdertePerioder([
        { gyldigFraOgMed: "2025-03-01" },
        { gyldigTilOgMed: "2025-01-31" },
      ]),
    ).toEqual([{ fraOgMed: "2025-02-01", tilOgMed: "2025-02-28" }]);
  });
});
