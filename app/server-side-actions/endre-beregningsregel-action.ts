import { parseFormData, validationError } from "@rvf/react-router";

import { IAlert } from "~/context/alert-context";
import { lagreOpplysning } from "~/models/behandling.server";
import {
  BEREGNET_ARBEIDSTID_OPPLYSNINGSTYPE_ID,
  BEREGNINGSREGEL_OPPLYSNINGER,
  endreBeregningsregelSkjema,
} from "~/utils/beregningsregel.utils";
import { formaterTilBackendDato } from "~/utils/dato.utils";
import { getHttpProblemAlert } from "~/utils/error-response.utils";

export async function endreBeregningsregelAction(request: Request, formData: FormData) {
  const validertSkjema = await parseFormData(formData, endreBeregningsregelSkjema);
  if (validertSkjema.error) {
    return validationError(validertSkjema.error);
  }

  const { behandlingId, beregningsregel, arbeidstid, begrunnelse, gyldigFraOgMed } =
    validertSkjema.data;
  const fraOgMed = gyldigFraOgMed ? formaterTilBackendDato(gyldigFraOgMed) : undefined;
  const endringer = [
    ...BEREGNINGSREGEL_OPPLYSNINGER.map((opplysningTypeId) => ({
      opplysningTypeId,
      verdi: opplysningTypeId === beregningsregel ? "true" : "false",
    })),
    {
      opplysningTypeId: BEREGNET_ARBEIDSTID_OPPLYSNINGSTYPE_ID,
      verdi: arbeidstid.replace(",", "."),
    },
  ];

  for (const { opplysningTypeId, verdi } of endringer) {
    const { data, error } = await lagreOpplysning(
      request,
      behandlingId,
      opplysningTypeId,
      verdi,
      begrunnelse,
      fraOgMed,
    );

    if (error || !data) {
      const alert = error ? getHttpProblemAlert(error) : undefined;
      return {
        ...alert,
        variant: "error",
        title: "Arbeidstid og beregningsregel ble ikke ferdig lagret",
        body: `${alert?.body ?? "Ukjent feil."}`,
      } satisfies IAlert;
    }
  }

  return { variant: "success", title: "Arbeidstid og beregningsregel lagret" } satisfies IAlert;
}
