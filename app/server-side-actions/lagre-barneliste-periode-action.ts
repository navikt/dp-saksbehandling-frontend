import { parseFormData, validationError } from "@rvf/react-router";
import { ActionFunctionArgs, redirect } from "react-router";
import invariant from "tiny-invariant";

import { endreOpplysning, lagreOpplysning } from "~/models/behandling.server";
import { hentOpplysningUrl } from "~/utils/behandling.utils";
import { getErrorAlert } from "~/utils/error-response.utils";
import { hentValideringForBarneperiode } from "~/utils/validering.util";

import type { components } from "../../openapi/behandling-typer";

export async function lagreBarnelistePeriodeAction(
  request: Request,
  params: ActionFunctionArgs["params"],
  formData: FormData,
) {
  const validertSkjema = await parseFormData(formData, hentValideringForBarneperiode());

  if (validertSkjema.error) {
    return validationError(validertSkjema.error);
  }

  const { behandlingId, barn, gyldigFraOgMed, gyldigTilOgMed, begrunnelse, soknadBarnId } =
    validertSkjema.data;
  const barnVerdiListe: components["schemas"]["BarnVerdi"][] = barn;
  const verdi = JSON.stringify({ barn: barnVerdiListe, søknadbarnId: soknadBarnId });
  invariant(params.opplysningId, "opplysningId er påkrevd");
  invariant(params.regelsettId, "regelsettId er påkrevd");

  const { data, error, response } =
    validertSkjema.data._action === "endre-barneliste-periode"
      ? await endreOpplysning(request, behandlingId, validertSkjema.data.opplysningId, {
          verdi,
          begrunnelse,
          gyldigFraOgMed,
          gyldigTilOgMed,
        })
      : await lagreOpplysning(
          request,
          behandlingId,
          params.opplysningId,
          verdi,
          begrunnelse,
          gyldigFraOgMed,
          gyldigTilOgMed,
        );

  if (error) {
    return getErrorAlert(error, response);
  }

  if (data) {
    return redirect(
      hentOpplysningUrl({
        behandlingId,
        regelsett: { id: params.regelsettId, type: "Fastsettelse" },
        opplysningTypeId: params.opplysningId,
      }),
    );
  }

  throw new Error("Uhåndtert feil i lagreBarnelistePeriodeAction()");
}
