import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appendedAt: {
      displayName: 'AppendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    correlationId: {
      displayName: 'CorrelationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventType: {
      displayName: 'EventType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storeBackend: {
      displayName: 'StoreBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a new entry to the append-only audit ledger, ensuring tamper-evident record of all decisions.
   */
  export interface Params {
    readonly appendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly correlationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payloadHash: ActionParam.PrimitiveType<'string'>;

    readonly storeBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new entry to the append-only audit ledger, ensuring tamper-evident record of all decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new entry to the append-only audit ledger, ensuring tamper-evident record of all decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appendedAt]
 * @param {ActionParam.PrimitiveType<"string">} correlationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} payloadHash
 * @param {ActionParam.PrimitiveType<"string">} [storeBackend]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditEntry extends ActionDefinition<appendAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditEntry';
    description: 'Appends a new entry to the append-only audit ledger, ensuring tamper-evident record of all decisions.';
    displayName: 'Append Audit Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-entry';

    signatures: appendAuditEntry.Signatures;
  };
  apiName: 'appendAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditEntry: appendAuditEntry = {
  apiName: 'appendAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-entry',
  osdkMetadata: $osdkMetadata,
};
