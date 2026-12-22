import { Alert, Button, Detail, Heading, Textarea } from "@navikt/ds-react";
import { useCallback, useEffect, useState } from "react";
import { useBeforeUnload, useBlocker, useFetcher, useLocation } from "react-router";

import { useOppgave } from "~/hooks/useOppgave";
import { lagreArbeidsnotatAction } from "~/server-side-actions/lagre-arbeidsnotat-action";
import { formaterTilNorskDato } from "~/utils/dato.utils";

export function Arbeidsnotat() {
  const { oppgave } = useOppgave();
  const { pathname } = useLocation();
  const fetcher = useFetcher<typeof lagreArbeidsnotatAction>();
  const [lagretVersjon, setLagretVersjon] = useState(oppgave.arbeidsnotat?.gjeldendeVersjon);
  const [tekst, setTekst] = useState(lagretVersjon?.tekst ?? "");
  const harEndringer = tekst !== (lagretVersjon?.tekst ?? "");
  const lagrer = fetcher.state !== "idle";
  const blocker = useBlocker(harEndringer);

  useBeforeUnload(
    useCallback(
      (event) => {
        if (harEndringer) {
          event.preventDefault();
        }
      },
      [harEndringer],
    ),
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      if (window.confirm("Du har ulagrede endringer i arbeidsnotatet. Vil du forlate siden?")) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker]);

  useEffect(() => {
    if (fetcher.data?.ok) {
      setLagretVersjon(fetcher.data.versjon);
      setTekst(fetcher.data.versjon.tekst);
    }
  }, [fetcher.data]);

  function lagreArbeidsnotat() {
    if (!harEndringer || lagrer || oppgave.arbeidsnotat?.kanRedigeres === false) return;

    fetcher.submit(
      {
        _action: "lagre-arbeidsnotat",
        arbeidsnotat: tekst,
        forventetVersjon: lagretVersjon?.versjon ?? 1,
        oppgaveId: oppgave.oppgaveId,
      },
      { method: "post", action: pathname },
    );
  }

  return (
    <div>
      <Heading level="3" size="small">
        Arbeidsnotat
      </Heading>
      <Textarea
        onChange={(event) => setTekst(event.currentTarget.value)}
        value={tekst}
        disabled={oppgave.arbeidsnotat?.kanRedigeres === false || lagrer}
        className="mt-2"
        hideLabel
        label="Arbeidsnotat"
        resize="vertical"
        maxRows={8}
      />
      {lagretVersjon && (
        <Detail textColor="subtle">
          Sist lagret: {formaterTilNorskDato(lagretVersjon.opprettet, true)}
        </Detail>
      )}
      {fetcher.data && !fetcher.data.ok && (
        <Alert variant="error" className="mt-2">
          {fetcher.data.melding}
        </Alert>
      )}
      <Button
        type="button"
        size="small"
        className="mt-2"
        onClick={lagreArbeidsnotat}
        loading={lagrer}
        disabled={!harEndringer || oppgave.arbeidsnotat?.kanRedigeres === false}
      >
        Lagre arbeidsnotat
      </Button>
    </div>
  );
}
