/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export enum Datotype {
  DatoAvsRetur = 'DATO_AVS_RETUR',
  DatoDokument = 'DATO_DOKUMENT',
  DatoEkspedert = 'DATO_EKSPEDERT',
  DatoJournalfoert = 'DATO_JOURNALFOERT',
  DatoLest = 'DATO_LEST',
  DatoOpprettet = 'DATO_OPPRETTET',
  DatoRegistrert = 'DATO_REGISTRERT',
  DatoSendtPrint = 'DATO_SENDT_PRINT'
}

export enum SkjermingType {
  Feil = 'FEIL',
  Pol = 'POL'
}

export enum Variantformat {
  Arkiv = 'ARKIV',
  Fullversjon = 'FULLVERSJON',
  Original = 'ORIGINAL',
  Produksjon = 'PRODUKSJON',
  ProduksjonDlf = 'PRODUKSJON_DLF',
  Sladdet = 'SLADDET'
}

export type JournalpostQueryVariables = Exact<{
  journalpostId: string;
}>;


export type JournalpostQuery = { journalpost: { journalpostId: string, tittel: string | null, relevanteDatoer: Array<{ dato: string, datotype: Datotype } | null> | null, dokumenter: Array<{ dokumentInfoId: string, tittel: string | null, brevkode: string | null, originalJournalpostId: string | null, dokumentvarianter: Array<{ variantformat: Variantformat, saksbehandlerHarTilgang: boolean, skjerming: SkjermingType | null } | null> } | null> | null } | null };


export const JournalpostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"journalpost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"journalpostId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"journalpost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"journalpostId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"journalpostId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"journalpostId"}},{"kind":"Field","name":{"kind":"Name","value":"tittel"}},{"kind":"Field","name":{"kind":"Name","value":"relevanteDatoer"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dato"}},{"kind":"Field","name":{"kind":"Name","value":"datotype"}}]}},{"kind":"Field","name":{"kind":"Name","value":"dokumenter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dokumentInfoId"}},{"kind":"Field","name":{"kind":"Name","value":"tittel"}},{"kind":"Field","name":{"kind":"Name","value":"brevkode"}},{"kind":"Field","name":{"kind":"Name","value":"originalJournalpostId"}},{"kind":"Field","name":{"kind":"Name","value":"dokumentvarianter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"variantformat"}},{"kind":"Field","name":{"kind":"Name","value":"saksbehandlerHarTilgang"}},{"kind":"Field","name":{"kind":"Name","value":"skjerming"}}]}}]}}]}}]}}]} as unknown as DocumentNode<JournalpostQuery, JournalpostQueryVariables>;