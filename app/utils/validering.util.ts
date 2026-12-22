import { isWeekend, parse } from "date-fns";
import { z } from "zod";

import { components } from "@/openapi/behandling-typer";
import { components as saksbehandlingComponents } from "@/openapi/saksbehandling-typer";
import { PRØVINGSDATO_OPPLYSNINGSTYPE_ID } from "~/utils/behandling.utils";
import { erNorskHelligdag } from "~/utils/dato.utils";
import { logger } from "~/utils/logger.utils";

export const UGYLDIG_PRØVINGSDATO = "Prøvingsdato kan ikke være i helgen eller på en helligdag.";

export type NyBehandlingType =
  | "RETT_TIL_DAGPENGER_MANUELL"
  | "RETT_TIL_DAGPENGER_REVURDERING"
  | "RETT_TIL_DAGPENGER_REVURDERING_ETTER_KLAGE"
  | "KLAGE"
  | "OPPFOLGING"
  | "INGEN";

export function boolToStringbool(val: boolean | undefined) {
  return val === undefined ? undefined : val ? "true" : "false";
}

export function hentValideringForOpplysningPeriodeSkjema(
  datatype: components["schemas"]["DataType"],
) {
  return hentOpplysningPeriodeFelter(datatype)
    .extend({
      _action: z.literal("lagre-opplysning"),
      opplysningTypeId: z.string("Det mangler opplysningTypeId i skjema").min(1),
    })
    .refine(erGyldigOpplysningsperiode, {
      message: "Til og med må være samme dag som eller etter fra og med",
      path: ["gyldigTilOgMed"],
    })
    .refine(
      ({ opplysningTypeId, verdi }) => {
        if (opplysningTypeId !== PRØVINGSDATO_OPPLYSNINGSTYPE_ID) {
          return true;
        }

        const dato = parse(verdi, "dd.MM.yyyy", new Date());
        return !isWeekend(dato) && !erNorskHelligdag(dato);
      },
      {
        message: UGYLDIG_PRØVINGSDATO,
        path: ["verdi"],
      },
    );
}

export function hentValideringForEndreOpplysningPeriodeSkjema(
  datatype: components["schemas"]["DataType"],
) {
  return hentOpplysningPeriodeFelter(datatype)
    .extend({
      _action: z.literal("endre-opplysning"),
      opplysningId: z.string("Det mangler opplysningId i skjema").min(1),
    })
    .refine(erGyldigOpplysningsperiode, {
      message: "Til og med må være samme dag som eller etter fra og med",
      path: ["gyldigTilOgMed"],
    });
}

function hentOpplysningPeriodeFelter(datatype: components["schemas"]["DataType"]) {
  return z.object({
    verdi: hentValideringForOpplysningVerdi(datatype),
    datatype: z.string("Det mangler datatype i skjema"),
    behandlingId: z.string("Det mangler behandlingId i skjema"),
    begrunnelse: z.string("Du må skrive en begrunnelse").min(1, "Du må skrive en begrunnelse"),
    gyldigFraOgMed: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato(),
    ),
    gyldigTilOgMed: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato().optional(),
    ),
  });
}

function erGyldigOpplysningsperiode({
  gyldigFraOgMed,
  gyldigTilOgMed,
}: {
  gyldigFraOgMed: string;
  gyldigTilOgMed?: string;
}) {
  return (
    !gyldigTilOgMed ||
    gyldigFraOgMed.split(".").reverse().join("-") <= gyldigTilOgMed.split(".").reverse().join("-")
  );
}

export function hentValideringForNyOpplysningPeriodeSkjema(
  datatype: components["schemas"]["DataType"],
) {
  return hentValideringForOpplysningPeriodeSkjema(datatype);
}

