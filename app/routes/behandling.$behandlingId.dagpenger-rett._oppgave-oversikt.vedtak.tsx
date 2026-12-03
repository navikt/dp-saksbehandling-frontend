import { Heading, Loader } from "@navikt/ds-react";
import { Suspense } from "react";
import { ActionFunctionArgs, Await, useActionData, useLocation, useRouteError } from "react-router";

import { ErrorMessageComponent } from "~/components/error-boundary/RootErrorBoundaryView";
import { MeldingOmVedtak } from "~/components/melding-om-vedtak/MeldingOmVedtak";
import { MeldingOmVedtakProvider } from "~/context/melding-om-vedtak-context";
import { useHandleAlertMessages } from "~/hooks/useHandleAlertMessages";
import { useTypedRouteLoaderData } from "~/hooks/useTypedRouteLoaderData";
import { handleActions } from "~/server-side-actions/handle-actions";
import { isAlert } from "~/utils/type-guards";

export async function action({ request, params }: ActionFunctionArgs) {
  return await handleActions(request, params);
}

export default function Vedtak() {
  const location = useLocation();
  const { meldingOmVedtakPromise } = useTypedRouteLoaderData("routes/behandling.$behandlingId");
  const actionData = useActionData<typeof action>();
  useHandleAlertMessages(isAlert(actionData) ? actionData : undefined);

  return (
    <div className="flex flex-col gap-4">
      <div className={"card p-4"} key={location.key}>
        <Heading size={"small"} level={"2"} className={"mb-4"}>
          Melding om vedtak
        </Heading>

        <Suspense fallback={<Loader size="large" title="Henter melding om vedtak" />}>
          <Await resolve={meldingOmVedtakPromise}>
            {(meldingOmVedtak) =>
              meldingOmVedtak && (
                <MeldingOmVedtakProvider meldingOmVedtak={meldingOmVedtak}>
                  <MeldingOmVedtak />
                </MeldingOmVedtakProvider>
              )
            }
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  return <ErrorMessageComponent error={error} />;
}
