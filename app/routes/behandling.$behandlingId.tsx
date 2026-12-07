import { Outlet, useLoaderData, useRouteError } from "react-router";

import { ErrorMessageComponent } from "~/components/error-boundary/RootErrorBoundaryView";
import { PersonBoks } from "~/components/person-boks/PersonBoks";
import { OppgaveProvider } from "~/context/oppgave-context";
import { useTypedRouteLoaderData } from "~/hooks/useTypedRouteLoaderData";
import { hentRapporteringPersonId } from "~/models/rapportering.server";
import {
  hentMeldingOmVedtakHtml,
  hentOppgaveForBehandlingId,
  hentPersonOppgaver,
} from "~/models/saksbehandling.server";
import { filtrerOppgaverTilBehandling } from "~/utils/oppgave.utils";

import type { Route } from "./+types/behandling.$behandlingId";

export { shouldRevalidateBehandling as shouldRevalidate } from "~/utils/should-revalidate-behandling";

export async function loader({ params, request }: Route.LoaderArgs) {
  const oppgave = await hentOppgaveForBehandlingId(request, params.behandlingId);

  const rapporteringPersonIdPromise = hentRapporteringPersonId(request, oppgave.person.ident);
  const personOppgaver = await hentPersonOppgaver(request, oppgave.person.ident);
  const antallOppgaver = filtrerOppgaverTilBehandling(personOppgaver).length;
  const meldingOmVedtakPromise =
    oppgave.behandlingType === "KLAGE" || oppgave.behandlingType === "RETT_TIL_DAGPENGER"
      ? hentMeldingOmVedtakHtml(request, oppgave.oppgaveId)
      : undefined;

  return { oppgave, rapporteringPersonIdPromise, antallOppgaver, meldingOmVedtakPromise };
}

export default function BehandlingLayout() {
  const { saksbehandler } = useTypedRouteLoaderData("root");
  const { oppgave, rapporteringPersonIdPromise, antallOppgaver } = useLoaderData<typeof loader>();

  return (
    <OppgaveProvider oppgave={oppgave} saksbehandler={saksbehandler}>
      <PersonBoks
        person={oppgave.person}
        rapporteringPersonIdPromise={rapporteringPersonIdPromise}
        antallOppgaver={antallOppgaver}
      />
      <div className="main overflow-scroll">
        <Outlet />
      </div>
    </OppgaveProvider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  return (
    <div className="main overflow-scroll overflow-y-auto">
      <ErrorMessageComponent error={error} />
    </div>
  );
}
