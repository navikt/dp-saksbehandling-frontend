import { ExternalLinkIcon } from "@navikt/aksel-icons";
import { Link, List } from "@navikt/ds-react";

import { getEnv } from "~/utils/env.utils";

const eksterneLenker = [
  {
    url: getEnv("MODIA_URL"),
    text: "MODIA",
  },
  {
    url: getEnv("DAGPENGER_NORGE_URL"),
    text: "Dagpenger Norge",
  },
  {
    url: "https://navno.sharepoint.com/:w:/r/sites/44/NAYDP/_layouts/15/Doc.aspx?sourcedoc=%7B1229D944-7777-4295-A3BD-CD076B4372C1%7D&file=Forslag-maltekster---nytt-system.docx&action=default&mobileredirect=true&share=cQpE2SkSd3eVQqO9zQdrQ3LBEgUDVlP3Gjyt0xk1WYEO5OXB-A",
    text: "Forslag til maltekster - nytt system",
  },
  {
    url: "https://navno.sharepoint.com/sites/44/NAYDP/_layouts/15/Doc.aspx?sourcedoc=%7Bbf8ca818-b827-4ca6-b873-28cc61001792%7D&action=view&wd=target%28DP-%20SAK.one%7C46248ae7-6eda-4179-aab2-940f75000076%2FSamordning%20av%20ytelse%7C2c0a9477-22fd-428f-98be-08690158dca3%2F%29&wdorigin=NavigationUrl",
    text: "Dagpengeboka - nytt saksbehandlingssystem",
  },
  {
    url: getEnv("GOSYS_URL"),
    text: "GOSYS (fungerer i SKSS)",
  },
  {
    url: getEnv("ARBEID_INNTEKT_URL"),
    text: "Inntekt og arbeidsforhold (fungerer i SKSS)",
  },
];

export function FagsystemLenker() {
  return (
    <List as="ul" size="small">
      {eksterneLenker.map(
        (lenke) =>
          lenke.url && (
            <List.Item key={lenke.url} icon={<ExternalLinkIcon aria-hidden />}>
              <Link href={lenke.url} target="_blank">
                {lenke.text}
              </Link>
            </List.Item>
          ),
      )}
    </List>
  );
}
