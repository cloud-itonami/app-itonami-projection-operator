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
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    declarationUrl: {
      displayName: 'DeclarationUrl';
      multiplicity: false;
      nullable: false;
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
    managerNanoid: {
      displayName: 'ManagerNanoid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorNanoid: {
      displayName: 'OperatorNanoid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    storedBytes: {
      displayName: 'StoredBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    storedFileCount: {
      displayName: 'StoredFileCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Registers a new projection-operator artifact record with its kind declaration, origin provenance, nanoid identifiers, and stored file metrics.
   */
  export interface Params {
    readonly artifactKind: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationUrl: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly managerNanoid?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorNanoid: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly storedBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly storedFileCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new projection-operator artifact record with its kind declaration, origin provenance, nanoid identifiers, and stored file metrics.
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
 * Registers a new projection-operator artifact record with its kind declaration, origin provenance, nanoid identifiers, and stored file metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactKind
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationUrl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [managerNanoid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} operatorNanoid
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [storedBytes]
 * @param {ActionParam.PrimitiveType<"integer">} [storedFileCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProjectionOperator extends ActionDefinition<registerProjectionOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProjectionOperator';
    description: 'Registers a new projection-operator artifact record with its kind declaration, origin provenance, nanoid identifiers, and stored file metrics.';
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
