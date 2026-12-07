import type { ShouldRevalidateFunctionArgs } from "react-router";

export function shouldRevalidateBehandling({
  currentUrl,
  nextUrl,
  formMethod,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  if (currentUrl.pathname === nextUrl.pathname && formMethod === undefined) {
    return false;
  }

  return defaultShouldRevalidate;
}
