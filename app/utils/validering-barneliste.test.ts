import { parseFormData } from "@rvf/react-router";
import { expect, test } from "vitest";

import { hentValideringForBarneperiode } from "./validering.util";

const verdier = {
  behandlingId: "behandling-id",
  opplysningId: "periode-id",
  gyldigFraOgMed: "2026-01-05",
  begrunnelse: "Ingen barn i perioden",
};

test.each(["opprett-barneliste-periode", "endre-barneliste-periode"])(
  "%s tolker manglende barnefelt i innsendingen som en tom liste",
  async (_action) => {
    const formData = new FormData();
    for (const [navn, verdi] of Object.entries({ ...verdier, _action })) {
      formData.set(navn, verdi);
    }

    const resultat = await parseFormData(formData, hentValideringForBarneperiode());

    expect(resultat.error).toBeUndefined();
    expect(resultat.data?.barn).toEqual([]);
    expect(JSON.stringify({ barn: resultat.data?.barn })).toBe('{"barn":[]}');
  },
);

test("beholder barn som er fylt ut", () => {
  const resultat = hentValideringForBarneperiode().parse({
    ...verdier,
    _action: "endre-barneliste-periode",
    barn: [
      {
        fornavnOgMellomnavn: "Test",
        etternavn: "Testesen",
        fødselsdato: "2020-01-01",
        oppholdsland: "NOR",
        forsørgeransvar: "true",
        kvalifiserer: "false",
      },
    ],
  });

  expect(resultat.barn).toEqual([
    {
      fornavnOgMellomnavn: "Test",
      etternavn: "Testesen",
      fødselsdato: "2020-01-01",
      oppholdsland: "NOR",
      forsørgeransvar: true,
      kvalifiserer: false,
    },
  ]);
});

test.each([null, "undefined", "", {}])("avviser ugyldig barneliste: %j", (barn) => {
  const resultat = hentValideringForBarneperiode().safeParse({
    ...verdier,
    _action: "endre-barneliste-periode",
    barn,
  });

  expect(resultat.success).toBe(false);
});
