export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-862" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-862-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.outpatientcliniccoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic862" as const;
export const ONTOLOGY_DISPLAY_NAME = "Outpatient Clinic Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC-862 medical and dental practice activities, modeling the clinic advisor-governor pipeline with append-only audit ledger and human-in-the-loop approval workflow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/outpatient-clinic-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClinicRequest": "requestId",
  "AdvisorOpinion": "opinionId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "entryId",
  "OperationPhase": "phaseId",
  "ApprovalRequest": "approvalId"
} as const;
export const ACTION_BINDINGS = {
  "submit-clinic-request": {
    "objectType": "ClinicRequest",
    "primaryKey": "requestId"
  },
  "generate-advisor-opinion": {
    "objectType": "AdvisorOpinion",
    "primaryKey": "opinionId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "create-approval-request": {
    "objectType": "ApprovalRequest",
    "primaryKey": "approvalId"
  },
  "resolve-approval-request": {
    "objectType": "ApprovalRequest",
    "primaryKey": "approvalId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
