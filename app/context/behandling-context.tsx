import { PropsWithChildren, useState } from "react";
import { createContext } from "react";

import { PRØVINGSDATO_OPPLYSNINGSTYPE_ID } from "~/utils/behandling.utils";
import { isDatoVerdi } from "~/utils/type-guards";

import { components } from "../../openapi/behandling-typer";

interface IBehandlingContextType {
  behandling: components["schemas"]["Behandling"];
  forrigeBehandling?: components["schemas"]["Behandling"];
  prøvingsdatoOpplysning?: components["schemas"]["RedigerbareOpplysninger"];
  sistePrøvingsdato?: Date;
  visArvedeOpplysninger: boolean;
  setVisArvedeOpplysninger: (visArvedeOpplysninger: boolean) => void;
}

interface IBehandlingProviderType {
  behandling: components["schemas"]["Behandling"];
  forrigeBehandling?: components["schemas"]["Behandling"];
}

export const BehandlingContext = createContext<IBehandlingContextType | undefined>(undefined);

export function BehandlingProvider({
  children,
  behandling,
  forrigeBehandling,
}: PropsWithChildren<IBehandlingProviderType>) {
  const [visArvedeOpplysninger, setVisArvedeOpplysninger] = useState(true);
  const prøvingsdatoOpplysning = behandling.opplysninger.find(
    (opplysning) => opplysning.opplysningTypeId === PRØVINGSDATO_OPPLYSNINGSTYPE_ID,
  );

  const sistePrøvingsdatoOpplysningperiode = prøvingsdatoOpplysning?.perioder.at(-1);

  const harPrøvingsdato = prøvingsdatoOpplysning && sistePrøvingsdatoOpplysningperiode;

  return (
    <BehandlingContext.Provider
      value={{
        behandling,
        forrigeBehandling,
        prøvingsdatoOpplysning,
        sistePrøvingsdato:
          harPrøvingsdato && isDatoVerdi(sistePrøvingsdatoOpplysningperiode.verdi)
            ? new Date(sistePrøvingsdatoOpplysningperiode.verdi.verdi)
            : undefined,
        visArvedeOpplysninger,
        setVisArvedeOpplysninger,
      }}
    >
      {children}
    </BehandlingContext.Provider>
  );
}
