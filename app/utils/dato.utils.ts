import { differenceInCalendarDays, format, parse } from "date-fns";
import { nb } from "date-fns/locale";

/**
 * Formaterer en dato-streng til norsk datoformat.
 *
 * @param inputDato - En `Date`-instans eller en streng i (ISO-format, f.eks. `"2021-01-31T12:00:00"`).
 * @param medKlokkeslett - Om klokkeslett skal inkluderes i formatet (valgfritt).
 * @returns En dato som streng i formatet `dd.MM.yyyy` eller `dd.MM.yyyy - HH:mm:ss`.
 *
 * @throws Kaster en feil hvis dato-strengen ikke kan konverteres til en gyldig `Date`.
 */
export function formaterTilNorskDato(inputDato: Date | string, medKlokkeslett?: boolean) {
  const dato = inputDato instanceof Date ? inputDato : new Date(inputDato);

  if (isNaN(dato.getTime())) {
    throw new Error(
      `Ugyldig datoformat: ${inputDato}, forventet ISO-streng, f.eks. '2021-01-31T12:00:00'.`,
    );
  }

  if (medKlokkeslett) {
    // 31.01.2021 - 12:00:00
    return format(dato, "dd.MM.yyyy - HH:mm:ss", {
      locale: nb,
    });
  }

  // 31.01.2021
  return format(dato, "dd.MM.yyyy", {
    locale: nb,
  });
}

/**
 * Formaterer en dato til et backend-vennlig format (ISO-format).
 *
 * @param inputDato - En `Date`-instans eller en streng i norsk datoformat (`dd.MM.yyyy`).
 * @param medKlokkeslett - Om klokkeslett skal inkluderes i resultatet (standard er false).
 * @returns En streng på formatet `yyyy-MM-dd` eller `yyyy-MM-dd'T'HH:mm:ss`.
 *
 * @throws Kaster en feil hvis `inputDato` er en streng som ikke følger formatet `dd.MM.yyyy`.
 */
export function formaterTilBackendDato(inputDato: Date | string, medKlokkeslett?: boolean) {
  const dato = inputDato instanceof Date ? inputDato : parse(inputDato, "dd.MM.yyyy", new Date());

  if (isNaN(dato.getTime())) {
    throw new Error("inputDato må være en Date eller en streng i formatet 'dd.MM.yyyy'");
  }

  if (medKlokkeslett) {
    // 2021-01-31T12:00:00
    return format(dato, "yyyy-MM-dd'T'HH:mm:ss", { locale: nb });
  }

  // 2021-01-31
  return format(dato, "yyyy-MM-dd", { locale: nb });
}

export function minGyldigFraOgMedDato() {
  // kunne vært en const, men det er digg å kunne endre logikk her ved behov uten å endre på funksjonskall
  return new Date(2013, 0, 1);
}

export function maxGyldigTilOgMedDato() {
  return new Date(new Date().getFullYear() + 10, 11, 31);
}

export function erNorskHelligdag(dato: Date) {
  const måned = dato.getMonth() + 1;
  const dag = dato.getDate();
  if (
    (måned === 1 && dag === 1) ||
    (måned === 5 && (dag === 1 || dag === 17)) ||
    (måned === 12 && (dag === 25 || dag === 26))
  ) {
    return true;
  }

  const dagerFraPåskedag = differenceInCalendarDays(dato, førstePåskedag(dato.getFullYear()));
  return [-3, -2, 0, 1, 39, 49, 50].includes(dagerFraPåskedag);
}

function førstePåskedag(år: number) {
  const gyllentall = år % 19;
  const århundre = Math.floor(år / 100);
  const årIRestenAvÅrhundret = år % 100;
  const månekorreksjon = Math.floor((århundre - Math.floor((århundre + 8) / 25) + 1) / 3);
  const fullmåne =
    (19 * gyllentall + århundre - Math.floor(århundre / 4) - månekorreksjon + 15) % 30;
  const ukedagsjustering =
    (32 +
      2 * (århundre % 4) +
      2 * Math.floor(årIRestenAvÅrhundret / 4) -
      fullmåne -
      (årIRestenAvÅrhundret % 4)) %
    7;
  const korreksjon = Math.floor((gyllentall + 11 * fullmåne + 22 * ukedagsjustering) / 451);
  const påskedag = fullmåne + ukedagsjustering - 7 * korreksjon + 114;

  return new Date(år, Math.floor(påskedag / 31) - 1, (påskedag % 31) + 1);
}
