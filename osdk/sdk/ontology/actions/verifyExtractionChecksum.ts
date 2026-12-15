import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyExtractionChecksum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checksumVerified: {
      displayName: 'ChecksumVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPath: {
      displayName: 'TargetPath';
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
   * Re-verify the checksum of an extracted file against the source tree hash to confirm integrity.
   */
  export interface Params {
    readonly checksumVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fileSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly targetPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify the checksum of an extracted file against the source tree hash to confirm integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyExtractionChecksum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyExtractionChecksum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify the checksum of an extracted file against the source tree hash to confirm integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [checksumVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"integer">} fileSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"string">} targetPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyExtractionChecksum extends ActionDefinition<verifyExtractionChecksum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyExtractionChecksum';
    description: 'Re-verify the checksum of an extracted file against the source tree hash to confirm integrity.';
    displayName: 'Verify Extraction Checksum';
    modifiedEntities: {
      ExtractionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyExtractionChecksum.ParamsDefinition;
    rid: 'ri.action.verify-extraction-checksum';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-extraction-checksum';

    signatures: verifyExtractionChecksum.Signatures;
  };
  apiName: 'verifyExtractionChecksum';
  type: 'action';
  unsanitizedApiName: 'verify-extraction-checksum';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyExtractionChecksum: verifyExtractionChecksum = {
  apiName: 'verifyExtractionChecksum',
  type: 'action',
  unsanitizedApiName: 'verify-extraction-checksum',
  osdkMetadata: $osdkMetadata,
};
