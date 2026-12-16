import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A blueprint.edn declaration that classifies a projection-operator artifact within the itonami-lib blueprint schema, including ISIC Rev.5 classification and domain tag.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainTag: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionRecord = defineObject({
  apiName: "ExtractionRecord",
  displayName: "Extraction Record",
  pluralDisplayName: "Extraction Records",
  description: "A generated record documenting the extraction of files from a source repository, including source revision, tree hash, and checksum verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepository: str(),
    sourceRevision: str(),
    sourceTreeHash: str(),
    fileCount: int(),
    totalBytes: int(),
    checksumVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpActorDefinition = defineObject({
  apiName: "McpActorDefinition",
  displayName: "MCP Actor Definition",
  pluralDisplayName: "MCP Actor Definitions",
  description: "A declarative record of an MCP actor (e.g. projection-manager-mcp, projection-operator-mcp, po-ui) referenced in AGENTS.md but not implemented in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    toolCount: int(),
    nanoid: str(),
    implementationPresent: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A plan record for migrating projection-operator artifacts from a source repository, tracking phases, status, and validation digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planId: str(),
    sourcePath: str(),
    targetPath: str(),
    status: str(),
    initiatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectionOperatorRecord = defineObject({
  apiName: "ProjectionOperatorRecord",
  displayName: "Projection Operator Record",
  pluralDisplayName: "Projection Operator Records",
  description: "A record representing a projection-operator artifact stored in this repository, including its kind declaration, origin provenance, and declaration URL.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactKind: str(),
    declarationUrl: str(),
    operatorNanoid: str(),
    managerNanoid: str(),
    storedFileCount: int(),
    storedBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorQuickstartGuide = defineObject({
  apiName: "OperatorQuickstartGuide",
  displayName: "Operator Quickstart Guide",
  pluralDisplayName: "Operator Quickstart Guides",
  description: "A documentation record for the operator quickstart guide, tracking its version, last update, and referenced procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guidePath: str(),
    lastUpdated: ts(),
    procedureCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlueprintClassifiesOperator = defineLink({
  apiName: "blueprintClassifiesOperator",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "classifiedOperatorRecords",
      displayName: "classifiedOperatorRecords",
      pluralDisplayName: "classifiedOperatorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "classifyingBlueprint",
      displayName: "classifyingBlueprint",
      pluralDisplayName: "classifyingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractionProducedRecord = defineLink({
  apiName: "extractionProducedRecord",
  one: {
    object: objExtractionRecord,
    metadata: {
      apiName: "producedOperatorRecords",
      displayName: "producedOperatorRecords",
      pluralDisplayName: "producedOperatorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "producingExtraction",
      displayName: "producingExtraction",
      pluralDisplayName: "producingExtraction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationPlanTracksExtraction = defineLink({
  apiName: "migrationPlanTracksExtraction",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "trackedExtractions",
      displayName: "trackedExtractions",
      pluralDisplayName: "trackedExtractions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionRecord,
    metadata: {
      apiName: "trackingMigrationPlan",
      displayName: "trackingMigrationPlan",
      pluralDisplayName: "trackingMigrationPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorReferencesActor = defineLink({
  apiName: "operatorReferencesActor",
  one: {
    object: objProjectionOperatorRecord,
    metadata: {
      apiName: "referencedActorDefinitions",
      displayName: "referencedActorDefinitions",
      pluralDisplayName: "referencedActorDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpActorDefinition,
    metadata: {
      apiName: "referencingOperatorRecord",
      displayName: "referencingOperatorRecord",
      pluralDisplayName: "referencingOperatorRecord",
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
      apiName: "documentingGuides",
      displayName: "documentingGuides",
      pluralDisplayName: "documentingGuides",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorQuickstartGuide,
    metadata: {
      apiName: "documentedOperatorRecord",
      displayName: "documentedOperatorRecord",
      pluralDisplayName: "documentedOperatorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "projectionOperatorRecordsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "projectionOperatorRecordsGovernedRecords",
      displayName: "projectionOperatorRecordsGovernedRecords",
      pluralDisplayName: "projectionOperatorRecordsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "projectionOperatorRecordsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "projectionOperatorRecordsDomainItems",
      displayName: "projectionOperatorRecordsDomainItems",
      pluralDisplayName: "projectionOperatorRecordsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProjectionOperator = defineCreateObjectAction({
  objectType: objProjectionOperatorRecord,
  apiName: "register-projection-operator",
  displayName: "Register Projection Operator",
  description: "Registers a new projection-operator artifact record with its kind declaration, origin provenance, nanoid identifiers, and stored file metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactKind: reqStr(),
    declarationUrl: reqStr(),
    operatorNanoid: reqStr(),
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
  description: "Creates a new migration plan record linking a source repository path to a target path, setting initial status to 'pending' and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planId: reqStr(),
    sourcePath: reqStr(),
    targetPath: reqStr(),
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
  description: "Verifies the SHA-256 checksum of an extraction record against the source tree hash and updates the checksumVerified property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepository: reqStr(),
    sourceRevision: reqStr(),
    sourceTreeHash: reqStr(),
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
  description: "Assigns or updates the ISIC Rev.5 classification code on a blueprint definition, validating against the ISIC Rev.5 structure table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  description: "Registers a declarative reference to an MCP actor (such as projection-manager-mcp or projection-operator-mcp) with its nanoid and tool count metadata.",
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

export const actionUpdateOperatorGuideStatus = defineCreateObjectAction({
  objectType: objOperatorQuickstartGuide,
  apiName: "update-operator-guide-status",
  displayName: "Update Operator Guide Status",
  description: "Updates the active status and last-updated timestamp of an operator quickstart guide record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guidePath: reqStr(),
    lastUpdated: reqTs(),
    procedureCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
