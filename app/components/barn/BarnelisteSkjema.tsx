import { Button, DatePicker, HStack, Textarea, useDatepicker, VStack } from "@navikt/ds-react";
import { FieldArray, FormProvider, useForm } from "@rvf/react-router";
import type { z } from "zod";

import { components } from "@/openapi/behandling-typer";
import {
  formaterTilBackendDato,
  maxGyldigTilOgMedDato,
  minGyldigFraOgMedDato,
} from "~/utils/dato.utils";
import { isBarneliste } from "~/utils/type-guards";
import { boolToStringbool, hentValideringForBarneperiode } from "~/utils/validering.util";

import { LoadingLink } from "../loading-link/LoadingLink";
import Barneskjema, { SkjemaBarn } from "./Barneskjema";

const defaultBarn = {
  kilde: "Saksbehandler" as const,
  fornavnOgMellomnavn: "",
  etternavn: "",
  fødselsdato: new Date().toISOString().split("T")[0],
  ident: "",
  oppholdsland: "NOR",
  forsørgeransvar: "" as const,
  kvalifiserer: "" as const,
  begrunnelse: "",
};

interface Props {
  behandlingId: string;
  sisteBarneperiode?: components["schemas"]["Barneliste"];
  periode?: components["schemas"]["Opplysningsperiode"];
  opplysningUrl: string;
}

interface BarnelisteSkjemaVerdier {
  _action: "opprett-barneliste-periode" | "endre-barneliste-periode";
  behandlingId: string;
  opplysningId?: string;
  soknadBarnId?: string;
  begrunnelse: string;
  gyldigFraOgMed: string;
  gyldigTilOgMed?: string;
  barn: SkjemaBarn[];
}

const BarnelisteSkjema = ({ behandlingId, sisteBarneperiode, periode, opplysningUrl }: Props) => {
  console.log(periode);
  const eksisterendeBarneliste =
    periode && isBarneliste(periode.verdi) ? periode.verdi : sisteBarneperiode;
  const barneliste: SkjemaBarn[] =
    eksisterendeBarneliste?.verdi.map((barn) => ({
      ...defaultBarn,
      ...barn,
      forsørgeransvar: boolToStringbool(barn.forsørgeransvar) ?? "",
      kvalifiserer: boolToStringbool(barn.kvalifiserer) ?? "",
    })) || [];

  const schema = hentValideringForBarneperiode();
  const defaultValues = {
    behandlingId,
    soknadBarnId: eksisterendeBarneliste?.søknadBarnId,
    begrunnelse: "",
    barn: barneliste,
  };
  const barnelisteForm = useForm<
    z.input<typeof schema>,
    z.output<typeof schema>,
    BarnelisteSkjemaVerdier,
    BarnelisteSkjemaVerdier
  >({
    method: "post",
    schema,
    submitSource: "state",
    defaultValues: periode
      ? {
          ...defaultValues,
          _action: "endre-barneliste-periode",
          opplysningId: periode.id,
          gyldigFraOgMed: periode.gyldigFraOgMed ?? "",
          gyldigTilOgMed: periode.gyldigTilOgMed,
        }
      : {
          ...defaultValues,
          _action: "opprett-barneliste-periode",
          gyldigFraOgMed: "",
        },
  });

  const gyldigFraOgMedDatepicker = useDatepicker({
    defaultSelected: periode?.gyldigFraOgMed ? new Date(periode.gyldigFraOgMed) : undefined,
    fromDate: minGyldigFraOgMedDato(),
    onDateChange: (date: Date | undefined) => {
      if (date) {
        const dato = formaterTilBackendDato(date);
        barnelisteForm.field("gyldigFraOgMed").setValue(dato);
      } else {
        barnelisteForm.field("gyldigFraOgMed").setValue("");
      }
    },
    toDate: maxGyldigTilOgMedDato(),
    onValidate: ({ isInvalid, isEmpty }) => {
      if (isInvalid) barnelisteForm.field("gyldigFraOgMed").setValue("Ugyldig dato");
      if (isEmpty) barnelisteForm.field("gyldigFraOgMed").setValue("");
    },
  });

  const gyldigTilOgMedDatepicker = useDatepicker({
    defaultSelected: periode?.gyldigTilOgMed ? new Date(periode.gyldigTilOgMed) : undefined,
    fromDate: gyldigFraOgMedDatepicker.selectedDay ?? minGyldigFraOgMedDato(),
    toDate: maxGyldigTilOgMedDato(),
    onDateChange: (dato) => {
      barnelisteForm
        .field("gyldigTilOgMed")
        .setValue(dato ? formaterTilBackendDato(dato) : undefined);
    },
    onValidate: ({ isInvalid, isEmpty }) => {
      if (isInvalid) barnelisteForm.field("gyldigTilOgMed").setValue("Ugyldig dato");
      if (isEmpty) barnelisteForm.field("gyldigTilOgMed").setValue(undefined);
    },
  });

  return (
    <FormProvider scope={barnelisteForm.scope()}>
      <form {...barnelisteForm.getFormProps()}>
        <VStack gap="space-8">
          <HStack gap="space-16" align="start">
            <DatePicker {...gyldigFraOgMedDatepicker.datepickerProps} dropdownCaption>
              <DatePicker.Input
                {...gyldigFraOgMedDatepicker.inputProps}
                error={barnelisteForm.field("gyldigFraOgMed").error()}
                label="Gyldig fra og med"
              />
            </DatePicker>
            <DatePicker {...gyldigTilOgMedDatepicker.datepickerProps} dropdownCaption>
              <DatePicker.Input
                {...gyldigTilOgMedDatepicker.inputProps}
                error={barnelisteForm.field("gyldigTilOgMed").error()}
                label="Gyldig til og med (valgfritt)"
              />
            </DatePicker>
          </HStack>
          <FieldArray scope={barnelisteForm.scope("barn")}>
            {(barneliste) => {
              return (
                <div className="flex-gap flex flex-wrap gap-4">
                  {barneliste.map((key, barn, index) => {
                    return (
                      <FormProvider key={key} scope={barn.scope()}>
                        <Barneskjema onDelete={() => barneliste.remove(index)} />
                      </FormProvider>
                    );
                  })}
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => barneliste.push({ ...defaultBarn })}
                  >
                    Legg til barn
                  </Button>
                </div>
              );
            }}
          </FieldArray>
          <Textarea
            {...barnelisteForm.getInputProps("begrunnelse")}
            label="Begrunnelse"
            error={barnelisteForm.field("begrunnelse").error()}
            minRows={3}
          />
          <div className="flex gap-2">
            <Button type="submit" loading={barnelisteForm.formState.isSubmitting}>
              Lagre
            </Button>
            <LoadingLink to={opplysningUrl} asButtonVariant={"secondary"}>
              Avbryt
            </LoadingLink>
          </div>
        </VStack>
      </form>
    </FormProvider>
  );
};

export default BarnelisteSkjema;
