import createClient from "openapi-fetch";

import { getSaksbehandlingOboToken } from "~/utils/auth.utils.server";
import { getEnv } from "~/utils/env.utils";
import { getErrorAlert, handleError } from "~/utils/error-response.utils";
import { getHeaders } from "~/utils/fetch.utils";
import { parseSearchParamsToOpenApiQuery } from "~/utils/type-guards";

import { components, paths } from "../../openapi/saksbehandling-typer";

const saksbehandlerClient = createClient<paths>({ baseUrl: getEnv("DP_SAKSBEHANDLING_URL") });

export async function hentOppgaver(request: Request, urlSearchParams: URLSearchParams) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const queryParams =
    parseSearchParamsToOpenApiQuery<paths["/oppgave"]["get"]["parameters"]["query"]>(
      urlSearchParams,
    );

  const { data, error, response } = await saksbehandlerClient.GET("/oppgave", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      query: queryParams,
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentOppgaver()");
}

export async function hentOppgave(request: Request, oppgaveId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET("/oppgave/{oppgaveId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { oppgaveId },
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentOppgave()");
}

export async function hentOppgaveForBehandlingId(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET(
    "/behandling/{behandlingId}/oppgave",
    {
      headers: getHeaders(onBehalfOfToken),
      params: {
        path: { behandlingId },
      },
    },
  );

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentOppgaveForBehandlingId()");
}

export async function hentInnsending(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET("/innsending/{behandlingId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentInnsending()");
}

export async function hentOppfolging(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET("/oppfolging/{behandlingId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentOppfolging()");
}

export async function redigerOppfolging(
  request: Request,
  behandlingId: string,
  body: components["schemas"]["RedigerOppfolgingRequest"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppfolging/{behandlingId}", {
    headers: getHeaders(onBehalfOfToken),
    body,
    params: {
      path: { behandlingId },
    },
  });
}

export async function ferdigstillOppfolging(
  request: Request,
  body: components["schemas"]["FerdigstillOppfolgingRequest"],
  behandlingId: string,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppfolging/{behandlingId}/ferdigstill", {
    headers: getHeaders(onBehalfOfToken),
    body,
    params: {
      path: { behandlingId },
    },
  });
}

export async function hentTilbakekreving(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET(
    "/tilbakekreving/{behandlingId}",
    {
      headers: getHeaders(onBehalfOfToken),
      params: {
        path: { behandlingId },
      },
    },
  );

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentTilbakekreving()");
}

export async function ferdigstillInnsending(
  request: Request,
  body: components["schemas"]["FerdigstillInnsendingRequest"],
  behandlingId: string,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/innsending/{behandlingId}/ferdigstill", {
    headers: getHeaders(onBehalfOfToken),
    body,
    params: {
      path: {
        behandlingId,
      },
    },
  });
}

export async function hentKlage(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { response, data, error } = await saksbehandlerClient.GET("/klage/{behandlingId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentKlage()");
}

export async function ferdigstillKlage(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/klage/{behandlingId}/ferdigstill", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });
}

export async function ferdigstillBehandlingKlage(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/klage/{behandlingId}/ferdigstill-behandling", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });
}

export async function avbrytKlage(
  request: Request,
  behandlingId: string,
  aarsak: components["schemas"]["AvbrytKlageAarsak"],
  notat?: string,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.POST("/klage/{behandlingId}/avbryt", {
    headers: getHeaders(onBehalfOfToken),
    body: { aarsak, ...(notat === "" ? {} : { notat }) },
    params: {
      path: { behandlingId },
    },
  });
}

export async function opprettKlage(request: Request, body: components["schemas"]["OpprettKlage"]) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.POST("/klage/opprett-manuelt", {
    headers: getHeaders(onBehalfOfToken),
    body,
  });
}

