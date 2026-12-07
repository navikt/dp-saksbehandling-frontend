import { Outlet, useLoaderData } from "react-router";

import { OppgaveSidepanel } from "~/components/oppgave-sidepanel/OppgaveSidepanel";
import { BehandlingProvider } from "~/context/behandling-context";
import { BeslutterNotatProvider } from "~/context/beslutter-notat-context";
import { useOppgave } from "~/hooks/useOppgave";
import { hentBehandling } from "~/models/behandling.server";
import { handleActions } from "~/server-side-actions/handle-actions";

import type { Route } from "./+types/behandling.$behandlingId.dagpenger-rett";

export { shouldRevalidateBehandling as shouldRevalidate } from "~/utils/should-revalidate-behandling";

export async function action({ request, params }: Route.ActionArgs) {
  return await handleActions(request, params);
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const behandling = await hentBehandling(request, params.behandlingId);
  const forrigeBehandling = behandling.basertPå
    ? await hentBehandling(request, behandling.basertPå)
    : undefined;

  return { behandling, forrigeBehandling };
}

export default function BehandlingLayout() {
  const { oppgave } = useOppgave();
  const { behandling, forrigeBehandling } = useLoaderData<typeof loader>();

  return (
    <BeslutterNotatProvider notat={oppgave.notat}>
      <BehandlingProvider behandling={behandling} forrigeBehandling={forrigeBehandling}>
        <div className="grid grid-cols-[minmax(0,1fr)_380px] gap-4">
          <div className="min-w-0">
            <Outlet />
          </div>
          <OppgaveSidepanel />
        </div>
      </BehandlingProvider>
    </BeslutterNotatProvider>
  );
}
