import { RouterContextProvider } from "react-router";
import { expect, test } from "vitest";

import { loader } from "./routes/behandling.$behandlingId.dagpenger-rett._oppgave-oversikt.behandle";

test("omdirigerer gammel behandlingsoversikt til vilkårsvurderinger for samme oppgave og behandling", () => {
  const request = new Request("http://localhost/behandling/behandling-id/dagpenger-rett/behandle");
  const response = loader({
    request,
    url: new URL(request.url),
    pattern: "/behandling/:behandlingId/dagpenger-rett/behandle",
    params: { behandlingId: "behandling-id" },
    context: new RouterContextProvider(),
  });

  expect(response.status).toBe(302);
  expect(response.headers.get("Location")).toBe("/behandling/behandling-id/dagpenger-rett/vilkar");
});