export async function opprettOppfolging(
  request: Request,
  body: components["schemas"]["OpprettOppfolgingRequest"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.POST("/oppfolging", {
    headers: getHeaders(onBehalfOfToken),
    body,
  });
}

export async function lagreKlageOpplysning(
  request: Request,
  behandlingId: string,
  opplysningId: string,
  OppdaterKlageOpplysning: components["schemas"]["OppdaterKlageOpplysning"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/klage/{behandlingId}/opplysning/{opplysningId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId, opplysningId },
    },
    body: {
      ...OppdaterKlageOpplysning,
    },
  });
}

export async function hentNesteOppgave(request: Request, aktivtOppgaveSok: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/neste", {
    headers: getHeaders(onBehalfOfToken),
    body: { queryParams: aktivtOppgaveSok },
  });
}

export async function tildelOppgave(request: Request, oppgaveId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/tildel", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { oppgaveId },
    },
  });
}

export async function leggTilbakeOppgave(
  request: Request,
  oppgaveId: string,
  årsak: components["schemas"]["LeggTilbakeAarsak"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/legg-tilbake", {
    headers: getHeaders(onBehalfOfToken),
    body: {
      aarsak: årsak,
    },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function utsettOppgave(
  request: Request,
  oppgaveId: string,
  utsettTilDato: string,
  beholdOppgave: boolean,
  paaVentAarsak: components["schemas"]["UtsettOppgaveAarsak"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/utsett", {
    headers: getHeaders(onBehalfOfToken),
    body: { utsettTilDato, beholdOppgave, aarsak: paaVentAarsak },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function avbrytOppgave(
  request: Request,
  oppgaveId: string,
  aarsak: components["schemas"]["AvbrytOppgaveAarsak"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);

  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/avbryt", {
    headers: getHeaders(onBehalfOfToken),
    body: { aarsak },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function ferdigstillOppgave(request: Request, oppgaveId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/ferdigstill", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { oppgaveId },
    },
  });
}

export async function sendOppgaveTilKontroll(
  request: Request,
  oppgaveId: string,
  årsak: components["schemas"]["KvalitetskontrollAarsak"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);

  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/send-til-kontroll", {
    headers: getHeaders(onBehalfOfToken),
    body: {
      aarsak: årsak,
    },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function returnerOppgaveTilSaksbehandler(
  request: Request,
  oppgaveId: string,
  årsak: components["schemas"]["ReturnerTilSaksbehandlingAarsak"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/returner-til-saksbehandler", {
    headers: getHeaders(onBehalfOfToken),
    body: { aarsak: årsak },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function lagreNotat(request: Request, oppgaveId: string, notat: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const trimmetNotat = notat.trim();

  if (trimmetNotat) {
    return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/notat", {
      headers: getHeaders(onBehalfOfToken),
      body: { tekst: trimmetNotat },
      params: {
        path: { oppgaveId },
      },
    });
  } else {
    return await saksbehandlerClient.DELETE("/oppgave/{oppgaveId}/notat", {
      headers: getHeaders(onBehalfOfToken),
      params: {
        path: { oppgaveId },
      },
    });
  }
}

export async function lagreArbeidsnotat(
  request: Request,
  oppgaveId: string,
  arbeidsnotat: string,
  forventetVersjon: number,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);

  let ret = await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/arbeidsnotat", {
    headers: getHeaders(onBehalfOfToken),
    body: { forventetVersjon, tekst: arbeidsnotat },
    params: {
      path: { oppgaveId },
    },
  });

  console.log("lagreArbeidsnotat", ret);
  
  return ret;
}

