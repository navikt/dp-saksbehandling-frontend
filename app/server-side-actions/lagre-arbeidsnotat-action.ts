import { parseFormData } from "@rvf/react-router";

import { lagreArbeidsnotat } from "~/models/saksbehandling.server";
import { getErrorAlert } from "~/utils/error-response.utils";
import { hentValideringForArbeidsnotat } from "~/utils/validering.util";

export async function lagreArbeidsnotatAction(request: Request, formData: FormData) {
  const validertSkjema = await parseFormData(formData, hentValideringForArbeidsnotat());

  if (validertSkjema.error) {
    return { ok: false as const, melding: "Kunne ikke lagre arbeidsnotatet. Prøv igjen." };
  }

  const { oppgaveId, arbeidsnotat, forventetVersjon } = validertSkjema.data;
  const { data, error, response } = await lagreArbeidsnotat(
    request,
    oppgaveId,
    arbeidsnotat,
    Number(forventetVersjon),
  );

  if (!response.ok || !data) {
    const alert = getErrorAlert(error, response);
    return {
      ok: false as const,
      melding:
        response.status === 409
          ? "Arbeidsnotatet kan ha blitt endret av noen andre, eller oppgaven er avsluttet. Kopier teksten før du laster siden på nytt."
          : alert.body || alert.title,
    };
  }

  return { ok: true as const, versjon: data };
}
