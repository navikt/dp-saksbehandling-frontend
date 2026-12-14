import { parseFormData, validationError } from "@rvf/react-router";
import { redirect } from "react-router";

import { IAlert } from "~/context/alert-context";
import { flyttKlageTilAnnenSak } from "~/models/saksbehandling.server";
import { commitSession, getSession } from "~/sessions";
import { getErrorAlert } from "~/utils/error-response.utils";
import { hentValideringForFlyttKlageTilAnnenSak } from "~/utils/validering.util";

export async function flyttKlageTilAnnenSakAction(request: Request, formData: FormData) {
  const validertSkjema = await parseFormData(formData, hentValideringForFlyttKlageTilAnnenSak());

  if (validertSkjema.error) {
    return validationError(validertSkjema.error);
  }

  const { behandlingId, sakId, personUuid } = validertSkjema.data;
  const { error, response } = await flyttKlageTilAnnenSak(request, behandlingId, sakId);

  if (error) {
    return getErrorAlert(error, response);
  }

  const successAlert: IAlert = {
    variant: "success",
    title: "Klage flyttet til annen sak ✅",
  };

  const session = await getSession(request.headers.get("Cookie"));
  session.flash("alert", successAlert);

  return redirect(`/person/${personUuid}/oversikt`, {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}