export async function lagreMeldingOmVedtak(
  request: Request,
  oppgaveId: string,
  meldingOmVedtakKilde: components["schemas"]["MeldingOmVedtakKilde"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/melding-om-vedtak-kilde", {
    headers: getHeaders(onBehalfOfToken),
    body: { meldingOmVedtakKilde },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function lagreGodkjentBrevIGosys(
  request: Request,
  oppgaveId: string,
  kontrollert: components["schemas"]["KontrollertBrev"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/kontrollert-brev", {
    headers: getHeaders(onBehalfOfToken),
    body: { kontrollert },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function sokPerson(request: Request, ident: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.POST("/person/personId", {
    headers: getHeaders(onBehalfOfToken),
    body: { ident },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i sokPerson()");
}

export async function hentPersonOppgaver(request: Request, ident: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.POST("/person/oppgaver", {
    headers: getHeaders(onBehalfOfToken),
    body: { ident },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentPersonOppgaver()");
}

export async function hentPersonOversikt(request: Request, personId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.GET("/person/{personId}", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { personId },
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentPersonOversikt()");
}

export async function hentPersonSaker(request: Request, ident: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.POST("/person/sak-liste", {
    headers: getHeaders(onBehalfOfToken),
    body: { ident },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentPersonSaker()");
}

export async function hentOppgaveIdForBehandling(request: Request, behandlingId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.GET("/behandling/{behandlingId}/oppgaveId", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      path: { behandlingId },
    },
  });
}

export async function hentMeldingOmVedtakHtml(request: Request, oppgaveId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.GET(
    "/oppgave/{oppgaveId}/melding-om-vedtak/html",
    {
      headers: getHeaders(onBehalfOfToken),
      params: {
        path: { oppgaveId },
      },
    },
  );

  if (data) {
    return data;
  }

  return getErrorAlert(error, response, "warn", "warning");
}

export async function lagreMeldingOmVedtakUtvidetBeskrivelse(
  request: Request,
  oppgaveId: string,
  brevblokkId: string,
  utvidetBeskrivelse: string,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT(
    "/oppgave/{oppgaveId}/melding-om-vedtak/utvidet-beskrivelse/{brevblokkId}",
    {
      headers: getHeaders(onBehalfOfToken),
      body: { tekst: utvidetBeskrivelse },
      params: {
        path: { oppgaveId, brevblokkId },
      },
    },
  );
}

export async function lagreMeldingOmVedtakBrevVariant(
  request: Request,
  oppgaveId: string,
  brevVariant: components["schemas"]["MeldingOmVedtakBrevVariant"],
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/oppgave/{oppgaveId}/melding-om-vedtak/brev-variant", {
    headers: getHeaders(onBehalfOfToken),
    body: { brevVariant },
    params: {
      path: { oppgaveId },
    },
  });
}

export async function hentStatistikk(request: Request, urlSearchParams: URLSearchParams) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const queryParams =
    parseSearchParamsToOpenApiQuery<paths["/produksjonsstatistikk"]["get"]["parameters"]["query"]>(
      urlSearchParams,
    );

  const { data, error, response } = await saksbehandlerClient.GET("/produksjonsstatistikk", {
    headers: getHeaders(onBehalfOfToken),
    params: {
      query: queryParams,
    },
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentStatistikk()");
}

export async function hentAlleEmneknagger(request: Request) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  const { data, error, response } = await saksbehandlerClient.GET("/emneknagger", {
    headers: getHeaders(onBehalfOfToken),
  });

  if (data) {
    return data;
  }

  handleError(error, response, "Uhåndtert feil i hentAlleEmneknagger()");
}

export async function flyttBehandlingTilNySak(
  request: Request,
  behandlingId: string,
  personIdent: string,
) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.POST("/behandling/{behandlingId}/flytt-til-ny-sak", {
    headers: getHeaders(onBehalfOfToken),
    body: { ident: personIdent },
    params: {
      path: { behandlingId },
    },
  });
}

export async function flyttKlageTilAnnenSak(request: Request, behandlingId: string, sakId: string) {
  const onBehalfOfToken = await getSaksbehandlingOboToken(request);
  return await saksbehandlerClient.PUT("/klage/{behandlingId}/flytt-til-annen-sak", {
    headers: getHeaders(onBehalfOfToken),
    body: { sakId },
    params: {
      path: { behandlingId },
    },
  });
}
