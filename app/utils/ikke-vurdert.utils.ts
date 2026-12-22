import { addDays, format, parseISO, subDays } from "date-fns";

interface PeriodeMedDatoer {
  gyldigFraOgMed?: string;
  gyldigTilOgMed?: string;
}

export interface IkkeVurdertPeriode {
  fraOgMed?: string;
  tilOgMed?: string;
}

const ISO_DATO = "yyyy-MM-dd";

function dagenEtter(dato: string) {
  return format(addDays(parseISO(dato), 1), ISO_DATO);
}

function dagenFør(dato: string) {
  return format(subDays(parseISO(dato), 1), ISO_DATO);
}

/**
 * Finner tidsrom som ikke dekkes av noen periode. Manglende `gyldigFraOgMed` betyr
 * "fra tidens morgen" og manglende `gyldigTilOgMed` betyr "til evig tid", slik at
 * tidsrom før en åpen start eller etter en åpen slutt aldri regnes som ikke vurdert.
 */
export function finnIkkeVurdertePerioder(perioder: PeriodeMedDatoer[]): IkkeVurdertPeriode[] {
  if (perioder.length === 0) {
    return [];
  }

  const sortert = [...perioder].sort((a, b) =>
    (a.gyldigFraOgMed ?? "").localeCompare(b.gyldigFraOgMed ?? ""),
  );

  const ikkeVurdert: IkkeVurdertPeriode[] = [];
  const førstePeriodeFra = sortert[0].gyldigFraOgMed;

  if (førstePeriodeFra) {
    ikkeVurdert.push({ tilOgMed: dagenFør(førstePeriodeFra) });
  }

  // Seneste sluttdato så langt. `null` betyr åpen slutt.
  let dekketTil: string | null | undefined;

  for (const periode of sortert) {
    const fra = periode.gyldigFraOgMed;

    if (dekketTil && fra && dagenEtter(dekketTil) < fra) {
      ikkeVurdert.push({ fraOgMed: dagenEtter(dekketTil), tilOgMed: dagenFør(fra) });
    }

    if (dekketTil === null) {
      continue;
    }

    const til = periode.gyldigTilOgMed ?? null;
    dekketTil = til === null || !dekketTil || til > dekketTil ? til : dekketTil;
  }

  if (dekketTil) {
    ikkeVurdert.push({ fraOgMed: dagenEtter(dekketTil) });
  }

  return ikkeVurdert;
}
