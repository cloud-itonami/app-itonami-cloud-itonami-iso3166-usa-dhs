export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dhs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dhscompliancenavigation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDhs" as const;
export const ONTOLOGY_DISPLAY_NAME = "DHS Compliance Navigation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Department of Homeland Security cybersecurity and supply-chain compliance requirements including CISA/SCRM eligibility, contract qualification, and regulatory phase tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dhs-compliance-navigation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceObligation": "entityId",
  "EligibilityAssessment": "entityId",
  "RegulatoryPhase": "entityId",
  "SupplyChainEntity": "entityId",
  "AuditLedgerEntry": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "submit-eligibility-assessment": {
    "objectType": "EligibilityAssessment",
    "primaryKey": "entityId"
  },
  "advance-regulatory-phase": {
    "objectType": "RegulatoryPhase",
    "primaryKey": "entityId"
  },
  "acknowledge-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
