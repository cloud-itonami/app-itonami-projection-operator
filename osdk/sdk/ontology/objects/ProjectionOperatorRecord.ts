import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BlueprintDefinition } from './BlueprintDefinition.js';
import type { MigrationPlan } from './MigrationPlan.js';
import type { McpActorDefinition } from './McpActorDefinition.js';
import type { OperatorQuickstartGuide } from './OperatorQuickstartGuide.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProjectionOperatorRecord {
  export type PropertyKeys =
    | 'artifactKind'
    | 'createdAt'
    | 'declaredUrl'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicRev5Code'
    | 'nanoid'
    | 'sourceRevision'
    | 'sourceTree'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly blueprintDefinitions: BlueprintDefinition.ObjectSet;
    readonly migrationPlans: $SingleLinkAccessor<MigrationPlan>;
    readonly quickstartGuides: OperatorQuickstartGuide.ObjectSet;
    readonly referencedMcpActors: McpActorDefinition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactKind'
     */
    readonly artifactKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredUrl'
     */
    readonly declaredUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicRev5Code'
     */
    readonly isicRev5Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Nanoid'
     */
    readonly nanoid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRevision'
     */
    readonly sourceRevision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceTree'
     */
    readonly sourceTree: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProjectionOperatorRecord, ProjectionOperatorRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectionOperatorRecord.Props = keyof ProjectionOperatorRecord.Props,
  > = $Osdk.Instance<ProjectionOperatorRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectionOperatorRecord.Props = keyof ProjectionOperatorRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProjectionOperatorRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProjectionOperatorRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProjectionOperatorRecord.ObjectSet;
    props: ProjectionOperatorRecord.Props;
    linksType: ProjectionOperatorRecord.Links;
    strictProps: ProjectionOperatorRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProjectionOperatorRecord';
    description: 'A standalone app-artifact record representing a projection operator extracted from a source repository.';
    displayName: 'Projection Operator Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      blueprintDefinitions: $ObjectMetadata.Link<BlueprintDefinition, true>;
      migrationPlans: $ObjectMetadata.Link<MigrationPlan, false>;
      quickstartGuides: $ObjectMetadata.Link<OperatorQuickstartGuide, true>;
      referencedMcpActors: $ObjectMetadata.Link<McpActorDefinition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactKind'
       */
      artifactKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredUrl'
       */
      declaredUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicRev5Code'
       */
      isicRev5Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Nanoid'
       */
      nanoid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRevision'
       */
      sourceRevision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceTree'
       */
      sourceTree: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProjectionOperatorRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProjectionOperatorRecord = {
  type: 'object',
  apiName: 'ProjectionOperatorRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProjectionOperatorRecord',
  },
} satisfies ProjectionOperatorRecord & { internalDoNotUseMetadata: { rid: string } } as ProjectionOperatorRecord;
