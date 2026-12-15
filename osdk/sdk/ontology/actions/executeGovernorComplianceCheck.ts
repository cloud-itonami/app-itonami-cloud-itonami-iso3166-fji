import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernorComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    findings: {
      displayName: 'Findings';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulationsReferenced: {
      displayName: 'RegulationsReferenced';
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
   * Run the Market-Entry Compliance Governor check against Procurement Regulations 2010 thresholds for a procurement phase.
   */
  export interface Params {
    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findings: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly regulationsReferenced?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the Market-Entry Compliance Governor check against Procurement Regulations 2010 thresholds for a procurement phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernorComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernorComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the Market-Entry Compliance Governor check against Procurement Regulations 2010 thresholds for a procurement phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findings
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} [regulationsReferenced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernorComplianceCheck extends ActionDefinition<executeGovernorComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernorComplianceCheck';
    description: 'Run the Market-Entry Compliance Governor check against Procurement Regulations 2010 thresholds for a procurement phase.';
    displayName: 'Execute Governor Compliance Check';
    modifiedEntities: {
      ComplianceGovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernorComplianceCheck.ParamsDefinition;
    rid: 'ri.action.execute-governor-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governor-compliance-check';

    signatures: executeGovernorComplianceCheck.Signatures;
  };
  apiName: 'executeGovernorComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'execute-governor-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernorComplianceCheck: executeGovernorComplianceCheck = {
  apiName: 'executeGovernorComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'execute-governor-compliance-check',
  osdkMetadata: $osdkMetadata,
};