export function hentValideringForSlettPeriode() {
  return z.object({
    _action: z.literal("slett-periode"),
    periodeId: z.string().min(1, "Det mangler periodeId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
  });
}

export function hentValideringForOpplysningVerdi(datatype: components["schemas"]["DataType"]) {
  switch (datatype) {
    case "heltall":
      return z
        .string()
        .min(1, { message: "Du må skrive et tall" })
        .regex(/^\d+$/, "Det må være et gyldig heltall")
        .refine(
          (val) => {
            const num = parseInt(val, 10);
            return num >= 0;
          },
          { message: "Du må skrive inn et tall" },
        );

    case "desimaltall":
      return z
        .string()
        .min(1, { message: "Du må skrive et tall" })
        .regex(new RegExp("^\\d*(,)?\\d*$"), "Det må være et gyldig tall") // Regex for å matche tall med komma seperator
        .refine(
          (val) => {
            // Bytt komma med punktum for parsing
            const normalizedVal = val.replace(",", ".");
            const num = parseFloat(normalizedVal);
            return !isNaN(num) && num >= 0;
          },
          { message: "Du må skrive inn et gyldig tall" },
        );

    case "boolsk":
      return z.enum(["Ja", "Nei"], {
        message: "Du må velge et svar",
      });

    case "dato":
      return hentValideringForNorskDato();

    default:
      return z.string();
  }
}

export function hentValideringForKlageOpplysningSkjema(
  opplysning: saksbehandlingComponents["schemas"]["KlageOpplysning"],
) {
  return z.object({
    verdi: hentValideringForKlageOpplysningVerdi(opplysning),
    opplysningId: z.string().min(1, "Det mangler opplysningId i skjema"),
    datatype: z.string().min(1, "Det mangler datatype i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
  });
}

function hentValideringForKlageOpplysningVerdi(
  opplysning: saksbehandlingComponents["schemas"]["KlageOpplysning"],
) {
  switch (opplysning.type) {
    case "TEKST":
      return z.string().min(1);

    case "BOOLSK":
      return z.enum(["Ja", "Nei"], {
        message: "Du må velge et svar",
      });

    case "DATO":
      return hentValideringForNorskDato();

    case "LISTEVALG":
      return z.enum(opplysning.valgmuligheter, {
        message: "Du må velge et svar",
      });

    case "FLER_LISTEVALG":
      return z.preprocess(
        (input) => {
          if (typeof input === "string") {
            try {
              const parsed = JSON.parse(input);
              if (Array.isArray(parsed)) {
                return parsed;
              }
            } catch (error: unknown) {
              logger.error(error);
              return undefined;
            }
          }
          return undefined;
        },
        z.array(
          z.string().refine((val) => opplysning.valgmuligheter.includes(val), {
            message: "Ugyldig valg",
          }),
        ),
      );

    case "UUID":
      return z.uuid({ message: "Du må skrive inn en gyldig behandling-id (UUID)" });

    default:
      return z.string();
  }
}

export function hentValideringForPersonIdent() {
  const uuidSchema = z.uuid();

  return z.object({
    personIdent: z
      .string()
      .trim()
      .refine((value) => /^\d{11}$/.test(value) || uuidSchema.safeParse(value).success, {
        message: "Søk må være et fødselsnummer (11 siffer) eller en gyldig behandling-id",
      }),
  });
}

export function hentValideringSettOppgavePåVent() {
  const gyldigeAarsaker: saksbehandlingComponents["schemas"]["UtsettOppgaveAarsak"][] = [
    "AVVENT_SVAR",
    "AVVENT_DOKUMENTASJON",
    "AVVENT_MELDEKORT",
    "AVVENT_PERMITTERINGSÅRSAK",
    "AVVENT_RAPPORTERINGSFRIST",
    "AVVENT_SVAR_PÅ_FORESPØRSEL",
    "SØKT_FOR_TIDLIG",
    "MANGLENDE_FUNKSJONALITET",
    "ANNET",
  ];
  return z.object({
    _action: z.literal("sett-oppgave-på-vent"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    aktivtOppgaveSok: z.string().optional(),
    beholdOppgave: z.preprocess(
      (val) => val === true || val === "true" || val === "on",
      z.boolean(),
    ),
    utsettTilDato: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato(),
    ),
    paaVentAarsak: z.enum(gyldigeAarsaker, { message: "Du må velge en årsak" }),
  });
}

export function hentValideringAvbrytOppgave() {
  const gyldigeAarsaker: saksbehandlingComponents["schemas"]["AvbrytOppgaveAarsak"][] = [
    "BEHANDLES_I_ARENA",
    "FLERE_SØKNADER",
    "TRUKKET_SØKNAD",
    "INGEN_BEHANDLING",
    "ANNET",
  ];
  return z.object({
    _action: z.literal("avbryt-oppgave"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    årsak: z.enum(gyldigeAarsaker, { message: "Du må velge en årsak" }),
  });
}

export function hentValideringForNyKlageSkjema() {
  return z.object({
    _action: z.literal("opprett-klage"),
    opprettetDato: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato(),
    ),
    journalpostId: z.string().min(1, { message: "Du må skrive inn journalpost-ID" }),
    sakId: z.uuid({ message: "Du må skrive inn gyldig sak-ID" }),
    personIdent: z.string().min(1, { message: "Du må skrive inn fødselsnummer" }),
  });
}
export type GyldigOppfølgingÅrsak =
  | "Avventer ny informasjon"
  | "Oppfølging av meldekort"
  | "Oppfølging av vedtak"
  | "Kopi av vedtak til fullmektig"
  | "Vurdere feilutbetaling"
  | "Ompostering"
  | "Midlertidig oppholdstillatelse"
  | "Manglende funksjonalitet"
  | "Annen årsak";

export const gyldigeNyOppfølgingÅrsaker: GyldigOppfølgingÅrsak[] = [
  "Avventer ny informasjon",
  "Oppfølging av meldekort",
  "Oppfølging av vedtak",
  "Kopi av vedtak til fullmektig",
  "Vurdere feilutbetaling",
  "Ompostering",
  "Midlertidig oppholdstillatelse",
  "Manglende funksjonalitet",
  "Annen årsak",
];

export function hentValideringForNyOppfolgingSkjema() {
  return z
    .object({
      _action: z.literal("opprett-oppfolging"),
      personIdent: z.string().min(1, { message: "Du må skrive inn fødselsnummer" }),
      personUuid: z.uuid({ message: "Det mangler personUuid i skjema" }),
    })
    .extend(nyOppfolgingSchemaFelter().shape);
}

export function nyOppfolgingSchemaFelter() {
  return z.object({
    tittel: z.string({ message: "Du må skrive en tittel" }).min(1, "Du må skrive en tittel"),
    årsak: z.enum(gyldigeNyOppfølgingÅrsaker, { message: "Du må velge en årsak" }),
    beskrivelse: z.string().optional(),
    frist: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato().optional(),
    ),
    tildelSammeSaksbehandler: z
      .preprocess((val) => val === true || val === "true" || val === "on", z.boolean())
      .optional(),
  });
}

export function hentValideringForRedigerOppfolgingSkjema() {
  return z.object({
    _action: z.literal("rediger-oppfolging"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    tittel: z.string({ message: "Du må skrive en tittel" }).min(1, "Du må skrive en tittel"),
    beskrivelse: z.string().optional(),
    frist: z.preprocess(
      // Datepicker setter undefined til "undefined" så vi må caste tilbake
      (val) => (val === "" || val === "undefined" ? undefined : val),
      hentValideringForNorskDato().optional(),
    ),
  });
}

export function hentValideringForMeldingOmVedtakKildeSkjema() {
  return z.object({
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    meldingOmVedtakKilde: z.enum(["DP_SAK", "GOSYS", "INGEN"], {
      message: "Du må velge et alternativ",
    }),
  });
}

export function hentValideringForMeldingOmVedtakBrevVariantSkjema() {
  const lovligeBrevVarianter: saksbehandlingComponents["schemas"]["MeldingOmVedtakBrevVariant"][] =
    ["GENERERT", "EGENDEFINERT"];

  return z.object({
    _action: z.literal("lagre-brev-variant"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    brevVariant: z.enum(lovligeBrevVarianter, {
      message: "Du må velge et alternativ",
    }),
  });
}

export function hentValideringForGodkjentBrevSkjema() {
  return z.object({
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    godkjentBrev: z.string().optional(),
  });
}

export function hentValideringForAvklaringSkjema() {
  return z.object({
    _action: z.literal("kvitter-avklaring"),
    avklaringId: z.string().min(1, "Det mangler avklaringId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    begrunnelse: z
      .string("Du må skrive en begrunnelse")
      .min(1, { message: "Du må skrive en begrunnelse" }),
  });
}

export function hentValideringForNorskDato() {
  return z
    .string("Du må velge en dato")
    .regex(/^\d{2}\.\d{2}\.\d{4}$/, "Dato må være i format DD.MM.YYYY")
    .refine(
      (dateString) => {
        const [day, month, year] = dateString.split(".").map(Number);
        const date = new Date(year, month - 1, day);

        // Sjekk at dato er gyldig og matcher input.
        return (
          date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
        );
      },
      {
        message: "Ugyldig dato",
      },
    );
}

export function hentValideringAvbrytKlage() {
  const gyldigeAarsaker: saksbehandlingComponents["schemas"]["AvbrytKlageAarsak"][] = [
    "FLERE_KLAGER",
    "TRUKKET_KLAGE",
    "ANNET",
  ];
  return z.object({
    _action: z.literal("avbryt-klage"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    årsak: z.enum(gyldigeAarsaker, { message: "Du må velge en årsak" }),
    notat: z.string(),
  });
}

export function hentValideringForFerdigstillKlage() {
  return z.object({
    _action: z.literal("ferdigstill-klage"),
    ident: z.string().min(1, "Det mangler ident i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    aktivtOppgaveSok: z.string(),
  });
}

export function hentValideringForFerdigstillBehandlingKlage() {
  return z.object({
    _action: z.literal("ferdigstill-behandling-klage"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
  });
}

export function hentValideringForFerdigstillOppgave(
  action: "ferdigstill-innsending" | "ferdigstill-oppfolging",
) {
  const ferdigstillInnsendingFelter = {
    _action: z.literal(action),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    sakId: z.string().optional(),
    vurdering: z.string().min(1, "Du må skrive en vurdering"),
    aktivtOppgaveSok: z.string(),
  };

  const ferdigstillInnsendingInputFelter = z.object({
    ...ferdigstillInnsendingFelter,
    behandlingsvariant: z.string(),
    tittel: z.string().optional(),
    årsak: z.string().optional(),
    beskrivelse: z.string().optional(),
    frist: z.any().optional(),
    tildelSammeSaksbehandler: z.any().optional(),
  });

  return ferdigstillInnsendingInputFelter.pipe(
    z.discriminatedUnion(
      "behandlingsvariant",
      [
        z.object({
          ...ferdigstillInnsendingFelter,
          behandlingsvariant: z.literal("INGEN"),
        }),
        z.object({
          ...ferdigstillInnsendingFelter,
          behandlingsvariant: z.literal("RETT_TIL_DAGPENGER_MANUELL"),
        }),
        z.object({
          ...ferdigstillInnsendingFelter,
          behandlingsvariant: z.literal("RETT_TIL_DAGPENGER_REVURDERING"),
        }),
        z.object({
          ...ferdigstillInnsendingFelter,
          behandlingsvariant: z.literal("RETT_TIL_DAGPENGER_REVURDERING_ETTER_KLAGE"),
        }),
        z.object({
          ...ferdigstillInnsendingFelter,
          behandlingsvariant: z.literal("KLAGE"),
        }),
        z
          .object({
            ...ferdigstillInnsendingFelter,
            behandlingsvariant: z.literal("OPPFOLGING"),
          })
          .extend(nyOppfolgingSchemaFelter().shape),
      ],
      { error: "Du må velge en behandlingstype" },
    ),
  );
}

export function hentValideringForRekjørBehandling() {
  return z.object({
    _action: z.literal("rekjor-behandling"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    ident: z.string().min(1, "Det mangler person ident i skjema"),
    opplysningerSomSkalOppfriskes: z.array(z.string()).optional(),
  });
}

export function hentValideringForSendTilKontroll() {
  const gyldigeÅrsaker: saksbehandlingComponents["schemas"]["KvalitetskontrollAarsak"][] = [
    "OPPLÆRING",
    "INNGRIPENDE_FOR_BRUKER",
    "KOMPLISERT_VURDERING",
    "SKJØNNSMESSIG_VURDERING",
    "TOTRINNSKONTROLL",
    "ANNET",
  ];

  return z.object({
    _action: z.literal("send-til-kontroll"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    årsak: z.enum(gyldigeÅrsaker, {
      message: "Du må velge en årsak for å sende oppgaven til kontroll.",
    }),
  });
}

export function hentValideringForFattVedtak() {
  return z.object({
    _action: z.literal("fatt-vedtak"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
  });
}

export function hentValideringForTildelOppgave() {
  return z.object({
    _action: z.literal("tildel-oppgave"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
  });
}

export function hentValideringForBeslutterNotat() {
  return z.object({
    _action: z.literal("lagre-notat"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    notat: z.string(),
  });
}

export function hentValideringForReturnerTilSaksbehandler() {
  const gyldigeÅrsaker: saksbehandlingComponents["schemas"]["ReturnerTilSaksbehandlingAarsak"][] = [
    "PRØVINGSDATO",
    "FASTSATT_VANLIG_ARBEIDSTID",
    "SANKSJONSVURDERING",
    "IKKE_REGISTRERT_SOM_ARBEIDSSØKER",
    "IKKE_OPPRETTHOLDT_MELDEPLIKT",
    "LOVVALGSVURDERING",
    "VURDERING_AV_REGISTRERTE_MELDEKORT",
    "FEIL_BRUK_AV_FAGSYSTEM",
    "MANGLENDE_BEGRUNNET_AVKLARING",
    "MANGEL_ELLER_UKORREKT_TEKST",
    "FEIL_UTFALL",
    "AVVIK_I_HJEMMEL_RIKTIG_UTFALL",
    "ANNET",
  ];

  return z.object({
    _action: z.literal("returner-oppgave-til-saksbehandler"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    notat: z
      .string("Du må skrive et notat for å returnere oppgaven til saksbehandler.")
      .min(1, "Du må skrive et notat for å returnere oppgaven til saksbehandler."),
    årsak: z.enum(gyldigeÅrsaker, {
      message: "Du må velge en årsak for å returnere oppgaven til saksbehandler.",
    }),
  });
}

export function hentValideringForUtvidetBeskrivelse() {
  return z.object({
    _action: z.literal("lagre-utvidet-beskrivelse"),
    oppgaveId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    brevBlokkId: z.string().min(1, "Det mangler brevBlokkId i skjema"),
    utvidetBeskrivelse: z.string(),
  });
}

export function hentValideringForOpprettRevurderingEtterKlage() {
  return z.object({
    klageId: z.uuid({ message: "Du må skrive inn gyldig klage-ID" }),
  });
}

export function hentValideringForOpprettBehandlingApi() {
  const personIdent = z.string().min(1, "Det mangler personIdent i skjema");
  return z.discriminatedUnion("behandlingstype", [
    z.object({ personIdent, behandlingstype: z.enum(["Manuell", "Revurdering"]) }),
    hentValideringForOpprettRevurderingEtterKlage().extend({
      personIdent,
      behandlingstype: z.literal("OmgjøringEtterKlage"),
    }),
  ]);
}

function hentBarneperiodeFelter() {
  return z
    .object({
      _action: z.enum(["opprett-barneliste-periode", "endre-barneliste-periode"]),
      behandlingId: z.string().min(1, { message: "Det mangler behandlingId i skjema" }),
      soknadBarnId: z.preprocess(
        (verdi) => (verdi === "" || verdi === "undefined" ? undefined : verdi),
        z.string().optional(),
      ),
      gyldigFraOgMed: z.iso.date({ message: "Du må velge en gyldig fra og med dato" }),
      gyldigTilOgMed: z.preprocess(
        (verdi) => (verdi === "" || verdi === "undefined" ? undefined : verdi),
        z.iso.date({ message: "Du må velge en gyldig til og med dato" }).optional(),
      ),
      begrunnelse: z.string().min(1, { message: "Du må skrive en begrunnelse" }),
      barn: z
        .array(
          z.object({
            kilde: z
              .enum(["Register", "Søknad", "Saksbehandler"], { message: "Du må velge en kilde" })
              .optional(),
            fornavnOgMellomnavn: z.string().min(1, { message: "Du må skrive fornavn" }),
            etternavn: z.string().min(1, { message: "Du må skrive etternavn" }),
            fødselsdato: z.string().min(1, { message: "Du må skrive fødselsdato" }),
            ident: z.string().optional(),
            oppholdsland: z.string().min(1, { message: "Du må velge et land" }),
            forsørgeransvar: z.stringbool({ message: "Du må velge et svar" }),
            kvalifiserer: z.stringbool({ message: "Du må velge et svar" }),
            begrunnelse: z.string().optional(),
          }),
        )
        .default([]),
    })
    .refine(
      ({ gyldigFraOgMed, gyldigTilOgMed }) => !gyldigTilOgMed || gyldigTilOgMed >= gyldigFraOgMed,
      {
        message: "Til og med må være samme dag som eller etter fra og med",
        path: ["gyldigTilOgMed"],
      },
    );
}

export function hentValideringForNyBarneperiode() {
  return hentBarneperiodeFelter().safeExtend({
    _action: z.literal("opprett-barneliste-periode"),
  });
}

export function hentValideringForEndreBarneperiode() {
  return hentBarneperiodeFelter().safeExtend({
    _action: z.literal("endre-barneliste-periode"),
    opplysningId: z.string().min(1, "Det mangler opplysningId i skjema"),
  });
}

export function hentValideringForBarneperiode() {
  return z.discriminatedUnion("_action", [
    hentValideringForNyBarneperiode(),
    hentValideringForEndreBarneperiode(),
  ]);
}

export function hentValideringForFlyttBehandlingTilNySak() {
  return z.object({
    _action: z.literal("flytt-behandling-til-ny-sak"),
    behandlingId: z.string().min(1, "Det mangler oppgaveId i skjema"),
    personIdent: z.string().min(1, "Det mangler personIdent i skjema"),
    personUuid: z.string().min(1, "Det mangler personUuid i skjema"),
  });
}

export function hentValideringForFlyttKlageTilAnnenSak() {
  return z.object({
    _action: z.literal("flytt-klage-til-annen-sak"),
    sakId: z.string().min(1, "Det mangler sakId i skjema"),
    behandlingId: z.string().min(1, "Det mangler behandlingId i skjema"),
    personUuid: z.string().min(1, "Det mangler personId i skjema"),
  });
}
