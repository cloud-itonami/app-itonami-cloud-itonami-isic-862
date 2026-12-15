import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorOpinion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    opinionId: {
      displayName: 'OpinionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskFactors: {
      displayName: 'RiskFactors';
      multiplicity: false;
      nullable: false;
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
   * Invokes the ClinicAdvisor protocol to produce an advisory opinion for a linked clinic request.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly opinionId: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskFactors: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the ClinicAdvisor protocol to produce an advisory opinion for a linked clinic request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorOpinion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorOpinion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the ClinicAdvisor protocol to produce an advisory opinion for a linked clinic request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} opinionId
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} riskFactors
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorOpinion extends ActionDefinition<generateAdvisorOpinion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorOpinion';
    description: 'Invokes the ClinicAdvisor protocol to produce an advisory opinion for a linked clinic request.';
    displayName: 'Generate Advisor Opinion';
    modifiedEntities: {
      AdvisorOpinion: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorOpinion.ParamsDefinition;
    rid: 'ri.action.generate-advisor-opinion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-opinion';

    signatures: generateAdvisorOpinion.Signatures;
  };
  apiName: 'generateAdvisorOpinion';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-opinion';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorOpinion: generateAdvisorOpinion = {
  apiName: 'generateAdvisorOpinion',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-opinion',
  osdkMetadata: $osdkMetadata,
};
