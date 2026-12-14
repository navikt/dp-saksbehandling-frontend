import { Detail, Skeleton, Tag } from "@navikt/ds-react";
import type { AkselColor } from "@navikt/ds-react/types/theme";
import { addDays, isValid, parseISO } from "date-fns";

import { logger } from "~/utils/logger.utils";
import { formaterPeriodeMedUke } from "~/utils/opplysning.utils";
import {
  hentFargevariantForUdefinertEmneknagg,
  hentUtløstAvTekstForVisning,
} from "~/utils/tekst.utils";

import type { components } from "../../../openapi/saksbehandling-typer";

type Oppgave = components["schemas"]["OppgaveOversikt"];
type Emneknagg = Oppgave["emneknagger"][number];

function formaterMeldeperiodeTag(visningsnavn: string) {
  const dato = /^Meldeperiode\((\d{4}-\d{2}-\d{2})\)$/.exec(visningsnavn)?.[1];
  const start = dato ? parseISO(dato) : undefined;

  if (!start || !isValid(start)) {
    logger.warn("Ugyldig meldeperiode, forventet Meldeperiode(yyyy-MM-dd).");
    return visningsnavn;
  }

  return formaterPeriodeMedUke(start, addDays(start, 13), false);
}

export function renderTags(
  tags: Oppgave["emneknagger"],
  getColor: (tag: Emneknagg) => AkselColor,
  isLoading = false,
) {
  return (
    <>
      {tags.map((tag) => (
        <Tag
          key={tag.visningsnavn}
          size="xsmall"
          variant={isLoading ? "moderate" : "outline"}
          data-color={getColor(tag)}
          className="whitespace-nowrap"
        >
          <Detail as={isLoading ? Skeleton : "span"}>{tag.visningsnavn}</Detail>
        </Tag>
      ))}
    </>
  );
}

export function tagsInCategory(oppgave: Oppgave, kategori: string) {
  return oppgave.emneknagger.filter((tag) => tag.kategori === kategori);
}

export function renderOppgaveUtlostAv(oppgave: Oppgave, isLoading = false) {
  return (
    <Detail as={isLoading ? Skeleton : "p"} className="flex items-center gap-2">
      {hentUtløstAvTekstForVisning(oppgave.utlostAv, true)}
      {renderTags(
        tagsInCategory(oppgave, "MELDEPERIODE").map((tag) => ({
          ...tag,
          visningsnavn: formaterMeldeperiodeTag(tag.visningsnavn),
        })),
        () => "neutral",
        isLoading,
      )}
      {renderTags(tagsInCategory(oppgave, "GJENOPPTAK"), () => "neutral", isLoading)}
    </Detail>
  );
}

export function renderOppgaveArsakTags(oppgave: Oppgave, isLoading = false) {
  const tags = (kategori: string) => tagsInCategory(oppgave, kategori);

  return (
    <>
      {renderTags(tags("AVSLAGSGRUNN"), () => "danger", isLoading)}
      {renderTags(tags("AVBRUTT_GRUNN"), () => "warning", isLoading)}
      {renderTags(tags("PAA_VENT"), () => "brand-magenta", isLoading)}
      {renderTags(tags("OPPFOLGING_ARSAK"), () => "meta-purple", isLoading)}
      {renderTags(tags("BEHANDLET_HENDELSE_TYPE"), () => "meta-lime", isLoading)}
      {renderTags(
        tags("UDEFINERT"),
        (tag) => hentFargevariantForUdefinertEmneknagg(tag.visningsnavn) ?? "neutral",
        isLoading,
      )}
      {renderTags(tags("ETTERSENDING"), () => "info", isLoading)}
    </>
  );
}
