import {
  ArrowsSquarepathIcon,
  CalendarIcon,
  ChatExclamationmarkIcon,
  ClipboardCheckmarkIcon,
  FileTextIcon,
  InboxDownIcon,
  InformationSquareIcon,
  PersonPencilIcon,
  ReceiptIcon,
} from "@navikt/aksel-icons";
import { AkselColor } from "@navikt/ds-react/types/theme";

import {
  components,
  components as saksbehandlingComponents,
} from "../../openapi/saksbehandling-typer";
import { NyBehandlingType } from "./validering.util";

export function hentTekstForReturnerTilSaksbehandlerÅrsak(
  årsak: saksbehandlingComponents["schemas"]["ReturnerTilSaksbehandlingAarsak"],
): string {
  switch (årsak) {
    case "PRØVINGSDATO":
      return "Prøvingsdato";
    case "FASTSATT_VANLIG_ARBEIDSTID":
      return "Fastsatt vanlig arbeidstid";
    case "SANKSJONSVURDERING":
      return "Sanksjonsvurdering";
    case "IKKE_REGISTRERT_SOM_ARBEIDSSØKER":
      return "Ikke registrert som arbeidssøker";
    case "IKKE_OPPRETTHOLDT_MELDEPLIKT":
      return "Ikke opprettholdt meldeplikt";
    case "LOVVALGSVURDERING":
      return "Lovvalgsvurdering";
    case "VURDERING_AV_REGISTRERTE_MELDEKORT":
      return "Vurdering av registrerte meldekort";
    case "FEIL_BRUK_AV_FAGSYSTEM":
      return "Feil bruk av fagsystem";
    case "MANGLENDE_BEGRUNNET_AVKLARING":
      return "Manglende begrunnelse av avklaringer";
    case "MANGEL_ELLER_UKORREKT_TEKST":
      return "Mangler i tekst / ukorrekt tekst";
    case "FEIL_UTFALL":
      return "Feil utfall";
    case "AVVIK_I_HJEMMEL_RIKTIG_UTFALL":
      return "Avvik i hjemmel, men riktig utfall";
    case "ANNET":
      return "Annet";
    default:
      return årsak;
  }
}

export function hentTekstForSendTilKontrollÅrsak(
  årsak: saksbehandlingComponents["schemas"]["KvalitetskontrollAarsak"],
): string {
  switch (årsak) {
    case "OPPLÆRING":
      return "Opplæring";
    case "INNGRIPENDE_FOR_BRUKER":
      return "Inngripende for bruker";
    case "KOMPLISERT_VURDERING":
      return "Komplisert vurdering";
    case "SKJØNNSMESSIG_VURDERING":
      return "Skjønnsmessig vurdering";
    case "ANNET":
      return "Annet";

    default:
      return årsak;
  }
}

export function hentTekstForAvbrytÅrsak(
  avbrytÅrsak: saksbehandlingComponents["schemas"]["AvbrytOppgaveAarsak"],
): string {
  switch (avbrytÅrsak) {
    case "BEHANDLES_I_ARENA":
      return "Behandles i Arena";
    case "FLERE_SØKNADER":
      return "Flere søknader";
    case "TRUKKET_SØKNAD":
      return "Trukket søknad";
    case "ANNET":
      return "Annet";
    case "INGEN_BEHANDLING":
      return "Ingen behandling";
    default:
      return avbrytÅrsak;
  }
}

export function hentTekstForAvbrytKlageÅrsak(
  avbrytÅrsak: saksbehandlingComponents["schemas"]["AvbrytKlageAarsak"],
): string {
  switch (avbrytÅrsak) {
    case "FLERE_KLAGER":
      return "Flere klager";
    case "TRUKKET_KLAGE":
      return "Trukket klage";
    case "ANNET":
      return "Annet";
    default:
      return avbrytÅrsak;
  }
}

