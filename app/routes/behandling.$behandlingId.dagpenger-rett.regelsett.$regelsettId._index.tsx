import { Navigate, useParams } from "react-router";

import { useBehandling } from "~/hooks/useBehandling";
import { alleRegelsett } from "~/utils/behandling.utils";

export default function RegelsettIndex() {
  const { regelsettId } = useParams();
  const { behandling } = useBehandling();
  const regelsett = alleRegelsett(behandling).find((sett) => sett.id === regelsettId);

  if (!regelsett) {
    throw new Error(`Finner ikke regelsett med id ${regelsettId}`);
  }

  const førsteOpplysning = behandling.opplysninger
    .filter(
      (opplysning) =>
        opplysning.synlig && regelsett.opplysninger.includes(opplysning.opplysningTypeId),
    )
    .reverse()[0];

  if (!førsteOpplysning) {
    throw new Error(`Finner ikke synlige opplysninger i regelsett ${regelsettId}`);
  }

  return (
    <Navigate
      to={`/behandling/${behandling.behandlingId}/dagpenger-rett/regelsett/${regelsettId}/opplysning/${førsteOpplysning.opplysningTypeId}`}
      replace
    />
  );
}
