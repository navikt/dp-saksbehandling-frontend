import { ArrowUndoIcon } from "@navikt/aksel-icons";
import { Button, ButtonProps, Modal, Radio, RadioGroup } from "@navikt/ds-react";
import { useForm } from "@rvf/react-router";
import { useRef } from "react";
import { useLocation } from "react-router";

import { components } from "@/openapi/saksbehandling-typer";
import { hentTekstForLeggTilbakeÅrsak } from "~/utils/tekst.utils";
import { hentValideringForFlyttKlageTilAnnenSak } from "~/utils/validering.util";

interface IProps {
  oppgave: components["schemas"]["Oppgave"];
  buttonSize?: ButtonProps["size"];
  buttonVariant?: ButtonProps["variant"];
  className?: string;
  readOnly?: boolean;
  label?: string;
}

export function OppgaveValgFlyttKlageTilAnnenSak({
  oppgave,
  buttonVariant,
  buttonSize,
  readOnly,
}: IProps) {
  const { pathname } = useLocation();
  const modalRef = useRef<HTMLDialogElement>(null);

  const flyttKlageTilAnnenSakForm = useForm({
    method: "post",
    action: pathname,
    submitSource: "state",
    schema: hentValideringForFlyttKlageTilAnnenSak(),
    defaultValues: {
      _action: "flytt-klage-til-annen-sak",
      sakId: "",
      behandlingId: oppgave.behandlingId,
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
        icon={<ArrowUndoIcon aria-hidden />}
        aria-label="Flytt klage til annen sak"
        title="Flytt klage til annen sak"
        className={"aksel--font-regular aksel--full-bredde"}
      >
        Flytt klage
      </Button>

      <Modal ref={modalRef} header={{ heading: "Flytt klage til annen sak" }}>
        <Modal.Body>
          <RadioGroup
            {...flyttKlageTilAnnenSakForm.getInputProps("sakId")}
            size="small"
            error={flyttKlageTilAnnenSakForm.field("sakId").error()}
            legend="Velg sakId"
          >
            {oppgave.lovligeEndringer.map((årsak) => (
              <Radio key={årsak} value={årsak}>
                {hentTekstForLeggTilbakeÅrsak(årsak)}
              </Radio>
            ))}
          </RadioGroup>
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
