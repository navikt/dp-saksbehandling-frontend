import { parseFormData, validationError } from "@rvf/react-router";
import { ActionFunctionArgs, redirect } from "react-router";

import { IAlert } from "~/context/alert-context";
import { returnerOppgaveTilSaksbehandler } from "~/models/saksbehandling.server";
import { commitSession, getSession } from "~/sessions";
import { getErrorAlert } from "~/utils/error-response.utils";
import { hentValideringForReturnerTilSaksbehandler } from "~/utils/validering.util";

export async function returnerOppgaveTilSaksbehandlerAction(
  request: Request,
  params: ActionFunctionArgs["params"],
  formData: FormData,
) {
  const validertSkjema = await parseFormData(formData, hentValideringForReturnerTilSaksbehandler());

  if (validertSkjema.error) {
    return validationError(validertSkjema.error);
  }

  const { oppgaveId, årsak } = validertSkjema.data;
  const { error, response } = await returnerOppgaveTilSaksbehandler(request, oppgaveId, årsak);

  if (error) {
    return getErrorAlert(error, response);
  }

  const successAlert: IAlert = {
    variant: "success",
    title: "Oppgave sendt tilbake til saksbehandler ↩️",
  };

  const session = await getSession(request.headers.get("Cookie"));
  session.flash("alert", successAlert);

  return redirect(`/behandling/${params.behandlingId}/fullfort-oppgave`, {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}
