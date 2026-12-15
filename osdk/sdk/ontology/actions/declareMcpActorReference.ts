import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declareMcpActorReference {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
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
    implementationStatus: {
      displayName: 'ImplementationStatus';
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
    referencedInFile: {
      displayName: 'ReferencedInFile';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    toolCount: {
      displayName: 'ToolCount';
      multiplicity: false;
      nullable: false;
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
   * Register a new MCP actor definition that is referenced by AGENTS.md but not implemented in this repository.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly implementationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly nanoid: ActionParam.PrimitiveType<'string'>;

    readonly referencedInFile?: ActionParam.PrimitiveType<'string'> | null;

    readonly toolCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new MCP actor definition that is referenced by AGENTS.md but not implemented in this repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declareMcpActorReference.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declareMcpActorReference.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new MCP actor definition that is referenced by AGENTS.md but not implemented in this repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [implementationStatus]
 * @param {ActionParam.PrimitiveType<"string">} nanoid
 * @param {ActionParam.PrimitiveType<"string">} [referencedInFile]
 * @param {ActionParam.PrimitiveType<"integer">} toolCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface declareMcpActorReference extends ActionDefinition<declareMcpActorReference.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declareMcpActorReference';
    description: 'Register a new MCP actor definition that is referenced by AGENTS.md but not implemented in this repository.';
    displayName: 'Declare MCP Actor Reference';
    modifiedEntities: {
      McpActorDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: declareMcpActorReference.ParamsDefinition;
    rid: 'ri.action.declare-mcp-actor-reference';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-mcp-actor-reference';

    signatures: declareMcpActorReference.Signatures;
  };
  apiName: 'declareMcpActorReference';
  type: 'action';
  unsanitizedApiName: 'declare-mcp-actor-reference';
  osdkMetadata: typeof $osdkMetadata;
}

export const declareMcpActorReference: declareMcpActorReference = {
  apiName: 'declareMcpActorReference',
  type: 'action',
  unsanitizedApiName: 'declare-mcp-actor-reference',
  osdkMetadata: $osdkMetadata,
};
