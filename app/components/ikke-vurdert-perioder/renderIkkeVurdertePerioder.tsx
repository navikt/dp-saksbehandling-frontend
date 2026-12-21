import { Timeline } from "@navikt/ds-react";

import { finnIkkeVurdertePerioder } from "~/utils/ikke-vurdert.utils";

interface IProps {
  perioder: { gyldigFraOgMed?: string; gyldigTilOgMed?: string }[];
  // Brukes når et ikke vurdert-tidsrom mangler start eller slutt. Uten grense tegnes bare tidsrom med begge datoer.
  startGrense?: Date;
  sluttGrense?: Date;
}

// Timeline.Row krever Timeline.Period som direkte barn, så dette er en funksjon og ikke en komponent.
export function renderIkkeVurdertePerioder({ perioder, startGrense, sluttGrense }: IProps) {
  return finnIkkeVurdertePerioder(perioder).flatMap((ikkeVurdert) => {
    const start = ikkeVurdert.fraOgMed ? new Date(ikkeVurdert.fraOgMed) : startGrense;
    const slutt = ikkeVurdert.tilOgMed ? new Date(ikkeVurdert.tilOgMed) : sluttGrense;

    if (!start || !slutt) {
      return [];
    }

    return (
      <Timeline.Period
        key={`ikke-vurdert-${ikkeVurdert.fraOgMed ?? ""}-${ikkeVurdert.tilOgMed ?? ""}`}
        start={start}
        end={slutt}
        status="info"
        icon="Ikke vurdert"
      />
    );
  });
}
