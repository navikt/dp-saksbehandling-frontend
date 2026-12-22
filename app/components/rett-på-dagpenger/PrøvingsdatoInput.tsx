import {
  Button,
  DatePicker,
  Heading,
  InlineMessage,
  TextField,
  useDatepicker,
} from "@navikt/ds-react";
import { useForm } from "@rvf/react-router";
import { differenceInCalendarDays, isSameDay, parseISO } from "date-fns";
import { useState } from "react";

import { useBehandling } from "~/hooks/useBehandling";
import { useOppgave } from "~/hooks/useOppgave";
import {
  erNorskHelligdag,
  formaterTilNorskDato,
  maxGyldigTilOgMedDato,
  minGyldigFraOgMedDato,
} from "~/utils/dato.utils";
import { konverterOpplysningVerdiTilSkjemaVerdi } from "~/utils/opplysning.utils";
import { isDatoVerdi } from "~/utils/type-guards";
import {
  hentValideringForOpplysningPeriodeSkjema,
  UGYLDIG_PRØVINGSDATO,
} from "~/utils/validering.util";

export function PrøvingsdatoInput() {
  const { readonly } = useOppgave();
  const { behandling, prøvingsdatoOpplysning } = useBehandling();
  const [valgteRødDag, settValgteRødDag] = useState(false);
  const prøvingsdatoOpplysningPeriode = prøvingsdatoOpplysning?.perioder.at(-1);

  if (
    !prøvingsdatoOpplysning ||
    !prøvingsdatoOpplysningPeriode ||
    !isDatoVerdi(prøvingsdatoOpplysningPeriode.verdi)
  ) {
    return null;
  }

  const prøvingsdatoSkjema = useForm({
    method: "post",
    submitSource: "state",
    schema: hentValideringForOpplysningPeriodeSkjema(prøvingsdatoOpplysningPeriode.verdi.datatype),
    defaultValues: {
      _action: "lagre-opplysning",
      opplysningTypeId: prøvingsdatoOpplysning.opplysningTypeId,
      datatype: prøvingsdatoOpplysningPeriode.verdi.datatype,
      behandlingId: behandling.behandlingId,
      verdi: konverterOpplysningVerdiTilSkjemaVerdi(prøvingsdatoOpplysningPeriode.verdi),
      begrunnelse: prøvingsdatoOpplysningPeriode.kilde?.begrunnelse?.verdi,
      gyldigFraOgMed: undefined as string | undefined,
      gyldigTilOgMed: undefined,
    },
  });

  const periodeDato = parseISO(prøvingsdatoOpplysningPeriode.verdi.verdi);
  const { selectedDay, datepickerProps, inputProps } = useDatepicker({
    defaultSelected: periodeDato,
    disableWeekends: true,
    disabled: [erNorskHelligdag],
    onValidate: ({ isDisabled, isWeekend }) => settValgteRødDag(isDisabled || isWeekend),
    onDateChange: (date) => {
      if (date) {
        const dato = formaterTilNorskDato(date);
        prøvingsdatoSkjema.field("verdi").setValue(dato);
        prøvingsdatoSkjema.field("gyldigFraOgMed").setValue(dato);
      } else {
        prøvingsdatoSkjema.field("verdi").setValue("");
        prøvingsdatoSkjema.field("gyldigFraOgMed").setValue(undefined);
      }
    },
    fromDate: minGyldigFraOgMedDato(),
    toDate: maxGyldigTilOgMedDato(),
  });

  const dagerFramITid = selectedDay ? differenceInCalendarDays(selectedDay, new Date()) : null;

  return (
    <div className={"card p-4"}>
      <Heading size={"small"}>Prøvingsdato</Heading>

      <DatePicker {...datepickerProps} dropdownCaption>
        <DatePicker.Input
          {...inputProps}
          readOnly={readonly}
          form={prøvingsdatoSkjema.field("verdi").getInputProps().form}
          name={prøvingsdatoSkjema.field("verdi").getInputProps().name}
          error={valgteRødDag ? UGYLDIG_PRØVINGSDATO : prøvingsdatoSkjema.field("verdi").error()}
          label="Vurder retten fra"
          size={"small"}
        />
      </DatePicker>

      <div aria-live="polite">
        {dagerFramITid !== null && dagerFramITid > 14 && (
          <InlineMessage status="warning" size="small">
            Prøvingsdato er {dagerFramITid} dager fram i tid
          </InlineMessage>
        )}
      </div>

      {selectedDay && !isSameDay(selectedDay, periodeDato) && (
        <>
          <TextField
            {...prøvingsdatoSkjema.field("begrunnelse").getInputProps()}
            error={prøvingsdatoSkjema.field("begrunnelse").error()}
            className={"my-2"}
            size={"small"}
            label={"Begrunnelse"}
          />
          <Button
            size={"small"}
            onClick={() => prøvingsdatoSkjema.submit()}
            loading={prøvingsdatoSkjema.formState.isSubmitting}
          >
            Lagre
          </Button>
        </>
      )}
    </div>
  );
}
