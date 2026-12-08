import { ArrowLeftIcon } from "@navikt/aksel-icons";
import { Heading } from "@navikt/ds-react";
import { useActionData, useRouteError } from "react-router";

import BarnelisteSkjema from "~/components/barn/BarnelisteSkjema";
import { ErrorMessageComponent } from "~/components/error-boundary/RootErrorBoundaryView";
import { LoadingLink } from "~/components/loading-link/LoadingLink";
import { useBehandling } from "~/hooks/useBehandling";
import { useHandleAlertMessages } from "~/hooks/useHandleAlertMessages";
import { useTypeSafeParams } from "~/hooks/useTypeSafeParams";
import { handleActions } from "~/server-side-actions/handle-actions";
import { alleRegelsett, hentOpplysningUrl } from "~/utils/behandling.utils";
import { isAlert, isBarneliste } from "~/utils/type-guards";

import type { Route } from "./+types/behandling.$behandlingId.dagpenger-rett.regelsett.$regelsettId.opplysning.$opplysningId.barneliste.$periodeId";

export async function action({ request, params }: Route.ActionArgs) {
  return await handleActions(request, params);
}

export default function Barneliste() {
  const { behandlingId, periodeId, regelsettId, opplysningId } = useTypeSafeParams();
  const { behandling } = useBehandling();
  const barnOpplysning = behandling.opplysninger.find(
    (opplysning) => opplysning.opplysningTypeId === opplysningId,
  );
  const actionData = useActionData<typeof action>();
  useHandleAlertMessages(isAlert(actionData) ? actionData : undefined);

  const erNyPeriode = periodeId === "ny";
  const periode = erNyPeriode
    ? undefined
    : barnOpplysning?.perioder.find((periode) => periode.id === periodeId);

  if (!barnOpplysning || (!erNyPeriode && (!periode || !isBarneliste(periode.verdi)))) {
    throw new Response("Finner ikke barnelisteperioden", { status: 404 });
  }

  const sisteBarneperiode = barnOpplysning.perioder.at(-1)?.verdi;
  const opplysningUrl = hentOpplysningUrl({
    behandlingId,
    regelsett: alleRegelsett(behandling).find((regelsett) => regelsett.id === regelsettId),
    opplysningTypeId: opplysningId,
  });

  return (
    <main className="main">
      <LoadingLink to={opplysningUrl} className="flex items-center gap-1 pb-2">
        <ArrowLeftIcon aria-hidden />
        Fastsettelser
      </LoadingLink>
      <div className="card p-4">
        <Heading level="2" size="medium" spacing>
          {erNyPeriode ? "Ny barneliste" : "Rediger barneliste"}
        </Heading>
        <BarnelisteSkjema
          key={periodeId}
          behandlingId={behandlingId}
          sisteBarneperiode={
            sisteBarneperiode && isBarneliste(sisteBarneperiode) ? sisteBarneperiode : undefined
          }
          periode={periode}
          opplysningUrl={opplysningUrl}
        />
      </div>
    </main>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  return <ErrorMessageComponent error={error} />;
}
