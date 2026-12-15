import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-862 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClinicRequest = defineObject({
  apiName: "ClinicRequest",
  displayName: "Clinic Request",
  pluralDisplayName: "Clinic Requests",
  description: "An incoming outpatient coordination request that enters the intake pipeline for triage and routing.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    patientRef: str(),
    serviceCategory: str(),
    urgencyLevel: int(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorOpinion = defineObject({
  apiName: "AdvisorOpinion",
  displayName: "Advisor Opinion",
  pluralDisplayName: "Advisor Opinions",
  description: "The advisory output produced by the ClinicAdvisor protocol for a given clinic request.",
  primaryKeyPropertyApiName: "opinionId",
  titlePropertyApiName: "opinionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    opinionId: str(),
    recommendation: str(),
    confidenceScore: dbl(),
    riskFactors: str(),
    generatedAt: ts(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The decision fact produced by the Governor after evaluating an advisory opinion, determining commit, hold, or approval-required.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    governorId: str(),
    rationale: str(),
    decidedAt: ts(),
    opinionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the clinicops.store audit ledger capturing every commit, hold, and approval-rejected decision fact.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    correlationId: str(),
    payloadHash: str(),
    appendedAt: ts(),
    storeBackend: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationPhase = defineObject({
  apiName: "OperationPhase",
  displayName: "Operation Phase",
  pluralDisplayName: "Operation Phases",
  description: "A named phase in the clinic operation StateGraph pipeline (intake, advise, govern, decide, commit, hold, request-approval).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    requiresCheckpoint: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRequest = defineObject({
  apiName: "ApprovalRequest",
  displayName: "Approval Request",
  pluralDisplayName: "Approval Requests",
  description: "A human-in-the-loop approval request created when the Governor escalates an operation via interrupt-before request-approval.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    escalatedFrom: str(),
    approverRole: str(),
    status: str(),
    resolvedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestHasOpinion = defineLink({
  apiName: "requestHasOpinion",
  one: {
    object: objClinicRequest,
    metadata: {
      apiName: "opinions",
      displayName: "opinions",
      pluralDisplayName: "opinions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorOpinion,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkOpinionEvaluatedByGovernance = defineLink({
  apiName: "opinionEvaluatedByGovernance",
  one: {
    object: objAdvisorOpinion,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "evaluatedOpinion",
      displayName: "evaluatedOpinion",
      pluralDisplayName: "evaluatedOpinion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "opinionId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkDecisionEscalatedToApproval = defineLink({
  apiName: "decisionEscalatedToApproval",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "approvalRequests",
      displayName: "approvalRequests",
      pluralDisplayName: "approvalRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalRequest,
    metadata: {
      apiName: "escalatingDecision",
      displayName: "escalatingDecision",
      pluralDisplayName: "escalatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperationContainsPhase = defineLink({
  apiName: "operationContainsPhase",
  one: {
    object: objClinicRequest,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationPhase,
    metadata: {
      apiName: "containingRequest",
      displayName: "containingRequest",
      pluralDisplayName: "containingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const actionSubmitClinicRequest = defineCreateObjectAction({
  objectType: objClinicRequest,
  apiName: "submit-clinic-request",
  displayName: "Submit Clinic Request",
  description: "Creates a new ClinicRequest and initiates the intake phase of the operation pipeline.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    patientRef: reqStr(),
    serviceCategory: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorOpinion = defineCreateObjectAction({
  objectType: objAdvisorOpinion,
  apiName: "generate-advisor-opinion",
  displayName: "Generate Advisor Opinion",
  description: "Invokes the ClinicAdvisor protocol to produce an advisory opinion for a linked clinic request.",
  status: "active",
  parameterConfiguration: {
    opinionId: reqStr(),
    recommendation: reqStr(),
    confidenceScore: reqDbl(),
    riskFactors: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Records a Governor decision (commit, hold, request-approval, or approval-rejected) for an advisory opinion.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    governorId: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new entry to the append-only audit ledger, ensuring tamper-evident record of all decisions.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    correlationId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateApprovalRequest = defineCreateObjectAction({
  objectType: objApprovalRequest,
  apiName: "create-approval-request",
  displayName: "Create Approval Request",
  description: "Creates a human-in-the-loop approval request when a governance decision requires escalation.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    escalatedFrom: reqStr(),
    approverRole: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveApprovalRequest = defineCreateObjectAction({
  objectType: objApprovalRequest,
  apiName: "resolve-approval-request",
  displayName: "Resolve Approval Request",
  description: "Marks an approval request as approved or rejected, enabling checkpoint-based pipeline resume.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    escalatedFrom: reqStr(),
    approverRole: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
