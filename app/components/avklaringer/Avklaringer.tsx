import { BodyShort, ExpansionCard, Heading } from "@navikt/ds-react";

import { Avklaring } from "~/components/avklaringer/Avklaring";
import { useOppgave } from "~/hooks/useOppgave";

import { components } from "../../../openapi/behandling-typer";

interface IProps {
  avklaringer: components["schemas"]["Avklaring"][];
}

export function Avklaringer({ avklaringer }: IProps) {
  const { oppgave } = useOppgave();
  const erTilBehandling =
    oppgave.tilstand === "KLAR_TIL_BEHANDLING" || oppgave.tilstand === "UNDER_BEHANDLING";
  const avklaringerSomGjelder = avklaringer.filter(
    (avklaring) =>
      avklaring.status === "Åpen" || (avklaring.status === "Avklart" && !avklaring.maskinelt),
  );

  const maskinelleAvklaringer = avklaringer
    .filter((avklaring) => avklaring.maskinelt)
    .sort((a, b) => new Date(b.sistEndret).getTime() - new Date(a.sistEndret).getTime());

  return (
    <div className={"flex flex-col gap-4"}>
      <div>
        <Heading level="3" size={"small"}>
          Avklaringer
        </Heading>

        {avklaringerSomGjelder.length === 0 && <BodyShort>Det er ingen avklaringer</BodyShort>}
        <div className={"mt-2 flex flex-col gap-2"}>
          {avklaringerSomGjelder.map((avklaring) => (
            <Avklaring avklaring={avklaring} key={avklaring.id} />
          ))}
        </div>
      </div>
      {maskinelleAvklaringer.length > 0 && (
        <ExpansionCard
          key={oppgave.oppgaveId}
          size={"small"}
          aria-label="Maskinelle avklaringer"
          defaultOpen={erTilBehandling}
        >
          <ExpansionCard.Header>
            <Heading level="3" size="small">
              Maskinelle avklaringer
            </Heading>
          </ExpansionCard.Header>
          <ExpansionCard.Content>
            <div className={"flex flex-col gap-2"}>
              {maskinelleAvklaringer.map((avklaring) => (
                <Avklaring avklaring={avklaring} key={avklaring.id} lukket />
              ))}
            </div>
          </ExpansionCard.Content>
        </ExpansionCard>
      )}
    </div>
  );
}
