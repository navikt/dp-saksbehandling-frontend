import { components } from "../../openapi/saksbehandling-typer";

type UtlostAvType = components["schemas"]["UtlostAvType"];

export function hentBehandlingUrl({
  behandlingId,
  behandlingType,
  tilstand,
}: Pick<components["schemas"]["Oppgave"], "behandlingId" | "behandlingType" | "tilstand">) {
  const dagpengerFane = tilstand === "UNDER_KONTROLL" ? "vedtak" : "vilkar";

  return {
    KLAGE: `/behandling/${behandlingId}/klage`,
    RETT_TIL_DAGPENGER: `/behandling/${behandlingId}/dagpenger-rett/${dagpengerFane}`,
    INNSENDING: `/behandling/${behandlingId}/innsending`,
    TILBAKEKREVING: `/behandling/${behandlingId}/tilbakekreving`,
    OPPFØLGING: `/behandling/${behandlingId}/oppfolging`,
  }[behandlingType];
}

export function filtrerOppgaverTilBehandling<
  T extends { tilstand: components["schemas"]["OppgaveOversikt"]["tilstand"] },
>(oppgaver: readonly T[]): T[] {
  return oppgaver.filter((oppgave) =>
    [
      "KLAR_TIL_BEHANDLING",
      "UNDER_BEHANDLING",
      "KLAR_TIL_KONTROLL",
      "UNDER_KONTROLL",
      "PAA_VENT",
    ].includes(oppgave.tilstand),
  );
}

/**
 * Filtrerer bort oppgaver som er utløst av meldekort, med mindre `skjulMeldekortOppgaver` er false.
 */
export function filtrerMeldekortOppgaver<T extends { utlostAv: UtlostAvType }>(
  oppgaver: readonly T[],
  skjulMeldekortOppgaver: boolean,
): T[] {
  return oppgaver.filter((oppgave) => !skjulMeldekortOppgaver || oppgave.utlostAv !== "MELDEKORT");
}

export function filtrerOppgaver<T extends { utlostAv: UtlostAvType; tilstand: string }>(
  oppgaver: readonly T[],
  skjulMeldekortOppgaver: boolean,
  skjulAvbrutteOppgaver: boolean,
): T[] {
  return oppgaver.filter(
    (oppgave) =>
      (!skjulMeldekortOppgaver || oppgave.utlostAv !== "MELDEKORT") &&
      (!skjulAvbrutteOppgaver || oppgave.tilstand !== "AVBRUTT"),
  );
}
