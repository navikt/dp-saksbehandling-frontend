import { ArrowLeftIcon } from "@navikt/aksel-icons";
import { Alert, Heading } from "@navikt/ds-react";
import { useActionData, useRouteError } from "react-router";

import { EndreBeregningsregelModal } from "~/components/endre-beregningsregel/EndreBeregningsregelModal";
import { ErrorMessageComponent } from "~/components/error-boundary/RootErrorBoundaryView";
import { LoadingLink } from "~/components/loading-link/LoadingLink";
import { OpplysningPerioderTabell } from "~/components/opplysning-perioder-tabell/OpplysningPerioderTabell";
import { OpplysningerTidslinje } from "~/components/opplysninger-tidslinje/OpplysningerTidslinje";
import { useBehandling } from "~/hooks/useBehandling";
import { useHandleAlertMessages } from "~/hooks/useHandleAlertMessages";
import { useTypedRouteLoaderData } from "~/hooks/useTypedRouteLoaderData";
import { useTypeSafeParams } from "~/hooks/useTypeSafeParams";
import { handleActions } from "~/server-side-actions/handle-actions";
import { alleRegelsett } from "~/utils/behandling.utils";
import { BEREGNINGSREGEL_OPPLYSNINGER } from "~/utils/beregningsregel.utils";
import { isAlert } from "~/utils/type-guards";

import { components } from "../../openapi/behandling-typer";
import type { Route } from "./+types/behandling.$behandlingId.dagpenger-rett.regelsett.$regelsettId.opplysning.$opplysningId._opplysning";

export async function action({ request, params }: Route.ActionArgs) {
  return await handleActions(request, params);
}

const TAP_AV_ARBEIDSINNTEKT = "MTEzODE3NjI5";

export default function Opplysning() {
  const { regelsettId, opplysningId } = useTypeSafeParams();
  const { behandling, sistePrøvingsdato } = useBehandling();
  const { rapporteringPersonIdPromise } = useTypedRouteLoaderData(
    "routes/behandling.$behandlingId",
  );

  const actionData = useActionData<typeof action>();
  useHandleAlertMessages(isAlert(actionData) ? actionData : undefined);

  const regelsett = alleRegelsett(behandling).find((sett) => sett.id === regelsettId);

  const opplysning = behandling.opplysninger.find(
    (opplysning) => opplysning.opplysningTypeId === opplysningId,
  );

  if (!regelsett) {
    return (
      <Alert className={"m-4"} variant="error">
        <Heading spacing size="medium" level="1">
          {`404 Finner ikke regelsett med id ${regelsettId}`}
        </Heading>
      </Alert>
    );
  }

  if (!opplysning) {
    return (
      <Alert className={"m-4"} variant="error">
        <Heading spacing size="medium" level="1">
          {`404 Finner ikke opplysning med id ${opplysningId}`}
        </Heading>
      </Alert>
    );
  }

  const regelsettOpplysninger = behandling.opplysninger.filter(
    (opplysning) =>
      regelsett.opplysninger.includes(opplysning.opplysningTypeId) && opplysning.synlig,
  );

  const beregningsregelOpplysninger = regelsettOpplysninger.filter((opplysning) =>
    BEREGNINGSREGEL_OPPLYSNINGER.some((id) => id === opplysning.opplysningTypeId),
  );

  const tilbakeKnappTilstand = hentTilbakeKnappTilstand(behandling, opplysningId);

  return (
    <>
      <main>
        <LoadingLink
          to={`/behandling/${behandling.behandlingId}/dagpenger-rett/${tilbakeKnappTilstand.path}`}
          className={"flex items-center gap-1 pb-2"}
        >
          <ArrowLeftIcon />
          {tilbakeKnappTilstand.label}
        </LoadingLink>
        <div className={"card p-4"}>
          <div className={"flex flex-1 flex-col gap-4"}>
            <div className={"card p-4"}>
              <OpplysningerTidslinje
                opplysninger={regelsettOpplysninger.reverse()}
                tittel={regelsett.hjemmel.tittel}
                fremhevØverstTidslinjeRad={true}
                rapporteringPersonIdPromise={
                  regelsettId === "NDk3MjQwMDY0" ? rapporteringPersonIdPromise : undefined
                }
                medLenkeTilOpplysning={true}
                opplysningGrunnUrl={`/behandling/${behandling.behandlingId}/dagpenger-rett/regelsett/${regelsett.id}/opplysning`}
                pins={
                  sistePrøvingsdato && [
                    { id: "provingsdato", label: "Prøvingsdato", date: sistePrøvingsdato },
                  ]
                }
                visAllePerioder
              />
            </div>
            {regelsett.id === TAP_AV_ARBEIDSINNTEKT && (
              <EndreBeregningsregelModal
                behandlingId={behandling.behandlingId}
                opplysninger={beregningsregelOpplysninger}
                sistePrøvingsdato={sistePrøvingsdato}
              />
            )}

            <div className={"card p-4"}>
              <OpplysningerTidslinje
                tittel={opplysning.navn}
                redigertAvSaksbehandler={opplysning.redigertAvSaksbehandler}
                regelsettHjemmel={regelsett.hjemmel.tittel}
                opplysningKilde={opplysning.formål}
                opplysninger={[opplysning]}
                pins={
                  sistePrøvingsdato && [
                    { id: "provingsdato", label: "Prøvingsdato", date: sistePrøvingsdato },
                  ]
                }
                visAllePerioder
              />
              <OpplysningPerioderTabell opplysning={opplysning} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  return <ErrorMessageComponent error={error} />;
}

function hentTilbakeKnappTilstand(
  behandling: components["schemas"]["Behandling"],
  opplysningTypeId: string,
) {
  const standardTilstand = {
    path: "vilkar",
    label: "Vilkårsvurderinger",
  };

  // Rett på dagpenger opplysning
  if (opplysningTypeId === "01990a09-0eab-7957-b88f-14484a50e194") {
    return standardTilstand;
  }

  const opplysningErVilkår = behandling.vilkår.some((vilkår) =>
    vilkår.opplysninger.includes(opplysningTypeId),
  );
  const opplysningErFastsettelse = behandling.fastsettelser.some((vilkår) =>
    vilkår.opplysninger.includes(opplysningTypeId),
  );

  if (opplysningErVilkår) {
    return {
      path: "vilkar",
      label: "Vilkårsvurderinger",
    };
  }

  if (opplysningErFastsettelse) {
    return {
      path: "fastsettelser",
      label: "Fastsettelser",
    };
  }

  return standardTilstand;
}
