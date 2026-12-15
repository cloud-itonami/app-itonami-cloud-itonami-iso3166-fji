export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-fji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fjimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Fji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fiji Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Republic of Fiji public-sector market-entry compliance covering procurement thresholds, business registration, and TIN obligations under the Procurement Regulations 2010 and Comp" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fji-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegulation": "entityId",
  "BusinessRegistration": "entityId",
  "TaxpayerIdentification": "entityId",
  "ProcurementPhase": "entityId",
  "ComplianceGovernorCheck": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "issue-tin-registration": {
    "objectType": "TaxpayerIdentification",
    "primaryKey": "entityId"
  },
  "execute-governor-compliance-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
