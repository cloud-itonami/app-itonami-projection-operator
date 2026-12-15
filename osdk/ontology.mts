import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-projection-operator under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProjectionOperatorRecord = defineObject({
  apiName: "ProjectionOperatorRecord",
  displayName: "Projection Operator Record",
  pluralDisplayName: "Projection Operator Records",
  description: "A standalone app-artifact record representing a projection operator extracted from a source repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nanoid: str(),
    sourceRevision: str(),
    sourceTree: str(),
    declaredUrl: str(),
    artifactKind: str(),
    isicRev5Code: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A YAML-defined migration plan used to orchestrate the extraction and reconciliation of records between repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    sourceRepository: str(),
    targetRepository: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "An EDN blueprint definition that classifies and registers a projection operator within the itonami ecosystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    domain: str(),
    isicRev5Code: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpActorDefinition = defineObject({
  apiName: "McpActorDefinition",
  displayName: "MCP Actor Definition",
  pluralDisplayName: "MCP Actor Definitions",
  description: "A declarative record describing an MCP actor (agent) referenced by AGENTS.md but not implemented in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    toolCount: int(),
    nanoid: str(),
    implementationStatus: str(),
    referencedInFile: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionRecord = defineObject({
  apiName: "ExtractionRecord",
  displayName: "Extraction Record",
  pluralDisplayName: "Extraction Records",
  description: "A generated record documenting the extraction of files from a source repository into this artifact repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePath: str(),
    targetPath: str(),
    fileSizeBytes: int(),
    checksumVerified: bool(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorQuickstartGuide = defineObject({
  apiName: "OperatorQuickstartGuide",
  displayName: "Operator Quickstart Guide",
  pluralDisplayName: "Operator Quickstart Guides",
  description: "A documentation artifact providing step-by-step instructions for operating the projection operator records repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guidePath: str(),
    wordCount: int(),
    lastUpdated: ts(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasBlueprint = defineLink({
  apiName: "operatorHasBlueprint",
  one: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "blueprintDefinitions",
      displayName: "blueprintDefinitions",
      pluralDisplayName: "blueprintDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "operatorRecords",
      displayName: "operatorRecords",
      pluralDisplayName: "operatorRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationPlanExtractsOperator = defineLink({
  apiName: "migrationPlanExtractsOperator",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "extractedOperators",
      displayName: "extractedOperators",
      pluralDisplayName: "extractedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "migrationPlans",
      displayName: "migrationPlans",
      pluralDisplayName: "migrationPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorReferencesMcpActor = defineLink({
  apiName: "operatorReferencesMcpActor",
  one: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "referencedMcpActors",
      displayName: "referencedMcpActors",
      pluralDisplayName: "referencedMcpActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpActorDefinition,
    metadata: {
      apiName: "referencingOperators",
      displayName: "referencingOperators",
      pluralDisplayName: "referencingOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationPlanGeneratedExtraction = defineLink({
  apiName: "migrationPlanGeneratedExtraction",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "extractionRecords",
      displayName: "extractionRecords",
      pluralDisplayName: "extractionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionRecord,
    metadata: {
      apiName: "migrationPlans",
      displayName: "migrationPlans",
      pluralDisplayName: "migrationPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorDocumentedByGuide = defineLink({
  apiName: "operatorDocumentedByGuide",
  one: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "quickstartGuides",
      displayName: "quickstartGuides",
      pluralDisplayName: "quickstartGuides",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorQuickstartGuide,
    metadata: {
      apiName: "documentedOperators",
      displayName: "documentedOperators",
      pluralDisplayName: "documentedOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProjectionOperator = defineCreateObjectAction({
  objectType: objProjectionOperatorRecord,
  apiName: "register-projection-operator",
  displayName: "Register Projection Operator",
  description: "Create a new projection operator record from source repository metadata, verifying tree hash reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nanoid: reqStr(),
    sourceRevision: reqStr(),
    sourceTree: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMigrationPlan = defineCreateObjectAction({
  objectType: objMigrationPlan,
  apiName: "initiate-migration-plan",
  displayName: "Initiate Migration Plan",
  description: "Start a new migration plan to extract records from a source repository into this artifact repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    sourceRepository: reqStr(),
    targetRepository: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyExtractionChecksum = defineCreateObjectAction({
  objectType: objExtractionRecord,
  apiName: "verify-extraction-checksum",
  displayName: "Verify Extraction Checksum",
  description: "Re-verify the checksum of an extracted file against the source tree hash to confirm integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePath: reqStr(),
    targetPath: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyBlueprintIsic = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "classify-blueprint-isic",
  displayName: "Classify Blueprint ISIC",
  description: "Assign or update the ISIC Rev.5 classification code for a blueprint definition against the org-un-isic reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    domain: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclareMcpActorReference = defineCreateObjectAction({
  objectType: objMcpActorDefinition,
  apiName: "declare-mcp-actor-reference",
  displayName: "Declare MCP Actor Reference",
  description: "Register a new MCP actor definition that is referenced by AGENTS.md but not implemented in this repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    toolCount: reqInt(),
    nanoid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
