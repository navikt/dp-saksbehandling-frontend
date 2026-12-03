import { redirect } from "react-router";

import type { Route } from "./+types/dagpenger-rett.$behandlingId";

export function loader({ params }: Route.LoaderArgs) {
  return redirect(`/behandling/${params.behandlingId}/dagpenger-rett/vilkar`);
}