export function hentUtløstAvTekstForVisning(
  utløstAv: components["schemas"]["UtlostAvType"],
  medIkon?: boolean,
) {
  switch (utløstAv) {
    case "KLAGE":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ChatExclamationmarkIcon aria-hidden fontSize="1.5rem" /> Klage
        </span>
      ) : (
        "Klage"
      );
    case "INNSENDING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <InboxDownIcon aria-hidden fontSize="1.5rem" /> Innsending
        </span>
      ) : (
        "Innsending"
      );
    case "MELDEKORT":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <CalendarIcon aria-hidden fontSize="1.5rem" /> Meldekort
        </span>
      ) : (
        "Meldekort"
      );
    case "SØKNAD":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <FileTextIcon aria-hidden fontSize="1.5rem" /> Søknad
        </span>
      ) : (
        "Søknad"
      );

    case "MANUELL":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <PersonPencilIcon aria-hidden fontSize="1.5rem" /> Manuell
        </span>
      ) : (
        "Manuell"
      );

    case "REVURDERING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ArrowsSquarepathIcon aria-hidden fontSize="1.5rem" /> Revurdering
        </span>
      ) : (
        "Revurdering"
      );

    case "REVURDERING_ETTER_KLAGE":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ArrowsSquarepathIcon aria-hidden fontSize="1.5rem" /> Revurdering etter klage
        </span>
      ) : (
        "Revurdering etter klage"
      );

    case "REVURDERING_ETTER_VEDTAK_FRA_KLAGEINSTANS":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ArrowsSquarepathIcon aria-hidden fontSize="1.5rem" /> Revurdering etter klageinstans
        </span>
      ) : (
        "Revurdering etter klageinstans"
      );

    case "TILBAKEKREVING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ReceiptIcon aria-hidden fontSize="1.5rem" /> Tilbakekreving
        </span>
      ) : (
        "Tilbakekreving"
      );

    case "OPPFØLGING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <ClipboardCheckmarkIcon aria-hidden fontSize="1.5rem" /> Oppfølging
        </span>
      ) : (
        "Oppfølging"
      );

    // TODO? burde dette bare være defaultoppførsel?
    case "ARBEIDSSØKERPERIODE":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <InformationSquareIcon aria-hidden fontSize="1.5rem" /> Andre hendelser
        </span>
      ) : (
        "Arbeidssøkerperiode"
      );

    case "FERIETILLEGG":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <InformationSquareIcon aria-hidden fontSize="1.5rem" /> Andre hendelser
        </span>
      ) : (
        "Ferietillegg"
      );

    case "SAMORDNING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <InformationSquareIcon aria-hidden fontSize="1.5rem" /> Andre hendelser
        </span>
      ) : (
        "Samordning"
      );

    case "MIGRERING":
      return medIkon ? (
        <span className={"flex items-center gap-0.5"}>
          <InformationSquareIcon aria-hidden fontSize="1.5rem" /> Andre hendelser
        </span>
      ) : (
        "Migrering"
      );

    default:
      return utløstAv;
  }
}

export function hentOppgaveTilstandTekst(tilstand: components["schemas"]["OppgaveTilstand"]) {
  switch (tilstand) {
    case "PAA_VENT":
      return "På vent";
    case "UNDER_BEHANDLING":
      return "Under behandling";
    case "FERDIG_BEHANDLET":
      return "Ferdig behandlet";
    case "KLAR_TIL_BEHANDLING":
      return "Klar til behandling";
    case "KLAR_TIL_KONTROLL":
      return "Klar til kontroll";
    case "UNDER_KONTROLL":
      return "Under kontroll";
    case "AVBRUTT":
      return "Avbrutt";
    default:
      return tilstand;
  }
}

export function hentFargevariantForSøknadsresultat(visningsnavn: string): AkselColor {
  switch (visningsnavn) {
    case "Innvilgelse":
      return "success";
    case "Avslag":
      return "danger";
    case "Stans":
      return "warning";
    case "Gjenopptak":
      return "success";
    case "Endring":
      return "info";
    default:
      return "neutral";
  }
}

export function hentFargevariantForUdefinertEmneknagg(
  visningsnavn: string,
): AkselColor | undefined {
  switch (visningsnavn) {
    case "Eksport":
      return "warning";
    default:
      return undefined;
  }
}

export function hentTekstForLeggTilbakeÅrsak(
  leggTilbakeÅrsak: saksbehandlingComponents["schemas"]["LeggTilbakeAarsak"],
): string {
  switch (leggTilbakeÅrsak) {
    case "MANGLER_KOMPETANSE":
      return "Mangler kompetanse";
    case "FRAVÆR":
      return "Fravær";
    case "INHABILITET":
      return "Inhabil";
    case "KONTROLL_AV_KLAGE":
      return "Kontroll av klage";
    case "ANNET":
      return "Annet";
    default:
      return leggTilbakeÅrsak;
  }
}

export function hentTekstForFerdigstilling(
  nyBehandlingType: NyBehandlingType,
  variant: "ferdigstill-innsending" | "ferdigstill-oppfolging",
) {
  const behandlingTypeTekst = variant === "ferdigstill-innsending" ? "Innsending" : "Oppgave";
  switch (nyBehandlingType) {
    case "RETT_TIL_DAGPENGER_MANUELL":
      return `${behandlingTypeTekst} ferdigstilt, ny behandling opprettet ✅`;
    case "RETT_TIL_DAGPENGER_REVURDERING":
      return `${behandlingTypeTekst} ferdigstilt, ny behandling opprettet ✅`;
    case "RETT_TIL_DAGPENGER_REVURDERING_ETTER_KLAGE":
      return `${behandlingTypeTekst} ferdigstilt, ny revurdering etter klage opprettet ✅`;
    case "KLAGE":
      return `${behandlingTypeTekst} ferdigstilt, ny klage opprettet ✅`;
    case "OPPFOLGING":
      return `${behandlingTypeTekst} ferdigstilt, ny oppfølging opprettet ✅`;
    case "INGEN":
      return `${behandlingTypeTekst} ferdigstilt ✅`;
  }
}

export function hentTekstForKlageinstansUtfall(
  utfall: saksbehandlingComponents["schemas"]["KlageinstansUtfall"]["verdi"],
): string {
  switch (utfall) {
    case "TRUKKET":
      return "Trukket";
    case "RETUR":
      return "Retur";
    case "OPPHEVET":
      return "Opphevet";
    case "MEDHOLD":
      return "Medhold";
    case "DELVIS_MEDHOLD":
      return "Delvis medhold";
    case "STADFESTELSE":
      return "Stadfestelse";
    case "UGUNST":
      return "Ugunst";
    case "AVVIST":
      return "Avvist";
    case "HENLAGT":
      return "Henlagt";
    default:
      return utfall;
  }
}
