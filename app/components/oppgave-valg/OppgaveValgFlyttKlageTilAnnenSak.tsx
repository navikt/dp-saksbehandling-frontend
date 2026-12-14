import { FolderFileIcon } from "@navikt/aksel-icons";
import { Button, ButtonProps, Loader, Modal, Select, SelectProps } from "@navikt/ds-react";
import { useForm } from "@rvf/react-router";
import { ReactNode, useRef } from "react";
import { useLocation } from "react-router";

import { components } from "@/openapi/saksbehandling-typer";
import { usePersonSakListe } from "~/api/person-sak-liste";
import { useOppgave } from "~/hooks/useOppgave";
import { formaterTilNorskDato } from "~/utils/dato.utils";
import { hentValideringForFlyttKlageTilAnnenSak } from "~/utils/validering.util";

interface IProps {
  klage: components["schemas"]["Klage"];
  buttonSize?: ButtonProps["size"];
  buttonVariant?: ButtonProps["variant"];
  className?: string;
  readOnly?: boolean;
  label?: string;
}

export function OppgaveValgFlyttKlageTilAnnenSak({
  klage,
  buttonVariant,
  buttonSize,
  readOnly,
}: IProps) {
  const { pathname } = useLocation();
  const modalRef = useRef<HTMLDialogElement>(null);
  const { oppgave } = useOppgave();

  const flyttKlageTilAnnenSakForm = useForm({
    method: "post",
    action: pathname,
    submitSource: "state",
    schema: hentValideringForFlyttKlageTilAnnenSak(),
    defaultValues: {
      _action: "flytt-klage-til-annen-sak",
      personUuid: oppgave.person.id,
      sakId: "",
      behandlingId: klage.behandlingId,
    },
  });

  return (
    <div>
      <Button
        size={buttonSize ? buttonSize : "xsmall"}
        variant={buttonVariant ? buttonVariant : "tertiary-neutral"}
        onClick={() => modalRef.current?.showModal()}
        loading={flyttKlageTilAnnenSakForm.formState.isSubmitting}
        disabled={readOnly ? readOnly : false}
        icon={<FolderFileIcon aria-hidden />}
        aria-label="Flytt klage til annen sak"
        title="Flytt klage til annen sak"
        className={"aksel--font-regular aksel--full-bredde"}
      >
        Flytt klage
      </Button>

      <Modal ref={modalRef} header={{ heading: "Flytt klage til annen sak" }}>
        <Modal.Body>
          <FlyttKlageTilAnnenSakModalBody
            inputProps={flyttKlageTilAnnenSakForm.getInputProps("sakId")}
            error={flyttKlageTilAnnenSakForm.field("sakId").error()}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button
            size="small"
            variant="primary"
            type="button"
            loading={flyttKlageTilAnnenSakForm.formState.isSubmitting}
            onClick={() => flyttKlageTilAnnenSakForm.submit()}
          >
            Flytt
          </Button>

          <Button
            size="small"
            type="button"
            variant="secondary"
            onClick={() => modalRef.current?.close()}
            disabled={flyttKlageTilAnnenSakForm.formState.isSubmitting}
          >
            Ikke flytt
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export function FlyttKlageTilAnnenSakModalBody({
  inputProps,
  error,
}: {
  inputProps: SelectProps;
  error: ReactNode;
}) {
  const { oppgave } = useOppgave();
  const { saker, isFetching } = usePersonSakListe(oppgave.person.ident);

  if (isFetching) {
    return <Loader size="medium" title="Henter saker for person" />;
  }
  return (
    <Select {...inputProps} label="Velg sakId" error={error} size="small">
      <option value="" hidden></option>
      {saker.map((sak) => (
        <option key={sak.sakId} value={sak.sakId}>
          {sak.sakId} ({formaterTilNorskDato(sak.opprettetDato)})
        </option>
      ))}
    </Select>
  );
}
