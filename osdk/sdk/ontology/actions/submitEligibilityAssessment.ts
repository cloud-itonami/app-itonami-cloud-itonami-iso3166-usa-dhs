import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEligibilityAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentResult: {
      displayName: 'AssessmentResult';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a new eligibility assessment against a supply chain entity for CISA/SCRM qualification.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new eligibility assessment against a supply chain entity for CISA/SCRM qualification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEligibilityAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEligibilityAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new eligibility assessment against a supply chain entity for CISA/SCRM qualification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} assessmentResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEligibilityAssessment extends ActionDefinition<submitEligibilityAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEligibilityAssessment';
    description: 'Record a new eligibility assessment against a supply chain entity for CISA/SCRM qualification.';
    displayName: 'Submit Eligibility Assessment';
    modifiedEntities: {
      EligibilityAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEligibilityAssessment.ParamsDefinition;
    rid: 'ri.action.submit-eligibility-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-eligibility-assessment';

    signatures: submitEligibilityAssessment.Signatures;
  };
  apiName: 'submitEligibilityAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-eligibility-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEligibilityAssessment: submitEligibilityAssessment = {
  apiName: 'submitEligibilityAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-eligibility-assessment',
  osdkMetadata: $osdkMetadata,
};
