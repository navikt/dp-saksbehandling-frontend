import { redirect } from "react-router";

import type { Route } from "./+types/oppgave.$oppgaveId.dagpenger-rett.$behandlingId.$";

export function loader({ params }: Route.LoaderArgs) {
  return redirect(`/behandling/${params.behandlingId}`);
}
