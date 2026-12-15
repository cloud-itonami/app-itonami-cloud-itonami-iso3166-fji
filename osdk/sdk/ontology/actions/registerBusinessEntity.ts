import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBusinessEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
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
    incorporationType: {
      displayName: 'IncorporationType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Create a new business registration record with the Fiji Registrar of Companies under the Companies Act 2015.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationType?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new business registration record with the Fiji Registrar of Companies under the Companies Act 2015.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBusinessEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBusinessEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new business registration record with the Fiji Registrar of Companies under the Companies Act 2015.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [incorporationType]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBusinessEntity extends ActionDefinition<registerBusinessEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBusinessEntity';
    description: 'Create a new business registration record with the Fiji Registrar of Companies under the Companies Act 2015.';
    displayName: 'Register Business Entity';
    modifiedEntities: {
      BusinessRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBusinessEntity.ParamsDefinition;
    rid: 'ri.action.register-business-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-business-entity';

    signatures: registerBusinessEntity.Signatures;
  };
  apiName: 'registerBusinessEntity';
  type: 'action';
  unsanitizedApiName: 'register-business-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBusinessEntity: registerBusinessEntity = {
  apiName: 'registerBusinessEntity',
  type: 'action',
  unsanitizedApiName: 'register-business-entity',
  osdkMetadata: $osdkMetadata,
};
