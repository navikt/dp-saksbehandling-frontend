import { CopyButton } from "@navikt/ds-react";
import { useLocation } from "react-router";

import type { components } from "@/openapi/saksbehandling-typer";

interface IProps {
  oppgave: components["schemas"]["Oppgave"];
}

export function KopierUtviklerinformasjon({ oppgave }: IProps) {
  const { pathname } = useLocation();
  const utviklerinformasjon = {
    oppgaveId: oppgave.oppgaveId,
    behandlingId: oppgave.behandlingId,
    saksbehandlerIdent: oppgave.saksbehandler?.ident,
    urlPath: pathname,
  };

  return (
    <div>
      <CopyButton
        size="xsmall"
        copyText={JSON.stringify(utviklerinformasjon, null, 2)}
        text="Kopier utviklerinformasjon"
        activeText="Kopiert"
      />
    </div>
  );
}
