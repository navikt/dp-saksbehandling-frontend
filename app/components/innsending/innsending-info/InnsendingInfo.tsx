import { BodyShort, Button } from "@navikt/ds-react";
import { useState } from "react";

import { components } from "@/openapi/saksbehandling-typer";
import { FerdigstillOppgaveSkjema } from "~/components/ferdigstill-oppgave-skjema/FerdigstillOppgaveSkjema";
import { KopierUtviklerinformasjon } from "~/components/kopier-utviklerinformasjon/KopierUtviklerinformasjon";
import { OppgaveEmneknagger } from "~/components/oppgave-emneknagger/OppgaveEmneknagger";
import { OppgaveValgLeggTilbake } from "~/components/oppgave-valg/OppgaveValgLeggTilbake";
import { VerdiMedTittel } from "~/components/verdi-med-tittel/VerdiMedTittel";
import { useOppgave } from "~/hooks/useOppgave";
import { formaterTilNorskDato } from "~/utils/dato.utils";
import { hentOppgaveTilstandTekst } from "~/utils/tekst.utils";

interface IProps {
  innsending: components["schemas"]["Innsending"];
}

export function InnsendingInfo({ innsending }: IProps) {
  const { oppgave, readonly } = useOppgave();
  const [visSkjema, setVisSkjema] = useState(false);
  const [medBehandling, setMedBehandling] = useState<boolean | undefined>(undefined);

  return (
    <div className="card flex flex-col gap-4 p-4">
      <VerdiMedTittel
        visBorder={true}
        label="Innsendt"
        verdi={formaterTilNorskDato(oppgave.tidspunktOpprettet)}
      />

      <div className="flex flex-col gap-1 border-b border-(--ax-border-neutral-subtle) pb-2">
        <BodyShort size={"small"} weight={"semibold"}>
          Emne
        </BodyShort>

        <div>
          <OppgaveEmneknagger oppgave={oppgave} />
        </div>
      </div>

      <VerdiMedTittel
        visBorder={true}
        label="Status"
        verdi={hentOppgaveTilstandTekst(oppgave.tilstand)}
      />

      {oppgave.saksbehandler && (
        <VerdiMedTittel
          visBorder={true}
          label={"Saksbehandler"}
          verdi={`${oppgave.saksbehandler.fornavn} ${oppgave.saksbehandler.etternavn}`}
        />
      )}

      {oppgave.beslutter && (
        <VerdiMedTittel
          visBorder={true}
          label={"Beslutter"}
          verdi={`${oppgave.beslutter.fornavn} ${oppgave.beslutter.etternavn}`}
        />
      )}

      {innsending.vurdering && readonly && (
        <VerdiMedTittel visBorder={true} label={"Vurdering"} verdi={innsending.vurdering} />
      )}

      <KopierUtviklerinformasjon oppgave={oppgave} />

      {!readonly && (
        <div className="mt-2 flex flex-col gap-2">
          {!visSkjema && (
            <>
              <div>
                <Button
                  variant="primary"
                  size="small"
                  onClick={() => {
                    setMedBehandling(true);
                    setVisSkjema(true);
                  }}
                >
                  Opprett ny behandling
                </Button>
              </div>

              <div>
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => {
                    setMedBehandling(false);
                    setVisSkjema(true);
                  }}
                >
                  Ferdigstill uten behandling
                </Button>
              </div>

              <div>
                <OppgaveValgLeggTilbake oppgave={oppgave} buttonSize={"small"} />
              </div>
            </>
          )}

          {visSkjema && (
            <FerdigstillOppgaveSkjema
              medBehandling={medBehandling ?? false}
              setVisSkjema={(visSkjema) => {
                setVisSkjema(visSkjema);
                if (!visSkjema) {
                  setMedBehandling(undefined);
                }
              }}
              lovligeSaker={innsending.lovligeSaker}
              variant={"ferdigstill-innsending"}
            />
          )}
        </div>
      )}
    </div>
  );
}
