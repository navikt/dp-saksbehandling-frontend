import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useNavigation } from "react-router";

import { useGlobalAlerts } from "~/hooks/useGlobalAlerts";
import { hentBehandlingUrl } from "~/utils/oppgave.utils";

import {
  fetchOppgaver,
  leggTilbakeOppgaveFetch,
  OppgaveListeData,
  returnerTilSaksbehandlerFetch,
  tildelOppgaveFetch,
} from "./oppgave";
import { ApiError } from "./util";

export const oppgaverQueryKey = (searchParams: URLSearchParams) =>
  [
    "oppgaver",
    Array.from(searchParams.entries()).reduce(
      (acc, [key]) => ({ ...acc, [key]: searchParams.getAll(key) }),
      {},
    ),
  ] as const;

export function useOppgaverQuery(searchParams: URLSearchParams) {
  const { data, isLoading, isFetching } = useQuery<OppgaveListeData>({
    queryKey: oppgaverQueryKey(searchParams),
    queryFn: () => fetchOppgaver(searchParams),
    placeholderData: keepPreviousData,
  });

  return {
    oppgaver: data?.oppgaver ?? [],
    totaltAntallOppgaver: data?.totaltAntallOppgaver ?? 0,
    isLoading,
    isFetching,
  };
}

export function useTildelOppgaveMutation() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const { addAlert } = useGlobalAlerts();

  const mutation = useMutation({
    mutationFn: tildelOppgaveFetch,
    onSuccess: async ({ data }, payload) => {
      await navigate(
        hentBehandlingUrl({
          behandlingId: payload.behandlingId,
          behandlingType: data.behandlingType,
          tilstand: data.nyTilstand,
        }),
      );
      await queryClient.invalidateQueries({ queryKey: ["oppgaver"] });
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        addAlert({
          variant: "error",
          title: error.title || "Kunne ikke åpne oppgave",
          body: error.detail || error.message,
          service: error.service,
        });
        return;
      }

      addAlert({
        variant: "error",
        title: "Kunne ikke åpne oppgave",
        body: "Noe gikk galt ved tildeling av oppgaven.",
      });
    },
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending || navigation.state === "loading",
  };
}

export function useLeggTilbakeOppgaveMutation() {
  const queryClient = useQueryClient();
  const { addAlert } = useGlobalAlerts();

  const mutation = useMutation({
    mutationFn: leggTilbakeOppgaveFetch,
    onSuccess: async () => {
      // Invalidate cache after mutation settles
      await queryClient.invalidateQueries({ queryKey: ["oppgaver"] });
      addAlert({
        variant: "success",
        title: "Oppgave lagt tilbake",
        body: "Oppgaven er nå lagt tilbake til saksbehandler.",
      });
    },
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
  };
}

export function useReturnerTilSaksbehandlerMutation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: returnerTilSaksbehandlerFetch,
    onSuccess: () => {
      // Invalidate cache after mutation settles
      return queryClient.invalidateQueries({ queryKey: ["oppgaver"] });
    },
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
  };
}
