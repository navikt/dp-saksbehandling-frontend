import { useQuery } from "@tanstack/react-query";

import type { components } from "../../openapi/saksbehandling-typer";
import { apiPost } from "./util";

export type TynnSak = components["schemas"]["TynnSak"];

async function fetchPersonSakListe(ident: string) {
  const url = `/api/person/sak-liste`;
  return apiPost<TynnSak[]>(url, { ident });
}

export function usePersonSakListe(ident: string) {
  const { data, isFetching } = useQuery<TynnSak[]>({
    queryKey: ["person-sak-liste", ident],
    queryFn: () => fetchPersonSakListe(ident),
    staleTime: 20 * 60 * 1000, // 20 minutes
  });

  return {
    saker: data ?? [],
    isFetching,
  };
}
