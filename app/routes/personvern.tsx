import { ArrowLeftIcon } from "@navikt/aksel-icons";
import { BodyLong, Button, Heading, Link, Page, VStack } from "@navikt/ds-react";
import { Link as ReactRouterLink } from "react-router";

export default function Personvern() {
  return (
    <div className="h-[calc(100vh-48px)] overflow-y-auto">
      <div className="bg-ax-bg-brand-blue-soft py-8">
        <Page.Block width="text" gutters>
          <VStack gap="space-16">
            <Button
              as={ReactRouterLink}
              to={"/"}
              role="link"
              variant="tertiary"
              icon={<ArrowLeftIcon aria-hidden />}
              className="self-start"
            >
              Til forsiden
            </Button>
            <Heading size="xlarge">Personvern</Heading>
            <BodyLong className="font-semibold">
              Slik håndterer vi personvern og sikkerhet i Dagpenger saksbehandling
            </BodyLong>
          </VStack>
        </Page.Block>
      </div>

      <Page.Block width="text" className="flex flex-col gap-12 py-12" gutters>
        <VStack gap="space-16">
          <Heading size="large" level="2">
            Hva er Dagpenger saksbehandling (DP-sak)?
          </Heading>
          <BodyLong>
            Dagpenger saksbehandling (heretter forkortet til DP-sak) er et saksbehandlingssystem for
            å behandle dagpenger etter folketrygdloven kapittel 4 og tilhørende bestemmelser.
            Løsningen utvikles og driftes av{" "}
            <Link
              href="https://teamkatalog.nav.no/team/09db4c8b-69bc-4f9a-8446-d55c3a864faa"
              target="_blank"
            >
              Team Støtte til saksbehandler
            </Link>{" "}
            i Seksjon for arbeidsytelser i Ytelsesavdelingen.
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Dine rettigheter
          </Heading>
          <BodyLong className="flex flex-col">
            <span>
              Du har blant annet rett til innsyn i hvilke opplysninger vi har lagret om deg. Les mer
              her om dine rettigheter og hvordan du gjør krav på disse rettighetene.
            </span>
            <span>
              Se{" "}
              <Link
                href="https://navno.sharepoint.com/sites/intranett-hr/SitePages/Personvernerkl%C3%A6ring.aspx?or=WORD-WEB.BODY.NT&ct=1790149159702"
                target="_blank"
              >
                Personvernerklæring for ansatte i Arbeids- og velferdsetaten
              </Link>
              .
            </span>
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Behandlingsgrunnlag
          </Heading>
          <BodyLong className="flex flex-col gap-6">
            <span>
              Vi behandler opplysninger om navnet ditt, saksbehandler ID og enheten din for å
              behandle en sak i DP-sak. Behandlingen er nødvendig for å utøve offentlig myndighet og
              har grunnlag i personvernforordningen artikkel 6 nr. 1 bokstav e. Supplerende
              behandlingsgrunnlag er folketrygdloven kapittel 4.
            </span>
            <span>
              Behandlingsgrunnlaget for bruk av Innblikk er personvernforordningen artikkel 6 nr. 1
              bokstav f. Se nærmere om denne behandlingen nedenfor.
            </span>
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Personvernombudet
          </Heading>
          <BodyLong>
            Arbeids- og velferdsetaten har et{" "}
            <Link href="https://www.nav.no/personvern" target="_blank">
              personvernombud
            </Link>{" "}
            som skal ivareta personverninteressene, også til de ansatte. Personvernombudet kan gi
            råd og veiledning generelt om Navs behandling av personopplysninger og kan hjelpe deg
            med å ivareta dine personverninteresser.
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Klage til Datatilsynet
          </Heading>
          <BodyLong>
            Du har rett til å klage til Datatilsynet hvis du ikke er fornøyd med hvordan vi
            behandler personopplysninger om deg, eller hvis du mener behandlingen er i strid med
            personvernreglene. Ta først kontakt med vårt personvernombud. Informasjon om hvordan du
            går frem finner du på nettsidene til{" "}
            <Link href="https://www.datatilsynet.no/" target="_blank">
              Datatilsynet
            </Link>
            .
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Særskilt om bruk av “Innblikk”
          </Heading>
          <BodyLong className="flex flex-col gap-6">
            <span>
              Innblikk brukes av{" "}
              <Link
                href="https://teamkatalog.nav.no/team/09db4c8b-69bc-4f9a-8446-d55c3a864faa"
                target="_blank"
              >
                Team Støtte til saksbehandler
              </Link>{" "}
              for å måle saksbehandleradferd.{" "}
              <span className="font-semibold">Målingene er anonymiserte</span>, og kan ikke kobles
              til en konkret saksbehandler. Målingene er verdifulle, de gir innsikt og læring til
              Team Støtte til saksbehandler. På denne måten kan løsningen videreutvikles basert på
              bruksmønstre.
            </span>
            <span>
              Eksempler på målinger er navigasjon eller hvor lang tid saksbehandler bruker per steg
              i DP-sak. Dette med hensikt om å gjøre løsningen mer brukervennlig, effektiv og sikre
              god kvalitet i saksbehandling av dagpengesaker.
            </span>
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Hva er Innblikk?
          </Heading>
          <BodyLong>
            Innblikk (Umami) gir statistikk og analyse av hvordan DP-sak brukes. Innblikk bruker
            ikke informasjonskapsler, men henter inn opplysninger om nettleseren din for å lage en
            unik ID. Denne ID-en brukes for å skille deg fra andre brukere. For å hindre
            identifisering, bruker Innblikk en egenutviklet applikasjon som vasker bort deler av
            IP-adressen din før dataene sendes til verktøyet. Innblikk utvikles og driftes av{" "}
            <Link
              href="https://teamkatalog.nav.no/team/26dba481-fd96-40a8-b47d-b1ad0002bc74"
              target="_blank"
            >
              Team ResearchOps
            </Link>
            .
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Auditlogging i Innblikk
          </Heading>
          <BodyLong className="flex flex-col gap-6">
            <span>
              Når{" "}
              <Link
                href="https://teamkatalog.nav.no/team/09db4c8b-69bc-4f9a-8446-d55c3a864faa"
                target="_blank"
              >
                Team Støtte til saksbehandler
              </Link>{" "}
              bruker Innblikk, logges Nav-identen til den i teamet som kjører spørringene. Loggen
              over hvem som har kjørt hvilke spørringer brukes som en del av Team ResearchOps sin
              sikkerhetsrutine for å beskytte innsamlet data i Innblikk.
            </span>
            <span>
              Loggene brukes kun til statistikk, avvik og sikkerhetsformål. Eksempelvis i
              forbindelse med avvik for å se hvem som har gjort hvilke spørringer og har hatt
              tilgang til eventuelle personopplysninger som er innsamlet ved en feil.
            </span>
            <span>
              Personopplysningene dine deles ikke med andre aktører, men vil kunne deles med den
              registrerte dersom denne ber om innsyn etter personopplysningloven. Hjemmelen for
              denne behandlingen er personvernforordningen artikkel 32.
            </span>
          </BodyLong>
        </VStack>

        <VStack gap="space-16">
          <Heading size="large" level="2">
            Om retten til å protestere
          </Heading>
          <BodyLong className="flex flex-col gap-6">
            <span>
              Som saksbehandler i DP-sak utfører du oppgaver som Nav er pålagt gjennom
              folketrygdloven kapittel 4, Nav-loven § 4a mv. Behandlingsgrunnlaget vi bruker for å
              behandle ansattes personopplysninger i denne sammenheng er personvernforordningen
              artikkel 6 (1) bokstav f som tillater behandling av personopplysninger som er
              nødvendige for formål knyttet til de berettigede interessene Nav har for å utvikle
              løsningen.
            </span>
            <span>
              Dette behandlingsgrunnlaget gir den registrerte (den personopplysningene gjelder) rett
              til å protestere mot behandlingen etter personvernforordningen artikkel 21. Det betyr
              at du kan protestere mot behandlingen vi gjør av dine personopplysninger i Innblikk.
            </span>
            <span>
              Ved en protest ber vi om at du som saksbehandler argumenterer for at det er grunner
              knyttet til din særlige situasjon som tilsier at behandlingen må stanses.{" "}
              <Link
                href="https://teamkatalog.nav.no/team/09db4c8b-69bc-4f9a-8446-d55c3a864faa"
                target="_blank"
              >
                Team Støtte til saksbehandler
              </Link>{" "}
              vil da stanse behandlingen, med mindre det foreligger tvingende berettigede grunner
              for behandlingen som går foran dine interesser, rettigheter og friheter, jf.
              personvernforordningen artikkel 21. Protesten kan sendes til{" "}
              <Link href="mailto:nav.ytelsesavdelingen.kontroll.og.internasjonalt@nav.no">
                nav.ytelsesavdelingen.kontroll.og.internasjonalt@nav.no
              </Link>{" "}
              med din nærmeste leder på kopi.
            </span>
          </BodyLong>
        </VStack>
      </Page.Block>
    </div>
  );
}
