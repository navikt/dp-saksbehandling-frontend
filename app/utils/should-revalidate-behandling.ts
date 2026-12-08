import type { ShouldRevalidateFunctionArgs } from "react-router";

export function shouldRevalidateBehandling({
  currentParams,
  nextParams,
  formMethod,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  if (currentParams.behandlingId === nextParams.behandlingId && formMethod === undefined) {
    return false;
  }

  return defaultShouldRevalidate;
}
