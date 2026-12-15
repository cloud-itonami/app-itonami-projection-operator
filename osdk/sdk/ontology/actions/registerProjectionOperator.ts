import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProjectionOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactKind: {
      displayName: 'ArtifactKind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaredUrl: {
      displayName: 'DeclaredUrl';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nanoid: {
      displayName: 'Nanoid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRevision: {
      displayName: 'SourceRevision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceTree: {
      displayName: 'SourceTree';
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
   * Create a new projection operator record from source repository metadata, verifying tree hash reconciliation.
   */
  export interface Params {
    readonly artifactKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly nanoid: ActionParam.PrimitiveType<'string'>;

    readonly sourceRevision: ActionParam.PrimitiveType<'string'>;

    readonly sourceTree: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new projection operator record from source repository metadata, verifying tree hash reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProjectionOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProjectionOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new projection operator record from source repository metadata, verifying tree hash reconciliation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactKind]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declaredUrl]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicRev5Code]
 * @param {ActionParam.PrimitiveType<"string">} nanoid
 * @param {ActionParam.PrimitiveType<"string">} sourceRevision
 * @param {ActionParam.PrimitiveType<"string">} sourceTree
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProjectionOperator extends ActionDefinition<registerProjectionOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProjectionOperator';
    description: 'Create a new projection operator record from source repository metadata, verifying tree hash reconciliation.';
    displayName: 'Register Projection Operator';
    modifiedEntities: {
      ProjectionOperatorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProjectionOperator.ParamsDefinition;
    rid: 'ri.action.register-projection-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-projection-operator';

    signatures: registerProjectionOperator.Signatures;
  };
  apiName: 'registerProjectionOperator';
  type: 'action';
  unsanitizedApiName: 'register-projection-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProjectionOperator: registerProjectionOperator = {
  apiName: 'registerProjectionOperator',
  type: 'action',
  unsanitizedApiName: 'register-projection-operator',
  osdkMetadata: $osdkMetadata,
};
