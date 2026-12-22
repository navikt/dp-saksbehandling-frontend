import {
  BodyShort,
  Box,
  Button,
  DatePicker,
  Fieldset,
  HStack,
  Modal,
  Radio,
  RadioGroup,
  Textarea,
  TextField,
  useDatepicker,
  VStack,
} from "@navikt/ds-react";
import { useForm } from "@rvf/react-router";
import { useEffect, useRef } from "react";
import { useActionData } from "react-router";

import { components } from "@/openapi/behandling-typer";
import { useBehandling } from "~/hooks/useBehandling";
import { useFeatureFlags } from "~/hooks/useFeatureFlags";
import { useOppgave } from "~/hooks/useOppgave";
import { endreBeregningsregelAction } from "~/server-side-actions/endre-beregningsregel-action";
import {
  BEREGNET_ARBEIDSTID_OPPLYSNINGSTYPE_ID,
  BEREGNINGSREGEL_OPPLYSNINGER,
  endreBeregningsregelSkjema,
} from "~/utils/beregningsregel.utils";
import {
  formaterTilBackendDato,
  formaterTilNorskDato,
  maxGyldigTilOgMedDato,
  minGyldigFraOgMedDato,
} from "~/utils/dato.utils";
import { hentOpplysningsperiodePåPrøvingsdato } from "~/utils/opplysning.utils";

import styles from "./EndreBeregningsregelModal.module.css";

interface Props {
  behandlingId: string;
  opplysninger: components["schemas"]["RedigerbareOpplysninger"][];
  sistePrøvingsdato?: Date;
  innrykk?: "space-16" | "space-44";
}

export function EndreBeregningsregelModal({
  behandlingId,
  opplysninger,
  sistePrøvingsdato,
  innrykk = "space-16",
}: Props) {
  const { readonly } = useOppgave();
  const { featureFlags } = useFeatureFlags();
  const { behandling } = useBehandling();
  const arbeidstid = behandling.opplysninger.find(
    ({ opplysningTypeId }) => opplysningTypeId === BEREGNET_ARBEIDSTID_OPPLYSNINGSTYPE_ID,
  );
  const arbeidstidPeriode = sistePrøvingsdato
    ? hentOpplysningsperiodePåPrøvingsdato(
        behandling.opplysninger,
        BEREGNET_ARBEIDSTID_OPPLYSNINGSTYPE_ID,
        formaterTilBackendDato(sistePrøvingsdato),
      )
    : arbeidstid?.perioder.at(-1);
  const arbeidstidVerdi = arbeidstidPeriode?.verdi;
  const modalRef = useRef<HTMLDialogElement>(null);
  const actionData = useActionData<typeof endreBeregningsregelAction>();
  const form = useForm({
    method: "post",
    schema: endreBeregningsregelSkjema,
    submitSource: "state",
    defaultValues: {
      _action: "endre-beregningsregel",
      behandlingId,
      beregningsregel: "" as (typeof BEREGNINGSREGEL_OPPLYSNINGER)[number],
      arbeidstid:
        arbeidstidVerdi?.datatype === "desimaltall"
          ? arbeidstidVerdi.verdi.toString().replace(".", ",")
          : "",
      begrunnelse: "",
      gyldigFraOgMed: sistePrøvingsdato ? formaterTilNorskDato(sistePrøvingsdato) : "",
    },
  });
  const datepicker = useDatepicker({
    defaultSelected: sistePrøvingsdato,
    fromDate: minGyldigFraOgMedDato(),
    onDateChange: (dato) => {
      form.field("gyldigFraOgMed").setValue(dato ? formaterTilNorskDato(dato) : "");
      form.field("gyldigFraOgMed").clearError();
    },
    onValidate: (validation) => {
      if (validation.isInvalid) {
        form.field("gyldigFraOgMed").setValue("Ugyldig dato");
      }
      if (validation.isEmpty) {
        form.field("gyldigFraOgMed").setValue("");
      }
    },
    toDate: maxGyldigTilOgMedDato(),
  });

  useEffect(() => {
    if (actionData && "variant" in actionData && actionData.variant === "success") {
      modalRef.current?.close();
    }
  }, [actionData]);

  if (
    readonly ||
    !arbeidstid?.redigerbar ||
    opplysninger.length === 0 ||
    opplysninger.some((opplysning) => !opplysning.redigerbar)
  ) {
    return null;
  }

  return (
    <>
      <Box paddingInline={innrykk} paddingBlock={featureFlags.jul ? "space-12 space-0" : undefined}>
        <Button
          type="button"
          variant={featureFlags.jul ? "primary" : "secondary"}
          data-color={featureFlags.jul ? "success" : undefined}
          className={featureFlags.jul ? styles.julegave : undefined}
          onClick={() => modalRef.current?.showModal()}
        >
          {featureFlags.jul ? (
            <span className={styles.gavelapp}>Endre beregningsregel</span>
          ) : (
            "Endre beregningsregel"
          )}
        </Button>
      </Box>
      <Modal ref={modalRef} header={{ heading: "Endre beregningsregel" }}>
        <form {...form.getFormProps()}>
          <Modal.Body>
            <VStack gap="space-16">
              <Fieldset legend="Beregnet vanlig arbeidstid per uke før tap">
                <HStack align="start" gap="space-8" wrap={false}>
                  <TextField
                    {...form.getInputProps("arbeidstid")}
                    label="Antall timer"
                    hideLabel
                    size="small"
                    htmlSize={5}
                    inputMode="decimal"
                    error={form.field("arbeidstid").error()}
                  />
                  <BodyShort aria-hidden style={{ lineHeight: "2rem" }}>
                    timer
                  </BodyShort>
                </HStack>
              </Fieldset>
              <RadioGroup
                legend="Velg beregningsregel"
                name="beregningsregel"
                value={form.field("beregningsregel").value()}
                onChange={(value) => form.field("beregningsregel").setValue(value)}
                error={form.field("beregningsregel").error()}
              >
                {opplysninger.map((opplysning) => (
                  <Radio key={opplysning.opplysningTypeId} value={opplysning.opplysningTypeId}>
                    {opplysning.navn}
                  </Radio>
                ))}
              </RadioGroup>
              <Textarea
                {...form.getInputProps("begrunnelse")}
                label="Begrunnelse for arbeidstid og beregningsregel"
                resize="vertical"
                error={form.field("begrunnelse").error()}
              />
              <DatePicker {...datepicker.datepickerProps}>
                <DatePicker.Input
                  {...datepicker.inputProps}
                  label="Fra og med"
                  name="gyldigFraOgMed"
                  error={form.field("gyldigFraOgMed").error()}
                />
              </DatePicker>
            </VStack>
          </Modal.Body>
          <Modal.Footer>
            <Button type="submit" loading={form.formState.isSubmitting}>
              Endre beregningsregel
            </Button>
            <Button
              variant="secondary"
              type="button"
              disabled={form.formState.isSubmitting}
              onClick={() => modalRef.current?.close()}
            >
              Lukk
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  );
}
