import { Heading, Tag } from "@navikt/ds-react";

import { VerdiMedTittel } from "~/components/verdi-med-tittel/VerdiMedTittel";
import { formaterTilNorskDato } from "~/utils/dato.utils";
import { formaterOpplysningVerdi } from "~/utils/opplysning.utils";

import { components as behandlingComponents } from "../../../openapi/behandling-typer";

interface IProps {
  status: behandlingComponents["schemas"]["SakStatus"];
}

export function GjeldendeVedtak({ status }: IProps) {
  // Opplysning "Meldeperiode"
  const sisteMeldeperiode = status.sisteMeldeperiode;

  // Opplysning "Antall dager som gjenstår"
  const antallDagerSomGjenstår = status.gjenståendeDager;

  return (
    <div className={"card card-raised my-4 p-4"}>
      <Heading className={"border-b border-ax-border-neutral-subtle pb-2"} size={"small"}>
        Gjeldende vedtak
      </Heading>

      <div className={"flex flex-wrap gap-8 pt-2"}>
        <>
          <VerdiMedTittel
            visBorder={false}
            label={"Har rett til dagpenger"}
            verdi={
              status.harLøpendeRett ? (
                <div>
                  <Tag variant={"outline"} data-color={"success"} size={"small"}>
                    Ja
                  </Tag>
                </div>
              ) : (
                <div>
                  <Tag variant={"outline"} data-color={"danger"} size={"small"}>
                    Nei
                  </Tag>
                </div>
              )
            }
          />
          <VerdiMedTittel
            visBorder={false}
            label={"Fra og med"}
            verdi={status.fraOgMed ? formaterTilNorskDato(status.fraOgMed) : "--"}
          />
          <VerdiMedTittel
            visBorder={false}
            label={"Til og med"}
            verdi={status.tilOgMed ? formaterTilNorskDato(status.tilOgMed) : "--"}
          />
        </>

        <VerdiMedTittel
          visBorder={false}
          label={"Sist beregnet meldeperiode"}
          verdi={
            sisteMeldeperiode
              ? formaterOpplysningVerdi({
                  fom: sisteMeldeperiode.fraOgMed,
                  tom: sisteMeldeperiode.tilOgMed
                    ? sisteMeldeperiode.tilOgMed
                    : sisteMeldeperiode.fraOgMed,
                  datatype: "periode",
                })
              : "--"
          }
        />

        <VerdiMedTittel
          visBorder={false}
          label={"Gjenstående"}
          verdi={
            antallDagerSomGjenstår !== undefined
              ? formaterOpplysningVerdi({
                  verdi: antallDagerSomGjenstår,
                  enhet: "dager",
                  datatype: "heltall",
                })
              : "--"
          }
        />
        {status.antallStønadsuker !== undefined && (
          <VerdiMedTittel
            visBorder={false}
            label={"Antall stønadsuker"}
            verdi={formaterOpplysningVerdi({
              verdi: status.antallStønadsuker,
              enhet: "uker",
              datatype: "heltall",
            })}
          />
        )}
        {status.fastsattArbeidstidPerUke !== undefined && (
          <VerdiMedTittel
            visBorder={false}
            label={"Fastsatt arbeidstid per uke"}
            verdi={formaterOpplysningVerdi({
              verdi: status.fastsattArbeidstidPerUke,
              enhet: "timer",
              datatype: "desimaltall",
            })}
          />
        )}
        {status.antallBarnSomGirRettTilBarnetillegg !== undefined && (
          <VerdiMedTittel
            visBorder={false}
            label={"Antall barn som gir rett til barnetillegg"}
            verdi={formaterOpplysningVerdi({
              verdi: status.antallBarnSomGirRettTilBarnetillegg,
              datatype: "heltall",
            })}
          />
        )}
        {status.underUtdanningEllerOpplæring !== undefined && (
          <VerdiMedTittel
            visBorder={false}
            label={"Under utdanning eller opplæring"}
            verdi={
              status.underUtdanningEllerOpplæring ? (
                <div>
                  <Tag variant={"outline"} data-color={"success"} size={"small"}>
                    Ja
                  </Tag>
                </div>
              ) : (
                <div>
                  <Tag variant={"outline"} data-color={"danger"} size={"small"}>
                    Nei
                  </Tag>
                </div>
              )
            }
          />
        )}
        {status.gjenståendeSanksjonsdager !== undefined && status.gjenståendeSanksjonsdager > 0 && (
          <VerdiMedTittel
            visBorder={false}
            label={"Gjenstående sanksjonsdager"}
            verdi={formaterOpplysningVerdi({
              verdi: status.gjenståendeSanksjonsdager,
              enhet: "dager",
              datatype: "heltall",
            })}
          />
        )}
        {status.gjenståendeBortfallsdager !== undefined && status.gjenståendeBortfallsdager > 0 && (
          <VerdiMedTittel
            visBorder={false}
            label={"Gjenstående bortfallsdager"}
            verdi={formaterOpplysningVerdi({
              verdi: status.gjenståendeBortfallsdager,
              enhet: "dager",
              datatype: "heltall",
            })}
          />
        )}
        {status.sistEndret && (
          <VerdiMedTittel
            visBorder={false}
            label={"Sist endret"}
            verdi={formaterTilNorskDato(status.sistEndret)}
          />
        )}
      </div>
    </div>
  );
}
