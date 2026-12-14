import type { components } from "@/openapi/saksbehandling-typer";
import { hentPersonSaker } from "~/models/saksbehandling.server";

export type TildelOppgaveResponse = {
  data: components["schemas"]["TynnSak"][];
};

export async function action({ request }: { request: Request }) {
  const { ident } = await request.json();

  const result = await hentPersonSaker(request, ident);

  return result;
}
