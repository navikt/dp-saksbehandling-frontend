import { Navigate } from "react-router";

import { useTypedRouteLoaderData } from "~/hooks/useTypedRouteLoaderData";

export default function BehandlingIndex() {
  const { oppgave } = useTypedRouteLoaderData("routes/behandling.$behandlingId");
  const { behandlingId, behandlingType } = oppgave;
  const dagpengerFane = oppgave.tilstand === "UNDER_KONTROLL" ? "vedtak" : "vilkar";
  const url = {
    KLAGE: `/behandling/${behandlingId}/klage`,
    RETT_TIL_DAGPENGER: `/behandling/${behandlingId}/dagpenger-rett/${dagpengerFane}`,
    INNSENDING: `/behandling/${behandlingId}/innsending`,
    TILBAKEKREVING: `/behandling/${behandlingId}/tilbakekreving`,
    OPPFØLGING: `/behandling/${behandlingId}/oppfolging`,
  }[behandlingType];

  return <Navigate to={url} replace />;
}
