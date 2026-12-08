import { Navigate } from "react-router";

import { useTypedRouteLoaderData } from "~/hooks/useTypedRouteLoaderData";
import { hentBehandlingUrl } from "~/utils/oppgave.utils";

export default function BehandlingIndex() {
  const { oppgave } = useTypedRouteLoaderData("routes/behandling.$behandlingId");
  return <Navigate to={hentBehandlingUrl(oppgave)} replace />;
}
