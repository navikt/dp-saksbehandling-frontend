import { LoaderFunctionArgs, redirect } from "react-router";

export function loader({ params }: LoaderFunctionArgs) {
  return redirect(`/behandling/${params.behandlingId}/dagpenger-rett/vilkar`);
}
